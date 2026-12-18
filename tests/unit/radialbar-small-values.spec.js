// Regression for https://github.com/apexcharts/apexcharts.js/issues/3088
//
// The value arc's end was rounded to a whole degree, so on a full ring any
// value under about 0.14% drew no arc at all, and every value landed up to
// half a degree away from the needle, which is not rounded.
import { describe, it, expect } from 'vitest'
import { createChartWithOptions } from './utils/utils.js'

function radialBar(series, radialBarOptions = {}, type = 'radialBar') {
  return createChartWithOptions({
    chart: { type, height: 350 },
    series,
    labels: series.map((_, i) => `S${i}`),
    plotOptions: { radialBar: radialBarOptions },
  })
}

const arcAngle = (i = 0) =>
  Number(
    document
      .querySelector(`.apexcharts-radialbar-slice-${i}`)
      .getAttribute('data:angle'),
  )

const arcPath = (i = 0) =>
  document
    .querySelector(`.apexcharts-radialbar-slice-${i}`)
    .getAttribute('d')

const needleAngle = () => {
  const t = document
    .querySelector('.apexcharts-gauge-needle')
    .getAttribute('transform')
  return Number(/rotate\(([^)]+)\)/.exec(t)[1])
}

describe('radialBar value arc for small and fractional values', () => {
  it('draws an arc for a value below one degree of the ring', () => {
    radialBar([0.1])

    expect(arcAngle()).toBeCloseTo(0.36, 5)
    expect(arcPath()).toMatch(/A/)
  })

  it('draws a 0 value as no arc', () => {
    radialBar([0])

    expect(arcAngle()).toBe(0)
  })

  it('keeps nearby values apart', () => {
    radialBar([50.1, 50.2], { startAngle: -90, endAngle: 90 })

    expect(arcAngle(0)).toBeCloseTo(90.18, 5)
    expect(arcAngle(1)).toBeCloseTo(90.36, 5)
  })

  it('ends the gauge value arc where the needle points', () => {
    const chart = radialBar(
      [50.3],
      { shape: 'needle', needle: { showValueArc: true } },
      'gauge',
    )
    const start = chart.w.config.plotOptions.radialBar.startAngle

    expect(start + arcAngle()).toBeCloseTo(needleAngle(), 5)
  })
})
