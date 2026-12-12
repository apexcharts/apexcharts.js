// @ts-check
import Utils from '../../utils/Utils'
import { Environment } from '../../utils/Environment.js'
import { captureViewState, applyViewState } from '../state/ViewState'
import { enforceLicense } from '../license/LicenseEnforcer'
import { textAsHtml } from '../../utils/nameAsHtml.js'

/**
 * Perspectives (#10): serializable, shareable view state.
 *
 * "Capture the chart as I'm looking at it" as a compact token: zoom window,
 * hidden series, selected points, theme, locale and annotations. Encode it to a
 * base64url string / URL hash; a colleague opening the link restores the exact
 * view (functions such as formatters are supplied by their own page config, not
 * carried in the token: see encode()).
 *
 * Eager module (like drilldown): constructed once in InitCtxVariables so the
 * in-memory saved-views registry survives update() and is dropped on destroy().
 *
 * Public API (namespaced under chart.perspectives):
 *   chart.perspectives.capture()          -> Perspective { v, view, options? }
 *   chart.perspectives.encode(token?)      -> base64url string
 *   chart.perspectives.decode(str)         -> Perspective | null
 *   chart.perspectives.toURL()             -> href with #apex=<token> (browser)
 *   chart.perspectives.apply(tokenOrStr, { animate })
 *   chart.perspectives.save(name)          -> id
 *   chart.perspectives.list()              -> [{ id, name, token }]
 *   chart.perspectives.delete(id)
 *   ApexCharts.perspectives.decode(str)    (static, pure)
 *   ApexCharts.perspectives.fromURL(href)  (static, pure)
 *
 * @module Perspectives
 */

/** Perspective token schema version. */
const PERSPECTIVE_VERSION = 1

/** URL-hash key that carries an encoded perspective. */
const HASH_KEY = 'apex'

/** Option paths a token records when chart.perspectives.serializeOptions is unset. */
const DEFAULT_SERIALIZE_OPTIONS = ['theme', 'xaxis', 'yaxis', 'title', 'subtitle']

/** Keys that reach an object's prototype in a deep merge; never taken from a token. */
const UNSAFE_KEYS = ['__proto__', 'constructor', 'prototype']

/**
 * Top-level options a token never carries, even when serializeOptions lists
 * them. A token can arrive in a link, so it is untrusted input: these keys hold
 * markup by design (toolbar icons, locale menu titles, tooltip), replace the
 * data, or nest whole option sets. A page passes them through
 * apply(token, { mergeOptions }) instead.
 */
const TOKEN_DENIED_OPTIONS = ['chart', 'series', 'tooltip', 'responsive']

// ── base64url helpers (UTF-8 safe, Node + browser) ──────────────────────────

/**
 * @param {string} str
 * @returns {string} standard base64
 */
function toBase64(str) {
  if (typeof Buffer !== 'undefined') {
    return Buffer.from(str, 'utf-8').toString('base64')
  }
  // Browser: TextEncoder → binary string → btoa (handles non-Latin1 correctly).
  const bytes = new TextEncoder().encode(str)
  let bin = ''
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i])
  return btoa(bin)
}

/**
 * @param {string} b64 standard base64
 * @returns {string}
 */
function fromBase64(b64) {
  if (typeof Buffer !== 'undefined') {
    return Buffer.from(b64, 'base64').toString('utf-8')
  }
  const bin = atob(b64)
  const bytes = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i)
  return new TextDecoder().decode(bytes)
}

/**
 * @param {string} str
 * @returns {string} base64url (no padding)
 */
function base64urlEncode(str) {
  return toBase64(str)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '')
}

/**
 * @param {string} b64url
 * @returns {string}
 */
function base64urlDecode(b64url) {
  let b64 = b64url.replace(/-/g, '+').replace(/_/g, '/')
  while (b64.length % 4) b64 += '='
  return fromBase64(b64)
}

/**
 * Deep copy of data only: JSON.stringify silently drops functions and
 * undefined, which is exactly what we want for a serialisable option delta.
 * @param {any} obj
 * @returns {any}
 */
function stripFunctions(obj) {
  try {
    return JSON.parse(JSON.stringify(obj))
  } catch (e) {
    return undefined
  }
}

/**
 * Deep copy of a token part without the keys that reach object prototypes.
 * Functions and other leaves pass through, so an in-memory token keeps its
 * callbacks; shared and circular references are preserved like Utils.clone.
 * @param {any} value
 * @param {WeakMap<object, any>} [seen]
 * @returns {any}
 */
function copySafe(value, seen = new WeakMap()) {
  if (value === null || typeof value !== 'object') return value
  if (seen.has(value)) return seen.get(value)
  if (Array.isArray(value)) {
    /** @type {any[]} */
    const arr = []
    seen.set(value, arr)
    value.forEach((v, i) => {
      arr[i] = copySafe(v, seen)
    })
    return arr
  }
  if (!Utils.is('Object', value)) return value
  /** @type {Record<string, any>} */
  const out = {}
  seen.set(value, out)
  Object.keys(value).forEach((k) => {
    if (!UNSAFE_KEYS.includes(k)) out[k] = copySafe(value[k], seen)
  })
  return out
}

// ── annotation markup from a token ──────────────────────────────────────────
// A point annotation writes customSVG.SVG into innerHTML, and its hover
// tooltip writes tooltip.text (or label.text when there is no tooltip.text)
// into innerHTML. Every other annotation field is drawn as SVG text or set as
// an attribute. A token may only carry markup the page itself renders in those
// fields; anything else from a token is data and shows as text.

/**
 * @param {any} v a string or an array of strings
 * @param {Set<string>} set
 */
function addMarkup(v, set) {
  const items = Array.isArray(v) ? v : [v]
  items.forEach((s) => {
    if (typeof s === 'string') set.add(s)
  })
}

/**
 * Record the HTML a point annotation the page rendered would write.
 * @param {any} p point annotation (or add*Annotation params)
 * @param {Set<string>} set
 */
function collectPointMarkup(p, set) {
  if (!p || typeof p !== 'object') return
  if (p.customSVG && typeof p.customSVG.SVG === 'string') {
    set.add(p.customSVG.SVG)
  }
  const tip = p.tooltip
  if (!tip || typeof tip !== 'object') return
  if (tip.text != null) addMarkup(tip.text, set)
  else if (tip.enabled && p.label && p.label.text != null) {
    addMarkup(p.label.text, set)
  }
}

/**
 * @param {any} annotations an annotations config ({ points: [...] })
 * @param {Set<string>} set
 */
function collectAnnotationsMarkup(annotations, set) {
  if (annotations && Array.isArray(annotations.points)) {
    annotations.points.forEach((/** @type {any} */ p) =>
      collectPointMarkup(p, set),
    )
  }
}

/**
 * @param {any} v
 * @param {Set<string>} trusted
 * @returns {boolean}
 */
function isTrustedMarkup(v, trusted) {
  const one = (/** @type {any} */ s) => typeof s === 'string' && trusted.has(s)
  return Array.isArray(v) ? v.every(one) : one(v)
}

/**
 * Keep the markup the page itself renders; any other value is data from the
 * token. Inside innerHTML only a '<' can start markup, so text holding one is
 * escaped and shows as text. Text without one ('R&D', or text a previous hop
 * already escaped) is passed on unchanged, so re-sharing a view never
 * escapes it a second time.
 * @param {any} v
 * @param {Set<string>} trusted
 * @returns {any}
 */
function markupOrText(v, trusted) {
  const one = (/** @type {any} */ s) => {
    if (typeof s === 'string' && trusted.has(s)) return s
    const text = String(s ?? '')
    return text.includes('<') ? textAsHtml(text) : text
  }
  return Array.isArray(v) ? v.map(one) : one(v)
}

/**
 * Drop or escape the HTML-bearing fields of one point annotation (mutates a
 * copy owned by apply()).
 * @param {any} p
 * @param {Set<string>} trusted
 */
function sanitizePoint(p, trusted) {
  if (!p || typeof p !== 'object') return
  const svg = p.customSVG
  if (
    svg &&
    typeof svg === 'object' &&
    svg.SVG != null &&
    !(typeof svg.SVG === 'string' && trusted.has(svg.SVG))
  ) {
    delete svg.SVG
  }
  const tip = p.tooltip
  if (!tip || typeof tip !== 'object') return
  if (tip.text != null) {
    if (!isTrustedMarkup(tip.text, trusted)) {
      tip.text = markupOrText(tip.text, trusted)
    }
  } else if (
    tip.enabled &&
    p.label &&
    p.label.text != null &&
    !isTrustedMarkup(p.label.text, trusted)
  ) {
    // The tooltip would fall back to label.text as HTML: give it the label as
    // text instead, so the label still reads the same everywhere.
    tip.text = markupOrText(p.label.text, trusted)
  }
}

/**
 * @param {any} annotations an annotations config ({ points: [...] })
 * @param {Set<string>} trusted
 */
function sanitizeAnnotations(annotations, trusted) {
  if (annotations && Array.isArray(annotations.points)) {
    annotations.points.forEach((/** @type {any} */ p) =>
      sanitizePoint(p, trusted),
    )
  }
}

// ── option strings from a token that reach HTML ─────────────────────────────
// Of the options a token can carry, one string is written into HTML:
// plotOptions.bar.dumbbell.tooltip.differenceLabel, which the dumbbell
// tooltip concatenates into its markup. A drilldown level carries a
// plotOptions of its own that is applied on a drill. Every other string a
// token can carry is drawn as SVG text, set as text content or an attribute,
// or set as a style property. Like annotation markup, the label keeps only
// markup the page itself renders; anything else shows as text.

/**
 * The dumbbell tooltip configs in an options set: its own plotOptions and
 * each drilldown level's.
 * @param {any} options
 * @returns {any[]}
 */
function dumbbellTooltips(options) {
  if (!options || typeof options !== 'object') return []
  const plots = [options.plotOptions]
  const levels = options.drilldown && options.drilldown.series
  if (Array.isArray(levels)) {
    levels.forEach((/** @type {any} */ l) => plots.push(l && l.plotOptions))
  }
  return plots
    .map((p) => p && p.bar && p.bar.dumbbell && p.bar.dumbbell.tooltip)
    .filter((t) => t && typeof t === 'object' && t.differenceLabel != null)
}

/**
 * Record the option markup an options set (the page's config) renders.
 * @param {any} options
 * @param {Set<string>} set
 */
function collectOptionsMarkup(options, set) {
  dumbbellTooltips(options).forEach((t) => addMarkup(t.differenceLabel, set))
}

/**
 * Escape the HTML-bearing option strings of a token's options (mutates a
 * copy owned by apply()) unless the page itself renders them.
 * @param {any} options
 * @param {Set<string>} trusted
 */
function sanitizeOptionsMarkup(options, trusted) {
  dumbbellTooltips(options).forEach((t) => {
    if (!isTrustedMarkup(t.differenceLabel, trusted)) {
      t.differenceLabel = markupOrText(t.differenceLabel, trusted)
    }
  })
}

export default class Perspectives {
  /**
   * @param {import('../../types/internal').ChartStateW} w
   * @param {import('../../types/internal').ChartContext} ctx
   */
  constructor(w, ctx) {
    this.w = w
    this.ctx = ctx
    /** @type {{ id: string, name: string, token: any }[]} in-memory registry */
    this._saved = []
    this._counter = 0
    // Premium "in use" signal: true once apply()/save() runs (API-driven).
    // Read by the license enforcer. The static decode/fromURL path sets a
    // separate process-global signal in the enforcer.
    this._used = false
    /** @type {Set<string>} annotation markup seen in this chart's captures */
    this._seenMarkup = new Set()
  }

  /**
   * Capture the current chart view as a Perspective token.
   * @returns {{ v: number, view: object, options?: Record<string, any> }}
   */
  capture() {
    const view = captureViewState(this.w, this.ctx)
    const token = /** @type {any} */ ({ v: PERSPECTIVE_VERSION, view })
    const options = this._serializableDelta()
    if (options && Object.keys(options).length) token.options = options
    // Markup the page rendered when this view was captured, so applying the
    // token later (after its annotations were cleared) restores it unchanged.
    const anno = view && view.annotations
    if (anno) {
      collectAnnotationsMarkup(anno.static, this._seenMarkup)
      const dynamic = anno.dynamic || []
      dynamic.forEach((/** @type {any} */ d) =>
        collectPointMarkup(d && d.params, this._seenMarkup),
      )
    }
    if (token.options) {
      collectAnnotationsMarkup(token.options.annotations, this._seenMarkup)
      collectOptionsMarkup(token.options, this._seenMarkup)
    }
    return token
  }

  /**
   * The top-level option paths a token records and accepts: the
   * serializeOptions whitelist minus the keys a token never carries.
   * @returns {string[]}
   * @private
   */
  _optionKeys() {
    const cfg = this.w.config
    // Config lives under chart.perspectives (see Options.js); fall back to the
    // documented default whitelist if it was stripped from the resolved config.
    const list =
      cfg.chart &&
      cfg.chart.perspectives &&
      cfg.chart.perspectives.serializeOptions
    const whitelist = Array.isArray(list) ? list : DEFAULT_SERIALIZE_OPTIONS
    return whitelist.filter(
      (/** @type {any} */ k) =>
        typeof k === 'string' &&
        !TOKEN_DENIED_OPTIONS.includes(k) &&
        !UNSAFE_KEYS.includes(k),
    )
  }

  /**
   * The annotation and option markup the page itself renders: its own config
   * (current and initial), the annotations its code added, and earlier
   * captures.
   * @returns {Set<string>}
   * @private
   */
  _trustedMarkup() {
    const w = this.w
    const set = new Set(this._seenMarkup)
    collectAnnotationsMarkup(w.config.annotations, set)
    collectOptionsMarkup(w.config, set)
    const initial = w.globals.initialConfig
    collectAnnotationsMarkup(initial && initial.annotations, set)
    collectOptionsMarkup(initial, set)
    const mem = (w.globals.memory && w.globals.memory.methodsToExec) || []
    mem.forEach((/** @type {any} */ e) => {
      if (e && e.label === 'addAnnotation') collectPointMarkup(e.params, set)
    })
    return set
  }

  /**
   * Build the whitelisted, function-free option override recorded in the token.
   * @returns {Record<string, any>}
   * @private
   */
  _serializableDelta() {
    const cfg = this.w.config
    /** @type {Record<string, any>} */
    const delta = {}
    this._optionKeys().forEach((/** @type {string} */ path) => {
      if (cfg[path] !== undefined) {
        const stripped = stripFunctions(cfg[path])
        if (stripped !== undefined) delta[path] = stripped
      }
    })
    return delta
  }

  /**
   * Encode a token (or the current capture) to a compact base64url string.
   * JSON.stringify drops any functions embedded in annotation params / option
   * overrides by construction: a shared link carries data; the opening page
   * supplies its own functions from config.
   * @param {any} [token]
   * @returns {string}
   */
  encode(token) {
    const t = token || this.capture()
    return base64urlEncode(JSON.stringify(t))
  }

  /**
   * Decode a base64url token string. Never throws: returns null on any error
   * or version mismatch (with a console warning).
   * @param {string} str
   * @returns {any | null}
   */
  decode(str) {
    return Perspectives.decode(str)
  }

  /**
   * Encode the current capture into a `#apex=<token>` URL hash fragment on the
   * current location. Browser-only; returns '' under SSR.
   * @returns {string}
   */
  toURL() {
    if (!Environment.isBrowser()) return ''
    const encoded = this.encode(this.capture())
    const url = new URL(window.location.href)
    url.hash = `${HASH_KEY}=${encoded}`
    return url.toString()
  }

  /**
   * Restore a perspective. Accepts a token object or an encoded string. When
   * the chart is grouped, applies to every synced chart.
   *
   * The token's option overrides and `opts.mergeOptions` are folded into the
   * view restore's ONE updateOptions call (mergeOptions wins over
   * token.options; the view's own fields win over both). A single render is
   * deliberate: a second immediate updateOptions would kill the first one's
   * animation mid-flight, and a chart.type change applied this way morphs
   * (morph feature) inside the same re-render instead of being re-rendered
   * over. Storyboard uses the same restore (through _applyToken) for
   * per-beat option payloads.
   *
   * A token may come from a link, so it is untrusted: token.options keeps only
   * the serializeOptions paths capture() records, and annotation fields and
   * option strings that reach innerHTML keep only markup the page itself
   * renders. A token from
   * capture() passes through unchanged; `opts.mergeOptions` is page code and is
   * not filtered.
   *
   * @param {any} tokenOrString
   * @param {{ animate?: boolean, mergeOptions?: Record<string, any> }} [opts]
   */
  apply(tokenOrString, opts = {}) {
    // The public entry point always treats the token as untrusted. Nothing on
    // the token or on opts can change that: the flag is a literal here.
    this._applyToken(tokenOrString, opts, false)
  }

  /**
   * Internal restore behind apply(). `trusted` is true only for a token the
   * page's own code built, such as a storyboard beat passed to bind(): that
   * token is applied as given, the way apply() did before tokens were
   * sanitized, so its annotation markup and option overrides render (only
   * the prototype-reaching keys are dropped). Every other caller passes
   * false. Only a strict `true` passed as the third argument by internal code
   * switches sanitizing off.
   * @param {any} tokenOrString
   * @param {{ animate?: boolean, mergeOptions?: Record<string, any> }} opts
   * @param {boolean} trusted
   * @private
   */
  _applyToken(tokenOrString, opts, trusted) {
    const o = opts || {}
    const token =
      typeof tokenOrString === 'string'
        ? Perspectives.decode(tokenOrString)
        : tokenOrString
    if (!token || !token.view || typeof token.view !== 'object') return

    // Applying a view is premium perspectives usage: mark before the re-render
    // so the render's license check sees it, and enforce directly in case the
    // apply is a no-op re-render (identical view memoized away).
    this._used = true
    enforceLicense(this.w, this.ctx)

    // Even a trusted token is copied without the keys that reach object
    // prototypes; everything else (markup, functions, any option) is kept.
    const { view, options } =
      trusted === true
        ? {
            view: copySafe(token.view),
            options:
              token.options && typeof token.options === 'object'
                ? copySafe(token.options)
                : {},
          }
        : this._sanitizeToken(token)
    const animate = o.animate !== undefined ? o.animate : true
    const combined = Utils.extend(options, o.mergeOptions || {})
    const mergeOptions = Object.keys(combined).length ? combined : undefined
    const targets = this.w.config.chart.group
      ? this.ctx.getSyncedCharts()
      : [this.ctx]

    targets.forEach((/** @type {any} */ chart) => {
      applyViewState(chart, view, { animate, mergeOptions })
    })
  }

  /**
   * Copy the parts of a token that reach updateOptions or the annotation
   * renderer, keeping only what a captured token can hold. The caller's
   * token is never mutated.
   * @param {any} token
   * @returns {{ view: any, options: Record<string, any> }}
   * @private
   */
  _sanitizeToken(token) {
    const trusted = this._trustedMarkup()

    /** @type {Record<string, any>} */
    const options = {}
    const src = token.options
    if (src && typeof src === 'object') {
      this._optionKeys().forEach((k) => {
        if (Object.prototype.hasOwnProperty.call(src, k)) {
          options[k] = copySafe(src[k])
        }
      })
      sanitizeAnnotations(options.annotations, trusted)
      sanitizeOptionsMarkup(options, trusted)
    }

    /** @type {Record<string, any>} */
    const view = {}
    Object.keys(token.view).forEach((k) => {
      if (!UNSAFE_KEYS.includes(k)) view[k] = token.view[k]
    })
    if (view.annotations && typeof view.annotations === 'object') {
      const anno = copySafe(view.annotations)
      sanitizeAnnotations(anno.static, trusted)
      if (Array.isArray(anno.dynamic)) {
        anno.dynamic.forEach((/** @type {any} */ d) => {
          if (d) sanitizePoint(d.params, trusted)
        })
      }
      view.annotations = anno
    }
    return { view, options }
  }

  /**
   * Save the current view under a name in the in-memory registry.
   * @param {string} name
   * @returns {string} generated id
   */
  save(name) {
    const id = `perspective-${++this._counter}`
    this._saved.push({ id, name: name || id, token: this.capture() })
    // Saving a view is premium perspectives usage (no re-render on its own).
    this._used = true
    enforceLicense(this.w, this.ctx)
    return id
  }

  /**
   * List saved perspectives.
   * @returns {{ id: string, name: string, token: any }[]}
   */
  list() {
    return this._saved.map((s) => ({ id: s.id, name: s.name, token: s.token }))
  }

  /**
   * Delete a saved perspective by id.
   * @param {string} id
   */
  delete(id) {
    const i = this._saved.findIndex((s) => s.id === id)
    if (i > -1) this._saved.splice(i, 1)
  }

  /** Drop the saved-views registry (called on full destroy). */
  teardown() {
    this._saved = []
    this._counter = 0
    this._seenMarkup = new Set()
  }

  // ── static, pure helpers (available once the feature is imported) ─────────

  /**
   * @param {string} str base64url token
   * @returns {any | null}
   */
  static decode(str) {
    if (typeof str !== 'string' || !str) return null
    try {
      // A decoded token is untrusted input: drop prototype-reaching keys at
      // every depth before anything merges it.
      const token = JSON.parse(base64urlDecode(str), (k, v) =>
        UNSAFE_KEYS.includes(k) ? undefined : v,
      )
      if (!token || typeof token !== 'object') return null
      if (token.v !== PERSPECTIVE_VERSION) {
        // No migrations defined yet: warn and bail rather than throw.
        console.warn(
          `apexcharts: unsupported perspective version ${token.v} (expected ${PERSPECTIVE_VERSION}).`,
        )
        return null
      }
      return token
    } catch (e) {
      console.warn('apexcharts: failed to decode perspective token.', e)
      return null
    }
  }

  /**
   * Parse a `#apex=<token>` fragment out of an href (or the current location in
   * a browser). Pure and Node-safe when given an explicit href.
   * @param {string} [href]
   * @returns {any | null}
   */
  static fromURL(href) {
    try {
      const target =
        href || (Environment.isBrowser() ? window.location.href : '')
      if (!target) return null
      const url = new URL(target)
      const hash = url.hash.replace(/^#/, '')
      if (!hash) return null
      const pair = hash
        .split('&')
        .map((p) => p.split('='))
        .find((p) => p[0] === HASH_KEY)
      if (!pair || pair[1] == null) return null
      return Perspectives.decode(decodeURIComponent(pair[1]))
    } catch (e) {
      return null
    }
  }
}
