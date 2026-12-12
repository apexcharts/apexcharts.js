// Round two for the cartesian tooltip's data values and titles.
// Values (a goal, a range end, a z) follow one rule: a number, or a string
// that reads as one, cannot carry markup, so what its formatter returns is
// written as returned (an axis formatter's '&euro;' reads as the sign). Any
// other string is data: a tooltip.y/z.formatter is given it escaped, so the
// markup the formatter adds stays and the data inside it stays text, and
// with no such formatter it shows as text. Titles: a multi-line category
// handed back through String(v) or v + '', or the hovered datum's own x read
// back out of the config, is a hand-back and shows as text.
// '<img src=x onerror=...>' must never become an element.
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
const goalsAt = (chart, i, j) =>
  labelsOf(chart).formatGoalVals(labelsOf(chart).getFormatters(i), i, j)

function hover(chart, i, j, shared = false) {
  const tt = chart.w.globals.tooltip
  tt.tooltipLabels.drawSeriesTexts({ shared, ttItems: tt.ttItems, i, j })
  return chart.w.dom.baseEl
}

// The text a value shows once written as HTML, and whether it made elements.
function asWritten(html) {
  const el = document.createElement('div')
  el.innerHTML = html
  return { text: el.textContent, img: el.querySelector('img'), el }
}

const goalSeries = (goals) => [
  {
    name: 's',
    data: [
      { x: 'a', y: 10, goals },
      { x: 'b', y: 20 },
    ],
  },
]

describe('goal values', () => {
  it('a numeric string goal reads as its axis formatter made it', async () => {
    const chart = await mount({
      chart: { type: 'bar' },
      series: goalSeries([
        { name: 'num', value: 12, strokeColor: '#f00' },
        { name: 'str', value: '15', strokeColor: '#00f' },
      ]),
      yaxis: { labels: { formatter: (v) => v + ' &euro;' } },
    })
    const [num, str] = goalsAt(chart, 0, 0)
    expect(num.val).toBe('12 &euro;')
    expect(str.val).toBe('15 &euro;')
    const val = hover(chart, 0, 0).querySelector(
      '.apexcharts-tooltip-text-goals-value',
    )
    expect(val.textContent).toContain('15 €')
    expect(val.textContent).not.toContain('&euro;')
    chart.destroy()
  })

  it('a string goal through a number-decorating tooltip.y.formatter stays text', async () => {
    for (const [formatter, expected] of [
      [(v) => '$' + v, '$' + EVIL],
      [(v) => v + ' %', EVIL + ' %'],
    ]) {
      const chart = await mount({
        chart: { type: 'bar' },
        series: goalSeries([{ name: 'g', value: EVIL, strokeColor: '#f00' }]),
        tooltip: { y: { formatter } },
      })
      const [goal] = goalsAt(chart, 0, 0)
      expect(asWritten(goal.val).img).toBeNull()
      expect(asWritten(goal.val).text).toBe(expected)
      const val = hover(chart, 0, 0).querySelector(
        '.apexcharts-tooltip-text-goals-value',
      )
      expect(val.querySelector('img')).toBeNull()
      expect(val.textContent).toBe(expected)
      chart.destroy()
    }
  })

  it('markup the formatter adds to a string goal stays, the data inside is text', async () => {
    const chart = await mount({
      chart: { type: 'bar' },
      series: goalSeries([{ name: 'g', value: EVIL, strokeColor: '#f00' }]),
      tooltip: { y: { formatter: (v) => `<b>${v}</b>` } },
    })
    const [goal] = goalsAt(chart, 0, 0)
    const w = asWritten(goal.val)
    expect(w.img).toBeNull()
    expect(w.el.querySelector('b').textContent).toBe(EVIL)
    chart.destroy()
  })

  it('a formatter that reads the string goal back out of the config is text', async () => {
    const chart = await mount({
      chart: { type: 'bar' },
      series: goalSeries([{ name: 'g', value: EVIL, strokeColor: '#f00' }]),
      tooltip: {
        y: {
          formatter: (v, o) =>
            o.w.config.series[o.seriesIndex].data[o.dataPointIndex].goals?.[0]
              ?.value ?? v,
        },
      },
    })
    const [goal] = goalsAt(chart, 0, 0)
    expect(asWritten(goal.val).img).toBeNull()
    expect(asWritten(goal.val).text).toBe(EVIL)
    chart.destroy()
  })

  it('a numeric goal with a tooltip.y.formatter gets the number', async () => {
    const seen = []
    const chart = await mount({
      chart: { type: 'bar' },
      series: goalSeries([{ name: 'g', value: 12, strokeColor: '#f00' }]),
      tooltip: {
        y: {
          formatter: (v) => {
            seen.push(v)
            return `<i>${v} &deg;</i>`
          },
        },
      },
    })
    seen.length = 0
    const [goal] = goalsAt(chart, 0, 0)
    expect(seen).toEqual([12])
    expect(goal.val).toBe('<i>12 &deg;</i>')
    chart.destroy()
  })
})

describe('range ends in a combo chart', () => {
  const combo = (start, extra = {}) => ({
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
          { x: 'A', y: [start, 10] },
          { x: 'B', y: [3, 11] },
        ],
      },
    ],
    ...extra,
  })

  it('numeric ends keep an axis formatter entity', async () => {
    const chart = await mount(
      combo(1, { yaxis: { labels: { formatter: (v) => v + ' &deg;C' } } }),
    )
    const l = labelsOf(chart)
    expect(l.formatYValue(l.getFormatters(1), 1, 1)).toBe(
      '3 &deg;C - 11 &deg;C',
    )
    chart.destroy()
  })

  it('a string end through a tooltip.y.formatter stays text', async () => {
    const chart = await mount(
      combo(EVIL, { tooltip: { y: { formatter: (v) => '$' + v } } }),
    )
    const l = labelsOf(chart)
    const val = l.formatYValue(l.getFormatters(1), 1, 0)
    expect(asWritten(val).img).toBeNull()
    expect(asWritten(val).text).toBe('$' + EVIL + ' - $10')
    const el = hover(chart, 1, 0, true)
    expect(el.querySelector('.apexcharts-tooltip img')).toBeNull()
    chart.destroy()
  })

  it('a string end with no tooltip formatter still shows as text', async () => {
    const chart = await mount(
      combo(EVIL, { yaxis: { labels: { formatter: (v) => v + ' u' } } }),
    )
    const l = labelsOf(chart)
    const val = l.formatYValue(l.getFormatters(1), 1, 0)
    expect(asWritten(val).img).toBeNull()
    expect(asWritten(val).text).toBe(EVIL + ' u - 10 u')
    chart.destroy()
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

  it('a string z through a number-decorating tooltip.z.formatter stays text', async () => {
    for (const type of ['scatter', 'bubble']) {
      const chart = await mount({
        chart: { type },
        series: zSeries(EVIL),
        tooltip: { z: { formatter: (v) => v + ' kg' } },
      })
      const zVal = valuesAt(chart, 0, 0).zVal
      expect(asWritten(zVal).img).toBeNull()
      expect(asWritten(zVal).text).toBe(EVIL + ' kg')
      const row = hover(chart, 0, 0).querySelector(
        '.apexcharts-tooltip-text-z-value',
      )
      expect(row.querySelector('img')).toBeNull()
      expect(row.textContent).toBe(EVIL + ' kg')
      chart.destroy()
    }
  })

  it('a numeric or numeric string z keeps its formatter entity', async () => {
    const chart = await mount({
      chart: { type: 'scatter' },
      series: zSeries('15'),
      tooltip: { z: { formatter: (v) => v + ' &euro;' } },
    })
    expect(valuesAt(chart, 0, 0).zVal).toBe('15 &euro;')
    expect(valuesAt(chart, 0, 1).zVal).toBe('5 &euro;')
    chart.destroy()
  })

  it('a z.formatter that reads the string z back out of the config is text', async () => {
    const chart = await mount({
      chart: { type: 'scatter' },
      series: zSeries(EVIL),
      tooltip: {
        z: { formatter: (v, w) => w.config.series[0].data[0].z },
      },
    })
    const zVal = valuesAt(chart, 0, 0).zVal
    expect(asWritten(zVal).img).toBeNull()
    expect(asWritten(zVal).text).toBe(EVIL)
    chart.destroy()
  })
})

describe('tooltip title hand-backs', () => {
  const multiLine = ['t', EVIL]

  it('a multi-line category handed back through String(v) or v + "" is text', async () => {
    for (const horizontal of [false, true]) {
      for (const formatter of [(v) => String(v), (v) => v + '', (v) => `${v}`]) {
        const chart = await mount({
          chart: { type: 'bar' },
          plotOptions: { bar: { horizontal } },
          series: [{ name: 's', data: [10, 20, 30] }],
          xaxis: {
            categories: [multiLine, 'b', 'c'],
            tooltip: { formatter },
          },
          tooltip: { x: { formatter } },
        })
        const v = valuesAt(chart, 0, 0)
        for (const html of [v.xVal, v.xAxisTTVal]) {
          expect(asWritten(html).img).toBeNull()
          expect(asWritten(html).text).toContain(EVIL)
        }
        chart.destroy()
      }
    }
  })

  it('so is a converted axis category read from categoryLabels', async () => {
    const chart = await mount({
      chart: { type: 'line' },
      series: [{ name: 's', data: [10, 20, 30] }],
      xaxis: { categories: [multiLine, 'b', 'c'] },
      tooltip: {
        x: {
          formatter: (v, o) =>
            String(o.w.globals.categoryLabels[o.dataPointIndex]),
        },
      },
    })
    expect(chart.w.config.xaxis.convertedCatToNumeric).toBe(true)
    const v = valuesAt(chart, 0, 0)
    expect(asWritten(v.xVal).img).toBeNull()
    expect(asWritten(v.xVal).text).toContain(EVIL)
    chart.destroy()
  })

  it("the hovered datum's own x read from the config is text", async () => {
    const own = (v, o) =>
      o.w.config.series[o.seriesIndex].data[o.dataPointIndex].x
    for (const x of [EVIL, ['t', EVIL]]) {
      for (const formatter of [own, (v, o) => String(own(v, o))]) {
        const chart = await mount({
          chart: { type: 'line' },
          series: [
            {
              name: 'A',
              data: [
                { x: 'a', y: 1 },
                { x: 'b', y: 2 },
                { x: 'c', y: 3 },
              ],
            },
            {
              name: 'B',
              data: [
                { x: 'b', y: 3 },
                { x, y: 4 },
              ],
            },
          ],
          tooltip: { x: { formatter } },
        })
        const v = valuesAt(chart, 1, 1)
        expect(asWritten(v.xVal).img).toBeNull()
        expect(asWritten(v.xVal).text).toContain(EVIL)
        const title = hover(chart, 1, 1).querySelector(
          '.apexcharts-tooltip-title',
        )
        expect(title.querySelector('img')).toBeNull()
        chart.destroy()
      }
    }
  })

  it('markup a tooltip.x.formatter adds around a category still renders', async () => {
    const chart = await mount({
      chart: { type: 'bar' },
      series: [{ name: 's', data: [10, 20] }],
      xaxis: { categories: [['t', 'u'], 'b'] },
      tooltip: { x: { formatter: (v) => `<b>${[].concat(v).join('/')}</b>` } },
    })
    const w = asWritten(valuesAt(chart, 0, 0).xVal)
    expect(w.el.querySelector('b').textContent).toBe('t/u')
    chart.destroy()
  })
})
