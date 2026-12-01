import { describe, it, expect } from 'vitest'
import { createChartWithOptions } from './utils/utils.js'

/**
 * #4966: Tooltip formatting did not respect yaxis.seriesName because
 * Labels.getFormatters(i) indexed w.formatters.yLabelFormatters by the
 * series index `i` instead of the mapped y-axis index from
 * w.globals.seriesYAxisReverseMap[i].
 */
describe('issue 4966: tooltip y-axis formatter respects yaxis.seriesName', () => {
  it('uses the mapped y-axis formatter when seriesName groups multiple series', async () => {
    const chart = createChartWithOptions({
      chart: { type: 'line' },
      series: [
        { name: 'S1', data: [10, 20] },
        { name: 'S2', data: [30, 40] },
        { name: 'S3', data: [50, 60] },
      ],
      yaxis: [
        {
          seriesName: 'S1',
          labels: { formatter: (val) => `${val} S1` },
        },
        {
          opposite: true,
          seriesName: ['S2', 'S3'],
          labels: { formatter: (val) => `${val} S2` },
        },
      ],
    })
    await chart.render()

    const labels = chart.tooltip.tooltipLabels
    expect(labels.getFormatters(0).yLbFormatter(10)).toBe('10 S1')
    expect(labels.getFormatters(1).yLbFormatter(30)).toBe('30 S2')
    expect(labels.getFormatters(2).yLbFormatter(50)).toBe('50 S2')
    chart.destroy()
  })

  it('uses the mapped y-axis formatter when yaxis order differs from series order', async () => {
    const chart = createChartWithOptions({
      chart: { type: 'line' },
      series: [
        { name: 'First', data: [10, 20] },
        { name: 'Second', data: [30, 40] },
      ],
      yaxis: [
        {
          seriesName: 'Second',
          labels: { formatter: (val) => `${val} second-axis` },
        },
        {
          opposite: true,
          seriesName: 'First',
          labels: { formatter: (val) => `${val} first-axis` },
        },
      ],
    })
    await chart.render()

    const labels = chart.tooltip.tooltipLabels
    expect(labels.getFormatters(0).yLbFormatter(10)).toBe('10 first-axis')
    expect(labels.getFormatters(1).yLbFormatter(30)).toBe('30 second-axis')
    chart.destroy()
  })
})
