import { morphPaths, parsePath } from '../../../svg/PathMorphing'
import { prevRecords } from '../PreviousPaths'

/**
 * Stacked area bands (#5466). A stacked fill closed on the baseline covers
 * every layer below it, so see-through fills blend. Each stacked fill is
 * drawn instead as its own area plus the area of the series below it, both
 * closed on the baseline exactly as a plain area is, under fill-rule
 * evenodd: the symmetric difference of two areas on one baseline is the
 * band between their top edges, whatever their signs. No path is reversed,
 * and each subpath morphs exactly as that series' own area does, so the
 * band's edges sit on the two areas every frame.
 */

/** The attribute a band fill carries, read back by splitBand. */
const BAND = 'data:band'

/**
 * Subpaths in a d string: every one opens with an absolute M, and no other
 * command in these paths uses that letter.
 * @param {string} d
 */
const blocks = (d) => d.split('M').length - 1

/**
 * Its drawing commands: two paths with the same ones morph point for point.
 * A close is left out, since a tween drops it and a fill closes anyway.
 * @param {string} d
 */
export const shape = (d) => d.replace(/[^A-Y]/g, '')

/**
 * @typedef {{ from: string, to: string, interp?: string, num?: any, ri?: number, v?: boolean, s?: boolean }} AreaMorph
 * One area's render inputs: the d it morphs from, lands on, and tweens
 * toward when that differs from where it lands, its canvas coordinates, the
 * series it belongs to, and (Line) whether a shown area is at or under it
 * and whether its from is re-projected for a streaming scroll.
 */

/**
 * The morph inputs as renderPaths will use them: a pathFrom at M 0 0 starts
 * at the pathTo's first point (Graphics.renderPaths does the same).
 * @param {string} from
 * @param {string} to
 * @param {string} [interp]
 * @param {any} [num]
 * @param {number} [ri]
 * @returns {AreaMorph}
 */
export function areaMorph(from, to, interp, num, ri) {
  if (from && from.startsWith('M 0 0 ')) {
    from = /^M \S+ \S+/.exec(to) + from.slice(5)
  }
  return { from, to, interp, num, ri }
}

/**
 * The x each subpath of an area spans, however it closes (a tweened path
 * adds a point back at its start). A lone point between nulls is a bare M
 * that fills nothing, so it spans nothing.
 * @param {string} d
 */
function spans(d) {
  const out = []
  for (const b of d.split('M').slice(1)) {
    if (!/[A-Z]/i.test(b)) continue
    const xs = parsePath('M' + b).flatMap(([c, ...v]) =>
      c === 'V' ? [] : v.filter((_, k) => !(k % 2)),
    )
    out.push(extent(xs))
  }
  return out
}

/**
 * The lowest and highest of `xs`, [Infinity, -Infinity] when empty. A loop,
 * not Math.min(...xs): one argument per point throws "Maximum call stack
 * size exceeded" past about 120k points.
 * @param {number[]} xs
 */
function extent(xs) {
  let lo = Infinity
  let hi = -Infinity
  for (const x of xs) {
    if (x < lo) lo = x
    if (x > hi) hi = x
  }
  return [lo, hi]
}

/**
 * Whether area `b` spans only x that area `a` covers: evenodd would fill the
 * rest of `b` (a null gap, a shorter series).
 * @param {string} a
 * @param {string} b
 */
export function fits(a, b) {
  const o = spans(a)
  return spans(b).every(([b0, b1]) =>
    o.some(([o0, o1]) => b0 > o0 - 0.5 && b1 < o1 + 0.5),
  )
}

/**
 * Area `b` held inside the x that area `a` spans: points past its ends move
 * onto them, so evenodd never fills `b` beyond `a`. `b` as it is when it
 * already fits.
 * @param {string} a
 * @param {string} b
 */
export function within(a, b) {
  const o = spans(a).flat()
  if (!o.length || fits(a, b)) return b
  const [lo, hi] = extent(o)
  return parsePath(b)
    .map(([c, ...v]) =>
      [
        c,
        ...v.map((n, k) =>
          c === 'V' || k % 2 ? n : Math.min(Math.max(n, lo), hi),
        ),
      ].join(' '),
    )
    .join(' ')
}

/**
 * A path with every point moved onto the baseline `y`: the same commands,
 * so a morph between the two only lowers or raises it.
 * @param {string} d
 * @param {number} y
 */
export const flatArea = (d, y) =>
  parsePath(d)
    .map(([c, ...v]) =>
      [c, ...v.map((n, k) => (c === 'V' || k % 2 ? y : n))].join(' '),
    )
    .join(' ')

/**
 * The band fill of `own` over `below`: both areas as one path, or null where
 * the area below reaches an x this one does not cover (a null gap, a shorter
 * series), since evenodd would fill the area below there; that fill stays
 * plain. The morph engine pairs subpaths in order and pads within each, so
 * the two parts morph independently while every part has as many subpaths
 * at both ends; otherwise each part is padded on its own here, as the engine
 * would pad that area alone.
 *
 * `lands` false lands on its own area alone: the area below only morphs
 * away under it (a fill that stops being a band, or a series below that
 * hides). `check` false skips the span test, for an area below that is
 * already flattened onto the baseline.
 * @param {AreaMorph} own
 * @param {AreaMorph} below
 * @param {boolean} [lands]
 * @param {boolean} [check]
 */
export function areaBand(own, below, lands = true, check = true) {
  if (check && !fits(own.to, below.to)) return null
  const parts = [own, below]
  const tgt = (/** @type {AreaMorph} */ p) => p.interp || p.to
  const ends = parts.map((p) => [blocks(p.from), blocks(tgt(p))])
  let from = own.from + ' ' + below.from
  let interp =
    own.interp || below.interp || !lands
      ? tgt(own) + ' ' + tgt(below)
      : undefined
  if (ends.some(([f, t]) => f !== t)) {
    // The engine's own padding, read off its tween at both ends.
    const s = parts.map((p) => morphPaths(p.from, tgt(p)))
    from = s.map((f) => f(0)).join(' ')
    interp = s.map((f) => f(1)).join(' ')
  }
  const rest = blocks(own.to)
  return {
    from,
    to: lands ? own.to + ' ' + below.to : own.to,
    interp,
    num: own.num && below.num && { ...own.num, below: below.num },
    // Own subpaths while it morphs, at rest, all subpaths at rest, and the
    // series whose area it cuts out.
    mark: `${Math.max(...ends[0])} ${rest} ${lands ? rest + blocks(below.to) : rest} ${below.ri}`,
  }
}

/**
 * @param {any} el the band's element
 * @param {{ mark: string }} band
 */
export function markBand(el, band) {
  el.attr({ [BAND]: band.mark, 'fill-rule': 'evenodd' })
}

/**
 * A captured fill split into its own area, the area below it that it cut
 * out, and that area's series: the next render morphs from this series'
 * shape alone. Anything else comes back whole.
 * @param {any} node
 * @param {string} d
 * @returns {[string, string?, number?]}
 */
export function splitBand(node, d) {
  const mark = d && node.getAttribute(BAND)
  if (!mark) return [d]
  const [morph, rest, all, ri] = mark.split(' ').map(Number)
  const n = blocks(d) === all ? rest : morph
  const s = d.split('M')
  return s.length > n + 1
    ? [
        s
          .slice(0, n + 1)
          .join('M')
          .trimEnd(),
        'M' + s.slice(n + 1).join('M'),
        ri,
      ]
    : [d]
}

/**
 * A captured fill's own area (see splitBand).
 * @param {any} node
 * @param {string} d
 */
export const ownArea = (node, d) => splitBand(node, d)[0]

/**
 * The area below a stacked band this series drew last render, as `cut`, and
 * that area's series as `below` (see Series' capture); undefined when its
 * fill was a plain area.
 * @param {any} w
 * @param {number} ri
 * @returns {{ cut: string, below: number } | undefined}
 */
export function prevCut(w, ri) {
  for (const gpp of prevRecords(w, ri)) {
    const p = gpp.type === 'area' && gpp.paths[0]
    if (p && p.cut) return p
  }
}

/**
 * Whether this series drew an area last render.
 * @param {any} w
 * @param {number} ri
 */
export const hadArea = (w, ri) =>
  prevRecords(w, ri).some((gpp) => gpp.type === 'area' && gpp.paths.length)
