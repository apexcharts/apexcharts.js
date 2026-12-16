import { createChartWithOptions } from './utils/utils.js'
import ApexCharts from '../../src/entries/standard.js'
import { parsePath } from '../../src/svg/PathMorphing.js'
import {
  fits,
  ownArea,
  splitBand,
  shape,
  within,
} from '../../src/charts/common/line/AreaBand.js'

// A stacked area fills only the band between its line and the line below it
// (#5466): its fill is its own area plus the area of the series below, both
// closed on the baseline, under fill-rule evenodd. These read the fills as
// the browser paints them (an evenodd point test), so they hold whatever the
// path strings look like.

const A = [20, 22, 21, 23, 20]
const B = [20, 19, 22, 20, 21]
const C = [50, 55, 52, 56, 54]

function stackedArea({ curve = 'straight', series, collapsed, extra } = {}) {
  const chart = createChartWithOptions({
    chart: { type: 'area', stacked: true, width: 600, height: 300 },
    stroke: { curve, width: 1 },
    dataLabels: { enabled: false },
    series: series || [
      { name: 'A', data: A },
      { name: 'B', data: B },
    ],
    xaxis: { categories: ['a', 'b', 'c', 'd', 'e'] },
    ...(extra || {}),
  })
  if (collapsed) chart.hideSeries(collapsed)
  return chart
}

// An area series draws its fill and its stroke as two path.apexcharts-area:
// the fill is the one with a paint.
function seriesPaths(chart, name) {
  return [
    ...chart.el.querySelectorAll(
      `.apexcharts-area-series .apexcharts-series[seriesName="${name}"] path.apexcharts-area`,
    ),
  ]
}
const areaEl = (chart, name) =>
  seriesPaths(chart, name).find((p) => p.getAttribute('fill') !== 'none')
const lineEl = (chart, name) =>
  seriesPaths(chart, name).find((p) => p.getAttribute('fill') === 'none')

/** Subpaths of a d string, as given. */
const subpaths = (d) => d.split(/(?=M)/).map((s) => s.trim())

/** The path's subpaths as polygons, curves sampled. */
function polygons(d) {
  const polys = []
  let cur = null
  let pos = [0, 0]
  for (const c of parsePath(d)) {
    if (c[0] === 'M') {
      cur = [[c[1], c[2]]]
      polys.push(cur)
      pos = [c[1], c[2]]
    } else if (c[0] === 'L') {
      pos = [c[1], c[2]]
      cur.push(pos)
    } else if (c[0] === 'C') {
      const [x0, y0] = pos
      for (let k = 1; k <= 16; k++) {
        const t = k / 16
        const u = 1 - t
        cur.push([
          u * u * u * x0 +
            3 * u * u * t * c[1] +
            3 * u * t * t * c[3] +
            t * t * t * c[5],
          u * u * u * y0 +
            3 * u * u * t * c[2] +
            3 * u * t * t * c[4] +
            t * t * t * c[6],
        ])
      }
      pos = [c[5], c[6]]
    }
  }
  return polys
}

/** Whether a path fills a point, by its fill rule. */
function fills(el, x, y) {
  const evenodd = el.getAttribute('fill-rule') === 'evenodd'
  let winding = 0
  for (const poly of polygons(el.getAttribute('d'))) {
    for (let k = 0; k < poly.length; k++) {
      const [x1, y1] = poly[k]
      const [x2, y2] = poly[(k + 1) % poly.length]
      if (y1 <= y !== y2 <= y) {
        const xc = x1 + ((y - y1) * (x2 - x1)) / (y2 - y1)
        if (xc > x) winding += y2 > y1 ? 1 : -1
      }
    }
  }
  return evenodd ? winding % 2 !== 0 : winding !== 0
}

/** A line's y at x, read off its drawn vertices (straight curve). */
function lineY(el, x) {
  const v = polygons(el.getAttribute('d'))[0]
  for (let k = 0; k + 1 < v.length; k++) {
    const [x1, y1] = v[k]
    const [x2, y2] = v[k + 1]
    if (x >= x1 && x <= x2) return y1 + ((x - x1) * (y2 - y1)) / (x2 - x1)
  }
  return null
}

/** Points a few px inside each band edge, across the plot. */
function* columns(chart, step = 23) {
  for (let x = 3; x < chart.w.layout.gridWidth - 3; x += step) yield x
}

describe('stacked area fill', () => {
  it('fills the band between the line below and its own line', () => {
    const chart = stackedArea()
    const bottom = chart.w.layout.gridHeight
    const fillA = areaEl(chart, 'A')
    const fillB = areaEl(chart, 'B')
    for (const x of columns(chart)) {
      const yA = lineY(lineEl(chart, 'A'), x)
      const yB = lineY(lineEl(chart, 'B'), x)
      // Between the two lines: B only. Under A: A only. Above B: neither.
      expect(fills(fillB, x, (yA + yB) / 2)).toBe(true)
      expect(fills(fillA, x, (yA + yB) / 2)).toBe(false)
      expect(fills(fillB, x, (yA + bottom) / 2)).toBe(false)
      expect(fills(fillA, x, (yA + bottom) / 2)).toBe(true)
      expect(fills(fillB, x, yB - 3)).toBe(false)
    }
  })

  it.each(['smooth', 'monotoneCubic', 'stepline'])(
    'fills the band on the curve below (%s)',
    (curve) => {
      const chart = stackedArea({ curve })
      const fillB = areaEl(chart, 'B')
      const bottom = chart.w.layout.gridHeight
      expect(fillB.getAttribute('d')).not.toMatch(/NaN/)
      // The band's lower edge is A's own fill, whatever its curve: a point
      // under it is never B's.
      for (const x of columns(chart, 11)) {
        for (let y = 2; y < bottom; y += 3) {
          if (fills(areaEl(chart, 'A'), x, y)) {
            expect(fills(fillB, x, y)).toBe(false)
          }
        }
      }
    },
  )

  it('draws the area below as a second subpath, closed on the baseline', () => {
    const chart = stackedArea()
    const fillA = areaEl(chart, 'A')
    const fillB = areaEl(chart, 'B')
    const d = fillB.getAttribute('d')
    expect(fillB.getAttribute('fill-rule')).toBe('evenodd')
    expect(subpaths(d)).toHaveLength(2)
    // The second subpath is A's own fill, as A draws it.
    expect(subpaths(d)[1]).toBe(fillA.getAttribute('d'))
  })

  it('keeps the bottom series a plain area, as an unstacked one', () => {
    const yaxis = { min: 0, max: 60 }
    const stacked = stackedArea({ extra: { yaxis } })
    const plain = createChartWithOptions({
      chart: { type: 'area', width: 600, height: 300 },
      stroke: { curve: 'straight', width: 1 },
      dataLabels: { enabled: false },
      series: [{ name: 'A', data: A }],
      xaxis: { categories: ['a', 'b', 'c', 'd', 'e'] },
      yaxis,
    })
    const bottom = areaEl(stacked, 'A')
    const alone = areaEl(plain, 'A')
    expect(bottom.getAttribute('d')).toBe(alone.getAttribute('d'))
    for (const el of [bottom, alone]) {
      expect(el.hasAttribute('fill-rule')).toBe(false)
      expect(el.hasAttribute('data:band')).toBe(false)
      expect(subpaths(el.getAttribute('d'))).toHaveLength(1)
    }
  })

  it('leaves an unstacked chart plain', () => {
    const chart = createChartWithOptions({
      chart: { type: 'area', width: 600, height: 300 },
      dataLabels: { enabled: false },
      series: [
        { name: 'A', data: A },
        { name: 'B', data: B },
      ],
    })
    for (const name of ['A', 'B']) {
      expect(areaEl(chart, name).hasAttribute('fill-rule')).toBe(false)
      expect(subpaths(areaEl(chart, name).getAttribute('d'))).toHaveLength(1)
    }
  })

  it('closes each layer on the one directly below it', () => {
    const chart = stackedArea({
      series: [
        { name: 'A', data: A },
        { name: 'B', data: B },
        { name: 'C', data: C },
      ],
    })
    const fillC = areaEl(chart, 'C')
    expect(subpaths(fillC.getAttribute('d'))[1]).toBe(
      subpaths(areaEl(chart, 'B').getAttribute('d'))[0],
    )
    // Every point under the top line is filled by exactly one layer.
    const fillsAll = ['A', 'B', 'C'].map((n) => areaEl(chart, n))
    const bottom = chart.w.layout.gridHeight
    for (const x of columns(chart)) {
      const top = lineY(lineEl(chart, 'C'), x)
      for (let y = top + 2; y < bottom - 1; y += 4) {
        const near = ['A', 'B'].some(
          (n) => Math.abs(lineY(lineEl(chart, n), x) - y) < 1,
        )
        if (near) continue
        expect(fillsAll.filter((f) => fills(f, x, y))).toHaveLength(1)
      }
    }
  })

  it('closes each layer on the one below it in its own series group', () => {
    // Interleaved, so the series drawn just before is in the other group.
    const chart = stackedArea({
      series: [
        { name: 'A', group: 'g1', data: A },
        { name: 'C', group: 'g2', data: C },
        { name: 'B', group: 'g1', data: B },
        { name: 'D', group: 'g2', data: A },
      ],
    })
    // Each group's first area stacks from the axis, plain.
    for (const name of ['A', 'C']) {
      const el = areaEl(chart, name)
      expect(el.hasAttribute('fill-rule')).toBe(false)
      expect(subpaths(el.getAttribute('d'))).toHaveLength(1)
    }
    for (const [name, below] of [
      ['B', 'A'],
      ['D', 'C'],
    ]) {
      const d = areaEl(chart, name).getAttribute('d')
      expect(subpaths(d)).toHaveLength(2)
      expect(subpaths(d)[1]).toBe(areaEl(chart, below).getAttribute('d'))
    }
  })

  it('starts the entrance from a band of the same shape', async () => {
    document.body.innerHTML = '<div id="chart" />'
    const chart = new ApexCharts(document.querySelector('#chart'), {
      chart: { type: 'area', stacked: true, width: 600, height: 300 },
      stroke: { curve: 'straight', width: 1 },
      dataLabels: { enabled: false },
      series: [
        { name: 'A', data: A },
        { name: 'B', data: B },
      ],
      xaxis: { categories: ['a', 'b', 'c', 'd', 'e'] },
    })
    await chart.render()
    const area = areaEl(chart, 'B')
    const from = subpaths(area.getAttribute('pathFrom'))
    const to = subpaths(area.getAttribute('pathTo'))
    expect(from).toHaveLength(2)
    from.forEach((s, k) =>
      expect(parsePath(s).map((c) => c[0])).toEqual(
        parsePath(to[k]).map((c) => c[0]),
      ),
    )
    chart.destroy()
  })

  it('morphs an update from its own area alone', async () => {
    document.body.innerHTML = '<div id="chart" />'
    const chart = new ApexCharts(document.querySelector('#chart'), {
      chart: { type: 'area', stacked: true, width: 600, height: 300 },
      stroke: { curve: 'straight', width: 1 },
      dataLabels: { enabled: false },
      series: [
        { name: 'A', data: A },
        { name: 'B', data: B },
      ],
      xaxis: { categories: ['a', 'b', 'c', 'd', 'e'] },
    })
    await chart.render()
    const before = areaEl(chart, 'B')
    const own = subpaths(before.getAttribute('pathTo'))[0]
    await chart.updateSeries([
      { name: 'A', data: B },
      { name: 'B', data: A },
    ])
    const from = subpaths(areaEl(chart, 'B').getAttribute('pathFrom'))
    // The captured band gave back B's area only, not A's under it as well.
    expect(from).toHaveLength(2)
    expect(from[0]).toBe(own)
    chart.destroy()
  })

  it('fills down to the baseline where the series below has a null', () => {
    const chart = stackedArea({
      series: [
        { name: 'A', data: [20, 22, null, 23, 20] },
        { name: 'B', data: B },
      ],
    })
    const fillA = areaEl(chart, 'A')
    const fillB = areaEl(chart, 'B')
    expect(fillB.getAttribute('d')).not.toMatch(/NaN/)
    expect(fillB.getAttribute('fill-rule')).toBe('evenodd')
    // A's two segments under B's one.
    expect(subpaths(fillB.getAttribute('d'))).toHaveLength(3)
    const bottom = chart.w.layout.gridHeight
    for (const x of columns(chart, 7)) {
      const yB = lineY(lineEl(chart, 'B'), x)
      for (let y = yB + 2; y < bottom - 1; y += 3) {
        const n = [fillA, fillB].filter((f) => fills(f, x, y)).length
        const nearA = subpaths(lineEl(chart, 'A').getAttribute('d')).some(
          (s) => {
            const v = polygons(s)[0]
            return v.some(
              ([vx, vy]) => Math.abs(vx - x) < 2 && Math.abs(vy - y) < 2,
            )
          },
        )
        if (!nearA) expect(n).toBe(1)
      }
    }
  })

  it('bands over a lone first point in the series below', () => {
    // A's first point stands alone between nulls: a bare M that fills
    // nothing, so it must not turn the band above off.
    const chart = stackedArea({
      series: [
        { name: 'A', data: [12, null, 9, 22, 15] },
        { name: 'B', data: B },
        { name: 'C', data: C },
      ],
    })
    const fillA = areaEl(chart, 'A')
    expect(subpaths(fillA.getAttribute('d'))[0]).not.toMatch(/[LCz]/)
    for (const name of ['B', 'C']) {
      expect(areaEl(chart, name).getAttribute('fill-rule')).toBe('evenodd')
    }
    // Every point under the top line is painted once.
    const fillsAll = ['A', 'B', 'C'].map((n) => areaEl(chart, n))
    const bottom = chart.w.layout.gridHeight
    for (const x of columns(chart, 7)) {
      const yC = lineY(lineEl(chart, 'C'), x)
      for (let y = yC + 2; y < bottom - 1; y += 3) {
        const near = ['A', 'B'].some((n) =>
          subpaths(lineEl(chart, n).getAttribute('d')).some((sp) =>
            polygons(sp)[0].some(
              ([vx, vy]) => Math.abs(vx - x) < 3 && Math.abs(vy - y) < 3,
            ),
          ),
        )
        if (near) continue
        expect(fillsAll.filter((f) => fills(f, x, y)).length).toBe(1)
      }
    }
    chart.destroy()
  })

  it('keeps a fill split by its own null plain', () => {
    // Evenodd would fill the area below across the gap: no band there.
    const chart = stackedArea({
      series: [
        { name: 'A', data: A },
        { name: 'B', data: [20, 19, null, 20, 21] },
      ],
    })
    const fillB = areaEl(chart, 'B')
    expect(fillB.getAttribute('d')).not.toMatch(/NaN/)
    expect(fillB.hasAttribute('fill-rule')).toBe(false)
    expect(subpaths(fillB.getAttribute('d'))).toHaveLength(2)
  })

  it('closes on the visible series below when the middle one is hidden', () => {
    const chart = stackedArea({
      series: [
        { name: 'A', data: A },
        { name: 'B', data: B },
        { name: 'C', data: C },
      ],
      collapsed: 'B',
    })
    const fillC = areaEl(chart, 'C')
    expect(fillC.getAttribute('d')).not.toMatch(/NaN/)
    const bottom = chart.w.layout.gridHeight
    for (const x of columns(chart)) {
      const yA = lineY(lineEl(chart, 'A'), x)
      const yC = lineY(lineEl(chart, 'C'), x)
      expect(fills(fillC, x, (yA + yC) / 2)).toBe(true)
      expect(fills(fillC, x, (yA + bottom) / 2)).toBe(false)
    }
  })

  // B's collapsed area lies on A's points in B's own curve: with another
  // curve, C cuts out A's area itself, so its edge follows A's line.
  it('closes on the visible series below in its own curve', () => {
    const chart = stackedArea({
      curve: ['straight', 'smooth', 'straight'],
      series: [
        { name: 'A', data: A },
        { name: 'B', data: B },
        { name: 'C', data: C },
      ],
      collapsed: 'B',
    })
    const fillC = areaEl(chart, 'C')
    expect(fillC.getAttribute('data:band').split(' ')[3]).toBe('0')
    for (const x of columns(chart, 7)) {
      const yA = lineY(lineEl(chart, 'A'), x)
      expect(fills(fillC, x, yA - 1.5)).toBe(true)
      expect(fills(fillC, x, yA + 1.5)).toBe(false)
    }
  })

  // Closed on the plot bottom, a negative fill already covers the band
  // below it, so it stays a plain area.
  it('keeps fills closed on the plot bottom plain over a negative stack', () => {
    const chart = stackedArea({
      series: [
        { name: 'A', data: A.map((v) => -v) },
        { name: 'B', data: B.map((v) => -v) },
      ],
      extra: { plotOptions: { area: { fillTo: 'end' } } },
    })
    const fillB = areaEl(chart, 'B')
    expect(fillB.hasAttribute('fill-rule')).toBe(false)
    expect(subpaths(fillB.getAttribute('d'))).toHaveLength(1)
  })

  // A tweened path closes with a point back at its start: the x it spans
  // still ends where its curve does.
  it('holds the area below inside the fill, however a path closes', () => {
    const own = 'M 0 10 L 50 8 L 50 20 L 0 20 L 0 10z'
    const long = 'M 0 15 L 50 14 L 80 12 L 80 20 L 0 20 L 0 15z'
    expect(fits(own, long)).toBe(false)
    expect(fits(own, own)).toBe(true)
    const held = within(own, long)
    expect(shape(held)).toBe(shape(long))
    expect(Math.max(...parsePath(held).flatMap(([, x]) => x ?? []))).toBe(50)
    expect(within(own, own)).toBe(own)
  })

  // With every series under it hidden, the bottom shown series has no area
  // to cut out: it is a plain area, not a band over A's flat collapsed one.
  for (const animate of [false, true]) {
    it(`keeps the bottom shown series plain when the one under it hides (animations ${animate ? 'on' : 'off'})`, async () => {
      document.body.innerHTML = '<div id="chart" />'
      const chart = new ApexCharts(document.querySelector('#chart'), {
        chart: {
          type: 'area',
          stacked: true,
          width: 600,
          height: 300,
          animations: { enabled: animate },
        },
        stroke: { curve: 'straight', width: 1 },
        dataLabels: { enabled: false },
        series: [
          { name: 'A', data: A },
          { name: 'B', data: B },
          { name: 'C', data: C },
        ],
        xaxis: { categories: ['a', 'b', 'c', 'd', 'e'] },
      })
      await chart.render()
      chart.hideSeries('A')
      await new Promise((r) => setTimeout(r, animate ? 1200 : 0))
      const fillB = areaEl(chart, 'B')
      expect(subpaths(fillB.getAttribute('d'))).toHaveLength(1)
      if (!animate) {
        expect(fillB.hasAttribute('fill-rule')).toBe(false)
        expect(fillB.hasAttribute('data:band')).toBe(false)
      }
      // C still bands on B.
      expect(areaEl(chart, 'C').getAttribute('fill-rule')).toBe('evenodd')
      chart.destroy()
    })
  }

  it('reads a captured band back as its own area', () => {
    const el = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    const own = 'M 0 10 L 5 8 L 5 20 L 0 20z'
    const below = 'M 0 15 L 5 14 L 5 20 L 0 20z'
    expect(ownArea(el, `${own} ${below}`)).toBe(`${own} ${below}`)
    el.setAttribute('data:band', '1 1 2')
    expect(ownArea(el, `${own} ${below}`)).toBe(own)
    // Mid-morph, padded to two own subpaths; at rest one.
    el.setAttribute('data:band', '2 1 2')
    expect(ownArea(el, `${own} ${below}`)).toBe(own)
    expect(ownArea(el, `${own} ${own} ${below}`)).toBe(`${own} ${own}`)
  })

  it('splits a captured band into its own area, the cut and its series', () => {
    const el = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    const own = 'M 0 10 L 5 8 L 5 20 L 0 20z'
    const below = 'M 0 15 L 5 14 L 5 20 L 0 20z'
    expect(splitBand(el, own)).toEqual([own])
    el.setAttribute('data:band', '1 1 2 0')
    expect(splitBand(el, `${own} ${below}`)).toEqual([own, below, 0])
  })

  // A tween drops a close and a fill closes anyway: two areas pair point for
  // point whatever their closes.
  it('reads the drawing commands of an area, closes aside', () => {
    expect(shape('M 0 1 L 2 3 L 4 5z')).toBe(shape('M 0 1 L 2 3 L 4 5'))
    expect(shape('M 0 1 L 2 3 Z')).toBe('ML')
    expect(shape('M 0 1 C 1 1 2 2 3 3')).not.toBe(shape('M 0 1 L 3 3'))
  })
})
