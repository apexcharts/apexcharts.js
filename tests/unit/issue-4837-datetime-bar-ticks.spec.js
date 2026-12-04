import './__mocks__/ResizeObserver.js'
import ApexCharts from '../../src/entries/standard.js'

/**
 * #4837: a bar chart on a datetime x axis picked its tick interval from the
 * span alone, so three daily columns got a tick every six hours ("01 Jan
 * 06:00", "01 Jan 12:00", ...): more labels than bars, and times where the
 * data only has dates. A tick between two bars labels no bar, so bar-like
 * charts don't tick finer than the gap between their bars.
 */

const DAY = 864e5

afterEach(() => {
  document.body.innerHTML = ''
})

async function mount(options) {
  document.body.innerHTML = '<div id="chart"></div>'
  const chart = new ApexCharts(document.querySelector('#chart'), {
    ...options,
    chart: {
      width: 600,
      height: 300,
      animations: { enabled: false },
      ...options.chart,
    },
  })
  await chart.render()
  return chart
}

const labels = (chart) =>
  [...chart.el.querySelectorAll('.apexcharts-xaxis-label')].map(
    (n) => n.textContent,
  )

const days = [Date.UTC(2011, 0, 1), Date.UTC(2011, 0, 2), Date.UTC(2011, 0, 3)]

describe('Issue 4837: datetime ticks on a bar chart', () => {
  it('gives three daily columns one label per day (the report)', async () => {
    const chart = await mount({
      chart: { type: 'bar' },
      series: [{ name: 'PRODUCT A', data: [44, 55, 41] }],
      xaxis: {
        type: 'datetime',
        categories: ['01/01/2011 GMT', '01/02/2011 GMT', '01/03/2011 GMT'],
      },
    })
    expect(chart.ctx.timeScale.tickInterval).toMatchObject({
      unit: 'day',
      step: 1,
    })
    expect(labels(chart)).toEqual(['01 Jan', '02 Jan', '03 Jan'])
  })

  it('does the same for columns in a line and column combo', async () => {
    const chart = await mount({
      chart: { type: 'line' },
      series: [
        { name: 'col', type: 'column', data: days.map((x, i) => [x, 40 + i]) },
        { name: 'line', type: 'line', data: days.map((x, i) => [x, 20 + i]) },
      ],
      xaxis: { type: 'datetime' },
    })
    expect(labels(chart)).toEqual(['01 Jan', '02 Jan', '03 Jan'])
  })

  it('ticks yearly bars by year, half-year bars by half year', async () => {
    const years = [2019, 2020, 2021, 2022, 2023, 2024, 2025]
    const yearly = await mount({
      chart: { type: 'bar' },
      series: [{ data: years.map((y, i) => [Date.UTC(y, 0, 1), i + 1]) }],
      xaxis: { type: 'datetime' },
    })
    expect(yearly.ctx.timeScale.tickInterval).toMatchObject({
      unit: 'year',
      step: 1,
    })

    // Jan 1 to Jul 1 is 181 days, a little more than the picker's 180-day
    // half year; that must not push the ticks up to whole years.
    const halves = [0, 6, 12, 18, 24].map((m) => Date.UTC(2021, m, 1))
    const halfYearly = await mount({
      chart: { type: 'bar' },
      series: [{ data: halves.map((x, i) => [x, i + 1]) }],
      xaxis: { type: 'datetime' },
    })
    expect(halfYearly.ctx.timeScale.tickInterval).toMatchObject({
      unit: 'month',
      step: 6,
    })
  })

  it('leaves lines, an explicit tickAmount and a zoom inside one gap alone', async () => {
    const line = await mount({
      chart: { type: 'line' },
      series: [{ data: days.map((x, i) => [x, i]) }],
      xaxis: { type: 'datetime' },
    })
    expect(line.ctx.timeScale.tickInterval).toMatchObject({
      unit: 'hour',
      step: 6,
    })

    const counted = await mount({
      chart: { type: 'bar' },
      series: [{ data: days.map((x, i) => [x, i]) }],
      xaxis: { type: 'datetime', tickAmount: 8 },
    })
    expect(counted.ctx.timeScale.tickInterval).toMatchObject({
      unit: 'hour',
      step: 6,
    })

    const zoomed = await mount({
      chart: { type: 'bar' },
      series: [{ data: days.map((x, i) => [x, i]) }],
      xaxis: {
        type: 'datetime',
        min: days[0] + 0.25 * DAY,
        max: days[0] + 0.75 * DAY,
      },
    })
    expect(zoomed.ctx.timeScale.tickInterval.unit).not.toBe('day')
    expect(labels(zoomed).length).toBeGreaterThan(1)
  })

  it('keeps more than one label on a window just wider than one gap', async () => {
    // A window of about 1.1 gaps holds a single day boundary, so daily ticks
    // would leave one label where main shows several.
    const tenDays = Array.from({ length: 10 }, (_, i) => [
      Date.UTC(2011, 0, 1 + i),
      10 + i,
    ])
    const from = Date.UTC(2011, 0, 3, 6)
    const to = Date.UTC(2011, 0, 4, 8, 24)

    const zoomed = await mount({
      chart: { type: 'bar', zoom: { enabled: true } },
      series: [{ data: tenDays }],
      xaxis: { type: 'datetime' },
    })
    zoomed.zoomX(from, to)
    await new Promise((resolve) => setTimeout(resolve, 0))
    expect(labels(zoomed).length).toBeGreaterThan(1)

    const windowed = await mount({
      chart: { type: 'bar' },
      series: [{ data: tenDays }],
      xaxis: { type: 'datetime', min: from, max: to },
    })
    expect(labels(windowed).length).toBeGreaterThan(1)
  })
})
