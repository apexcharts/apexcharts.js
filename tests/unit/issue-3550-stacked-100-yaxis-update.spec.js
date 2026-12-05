import { describe, it, expect } from 'vitest'
import { createChartWithOptions } from './utils/utils.js'

/**
 * #3550: an updateOptions() payload with a `yaxis` replaces the 0 to 100
 * bounds that 100% stacking puts on the value axis. forceYAxisUpdate only put
 * them back when the payload itself named `chart.stacked` and `stackType`, so
 * on a chart that was already 100% stacked the axis rescaled to the raw
 * totals while the bars stayed drawn as shares of 100.
 */

const render = (horizontal = false) =>
  createChartWithOptions({
    chart: {
      type: 'bar',
      width: 500,
      height: 350,
      stacked: true,
      stackType: '100%',
      animations: { enabled: false },
    },
    plotOptions: { bar: { horizontal } },
    series: [
      { name: 'A', data: [10, 20, 30] },
      { name: 'B', data: [30, 20, 10] },
    ],
    xaxis: { categories: ['a', 'b', 'c'] },
  })

const bounds = (chart) => [chart.w.globals.minY, chart.w.globals.maxY]

describe('Issue 3550: 100% stacked axis across updateOptions with a yaxis', () => {
  it('keeps 0 to 100 when only the yaxis is updated', async () => {
    const chart = render()
    expect(bounds(chart)).toEqual([0, 100])

    await chart.updateOptions({ yaxis: { title: { text: 'Share' } } })

    expect(bounds(chart)).toEqual([0, 100])
    expect(chart.w.config.yaxis[0].title.text).toBe('Share')
  })

  it('keeps 0 to 100 on a horizontal chart when series, categories and yaxis are updated', async () => {
    const chart = render(true)

    await chart.updateOptions({
      series: [{ data: [100, 200, 300] }, { data: [300, 200, 100] }],
      xaxis: { categories: ['x', 'y', 'z'] },
      yaxis: [{ labels: { show: true } }],
    })

    expect(bounds(chart)).toEqual([0, 100])
    const labels = Array.from(
      document.querySelectorAll('.apexcharts-xaxis-label'),
    ).map((l) => l.textContent)
    expect(labels).toContain('100')
    expect(labels).not.toContain('500')
  })

  it('drops the 0 to 100 bounds when the same update turns 100% stacking off', async () => {
    const chart = render()

    await chart.updateOptions({
      chart: { stackType: 'normal' },
      yaxis: { title: { text: 'Total' } },
    })

    expect(bounds(chart)[1]).toBeLessThan(100)
  })
})
