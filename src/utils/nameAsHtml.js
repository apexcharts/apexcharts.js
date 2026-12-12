/**
 * Series and leaf names are data, and tooltips write them as HTML. A
 * formatter result that hands the name back unchanged (or in the default
 * title shape, name + ': ') is escaped so the name shows as text; markup a
 * formatter adds stays markup, as those options document HTML.
 * @param {any} name
 * @param {any} [out] the formatter's result; the name itself when omitted
 * @returns {string}
 */
export function nameAsHtml(name, out = name) {
  const s = String(name ?? '')
  // The formatter handed the data back: by reference (a non-string name,
  // e.g. a multi-line array label, would otherwise never equal its string
  // form), or as one of its string spellings (an array joins with ',' or ' ').
  let text = out === name ? s : null
  let tail = ''
  if (text === null) {
    const spellings = Array.isArray(name) ? [s, name.join(' ')] : [s]
    for (const sp of spellings) {
      if (out === sp || out === sp + ': ') {
        text = sp
        tail = out === sp ? '' : ': '
        break
      }
    }
  }
  return text === null
    ? out
    : text.replace(/&/g, '&amp;').replace(/</g, '&lt;') + tail
}

/**
 * A data value written into HTML where no user formatter had a say: a
 * category, a range start or end, a box or candle value, a unit datum, a
 * value a formatter the library installed itself produced. Always text.
 * @param {any} value
 * @returns {string}
 */
export function textAsHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/**
 * A string as a formatter's normalize() could leave it: compatibility forms
 * (fullwidth and small '<', quotes and '=', ligatures, long s) folded to
 * their plain letters and combining marks dropped, so '≮' reads as '<'.
 * @param {string} s
 */
const fold = (s) =>
  /[\u0080-\uffff]/.test(s) ? s.normalize('NFKD').replace(/\p{M}/gu, '') : s

// Attributes that run script, load something or restyle the page, besides
// every on* event handler.
const HARMFUL_ATTRS = new Set(
  'style href xlinkhref src srcset srcdoc action formaction data background poster ping codebase dynsrc lowsrc'.split(
    ' ',
  ),
)
const ATTR_EQ = /([^\s"'>/=]+)\s*=/g

/**
 * Whether data can write markup wherever a formatter puts it, after any
 * recasing or normalising: a '<' right before a letter, '!', '/' or '?' (so
 * '<18', '< 5', '<=10' and 'Sales < Target' cannot open a tag), or a quote
 * followed by an event handler, style or URL attribute given a value (so
 * "Men's", '12" Pizza' and "Women's (n=120)" cannot add one).
 * @param {any} s
 * @returns {boolean}
 */
export function canWriteMarkup(s) {
  if (typeof s !== 'string') return false
  const f = fold(s)
  if (/<[\p{L}!/?]/u.test(f)) return true
  const q = f.search(/["']/)
  if (q < 0) return false
  for (const m of f.slice(q + 1).matchAll(ATTR_EQ)) {
    // Letters only, so a name a formatter cuts parentheses or dashes out of
    // still counts; recased both ways for the dotless i and the long s.
    const n = m[1]
      .toUpperCase()
      .toLowerCase()
      .replace(/[^a-z]/g, '')
    if (n.startsWith('on') || HARMFUL_ATTRS.has(n)) return true
  }
  return false
}

/**
 * Whether a formatter's input (a label, a multi-line label, a unit datum, a
 * hierarchy node) can write markup. Its strings, object keys included, are
 * tested together, so a quote in one field and a handler in another (which
 * a formatter can write into one attribute) count. Plain objects and arrays
 * are walked at any depth; a node's link back to its parent is not.
 * @param {any} input
 * @returns {boolean}
 */
function inputCanWriteMarkup(input) {
  /** @type {string[]} */
  const strings = []
  const seen = new WeakSet()
  /** @param {any} v */
  const walk = (v) => {
    if (typeof v === 'string') {
      strings.push(v)
      return
    }
    if (!isPlain(v) || seen.has(v)) return
    seen.add(v)
    for (const k of Object.keys(v)) {
      if (k === '_parent') continue
      if (!Array.isArray(v)) strings.push(k)
      walk(v[k])
    }
  }
  walk(input)
  return canWriteMarkup(strings.join(''))
}

/** @param {any} v */
const isPlain = (v) => {
  if (!v || typeof v !== 'object') return false
  if (Array.isArray(v)) return true
  const p = Object.getPrototypeOf(v)
  return p === Object.prototype || p === null
}

// U+FDD0 to U+FDEF are noncharacters, set aside for a program's own use.
const HOLD = 0xfdd0
const HELD = /[﷐-﷯]/g

/**
 * The input for a formatter's second run: a copy in which every character
 * that can write markup ('<', '>', quotes, '&', and anything a normalize()
 * folds into one) is held as a noncharacter, which no formatter can recase,
 * normalise or match, and `back` turns each one in the result into a numeric
 * character reference, so it shows as the character it was. A formatter that
 * cuts, wraps or highlights digits sees one character for each, as it did.
 * @param {any} input
 */
function heldInput(input) {
  /** @type {Map<string, string>} the held character for each original */
  const hold = new Map()
  /** @type {Map<string, string>} the reference for each held character */
  const refs = new Map()
  /** @param {string} ch */
  const ref = (ch) => '&#' + ch.codePointAt(0) + ';'
  /** @param {string} ch */
  const sub = (ch) => {
    const known = hold.get(ch)
    if (known) return known
    if (hold.size >= 32) return ref(ch)
    const p = String.fromCharCode(HOLD + hold.size)
    hold.set(ch, p)
    refs.set(p, ref(ch))
    return p
  }
  /** @param {string} s */
  const str = (s) =>
    s.replace(/[<>"'&]|[\u0080-\u{10ffff}]/gu, (ch) =>
      ch < '\x80' || /[﷐-﷯]/.test(ch) || /[<>"'&]/.test(fold(ch))
        ? sub(ch)
        : ch,
    )
  const seen = new WeakMap()
  /** @param {any} v @returns {any} */
  const copy = (v) => {
    if (typeof v === 'string') return str(v)
    if (!isPlain(v)) return v
    if (seen.has(v)) return seen.get(v)
    const arr = Array.isArray(v)
    /** @type {any} */
    const c = arr ? [] : Object.create(Object.getPrototypeOf(v))
    seen.set(v, c)
    for (const k of Object.keys(v)) {
      const val = k === '_parent' ? v[k] : copy(v[k])
      if (arr) c[k] = val
      else {
        // defineProperty keeps an own '__proto__' key a plain field.
        Object.defineProperty(c, str(k), {
          value: val,
          enumerable: true,
          writable: true,
          configurable: true,
        })
      }
    }
    return c
  }
  /** @param {any} out @returns {any} */
  const back = (out) => {
    if (Array.isArray(out)) return out.map(back)
    if (typeof out !== 'string') return out
    return out.replace(HELD, (p) => refs.get(p) ?? ref(p))
  }
  return { input: copy(input), back }
}

/**
 * A copy of a hierarchy node (treemap, sunburst, icicle) for its tooltip
 * formatter, in which every colour, the node's and each descendant's, keeps
 * only what a CSS colour is written with, so a formatter that writes one
 * into a style attribute cannot have data add declarations. Live nodes are
 * never changed; a node whose colours are clean comes back as is.
 * @param {any} node
 * @returns {any}
 */
export function nodeAsInput(node) {
  if (!node || typeof node !== 'object') return node
  /** @type {Record<string, any>} */
  const changed = {}
  const c = node.color
  if (typeof c === 'string' || Array.isArray(c)) {
    const clean = Array.isArray(c)
      ? c.map((/** @type {any} */ x) =>
          typeof x === 'string' ? cssColor(x) : x,
        )
      : cssColor(c)
    if (Array.isArray(clean) ? clean.some((x, i) => x !== c[i]) : clean !== c) {
      changed.color = clean
    }
  }
  if (Array.isArray(node.children)) {
    const kids = node.children.map(nodeAsInput)
    if (
      kids.some(
        (/** @type {any} */ k, /** @type {number} */ i) =>
          k !== node.children[i],
      )
    ) {
      changed.children = kids
    }
  }
  return Object.keys(changed).length
    ? Object.assign(Object.create(Object.getPrototypeOf(node)), node, changed)
    : node
}

const SPACE = /[\t\n\f\r ]/
const ALPHA = /[a-zA-Z]/

/**
 * The elements and attribute names an HTML string makes, read the way the
 * HTML tokenizer reads them: start and end tags, attribute names, quoted and
 * unquoted values, comments and bogus comments. Text and attribute values are
 * left out, so two strings that differ only in text or in attribute values
 * have the same shape.
 * @param {any} html
 * @returns {string}
 */
export function markupShape(html) {
  const s = String((Array.isArray(html) ? html.join(' ') : html) ?? '')
  const n = s.length
  const parts = []
  let i = 0
  while (i < n) {
    const lt = s.indexOf('<', i)
    if (lt < 0) break
    const c = s[lt + 1] || ''
    if (s.startsWith('<!--', lt)) {
      // A comment closes at '-->' or '--!>'; '<!-->' and '<!--->' close at once.
      parts.push('!--')
      const j = lt + 4
      if (s[j] === '>') i = j + 1
      else if (s.startsWith('->', j)) i = j + 2
      else {
        const a = s.indexOf('-->', j)
        const b = s.indexOf('--!>', j)
        i = a < 0 && b < 0 ? n : a < 0 || (b >= 0 && b < a) ? b + 4 : a + 3
      }
      continue
    }
    if (c === '/' && s[lt + 2] === '>') {
      i = lt + 3
      continue
    }
    if (c === '!' || c === '?' || (c === '/' && !ALPHA.test(s[lt + 2] || ''))) {
      // A doctype or bogus comment runs to the next '>'.
      parts.push(c)
      const end = s.indexOf('>', lt + 2)
      i = end < 0 ? n : end + 1
      continue
    }
    const close = c === '/'
    if (!close && !ALPHA.test(c)) {
      // '<' not followed by a letter is text.
      i = lt + 1
      continue
    }
    let k = lt + (close ? 2 : 1)
    const nameStart = k
    while (k < n && !SPACE.test(s[k]) && s[k] !== '/' && s[k] !== '>') k++
    parts.push((close ? '/' : '') + s.slice(nameStart, k).toLowerCase())
    while (k < n) {
      const ch = s[k]
      if (SPACE.test(ch) || ch === '/') {
        k++
        continue
      }
      if (ch === '>') {
        k++
        break
      }
      // An attribute name runs to a space, '/', '>' or '=' (a leading '=' is
      // part of the name).
      let a = ch === '=' ? k + 1 : k
      while (a < n && !SPACE.test(s[a]) && !'/>='.includes(s[a])) a++
      parts.push('@' + s.slice(k, a).toLowerCase())
      k = a
      while (k < n && SPACE.test(s[k])) k++
      if (s[k] !== '=') continue
      k++
      while (k < n && SPACE.test(s[k])) k++
      const q = s[k]
      if (q === '"' || q === "'") {
        const end = s.indexOf(q, k + 1)
        k = end < 0 ? n : end + 1
      } else {
        while (k < n && !SPACE.test(s[k]) && s[k] !== '>') k++
      }
    }
    i = k
  }
  return parts.join(' ')
}

// Elements and attributes that cannot run script, load anything or restyle
// the page. Anything else in a formatter's result (an event handler, style,
// href, src, id, data-*, script, iframe, svg, form and so on) is something a
// label could use to do harm.
const INERT_TAGS = new Set(
  'a abbr address b bdi bdo big blockquote br caption center cite code col colgroup dd del details dfn div dl dt em figcaption figure font h1 h2 h3 h4 h5 h6 hr i img ins kbd label li mark nobr ol p pre q rp rt ruby s samp small span strike strong sub summary sup table tbody td tfoot th thead time tr tt u ul var wbr'.split(
    ' ',
  ),
)
const INERT_ATTRS = new Set(
  'abbr align alt bgcolor border cellpadding cellspacing class color colspan datetime dir face headers height hidden lang nowrap open reversed role rowspan scope size span start tabindex title translate valign width'.split(
    ' ',
  ),
)

/**
 * Whether a result holds an element or attribute that could do harm.
 * @param {any} out
 * @returns {boolean}
 */
function hasRiskyMarkup(out) {
  return markupShape(out)
    .split(' ')
    .some((p) => {
      if (!p || p[0] === '/' || p[0] === '!' || p[0] === '?') return false
      if (p[0] !== '@') return !INERT_TAGS.has(p)
      const name = p.slice(1)
      return !INERT_ATTRS.has(name) && !name.startsWith('aria-')
    })
}

/**
 * Run a user formatter whose result is written as HTML on a data label. The
 * formatter gets the label as given, so lookups, comparisons and formatters
 * that escape their own input work as before, and its result is used as is
 * unless it holds an element or attribute that could do harm (an event
 * handler, style, href, src, script, iframe and so on) AND the input (the
 * label, or every string in the datum or node built around it, read
 * together) can write markup (canWriteMarkup). Only then does the formatter
 * run again, on a copy in which every character that can write markup is
 * held (heldInput) and comes back as a character reference; when the two
 * results make different elements or attribute names (markupShape), the
 * label wrote markup (a wrapped, cut, recased or normalised name opening a
 * tag or adding an attribute), so the second result is used. If that run
 * throws (a lookup that cannot find the held name), the result is shown as
 * text. Callers still escape a raw hand-back of the result (nameAsHtml,
 * legendHtml).
 * @param {any} raw the label as the data gave it, or the input object (a
 *   unit datum, a hierarchy node) a caller builds around it
 * @param {(label: any) => any} run calls the formatter with that input
 * @param {{ out?: any }} [opts] out: run(raw) when the caller already has it
 * @returns {any}
 */
export function formatLabel(raw, run, opts = {}) {
  const out = 'out' in opts ? opts.out : run(raw)
  if (!hasRiskyMarkup(out) || !inputCanWriteMarkup(raw)) return out
  const held = heldInput(raw)
  let safe
  try {
    safe = held.back(run(held.input))
  } catch (e) {
    return textAsHtml(Array.isArray(out) ? out.join(' ') : out)
  }
  return markupShape(out) === markupShape(safe) ? out : safe
}

/**
 * A colour concatenated into a style="..." attribute. Series and point
 * colours can come from data, so keep only what a CSS colour is written with
 * (hex, names, rgb()/hsl()/oklch() with '/' alpha, var(--x), color-mix(),
 * relative colours with calc() arithmetic).
 * Anything else, including '&' (a character reference such as &#59 decodes
 * to ';' inside the attribute) and ':', is dropped, so the value can never
 * close the attribute or start another declaration.
 * @param {any} color
 * @returns {string}
 */
export function cssColor(color) {
  return String(color ?? '').replace(/[^#\w\s(),.%+\-/*]/g, '')
}
