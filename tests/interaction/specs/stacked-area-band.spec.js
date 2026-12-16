/**
 * Stacked area bands at rest (#5466), as the browser fills them.
 *
 * Each stacked fill is its own area plus the area of the series below it
 * under fill-rule evenodd, so it fills only the band between the two lines
 * and see-through fills never stack up. Chromium's isPointInFill honours the
 * fill rule: every point of the plot is counted against every fill, and the
 * count must be the number of bands that hold the point (one inside a
 * single-signed stack, none outside it), measured from the data points
 * themselves.
 */

import { test, expect } from '../fixtures/base.js'
import { resolve, dirname } from 'path'
import { mountChart, BUNDLE } from '../helpers/frames.js'
import { advance } from '../helpers/virtual-time.js'

/**
 * Per data column, every 2px down the plot: how many fills hold the point,
 * and how many bands (between one series' top and the next) do. Skips points
 * within 1.5px of an edge, where the antialiased boundary decides.
 */
const coverage = () => {
  const w = window.chart.w
  const groups = [
    ...document.querySelectorAll('.apexcharts-area-series .apexcharts-series'),
  ]
  const fills = groups
    .map((g) =>
      [...g.querySelectorAll('path.apexcharts-area')].find(
        (p) => p.getAttribute('fill') !== 'none' && p.getAttribute('d'),
      ),
    )
    .filter(Boolean)
  const order = groups
    .map((g) => Number(g.getAttribute('data:realIndex')))
    .sort((a, b) => a - b)
    .filter((ri) => !w.globals.collapsedSeriesIndices.includes(ri))
  // The baseline every fill closes on: the bottom fill's closing corner.
  const bottomD = fills[fills.length - 1].getAttribute('d')
  const base = Number(
    bottomD
      .trim()
      .split(/[\s,z]+/)
      .filter(Boolean)
      .pop(),
  )
  const pt = fills[0].ownerSVGElement.createSVGPoint()
  const xs = new Map()
  for (const ri of order) {
    const sx = w.globals.seriesXvalues[ri]
    const sy = w.globals.seriesYvalues[ri]
    const raw = w.seriesData.series[ri]
    sx.forEach((x, j) => {
      if (x == null || !Number.isFinite(x)) return
      const k = Math.round(x * 10)
      if (!xs.has(k)) xs.set(k, { x, tops: new Map(), cut: false })
      // A fill that a null cuts ends on this column: its side edge runs
      // down it, where the point test has no inside to decide.
      if (raw[j] != null && (raw[j - 1] === null || raw[j + 1] === null))
        xs.get(k).cut = true
      // A null is no top: the stack stays where the series below left it.
      if (raw[j] != null && Number.isFinite(sy[j]))
        xs.get(k).tops.set(ri, sy[j])
    })
  }
  const { gridWidth, gridHeight } = w.layout
  let worst = 0
  let points = 0
  const bad = []
  for (const { x, tops, cut } of xs.values()) {
    if (cut || x < 2 || x > gridWidth - 2) continue
    // Each series group is its own stack: its edges at this x, bottom up,
    // from the baseline.
    const stacks = new Map()
    for (const ri of order) {
      const g = w.labelData.seriesGroupIndex[ri] ?? 0
      if (!stacks.has(g)) stacks.set(g, [base])
      const edges = stacks.get(g)
      edges.push(tops.has(ri) ? tops.get(ri) : edges.at(-1))
    }
    for (let y = 1; y < gridHeight - 1; y += 2) {
      let near = false
      let want = 0
      for (const edges of stacks.values()) {
        if (edges.some((e) => Math.abs(e - y) < 1.5)) near = true
        for (let k = 1; k < edges.length; k++) {
          const lo = Math.min(edges[k - 1], edges[k])
          const hi = Math.max(edges[k - 1], edges[k])
          if (y > lo && y < hi) want++
        }
      }
      if (near) continue
      pt.x = x
      pt.y = y
      const got = fills.filter((f) => f.isPointInFill(pt)).length
      points++
      if (got !== want) {
        worst = Math.max(worst, Math.abs(got - want))
        if (bad.length < 5) bad.push({ x, y, got, want })
      }
    }
  }
  return { points, worst, bad }
}

const cats = ['a', 'b', 'c', 'd', 'e', 'f', 'g']
const SCENARIOS = {
  positive: {
    series: [
      { name: 'A', data: [20, 22, 21, 23, 20, 18, 24] },
      { name: 'B', data: [20, 19, 22, 20, 21, 25, 18] },
      { name: 'C', data: [10, 15, 12, 16, 14, 9, 11] },
    ],
  },
  negative: {
    series: [
      { name: 'A', data: [-20, -22, -21, -23, -20, -18, -24] },
      { name: 'B', data: [-20, -19, -22, -20, -21, -25, -18] },
      { name: 'C', data: [-10, -15, -12, -16, -14, -9, -11] },
    ],
  },
  'mixed sign': {
    series: [
      { name: 'A', data: [20, -22, 21, -23, 20, 18, -24] },
      { name: 'B', data: [-30, 19, -12, 20, 21, -25, 38] },
      { name: 'C', data: [10, 15, -12, 16, -44, 9, 11] },
    ],
  },
  '100%': {
    chart: { stackType: '100%' },
    series: [
      { name: 'A', data: [20, 22, 21, 23, 20, 18, 24] },
      { name: 'B', data: [20, 19, 22, 20, 21, 25, 18] },
      { name: 'C', data: [10, 15, 12, 16, 14, 9, 11] },
    ],
  },
  // Each group is its own stack: only C (on A) is a band.
  'grouped series': {
    bands: 1,
    series: [
      { name: 'A', group: 'g1', data: [20, 22, 21, 23, 20, 18, 24] },
      { name: 'B', group: 'g2', data: [20, 19, 22, 20, 21, 25, 18] },
      { name: 'C', group: 'g1', data: [10, 15, 12, 16, 14, 9, 11] },
    ],
  },
  // A null in a band's own series would leave the area below showing
  // through the gap, so that fill stays plain (see AreaBand); nulls in the
  // series under a band are its floor dropping to the baseline.
  'nulls in the bottom series': {
    series: [
      { name: 'A', data: [20, 22, null, 23, 20, null, 24] },
      { name: 'B', data: [20, 19, 22, 20, 21, 25, 18] },
      { name: 'C', data: [10, 15, 12, 16, 14, 9, 11] },
    ],
  },
  'ragged x inside the span': {
    xaxis: { type: 'numeric' },
    series: [
      {
        name: 'A',
        data: [
          [0, 20],
          [1, 22],
          [2, 21],
          [3, 23],
          [4, 20],
          [6, 24],
        ],
      },
      {
        name: 'B',
        data: [
          [0, 20],
          [2, 22],
          [3, 20],
          [5, 25],
          [6, 18],
        ],
      },
      {
        name: 'C',
        data: [
          [0, 10],
          [1, 15],
          [4, 14],
          [5, 9],
          [6, 11],
        ],
      },
    ],
  },
}

for (const curve of ['straight', 'smooth'])
  for (const [name, sc] of Object.entries(SCENARIOS)) {
    test(`stacked area bands fill each point once at rest: ${name} (${curve})`, async ({
      page,
    }) => {
      const errors = await mountChart(page, {
        chart: {
          type: 'area',
          stacked: true,
          height: 320,
          toolbar: { show: false },
          animations: { enabled: false },
          ...(sc.chart || {}),
        },
        dataLabels: { enabled: false },
        stroke: { curve, width: 1 },
        fill: { type: 'solid', opacity: 0.4 },
        xaxis: sc.xaxis || { categories: cats },
        series: sc.series,
      })
      const r = await page.evaluate(coverage)
      expect(errors).toEqual([])
      expect(r.points).toBeGreaterThan(100)
      expect(r.bad).toEqual([])
      // Every fill above the bottom one of its stack is a band.
      const rules = await page.evaluate(() =>
        [
          ...document.querySelectorAll(
            '.apexcharts-area-series .apexcharts-series path.apexcharts-area',
          ),
        ]
          .filter((p) => p.getAttribute('fill') !== 'none')
          .map((p) => p.getAttribute('fill-rule')),
      )
      expect(rules.filter((r) => r === 'evenodd')).toHaveLength(sc.bands ?? 2)
    })
  }

test('a legend-hidden middle series leaves the bands above on the one below', async ({
  page,
}) => {
  await mountChart(page, {
    chart: {
      type: 'area',
      stacked: true,
      height: 320,
      toolbar: { show: false },
      animations: { enabled: false },
    },
    dataLabels: { enabled: false },
    stroke: { curve: 'straight', width: 1 },
    fill: { type: 'solid', opacity: 0.4 },
    xaxis: { categories: cats },
    series: SCENARIOS.positive.series,
  })
  await page.evaluate(() => window.chart.hideSeries('B'))
  const r = await page.evaluate(coverage)
  expect(r.points).toBeGreaterThan(100)
  expect(r.bad).toEqual([])
})

test('a stacked band fills only its band on the canvas renderer too', async ({
  page,
}) => {
  const errors = await mountChart(page, {
    chart: {
      type: 'area',
      stacked: true,
      height: 320,
      toolbar: { show: false },
      animations: { enabled: false },
    },
    dataLabels: { enabled: false },
    stroke: { show: false },
    grid: { show: false },
    fill: { type: 'solid', opacity: 0.5 },
    colors: ['#ff0000', '#00ff00', '#0000ff'],
    xaxis: { categories: cats },
    series: ['A', 'B', 'C'].map((name) => ({ name, data: cats.map(() => 10) })),
  })
  await page.addScriptTag({
    path: resolve(dirname(BUNDLE), 'features', 'renderer-canvas.js'),
  })
  await page.evaluate(() =>
    window.chart.updateOptions({ chart: { renderer: 'canvas' } }),
  )
  await advance(page, 400)
  // Down the middle column of the plot: three flat half see-through layers,
  // each painted alone, red under green under blue. Blended runs would show
  // a fill painted over the ones under it.
  const runs = await page.evaluate(() => {
    const cv = document.querySelector('#chart canvas')
    if (window.chart.w.globals.activeRenderer?.kind !== 'canvas' || !cv)
      return null
    const d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data
    const x = Math.round(cv.width / 2)
    const out = []
    for (let y = 0; y < cv.height; y++) {
      const k = (y * cv.width + x) * 4
      if (d[k + 3] < 100) continue
      const rgb = [d[k], d[k + 1], d[k + 2]]
      const top = rgb.indexOf(Math.max(...rgb))
      const tag = rgb.every((v, i) => i === top || v < 40) ? 'rgb'[top] : 'mix'
      if (out.at(-1)?.tag === tag) out.at(-1).n++
      else out.push({ tag, n: 1 })
    }
    return out.filter((r) => r.n > 3).map((r) => r.tag)
  })
  expect(errors).toEqual([])
  expect(runs).toEqual(['b', 'g', 'r'])
})

test('an exported SVG keeps the bands', async ({ page }) => {
  await mountChart(page, {
    chart: {
      type: 'area',
      stacked: true,
      height: 320,
      toolbar: { show: false },
      animations: { enabled: false },
    },
    dataLabels: { enabled: false },
    fill: { type: 'gradient' },
    xaxis: { categories: cats },
    series: SCENARIOS.positive.series,
  })
  const svg = await page.evaluate(() => window.chart.ctx.exports.getSvgString())
  const fills = [...svg.matchAll(/<path [^>]*>/g)]
    .map((m) => m[0])
    .filter((p) => /apexcharts-area/.test(p) && !/fill="none"/.test(p))
  expect(fills).toHaveLength(3)
  expect(fills.filter((p) => /fill-rule="evenodd"/.test(p))).toHaveLength(2)
})
