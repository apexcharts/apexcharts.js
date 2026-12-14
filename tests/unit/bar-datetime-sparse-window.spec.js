import { describe, it, expect } from 'vitest'
import { createChartWithOptions } from './utils/utils.js'

// A datetime column chart over a fixed xaxis.min / max window (#5467): a lone
// bar is laid out like one bar of a daily chart over the same window, and a
// null bar does not take the hover from the series that has a value there.

const DAY = 86400000
const min = Date.UTC(2026, 11, 1)
const max = Date.UTC(2026, 11, 31)

const column = (series, extra = {}) =>
  createChartWithOptions({
    chart: { type: 'bar', height: 250, width: 520 },
    series,
    xaxis: { type: 'datetime', min, max },
    ...extra,
  })

const layout = (chart) => ({
  barWidth: chart.w.globals.barWidth,
  pad: chart.w.globals.barPadForNumericAxis,
  grid: chart.w.layout.gridWidth,
})

// left and right edge of the bar's path, in plot px
const edges = (chart) =>
  [...chart.el.querySelectorAll('.apexcharts-bar-area')].map((bar) => {
    const xs = bar
      .getAttribute('d')
      .match(/-?[\d.]+/g)
      .map(Number)
      .filter((_, i) => i % 2 === 0)
    return [Math.min(...xs), Math.max(...xs)]
  })

describe('single datetime bar in an xaxis.min / max window', () => {
  const month = layout(
    column([
      {
        name: 'a',
        data: Array.from({ length: 31 }, (_, i) => [min + i * DAY, 10 + i]),
      },
    ]),
  )

  it('is one day wide, with the margins of a daily chart', () => {
    // was 84px, about five days, with a 1px margin
    const one = layout(column([{ name: 'a', data: [[min, 10]] }]))
    expect(one.barWidth).toBeCloseTo(month.barWidth, 1)
    expect(one.pad).toBeCloseTo(month.pad, 1)
    expect(one.grid).toBeCloseTo(month.grid, 1)
  })

  it('stays inside the plot on either edge of the window', () => {
    for (const x of [min, max]) {
      const chart = column([{ name: 'a', data: [[x, 10]] }])
      const { pad, grid } = layout(chart)
      const [[left, right]] = edges(chart)
      expect(left).toBeGreaterThanOrEqual(-pad)
      expect(right).toBeLessThanOrEqual(grid + pad)
    }
  })

  it('is a 31st of a window longer than a month', () => {
    // one monthly bar on a year: a day there is 1px and the bar vanished
    const y0 = Date.UTC(2026, 0, 1)
    const y1 = Date.UTC(2026, 11, 1)
    const chart = column([{ name: 'a', data: [[y0, 10]] }], {
      xaxis: { type: 'datetime', min: y0, max: y1 },
    })
    const { barWidth, pad, grid } = layout(chart)
    expect(barWidth).toBeCloseTo(((grid + 2 * pad) / 31) * 0.7, 0)
    const [[left, right]] = edges(chart)
    expect(left).toBeGreaterThanOrEqual(-pad)
    expect(right).toBeLessThanOrEqual(grid + pad)
  })

  it('keeps the bar and its pad on one window through a zoom', () => {
    // the bar was sized on the zoomed window and the pad on the initial
    // one: a month zoom of a year gave an 8.7px bar in 56px of pad
    const y0 = Date.UTC(2026, 0, 1)
    const y1 = Date.UTC(2026, 11, 31)
    const chart = column(
      [{ name: 'a', data: [[Date.UTC(2026, 11, 11), 10]] }],
      {
        xaxis: { type: 'datetime', min: y0, max: y1 },
      },
    )
    const before = layout(chart)
    const z0 = Date.UTC(2026, 10, 20)
    const z1 = Date.UTC(2026, 11, 20)
    chart.zoomX(z0, z1)
    const { barWidth, pad, grid } = layout(chart)
    // the year's slot, a 31st of it, drawn on the zoomed window
    const slot = (y1 - y0) / 31
    expect(barWidth).toBeCloseTo((slot / (z1 - z0)) * grid * 0.7, 0)
    const [[left, right]] = edges(chart)
    expect(left).toBeGreaterThanOrEqual(-pad)
    expect(right).toBeLessThanOrEqual(grid + pad)
    chart.zoomX(y0, y1)
    expect(layout(chart)).toEqual(before)
  })

  it('is never wider than a window narrower than four days', () => {
    // one day of a two day window would be half the plot
    const chart = column([{ name: 'a', data: [[min + DAY, 10]] }], {
      xaxis: { type: 'datetime', min, max: min + 2 * DAY },
    })
    const { barWidth, grid } = layout(chart)
    expect(barWidth).toBeLessThan(grid / 4)
  })

  it('keeps the padded axis layout without min / max', () => {
    // the axis is padded two days a side, so the bar is a quarter of it
    const chart = createChartWithOptions({
      chart: { type: 'bar', height: 250, width: 520 },
      series: [{ name: 'a', data: [[min, 10]] }],
      xaxis: { type: 'datetime' },
    })
    const { barWidth, grid } = layout(chart)
    expect(barWidth).toBeCloseTo((grid / 4) * 0.7, 0)
  })
})

describe.each([
  { stacked: false },
  { stacked: true },
  { stacked: true, stackType: '100%' },
])('null bars and the hover (%o)', (stack) => {
  const chart = column(
    [
      {
        name: 'A',
        data: Array.from({ length: 31 }, (_, i) => [
          min + i * DAY,
          i % 2 ? null : 20,
        ]),
      },
      {
        name: 'B',
        data: Array.from({ length: 31 }, (_, i) => [min + i * DAY, 30]),
      },
    ],
    {
      chart: { type: 'bar', height: 250, width: 520, ...stack },
      tooltip: { shared: false, intersect: false },
    },
  )

  it('records no hover position for a null bar', () => {
    const ys = chart.w.globals.seriesYvalues
    expect(ys[0][1]).toBeNull()
    expect(typeof ys[0][2]).toBe('number')
    expect(typeof ys[1][1]).toBe('number')
  })

  it('gives the hover to the series that has a value', () => {
    const g = chart.w.globals
    const x = g.seriesXvalues[1][1]
    // at the baseline, where A's empty bar used to sit
    const y = chart.w.layout.gridHeight - 1
    const res = chart.ctx.tooltip.tooltipUtil.closestInMultiArray(
      x,
      y,
      g.seriesXvalues,
      g.seriesYvalues,
    )
    expect(res).toEqual({ index: 1, j: 1 })
  })
})
