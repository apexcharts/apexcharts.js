// The cartesian tooltip wrote some data straight into HTML: a goal value, a
// point's z, a string range end in a combo chart, and a category that the
// library's own axis formatter (a converted category axis, a jitter band
// axis) or an axis label formatter handed over. '<img src=x onerror=...>'
// became a live element. These now show as text; markup that
// tooltip.x/y/z.formatter or xaxis.tooltip.formatter adds is still the HTML
// those options document, and numbers format as before.
import { describe, it, expect } from 'vitest'
import './__mocks__/ResizeObserver.js'
import ApexCharts from '../../src/entries/standard.js'

const EVIL = '<img src=x onerror="window.__pwned=1">'

async function mount(options) {
  document.body.innerHTML = '<div id="chart"></div>'
  const chart = new ApexCharts(document.querySelector('#chart'), {
    ...options,
    chart: {
      height: 300,
      width: 500,
      animations: { enabled: false },
      ...options.chart,
    },
  })
  await chart.render()
  return chart
}

const labelsOf = (chart) => chart.w.globals.tooltip.tooltipLabels
const valuesAt = (chart, i, j) => labelsOf(chart).getValuesToPrint({ i, j })

function hover(chart, i, j, shared = false) {
  const tt = chart.w.globals.tooltip
  tt.tooltipLabels.drawSeriesTexts({ shared, ttItems: tt.ttItems, i, j })
  return chart.w.dom.baseEl
}

// The text a value shows once written as HTML, and whether it made elements.
function asWritten(html) {
  const el = document.createElement('div')
  el.innerHTML = html
  return { text: el.textContent, img: el.querySelector('img') }
}

const goalSeries = (value, extra = {}) => [
  {
    name: 's',
    data: [
      {
        x: 'a',
        y: 5,
        goals: [{ name: 'g', value, strokeColor: '#f00', ...extra }],
      },
      { x: 'b', y: 6 },
    ],
  },
]

describe('goal values and colours', () => {
  it('a string goal value shows as text', async () => {
    const chart = await mount({
      chart: { type: 'bar' },
      series: goalSeries(EVIL),
    })
    const el = hover(chart, 0, 0)
    const val = el.querySelector('.apexcharts-tooltip-text-goals-value')
    expect(val.querySelector('img')).toBeNull()
    expect(val.textContent).toBe(EVIL)
    chart.destroy()
  })

  it('also on a line chart and when a tooltip.y.formatter hands it back', async () => {
    const chart = await mount({
      chart: { type: 'line' },
      series: goalSeries([EVIL]),
      tooltip: { y: { formatter: (v) => v } },
    })
    const [goal] = labelsOf(chart).formatGoalVals(
      labelsOf(chart).getFormatters(0),
      0,
      0,
    )
    expect(asWritten(goal.val).img).toBeNull()
    expect(asWritten(goal.val).text).toBe(EVIL)
    chart.destroy()
  })

  it('a goal colour cannot add a declaration to the marker style', async () => {
    const chart = await mount({
      chart: { type: 'bar' },
      series: goalSeries(4, {
        strokeColor: 'red; background-image: url(https://example.test/x)',
      }),
    })
    const el = hover(chart, 0, 0)
    const marker = el.querySelector(
      '.apexcharts-tooltip-text-goals-label .apexcharts-tooltip-marker',
    )
    expect(marker.style.backgroundImage).toBe('')
    chart.destroy()
  })

  it('a numeric goal formats as before, and formatter markup stays', async () => {
    const plain = await mount({
      chart: { type: 'bar' },
      series: goalSeries(4),
    })
    const val = hover(plain, 0, 0).querySelector(
      '.apexcharts-tooltip-text-goals-value',
    )
    expect(val.textContent).toBe('4')
    plain.destroy()

    const marked = await mount({
      chart: { type: 'bar' },
      series: goalSeries(4),
      tooltip: { y: { formatter: (v) => `<b>${v}</b>` } },
    })
    const b = hover(marked, 0, 0).querySelector(
      '.apexcharts-tooltip-text-goals-value b',
    )
    expect(b.textContent).toBe('4')
    marked.destroy()
  })
})

describe('z values', () => {
  const zSeries = (z) => [
    {
      name: 'a',
      data: [
        { x: 1, y: 2, z },
        { x: 2, y: 3, z: 5 },
      ],
    },
  ]

  it('a string or array z shows as text in the Size row', async () => {
    for (const z of [EVIL, [EVIL]]) {
      const chart = await mount({
        chart: { type: 'scatter' },
        series: zSeries(z),
      })
      const zVal = valuesAt(chart, 0, 0).zVal
      expect(asWritten(zVal).img).toBeNull()
      expect(asWritten(zVal).text).toBe(EVIL)
      const row = hover(chart, 0, 0).querySelector(
        '.apexcharts-tooltip-text-z-value',
      )
      expect(row.querySelector('img')).toBeNull()
      expect(row.textContent).toBe(EVIL)
      chart.destroy()
    }
  })

  it('a tooltip.z.formatter that hands z back is still text', async () => {
    const chart = await mount({
      chart: { type: 'scatter' },
      series: zSeries(EVIL),
      tooltip: { z: { formatter: (v) => v } },
    })
    expect(asWritten(valuesAt(chart, 0, 0).zVal).img).toBeNull()
    chart.destroy()
  })

  it('a numeric z reads as before and formatter markup stays', async () => {
    const plain = await mount({
      chart: { type: 'scatter' },
      series: zSeries(EVIL),
    })
    expect(asWritten(valuesAt(plain, 0, 1).zVal).text).toBe('5')
    plain.destroy()

    const marked = await mount({
      chart: { type: 'scatter' },
      series: zSeries(EVIL),
      tooltip: { z: { formatter: (v) => `<b>${v}</b>` } },
    })
    expect(valuesAt(marked, 0, 1).zVal).toBe('<b>5</b>')
    marked.destroy()
  })

  it('a point with no z still hides the row', async () => {
    const chart = await mount({
      chart: { type: 'scatter' },
      series: [
        { name: 'a', data: [{ x: 1, y: 2, z: 4 }] },
        { name: 'b', data: [{ x: 1, y: 3 }] },
      ],
    })
    expect(valuesAt(chart, 1, 0).zVal).toBeNull()
    chart.destroy()
  })
})

describe('range ends in a combo chart', () => {
  const combo = (extra = {}) => ({
    chart: { type: 'line' },
    series: [
      {
        type: 'line',
        name: 'L',
        data: [
          { x: 'A', y: 5 },
          { x: 'B', y: 6 },
        ],
      },
      {
        type: 'rangeArea',
        name: 'R',
        data: [
          { x: 'A', y: [EVIL, 10] },
          { x: 'B', y: [3, 11] },
        ],
      },
    ],
    ...extra,
  })

  it('a string range end shows as text', async () => {
    const chart = await mount(combo())
    const l = labelsOf(chart)
    const val = l.formatYValue(l.getFormatters(1), 1, 0)
    expect(asWritten(val).img).toBeNull()
    expect(asWritten(val).text).toBe(`${EVIL} - 10`)
    const el = hover(chart, 1, 0, true)
    for (const v of el.querySelectorAll('.apexcharts-tooltip-text-y-value')) {
      expect(v.querySelector('img')).toBeNull()
    }
    chart.destroy()
  })

  it('numeric ends format as before and formatter markup stays', async () => {
    const plain = await mount(combo())
    const l = labelsOf(plain)
    expect(l.formatYValue(l.getFormatters(1), 1, 1)).toBe('3 - 11')
    plain.destroy()

    const marked = await mount(
      combo({ tooltip: { y: { formatter: (v) => `<b>${v}</b>` } } }),
    )
    const m = labelsOf(marked)
    expect(m.formatYValue(m.getFormatters(1), 1, 1)).toBe(
      '<b>3</b> - <b>11</b>',
    )
    marked.destroy()
  })
})

describe('tooltip title and x-axis label', () => {
  it('a converted category axis shows its category as text', async () => {
    const chart = await mount({
      chart: { type: 'line' },
      series: [{ name: 's', data: [1, 2] }],
      xaxis: { categories: [EVIL, 'b'] },
    })
    expect(chart.w.config.xaxis.convertedCatToNumeric).toBe(true)
    const v = valuesAt(chart, 0, 0)
    expect(asWritten(v.xVal).img).toBeNull()
    expect(asWritten(v.xVal).text).toBe(EVIL)
    expect(v.xAxisTTVal).toBe(v.xVal)
    const title = hover(chart, 0, 0, true).querySelector(
      '.apexcharts-tooltip-title',
    )
    expect(title.querySelector('img')).toBeNull()
    expect(title.textContent).toBe(EVIL)
    chart.destroy()
  })

  it('so does a scatter x string', async () => {
    const chart = await mount({
      chart: { type: 'scatter' },
      series: [
        {
          name: 's',
          data: [
            { x: EVIL, y: 1 },
            { x: 'b', y: 2 },
          ],
        },
      ],
    })
    const v = valuesAt(chart, 0, 0)
    expect(asWritten(v.xVal).img).toBeNull()
    expect(asWritten(v.xVal).text).toBe(EVIL)
    chart.destroy()
  })

  it('a jitter band label shows as text, compact and reference form', async () => {
    const compact = await mount({
      chart: { type: 'scatter' },
      plotOptions: { scatter: { jitter: { enabled: true } } },
      series: [
        {
          name: 's',
          data: [
            { x: EVIL, y: [1, 2, 3] },
            { x: 'b', y: [2, 3] },
          ],
        },
      ],
    })
    let v = valuesAt(compact, 0, 0)
    expect(asWritten(v.xVal).img).toBeNull()
    expect(asWritten(v.xVal).text).toBe(EVIL)
    expect(asWritten(v.xAxisTTVal).img).toBeNull()
    compact.destroy()

    const reference = await mount({
      chart: { type: 'scatter' },
      plotOptions: { scatter: { jitter: { enabled: true } } },
      xaxis: { categories: [EVIL, 'b'] },
      series: [
        {
          name: 's',
          data: [
            { x: 0, y: 1 },
            { x: 1, y: 2 },
          ],
        },
      ],
    })
    v = valuesAt(reference, 0, 0)
    expect(asWritten(v.xVal).img).toBeNull()
    expect(asWritten(v.xVal).text).toBe(EVIL)
    reference.destroy()
  })

  it('an axis label formatter that adds text does not make the title HTML', async () => {
    const bar = await mount({
      chart: { type: 'bar' },
      series: [{ name: 's', data: [1, 2] }],
      xaxis: {
        categories: [EVIL, 'b'],
        labels: { formatter: (v) => 'Q ' + v },
      },
    })
    let v = valuesAt(bar, 0, 0)
    expect(asWritten(v.xVal).img).toBeNull()
    expect(asWritten(v.xVal).text).toBe('Q ' + EVIL)
    bar.destroy()

    const horizontal = await mount({
      chart: { type: 'bar' },
      plotOptions: { bar: { horizontal: true } },
      series: [{ name: 's', data: [1, 2] }],
      xaxis: { categories: [EVIL, 'b'] },
      yaxis: { labels: { formatter: (v) => 'Q ' + v } },
    })
    v = valuesAt(horizontal, 0, 0)
    expect(asWritten(v.xVal).img).toBeNull()
    expect(asWritten(v.xVal).text).toBe('Q ' + EVIL)
    horizontal.destroy()
  })

  it('a tooltip.x.formatter that looks the category up is still text', async () => {
    const chart = await mount({
      chart: { type: 'line' },
      series: [{ name: 's', data: [1, 2] }],
      xaxis: { categories: [EVIL, 'b'] },
      tooltip: {
        x: { formatter: (x, o) => [EVIL, 'b'][o.dataPointIndex] },
      },
    })
    expect(asWritten(valuesAt(chart, 0, 0).xVal).img).toBeNull()
    chart.destroy()
  })

  it('markup a tooltip.x or xaxis.tooltip formatter adds stays', async () => {
    const chart = await mount({
      chart: { type: 'line' },
      series: [{ name: 's', data: [1, 2] }],
      xaxis: {
        categories: ['a', 'b'],
        tooltip: { formatter: (x) => `<i>${x}</i>` },
      },
      tooltip: { x: { formatter: (x) => `<b>${x}</b>` } },
    })
    const v = valuesAt(chart, 0, 0)
    expect(v.xVal).toBe('<b>1</b>')
    expect(v.xAxisTTVal).toBe('<i>1</i>')
    chart.destroy()
  })

  it('a numeric x formats as before', async () => {
    const chart = await mount({
      chart: { type: 'line' },
      xaxis: { type: 'numeric' },
      series: [
        {
          name: 's',
          data: [
            { x: 10, y: 1 },
            { x: 20, y: 2 },
          ],
        },
      ],
    })
    const v = valuesAt(chart, 0, 0)
    expect(v.xVal).toBe(String(chart.w.formatters.xLabelFormatter(10, {})))
    expect(v.xAxisTTVal).toBe(v.xVal)
    chart.destroy()
  })
})
