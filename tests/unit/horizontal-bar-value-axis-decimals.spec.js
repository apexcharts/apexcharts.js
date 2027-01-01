import { createChartWithOptions } from './utils/utils.js'

// The value axis of a horizontal bar chart printed one decimal whenever the
// range was below 4, so most ticks of a 0 to 0.05 axis read '0.0'.

const axisLabels = (data, xaxis = {}) => {
  const chart = createChartWithOptions({
    chart: {
      type: 'bar',
      height: 300,
      width: 500,
      animations: { enabled: false },
    },
    plotOptions: { bar: { horizontal: true } },
    series: [{ name: 's', data }],
    xaxis: { categories: ['A', 'B', 'C'], ...xaxis },
  })
  return Array.from(
    chart.el.querySelectorAll('.apexcharts-xaxis-label tspan'),
    (t) => t.textContent,
  ).reverse()
}

describe('horizontal bar value axis decimals', () => {
  it('labels small ticks with their own value', () => {
    expect(axisLabels([0.01, 0.03, 0.05])).toEqual([
      '0.00',
      '0.01',
      '0.02',
      '0.03',
      '0.04',
      '0.05',
    ])
  })

  it('counts the decimals of the first tick', () => {
    expect(axisLabels([0.95, 0.97, 1], { min: 0.95, max: 1 })).toEqual([
      '0.95',
      '0.96',
      '0.97',
      '0.98',
      '0.99',
      '1.00',
    ])
  })

  it.each([
    [[0.1, 0.23, 0.31], ['0.0', '0.1', '0.2', '0.3', '0.4']],
    [[1, 3, 5], ['0', '1', '2', '3', '4', '5']],
  ])('keeps the labels of %j', (data, expected) => {
    expect(axisLabels(data)).toEqual(expected)
  })
})
