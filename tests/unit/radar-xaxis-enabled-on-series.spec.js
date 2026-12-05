// Regression for https://github.com/apexcharts/apexcharts.js/issues/3593
//
// Radar draws its category labels through DataLabels.plotDataLabelsText with
// the category index in the series slot, so `dataLabels.enabledOnSeries`
// dropped every category whose index wasn't listed. The first dropped label
// came back null and the click binding on it threw, so the render rejected
// with no category labels at all.
import './__mocks__/ResizeObserver.js'
import ApexCharts from '../../src/entries/standard.js'

const CATEGORIES = ['Alpha', 'Beta', 'Gamma', 'Delta']

async function radar(dataLabels) {
  document.body.innerHTML = '<div id="chart" />'
  const chart = new ApexCharts(document.querySelector('#chart'), {
    chart: { type: 'radar', animations: { enabled: false } },
    series: [
      { name: 'A', data: [10, 20, 30, 40] },
      { name: 'B', data: [40, 30, 20, 10] },
    ],
    xaxis: { categories: CATEGORIES },
    dataLabels,
  })
  await chart.render()
  return chart
}

function categoryLabels(chart) {
  return [...chart.el.querySelectorAll('.apexcharts-xaxis-label')].map(
    (node) => node.textContent,
  )
}


describe('radar x-axis labels with dataLabels.enabledOnSeries', () => {
  it('draws every category when only one series has data labels', async () => {
    const chart = await radar({ enabled: true, enabledOnSeries: [1] })

    expect(categoryLabels(chart)).toEqual(CATEGORIES)
  })

  it('still limits the data labels to the listed series', async () => {
    const chart = await radar({ enabled: true, enabledOnSeries: [1] })

    const values = [
      ...chart.el.querySelectorAll('.apexcharts-datalabels text'),
    ].map((node) => node.textContent)
    expect(values).toEqual(['40', '30', '20', '10'])
  })

  it('draws every category when data labels are off', async () => {
    const chart = await radar({ enabled: false, enabledOnSeries: [0] })

    expect(categoryLabels(chart)).toEqual(CATEGORIES)
  })
})
