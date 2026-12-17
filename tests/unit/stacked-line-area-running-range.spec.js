import { describe, it, expect, afterEach } from 'vitest'
import ApexCharts from '../../src/entries/standard.js'

// Stacked areas and lines are drawn as a running total: each series starts
// from the top of the ones before it in its stack, whatever its sign. The y
// axis was sized as for stacked bars, positive and negative values added up
// apart, and from each series' own values too, so with mixed signs it left
// room nothing was drawn in (#5487).

const VALUES = [1, 3, 2, 0.5, 2.5, 1.5]
const UP = () => ({ name: 'up', data: VALUES.slice() })
const DOWN = () => ({ name: 'down', data: VALUES.map((v) => -v) })

let chart
afterEach(() => {
  chart?.destroy()
  chart = null
})

async function render(type, series, extra = {}) {
  document.body.innerHTML = '<div id="chart"></div>'
  const { chart: chartOpts, ...rest } = extra
  chart = new ApexCharts(document.querySelector('#chart'), {
    chart: {
      type,
      width: 500,
      height: 300,
      stacked: true,
      stackOnlyBar: false,
      animations: { enabled: false },
      ...chartOpts,
    },
    series,
    xaxis: { categories: ['a', 'b', 'c', 'd', 'e', 'f'] },
    dataLabels: { enabled: false },
    ...rest,
  })
  await chart.render()
  return chart
}

const axis = () => [chart.w.globals.minY, chart.w.globals.maxY]

/** The axis value each drawn point of a series reads as. */
const values = (ri) => {
  const { minY, maxY } = chart.w.globals
  const h = chart.w.layout.gridHeight
  return chart.w.globals.pointsArray[ri]
    .filter((p) => p[1] != null)
    .map((p) => Math.round((maxY - ((maxY - minY) * p[1]) / h) * 100) / 100)
}

describe('stacked area and line y axis follows the running total (#5487)', () => {
  it.each(['area', 'line'])(
    '%s: down, then up back to 0, ends the axis at 0',
    async (type) => {
      await render(type, [DOWN(), UP()])
      expect(axis()).toEqual([-3, 0])
      expect(values(0)).toEqual(VALUES.map((v) => -v))
      expect(values(1)).toEqual([0, 0, 0, 0, 0, 0])
    },
  )

  it.each(['area', 'line'])(
    '%s: up, then down back to 0, starts the axis at 0',
    async (type) => {
      await render(type, [UP(), DOWN()])
      // a positive top gets the same headroom as a stacked bar's, so 3 is
      // shown on a 0 to 4 axis
      expect(axis()).toEqual([0, 4])
    },
  )

  it('a stack that goes up then partly down is sized by its highest top', async () => {
    await render('area', [
      { name: 'a', data: [5, 5, 5, 5, 5, 5] },
      { name: 'b', data: [-2, -2, -2, -2, -2, -2] },
    ])
    // drawn at 5 then 3: nothing below 0, nothing above 5
    expect(axis()).toEqual([0, 6])
    expect(values(1)).toEqual([3, 3, 3, 3, 3, 3])
  })

  it('bars still stack positive and negative values apart', async () => {
    await render('bar', [DOWN(), UP()])
    expect(axis()).toEqual([-4, 4])
  })

  it('combo: the areas are one stack, the column another', async () => {
    await render('line', [
      { ...UP(), name: 'column up', type: 'column' },
      { ...DOWN(), name: 'area down', type: 'area' },
      { ...UP(), name: 'area up', type: 'area' },
    ])
    expect(axis()).toEqual([-4, 4])
  })

  it('combo: lines and areas are separate stacks', async () => {
    await render('line', [
      { name: 'area up', type: 'area', data: VALUES.slice() },
      { name: 'line down', type: 'line', data: VALUES.map((v) => -v) },
    ])
    // the line is not drawn on the area: the axis covers -3 to 3, not the
    // area minus the line (0)
    expect(axis()).toEqual([-4, 4])
    expect(values(1)).toEqual(VALUES.map((v) => -v))
  })

  it('positive stacks are sized as before', async () => {
    await render('area', [
      { name: 'a', data: [10, 20, 30, 10, 20, 30] },
      { name: 'b', data: [5, 8, 12, 5, 8, 12] },
    ])
    expect(axis()).toEqual([0, 50])
  })

  it('each series group is its own running stack', async () => {
    await render('area', [
      { ...DOWN(), group: 'g1' },
      { ...UP(), group: 'g1' },
      { name: 'other', group: 'g2', data: [2, 2, 2, 2, 2, 2] },
    ])
    // g1 reaches -3 and comes back to 0, g2 reaches 2
    expect(axis()).toEqual([-3, 3])
  })

  it('a null leaves the stack top where the series below put it', async () => {
    await render('line', [
      DOWN(),
      { name: 'gap', data: [1, null, 2, 0.5, 2.5, 1.5] },
      { name: 'top', data: [0, 4, 0, 0, 0, 0] },
    ])
    // at "b": -3, the gap leaves it at -3, then +4 draws at 1
    expect(axis()).toEqual([-3, 2])
    expect(values(2)).toEqual([0, 1, 0, 0, 0, 0])
  })

  it('a numeric x axis stacks by x value', async () => {
    document.body.innerHTML = '<div id="chart"></div>'
    chart = new ApexCharts(document.querySelector('#chart'), {
      chart: {
        type: 'area',
        width: 500,
        height: 300,
        stacked: true,
        animations: { enabled: false },
      },
      series: [
        {
          name: 'down',
          data: [
            [1, -3],
            [2, -3],
            [3, -3],
          ],
        },
        // no point at x=2: there the stack stays at -3
        {
          name: 'up',
          data: [
            [1, 3],
            [3, 3],
          ],
        },
      ],
      xaxis: { type: 'numeric' },
      dataLabels: { enabled: false },
    })
    await chart.render()
    expect(axis()).toEqual([-3, 0])
  })

  it('autoScaleYaxis measures the running tops inside the zoom window', async () => {
    document.body.innerHTML = '<div id="chart"></div>'
    const xs = [1, 2, 3, 4, 5, 6]
    chart = new ApexCharts(document.querySelector('#chart'), {
      chart: {
        type: 'area',
        width: 500,
        height: 300,
        stacked: true,
        animations: { enabled: false },
        zoom: { enabled: true, autoScaleYaxis: true },
      },
      series: [
        { name: 'down', data: xs.map((x, i) => [x, -VALUES[i]]) },
        // the stack tops out at 10, at x=5 only
        {
          name: 'up',
          data: xs.map((x, i) => [x, VALUES[i] + (x === 5 ? 10 : 0)]),
        },
      ],
      xaxis: { type: 'numeric' },
      dataLabels: { enabled: false },
    })
    await chart.render()
    const full = axis()
    expect(full[1]).toBeGreaterThanOrEqual(10)
    chart.zoomX(1, 3.5)
    await new Promise((r) => setTimeout(r, 0))
    expect(axis()).toEqual([-3, 0])
    // past the end of the data: back on the whole extent
    chart.zoomX(20, 30)
    await new Promise((r) => setTimeout(r, 0))
    expect(axis()).toEqual(full)
  })

  it('hiding a series sizes the axis on the rest of the stack', async () => {
    await render('area', [DOWN(), UP()])
    chart.hideSeries('down')
    await new Promise((r) => setTimeout(r, 0))
    expect(axis()).toEqual([0, 4])
  })

  it('with stackOnlyBar, an unstacked line keeps its own values', async () => {
    await render(
      'line',
      [
        { ...UP(), name: 'column up', type: 'column' },
        { name: 'line', type: 'line', data: [-5, 1, 1, 1, 1, 10] },
      ],
      { chart: { stackOnlyBar: true } },
    )
    const [min, max] = axis()
    expect(min).toBeLessThanOrEqual(-5)
    expect(max).toBeGreaterThanOrEqual(10)
  })
})
