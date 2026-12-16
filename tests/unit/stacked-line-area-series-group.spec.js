import { describe, it, expect, afterEach } from 'vitest'
import ApexCharts from '../../src/entries/standard.js'

// `series.group` on a stacked area or line chart (#5482). Range sized the y
// axis per group, as for columns, but Line kept one stack top per x for all
// the series, so a second group was stacked on the first and ran off the top
// of the axis. Each group is now its own stack, as with columns.

const SERIES = () => [
  { name: 'A1', group: 'today', data: [10, 20, 30] },
  { name: 'B1', group: 'today', data: [5, 8, 12] },
  { name: 'A2', group: 'yesterday', data: [8, 16, 24] },
  { name: 'B2', group: 'yesterday', data: [4, 6, 10] },
]

let chart
afterEach(() => {
  chart?.destroy()
  chart = null
})

async function render(type, series = SERIES(), extra = {}) {
  document.body.innerHTML = '<div id="chart"></div>'
  const { chart: chartOpts, ...rest } = extra
  chart = new ApexCharts(document.querySelector('#chart'), {
    chart: {
      type,
      width: 500,
      height: 300,
      stacked: true,
      animations: { enabled: false },
      ...chartOpts,
    },
    series,
    xaxis: { categories: ['a', 'b', 'c'] },
    dataLabels: { enabled: false },
    ...rest,
  })
  await chart.render()
  return chart
}

/** The axis value each drawn point of a series reads as. */
const values = (ri) => {
  const { minY, maxY } = chart.w.globals
  const h = chart.w.layout.gridHeight
  return chart.w.globals.pointsArray[ri]
    .filter((p) => p[1] != null)
    .map((p) => Math.round((maxY - ((maxY - minY) * p[1]) / h) * 100) / 100)
}

describe('stacked area and line stack per series group (#5482)', () => {
  it.each(['area', 'line'])(
    '%s: each group is its own stack, as with columns',
    async (type) => {
      await render(type)
      expect(chart.w.globals.maxY).toBe(50)
      expect(values(0)).toEqual([10, 20, 30])
      expect(values(1)).toEqual([15, 28, 42])
      // The second group starts again from the axis.
      expect(values(2)).toEqual([8, 16, 24])
      expect(values(3)).toEqual([12, 22, 34])
    },
  )

  it('keeps interleaved groups apart', async () => {
    const s = SERIES()
    await render('area', [s[0], s[2], s[1], s[3]])
    expect(values(0)).toEqual([10, 20, 30])
    expect(values(1)).toEqual([8, 16, 24])
    expect(values(2)).toEqual([15, 28, 42])
    expect(values(3)).toEqual([12, 22, 34])
  })

  it('hiding a series of one group leaves the other group as it was', async () => {
    await render('area')
    chart.hideSeries('A1')
    await new Promise((r) => setTimeout(r, 0))
    expect(values(1)).toEqual([5, 8, 12])
    expect(values(2)).toEqual([8, 16, 24])
    expect(values(3)).toEqual([12, 22, 34])
  })

  it('without groups every series is still one stack', async () => {
    await render(
      'area',
      SERIES().map(({ group: _group, ...s }) => s),
    )
    expect(values(3)).toEqual([27, 50, 76])
    expect(chart.w.globals.maxY).toBeGreaterThanOrEqual(76)
  })

  // B1 lacks x = 2, which only the other group has: B1's edge must be the
  // one it has without that group, not pass through the stack at x = 2.
  it('stacks per group by x on a numeric axis with ragged series', async () => {
    const xy = (pts) => pts.map(([x, y]) => ({ x, y }))
    const g1 = [
      {
        name: 'A1',
        group: 'g1',
        data: xy([
          [1, 10],
          [2, 10],
          [3, 10],
        ]),
      },
      {
        name: 'B1',
        group: 'g1',
        data: xy([
          [1, 5],
          [3, 5],
        ]),
      },
    ]
    const g2 = [
      {
        name: 'A2',
        group: 'g2',
        data: xy([
          [1, 4],
          [2, 4],
          [3, 4],
        ]),
      },
      {
        name: 'B2',
        group: 'g2',
        data: xy([
          [2, 1],
          [3, 1],
        ]),
      },
    ]
    const opts = { xaxis: { type: 'numeric' }, yaxis: { min: 0, max: 20 } }
    const edge = (name) =>
      document
        .querySelector(
          `.apexcharts-series[seriesName="${name}"] path.apexcharts-area`,
        )
        .getAttribute('d')
    await render('area', g1, opts)
    const alone = edge('B1')
    await render('area', [...g1, ...g2], opts)
    expect(edge('B1')).toBe(alone)
    expect(values(1)).toEqual([15, 15])
    expect(values(3)).toEqual([5, 5])
  })

  it.each(['area', 'line'])(
    '%s: stackType 100 percent: each group reaches 100 on its own',
    async (type) => {
      await render(type, SERIES(), { chart: { stackType: '100%' } })
      expect(chart.w.globals.maxY).toBe(100)
      expect(values(1)).toEqual([100, 100, 100])
      expect(values(3)).toEqual([100, 100, 100])
    },
  )

  // A series with no group is grouped by its y axis, which Range sizes on
  // its own: the series of the second axis used to stack on the first
  // axis' pixel tops and leave the plot.
  it.each(['area', 'line'])(
    '%s: without groups, each y axis is its own stack',
    async (type) => {
      await render(
        type,
        [
          { name: 'a', data: [10, 20, 30] },
          { name: 'b', data: [100, 200, 300] },
          { name: 'c', data: [100, 200, 300] },
        ],
        {
          yaxis: [
            { seriesName: 'a' },
            { seriesName: ['b', 'c'], opposite: true },
          ],
        },
      )
      const g = chart.w.globals
      const h = chart.w.layout.gridHeight
      const onAxis = (ri, ax) =>
        g.pointsArray[ri].map(
          (p) =>
            Math.round(
              (g.maxYArr[ax] - ((g.maxYArr[ax] - g.minYArr[ax]) * p[1]) / h) *
                100,
            ) / 100,
        )
      expect(onAxis(1, 1)).toEqual([100, 200, 300])
      expect(onAxis(2, 1)).toEqual([200, 400, 600])
    },
  )
})
