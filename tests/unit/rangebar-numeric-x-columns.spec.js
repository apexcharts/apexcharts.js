import { describe, it, expect } from 'vitest'
import { createChartWithOptions } from './utils/utils.js'
import AxisMapping from '../../src/modules/AxisMapping.js'

// Vertical rangeBar on a datetime / numeric x axis (#4480). The bars were
// placed from the series' own x minus half a bar, then stepped one bar width
// per series, not through the numeric mapping columns use:
// - with rangeBarGroupRows, series 2 sat a bar width to the right of series 1
//   instead of sharing its slot, and the last bar ran past the plot;
// - without it, the group was not centred on its x (series 1 was), so the
//   last series hung past the edge pad.

const T = Date.UTC(2024, 0, 1)
const DAY = 864e5

const mount = (rangeBarGroupRows) =>
  createChartWithOptions({
    chart: { type: 'rangeBar', width: 600, height: 400 },
    plotOptions: { bar: { horizontal: false, rangeBarGroupRows } },
    xaxis: { type: 'datetime' },
    series: [
      {
        name: 'A',
        data: [0, 1, 2].map((k) => ({ x: T + k * DAY, y: [1 + k, 5 + k] })),
      },
      {
        name: 'B',
        data: [0, 1, 2].map((k) => ({ x: T + k * DAY, y: [6 + k, 8 + k] })),
      },
    ],
  })

const xSpan = (el) => {
  const xs = el
    .getAttribute('d')
    .match(/-?\d+(\.\d+)?(e-?\d+)?/g)
    .map(Number)
    .filter((_, k) => k % 2 === 0)
  return { x1: Math.min(...xs), x2: Math.max(...xs) }
}

// the series an element belongs to, from its nearest data:realIndex group
const seriesOf = (el) => {
  while (el && !el.hasAttribute?.('data:realIndex')) el = el.parentNode
  return el ? Number(el.getAttribute('data:realIndex')) : -1
}

const ofSeries = (chart, sel, i) =>
  [...chart.el.querySelectorAll(sel)].filter((el) => seriesOf(el) === i)

const barsOf = (chart, i) =>
  ofSeries(chart, '.apexcharts-series .apexcharts-rangebar-area', i).map(xSpan)

describe('vertical rangeBar on a numeric x axis', () => {
  it('rangeBarGroupRows draws every series in one slot centred on its x', () => {
    const chart = mount(true)
    const a = barsOf(chart, 0)
    const b = barsOf(chart, 1)
    expect(a).toHaveLength(3)
    a.forEach((bar, j) => {
      const center = AxisMapping.dataXToPx(chart.w, T + j * DAY)
      expect((bar.x1 + bar.x2) / 2).toBeCloseTo(center, 1)
      expect(b[j].x1).toBeCloseTo(bar.x1, 1)
      expect(b[j].x2).toBeCloseTo(bar.x2, 1)
    })
  })

  it('centres the group of series on its x and keeps it inside the pad', () => {
    const chart = mount(false)
    const a = barsOf(chart, 0)
    const b = barsOf(chart, 1)
    const pad = chart.w.globals.barPadForNumericAxis
    a.forEach((bar, j) => {
      const center = AxisMapping.dataXToPx(chart.w, T + j * DAY)
      expect(bar.x2).toBeCloseTo(center, 1)
      expect(b[j].x1).toBeCloseTo(center, 1)
      expect(bar.x1).toBeGreaterThanOrEqual(-pad - 0.5)
      expect(b[j].x2).toBeLessThanOrEqual(chart.w.layout.gridWidth + pad + 0.5)
    })
  })

  it('places data labels on the drawn bars', () => {
    const chart = createChartWithOptions({
      chart: { type: 'rangeBar', width: 600, height: 400 },
      plotOptions: { bar: { horizontal: false, rangeBarGroupRows: true } },
      dataLabels: { enabled: true },
      xaxis: { type: 'datetime' },
      series: [
        {
          name: 'A',
          data: [
            { x: T, y: [1, 5] },
            { x: T + DAY, y: [2, 6] },
          ],
        },
        {
          name: 'B',
          data: [
            { x: T, y: [6, 8] },
            { x: T + DAY, y: [7, 9] },
          ],
        },
      ],
    })
    const labels = ofSeries(chart, 'text.apexcharts-datalabel', 1).map((t) =>
      Number(t.getAttribute('x')),
    )
    const bars = barsOf(chart, 1)
    expect(labels).toHaveLength(2)
    labels.forEach((x, j) => {
      expect(x).toBeCloseTo((bars[j].x1 + bars[j].x2) / 2, 1)
    })
  })
})
