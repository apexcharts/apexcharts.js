import { createChartWithOptions } from './utils/utils.js'

// Ticks are built by adding stepSize repeatedly, so on an axis from -0.4 the
// tick at zero came out as -5.551115e-17 and was labelled "-0.0".
describe('y-axis zero tick', () => {
  const yLabels = (chart) => [
    ...new Set(
      [...chart.el.querySelectorAll('.apexcharts-yaxis-label')].map(
        (n) => n.textContent,
      ),
    ),
  ]

  it('is exactly zero on an axis that crosses zero with a fractional step', () => {
    const chart = createChartWithOptions({
      chart: { type: 'line', height: 300, width: 500 },
      series: [{ data: [-0.3, 0.7] }],
    })
    const scale = chart.w.globals.yAxisScale[0]
    expect(scale.result).toContain(0)
    expect(scale.result.every((v) => v === 0 || Math.abs(v) >= 0.1)).toBe(true)
    expect(yLabels(chart)).toContain('0.0')
    expect(yLabels(chart)).not.toContain('-0.0')
  })

  it('is exactly zero with a user min', () => {
    const chart = createChartWithOptions({
      chart: { type: 'line', height: 300, width: 500 },
      series: [{ data: [-0.3, 0.7] }],
      yaxis: { min: -0.3, decimalsInFloat: 3 },
    })
    expect(chart.w.globals.yAxisScale[0].result).toContain(0)
    expect(yLabels(chart)).not.toContain('-0.000')
  })
})
