import { describe, it, expect } from 'vitest'
import { spline, svgPath, tangents } from '../../src/libs/monotone-cubic.js'
import { createChartWithOptions } from './utils/utils.js'

/**
 * #5480: two monotoneCubic defects.
 *
 * 1. Gaps with an array `stroke.curve`. Line.js compared the whole option to
 *    'monotoneCubic', which an array never equals, so an empty point kept its
 *    y while its x was null. The spline then wrote `null` into the path and
 *    the browser stopped drawing at the first gap.
 * 2. Unevenly spaced x. A point's handle was sized from both neighbours and
 *    used on both sides, so after a long interval it reached past the start
 *    of a short one and the curve ran backwards in x.
 */

const H = 3600000
const t0 = Date.UTC(2026, 11, 1)
const gaps = [20, 21, 21.5, 21, null, null, 19.5, 19, 20, 20.5].map((y, i) => [
  t0 + i * H,
  y,
])
const uneven = [
  [0, 19],
  [3, 20.8],
  [8, 21],
  [8.1, 19.2],
  [14, 18.6],
  [14.3, 21.8],
  [24, 19.6],
].map(([h, y]) => [t0 + h * H, y])

/**
 * Expand a path `d` into absolute cubic segments [p0, c1, c2, p3]. Handles
 * the commands Line.js emits around a spline: M, L, C, S, Z.
 * @param {string} d
 */
function cubicSegments(d) {
  const segs = []
  const re = /([MLCSZ])([^MLCSZ]*)/gi
  let cur = [0, 0]
  let start = [0, 0]
  /** @type {number[] | null} */
  let lastC2 = null
  let m
  while ((m = re.exec(d))) {
    const cmd = m[1].toUpperCase()
    const n = (
      m[2].match(/[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/gi) || []
    ).map(Number)
    if (cmd === 'M') {
      cur = start = [n[0], n[1]]
      lastC2 = null
    } else if (cmd === 'L') {
      cur = [n[0], n[1]]
      lastC2 = null
    } else if (cmd === 'Z') {
      cur = start
      lastC2 = null
    } else if (cmd === 'C') {
      for (let k = 0; k + 5 < n.length; k += 6) {
        const seg = [
          cur,
          [n[k], n[k + 1]],
          [n[k + 2], n[k + 3]],
          [n[k + 4], n[k + 5]],
        ]
        segs.push(seg)
        lastC2 = seg[2]
        cur = seg[3]
      }
    } else if (cmd === 'S') {
      for (let k = 0; k + 3 < n.length; k += 4) {
        const c1 = lastC2
          ? [2 * cur[0] - lastC2[0], 2 * cur[1] - lastC2[1]]
          : cur
        const seg = [cur, c1, [n[k], n[k + 1]], [n[k + 2], n[k + 3]]]
        segs.push(seg)
        lastC2 = seg[2]
        cur = seg[3]
      }
    }
  }
  return segs
}

/**
 * The segments whose control points leave the x range of their two end
 * points: there the curve runs backwards in x.
 * @param {number[][][]} segs
 */
function runsBackwards(segs, eps = 1e-6) {
  return segs.filter(([p0, c1, c2, p3]) => {
    const [x0, x1] = [Math.min(p0[0], p3[0]), Math.max(p0[0], p3[0])]
    return [c1, c2].some(([x]) => x < x0 - eps || x > x1 + eps)
  })
}

/**
 * The y of a run of cubic segments at x (segments must not run backwards).
 * @param {number[][][]} segs
 * @param {number} x
 */
function yAt(segs, x) {
  const seg = segs.find(
    ([p0, , , p3]) =>
      x >= Math.min(p0[0], p3[0]) && x <= Math.max(p0[0], p3[0]),
  )
  if (!seg) return null
  const at = (/** @type {number} */ t, /** @type {number} */ k) =>
    (1 - t) ** 3 * seg[0][k] +
    3 * (1 - t) ** 2 * t * seg[1][k] +
    3 * (1 - t) * t ** 2 * seg[2][k] +
    t ** 3 * seg[3][k]
  const up = seg[3][0] >= seg[0][0]
  let [lo, hi] = [0, 1]
  for (let k = 0; k < 50; k++) {
    const mid = (lo + hi) / 2
    if (at(mid, 0) < x === up) lo = mid
    else hi = mid
  }
  return at((lo + hi) / 2, 1)
}

/**
 * The segments whose control points leave the box of their two end points.
 * Inside that box x can't go backwards and y can't pass either end point.
 * @param {number[][][]} segs
 */
function outOfBox(segs, eps = 1e-6) {
  return segs.filter(([p0, c1, c2, p3]) => {
    const [x0, x1] = [Math.min(p0[0], p3[0]), Math.max(p0[0], p3[0])]
    const [y0, y1] = [Math.min(p0[1], p3[1]), Math.max(p0[1], p3[1])]
    return [c1, c2].some(
      ([x, y]) => x < x0 - eps || x > x1 + eps || y < y0 - eps || y > y1 + eps,
    )
  })
}

/** svgPath() of spline.points(), with the M the callers prepend. */
const splineD = (/** @type {number[][]} */ pts) =>
  `M${pts[0][0]},${pts[0][1]}` + svgPath(spline.points(pts))

/** Deterministic PRNG (mulberry32) so a failure always reproduces. */
function rng(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

describe('Issue 5480: spline geometry', () => {
  it('reporter data: no segment runs backwards in x', () => {
    const pts = uneven.map(([x, y]) => [(x - t0) / H, y])
    expect(runsBackwards(cubicSegments(splineD(pts)))).toEqual([])
  })

  it('random uneven x: no segment runs backwards; monotone data stays monotone', () => {
    const r = rng(5480)
    for (let run = 0; run < 300; run++) {
      const pts = []
      const mono = []
      let x = 0
      let y = 0
      const len = 3 + Math.floor(r() * 25)
      for (let k = 0; k < len; k++) {
        // mix of tiny and huge steps, the case that went backwards
        x += r() < 0.3 ? r() * 0.05 + 1e-4 : r() * 50
        pts.push([x, r() * 400])
        mono.push([x, (y += r() < 0.2 ? 0 : r() * 30)])
      }
      // decreasing x too, as fed for the upper edge of a range area
      for (const p of [pts, pts.slice().reverse()]) {
        expect(runsBackwards(cubicSegments(splineD(p)))).toEqual([])
      }
      for (const p of [mono, mono.slice().reverse()]) {
        expect(outOfBox(cubicSegments(splineD(p)))).toEqual([])
      }
    }
  })

  it('evenly spaced points draw exactly the pre-fix curve', () => {
    // the pre-fix spline: each handle is the point's tangent, both sides
    const r = rng(42)
    for (let run = 0; run < 50; run++) {
      const pts = Array.from({ length: 3 + run }, (_, k) => [
        17 + k * 23.7,
        r() * 300,
      ])
      const t = tangents(pts)
      const out = spline.points(pts)
      expect(out[1]).toEqual([
        pts[0][0] + t[0][0],
        pts[0][1] + t[0][1],
        pts[1][0] - t[1][0],
        pts[1][1] - t[1][1],
        pts[1][0],
        pts[1][1],
      ])
      for (let k = 2; k < pts.length; k++) {
        expect(out[k]).toEqual([
          pts[k][0] - t[k][0],
          pts[k][1] - t[k][1],
          pts[k][0],
          pts[k][1],
        ])
      }
    }
  })

  it('evenly spaced points keep the S chain: the cap never applies', () => {
    const pts = Array.from({ length: 12 }, (_, k) => [
      k * 25,
      50 + 40 * Math.sin(k),
    ])
    const out = spline.points(pts)
    expect(out[1]).toHaveLength(6)
    for (let k = 2; k < out.length; k++) expect(out[k]).toHaveLength(4)
  })

  it('rounding error in pixel spacing does not turn an S into a C', () => {
    // A flat tangent between two equal intervals sits exactly on the cap.
    // Axis mappings put "evenly spaced" points ulps apart, which must not
    // count as uneven (a collapsed violin body is exactly this row).
    for (const ratio of [1.37, 0.0731, 0.29, 7.1]) {
      const px = (/** @type {number} */ v) => 400 - ((v + 0.5) / ratio) * 10
      const flat = Array.from({ length: 11 }, (_, k) => [px(k), 300]).reverse()
      const out = spline.points(flat)
      for (let k = 2; k < out.length; k++) expect(out[k]).toHaveLength(4)
    }
  })

  it('a shortened handle is written as C with its own first control point', () => {
    const pts = uneven.map(([x, y]) => [(x - t0) / H, y])
    const out = spline.points(pts)
    // the segment 8.1 -> 14 follows a 0.1 interval: point 3's handles differ
    expect(out[4]).toHaveLength(6)
    expect(out[4][0]).toBeGreaterThan(8.1)
    expect(out[4][0]).toBeLessThanOrEqual(8.1 + 5.9 / 3 + 1e-9)
  })

  it('slicing after a C keeps that segment intact', () => {
    const pts = uneven.map(([x, y]) => [(x - t0) / H, y])
    const all = spline.points(pts)
    const tail = spline.slice(all, 3, 7)
    expect(tail[0]).toEqual([8.1, 19.2])
    expect(tail[1]).toEqual(all[4])
    expect(runsBackwards(cubicSegments(`M8.1,19.2` + svgPath(tail)))).toEqual(
      [],
    )
  })
})

/**
 * @param {any} opts
 * @param {string} [name]
 */
function pathDs(opts, name = 'A') {
  createChartWithOptions({
    chart: {
      type: opts.type ?? 'line',
      width: 400,
      height: 250,
      animations: { enabled: false },
    },
    series: opts.series,
    stroke: { curve: opts.curve },
    xaxis: { type: 'datetime' },
  })
  const cls =
    opts.type === 'rangeArea'
      ? 'apexcharts-rangeArea'
      : opts.type === 'area'
        ? 'apexcharts-area'
        : 'apexcharts-line'
  return [
    ...document.querySelectorAll(
      `.apexcharts-series[seriesName="${name}"] path.${cls}`,
    ),
  ].map((p) => p.getAttribute('d') || '')
}

const clean = (/** @type {string} */ d) =>
  /C/.test(d) && !/null|NaN|undefined/.test(d)

describe('Issue 5480: stroke.curve as an array', () => {
  for (const type of ['line', 'area']) {
    it(`${type}: ['monotoneCubic'] with gaps draws what the string does`, () => {
      const series = [{ name: 'A', data: gaps }]
      const str = pathDs({ type, series, curve: 'monotoneCubic' })
      const arr = pathDs({ type, series, curve: ['monotoneCubic'] })
      expect(arr.length).toBeGreaterThan(0)
      arr.forEach((d) => expect(clean(d)).toBe(true))
      expect(arr).toEqual(str)
    })

    it(`${type}: a leading null with ['monotoneCubic'] draws what the string does`, () => {
      const series = [{ name: 'A', data: [[t0 - H, null], ...gaps] }]
      const str = pathDs({ type, series, curve: 'monotoneCubic' })
      const arr = pathDs({ type, series, curve: ['monotoneCubic'] })
      arr.forEach((d) => expect(clean(d)).toBe(true))
      expect(arr).toEqual(str)
    })
  }

  it('mixed array: each series uses its own curve', () => {
    const series = [
      { name: 'S', data: gaps.map(([x, y]) => [x, y === null ? null : y - 3]) },
      { name: 'A', data: gaps },
    ]
    const mixed = pathDs({ series, curve: ['straight', 'monotoneCubic'] }, 'A')
    // same two series, same scale: A's path must match the string option's
    const str = pathDs({ series, curve: 'monotoneCubic' }, 'A')
    mixed.forEach((d) => expect(clean(d)).toBe(true))
    expect(mixed).toEqual(str)
    const straight = pathDs(
      { series, curve: ['straight', 'monotoneCubic'] },
      'S',
    )
    straight.forEach((d) => expect(/C|S|null|NaN/.test(d)).toBe(false))
  })

  it("['smooth'] with gaps matches 'smooth', down to the gap's y values", () => {
    // The smooth path never reads the empty point's y, so compare the y
    // values too: with the array they kept the empty point's y, not null.
    const run = (/** @type {any} */ curve) => {
      const c = createChartWithOptions({
        chart: {
          type: 'area',
          width: 400,
          height: 250,
          animations: { enabled: false },
        },
        series: [{ name: 'A', data: gaps }],
        stroke: { curve },
        xaxis: { type: 'datetime' },
      })
      const d = document
        .querySelector('path.apexcharts-area')
        ?.getAttribute('d')
      return { d, yv: c.w.globals.seriesYvalues[0] }
    }
    const str = run('smooth')
    const arr = run(['smooth'])
    expect(arr.d).toEqual(str.d)
    expect(str.yv[4]).toBeNull()
    expect(arr.yv).toEqual(str.yv)
  })

  it("rangeArea: ['monotoneCubic'] with gaps draws what the string does", () => {
    const data = gaps.map(([x, y]) => ({
      x,
      y: y === null ? null : [y - 1, y + 1],
    }))
    const series = [{ name: 'A', data }]
    const str = pathDs({ type: 'rangeArea', series, curve: 'monotoneCubic' })
    const arr = pathDs({ type: 'rangeArea', series, curve: ['monotoneCubic'] })
    expect(arr.length).toBeGreaterThan(0)
    arr.forEach((d) => expect(/null|NaN|undefined/.test(d)).toBe(false))
    expect(arr).toEqual(str)
  })
})

describe('Issue 5480: stacked layers', () => {
  it('evenly spaced stacked areas do not cross more than before the fix', () => {
    // A peaks at d while B's stack top keeps rising through it. A flat
    // tangent at A's peak (Fritsch-Carlson) pulled B's top ~20px under A's;
    // the averaged tangent leaves a ~2px crossing, as it always had.
    createChartWithOptions({
      chart: {
        type: 'area',
        stacked: true,
        width: 600,
        height: 400,
        animations: { enabled: false },
      },
      series: [
        { name: 'A', data: [11, 4, 0, 19, 14] },
        { name: 'B', data: [0.5, 5, 0.35, 0.55, 8] },
      ],
      xaxis: { categories: ['a', 'b', 'c', 'd', 'e'] },
      stroke: { curve: 'monotoneCubic' },
      dataLabels: { enabled: false },
    })
    const top = (/** @type {string} */ name) =>
      cubicSegments(
        document
          .querySelector(
            `.apexcharts-series[seriesName="${name}"] path.apexcharts-area`,
          )
          ?.getAttribute('d') || '',
      )
    const [a, b] = [top('A'), top('B')]
    expect(a.length).toBe(4)
    let depth = 0
    for (let x = a[0][0][0]; x <= a[3][3][0]; x += 0.5) {
      const ya = yAt(a, x)
      const yb = yAt(b, x)
      if (ya !== null && yb !== null) depth = Math.max(depth, yb - ya)
    }
    expect(depth).toBeLessThan(3)
  })
})

describe('Issue 5480: uneven x in a chart', () => {
  for (const type of ['line', 'area']) {
    it(`${type}: the reporter's chart never runs backwards in x`, () => {
      const [d] = pathDs({
        type,
        series: [{ name: 'A', data: uneven }],
        curve: 'monotoneCubic',
      })
      const segs = cubicSegments(d)
      expect(segs.length).toBeGreaterThanOrEqual(uneven.length - 1)
      expect(runsBackwards(segs, 0.01)).toEqual([])
    })
  }
})
