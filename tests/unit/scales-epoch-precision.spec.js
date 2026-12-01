import { afterEach, describe, expect, it } from 'vitest'
import Scales from '../../src/modules/Scales.js'
import { createChartWithOptions } from './utils/utils.js'

let chart

afterEach(() => {
  chart?.destroy()
  chart = undefined
})

describe('scale tick precision at large offsets', () => {
  it.each([Date.UTC(2024, 2, 12), -Date.UTC(2024, 2, 12)])(
    'keeps timeline ticks distinct after a 1468.8ms zoom near %s',
    async (epoch) => {
      chart = createChartWithOptions({
        chart: { type: 'rangeBar', width: 650, height: 350 },
        plotOptions: { bar: { horizontal: true } },
        xaxis: { type: 'datetime' },
        series: [
          { data: [{ x: 'Task', y: [epoch - 86400000, epoch + 86400000] }] },
        ],
      })
      const min = epoch + 0.25
      await chart.zoomX(min, min + 1468.8)

      const { result, niceMin, niceMax } = chart.w.globals.yAxisScale[0]
      expect(result.length).toBeGreaterThan(1)
      expect(niceMin).toBeLessThan(niceMax)
      expect(chart.w.globals.minY).toBeLessThan(chart.w.globals.maxY)
      for (let i = 1; i < result.length; i++) {
        expect(Number.isFinite(result[i])).toBe(true)
        expect(result[i]).toBeGreaterThan(result[i - 1])
      }
    },
  )

  it('keeps seven-digit rounding for ordinary fractional ticks', () => {
    chart = createChartWithOptions({
      chart: { type: 'line', width: 650, height: 350 },
      series: [{ data: [0, 1] }],
      yaxis: { min: 0, max: 1, tickAmount: 3 },
    })
    expect(new Scales(chart.w).niceScale(0, 1).result).toEqual([
      0, 0.3333333, 0.6666667, 1,
    ])
  })
})
