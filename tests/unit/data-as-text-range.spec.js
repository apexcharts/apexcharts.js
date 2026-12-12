// Range, dumbbell, streamgraph, box plot and candlestick tooltips build their
// own HTML. A category, a range start or end, a series name or colour and a
// box or candle value are data, so a value such as '<img src=x onerror=...>'
// shows as text. Markup a tooltip.x or tooltip.y formatter adds is still the
// HTML those options document, and numbers format as before.
import { describe, it, expect } from 'vitest'
import ApexCharts from '../../src/entries/standard.js'
import '../../src/features/dumbbell'
import '../../src/features/streamgraph'
import '../../src/entries/boxPlot.js'
import '../../src/entries/candlestick.js'

const EVIL = '<img src=x onerror="window.__pwned=1">'
const BAD_COLOR = 'red"><img src=y onerror="window.__pwned=1">'

async function mount(options) {
  document.body.innerHTML = '<div id="chart"></div>'
  options.chart = { height: 300, ...options.chart, animations: { enabled: false } }
  const chart = new ApexCharts(document.querySelector('#chart'), options)
  await chart.render()
  return chart
}

/** The default tooltip for one point, parsed the way the tooltip writes it. */
function tip(chart, seriesIndex = 0, dataPointIndex = 0) {
  const w = chart.w
  const html = w.config.tooltip.custom({
    ctx: chart.ctx,
    series: w.seriesData.series,
    seriesIndex,
    dataPointIndex,
    w,
  })
  const el = document.createElement('div')
  el.innerHTML = html
  return el
}

/** Nothing the data carried became an element or an attribute. */
function expectNoInjection(el) {
  expect(el.querySelector('img')).toBeNull()
  expect(el.querySelector('[onerror]')).toBeNull()
  el.querySelectorAll('[style]').forEach((n) => {
    expect(n.getAttribute('style')).not.toMatch(/["<>]/)
  })
}

const text = (el, sel) => el.querySelector(sel).textContent.trim()

describe('range tooltips show data as text', () => {
  it('a rangeBar column shows the category, values and colour safely', async () => {
    const chart = await mount({
      chart: { type: 'rangeBar' },
      series: [
        {
          name: 'A',
          color: BAD_COLOR,
          data: [
            { x: EVIL, y: [1, 3] },
            { x: ['<i>a</i>', 'b'], y: [2, 4] },
            { x: 'c', y: [EVIL, 5] },
          ],
        },
      ],
    })
    const a = tip(chart, 0, 0)
    expectNoInjection(a)
    expect(text(a, '.category')).toBe(EVIL + ':')
    expect(text(a, '.start-value')).toBe('1')
    expect(text(a, '.end-value')).toBe('3')

    const b = tip(chart, 0, 1)
    expect(b.querySelector('i')).toBeNull()
    expect(text(b, '.category')).toBe('<i>a</i> b:')

    const c = tip(chart, 0, 2)
    expectNoInjection(c)
    expect(text(c, '.start-value')).toBe(EVIL)
    chart.destroy()
  })

  it('markup a tooltip.y formatter adds to start and end stays HTML', async () => {
    const chart = await mount({
      chart: { type: 'rangeBar' },
      series: [{ name: 'A', data: [{ x: 'a', y: [1, 3] }] }],
      tooltip: { y: { formatter: (v) => `<b>${v}</b>` } },
    })
    const el = tip(chart)
    expect(el.querySelector('.start-value b').textContent).toBe('1')
    expect(el.querySelector('.end-value b').textContent).toBe('3')
    chart.destroy()
  })

  it('a timeline shows the category as text, also through an identity tooltip.x formatter', async () => {
    const t0 = Date.UTC(2020, 0, 1)
    const t1 = Date.UTC(2020, 0, 5)
    const series = [{ name: 'A', data: [{ x: EVIL, y: [t0, t1] }] }]
    const base = {
      chart: { type: 'rangeBar' },
      plotOptions: { bar: { horizontal: true } },
      xaxis: { type: 'datetime' },
    }

    let chart = await mount({ ...base, series })
    let el = tip(chart)
    expectNoInjection(el)
    expect(text(el, '.category')).toBe(EVIL + ':')
    expect(text(el, '.start-value')).toMatch(/2020|Jan/)
    chart.destroy()

    chart = await mount({ ...base, series, tooltip: { x: { formatter: (v) => v } } })
    el = tip(chart)
    expectNoInjection(el)
    expect(text(el, '.category')).toBe(EVIL + ':')
    chart.destroy()
  })

  it('markup a tooltip.x formatter adds on a timeline stays HTML', async () => {
    const t0 = Date.UTC(2020, 0, 1)
    const chart = await mount({
      chart: { type: 'rangeBar' },
      plotOptions: { bar: { horizontal: true } },
      xaxis: { type: 'datetime' },
      series: [{ name: 'A', data: [{ x: 'a', y: [t0, t0 + 864e5] }] }],
      tooltip: { x: { formatter: (v) => `<b>${v}</b>` } },
    })
    const el = tip(chart)
    expect(el.querySelector('.category b').textContent).toBe('a')
    expect(el.querySelector('.start-value b').textContent).toBe(String(t0))
    chart.destroy()
  })

  it('what an axis label formatter makes of the data is still text', async () => {
    const chart = await mount({
      chart: { type: 'rangeBar' },
      series: [{ name: 'A', data: [{ x: EVIL, y: [EVIL, 3] }] }],
      xaxis: { labels: { formatter: (v) => 'x ' + v } },
      yaxis: { labels: { formatter: (v) => '$' + v } },
    })
    const el = tip(chart)
    expectNoInjection(el)
    expect(text(el, '.category')).toBe('x ' + EVIL + ':')
    expect(text(el, '.start-value')).toBe('$' + EVIL)
    expect(text(el, '.end-value')).toBe('$3')
    chart.destroy()
  })

  it('a rangeArea shows the category and an end value as text', async () => {
    const chart = await mount({
      chart: { type: 'rangeArea' },
      series: [
        {
          name: 'A',
          color: BAD_COLOR,
          data: [
            { x: EVIL, y: [2, EVIL] },
            { x: 'b', y: [3, 6] },
          ],
        },
      ],
    })
    const el = tip(chart)
    expectNoInjection(el)
    expect(text(el, '.category')).toBe(EVIL + ':')
    expect(text(el, '.end-value')).toBe(EVIL)
    const ok = tip(chart, 0, 1)
    expect(text(ok, '.start-value')).toBe('3')
    expect(text(ok, '.end-value')).toBe('6')
    chart.destroy()
  })
})

describe('dumbbell and streamgraph tooltips show data as text', () => {
  it('the dumbbell pair form shows the category as text', async () => {
    const chart = await mount({
      chart: { type: 'dumbbell' },
      series: [{ name: 'A', data: [{ x: EVIL, y: [10, 40] }] }],
    })
    const el = tip(chart)
    expectNoInjection(el)
    expect(text(el, '.category')).toBe(EVIL + ':')
    chart.destroy()
  })

  it('the dumbbell series form shows the category, names and colour safely', async () => {
    const chart = await mount({
      chart: { type: 'dumbbell' },
      series: [
        { name: EVIL, color: BAD_COLOR, data: [{ x: EVIL, y: 80 }] },
        { name: '2024', data: [{ x: EVIL, y: 95 }] },
      ],
    })
    const el = tip(chart)
    expectNoInjection(el)
    expect(text(el, '.category')).toBe(EVIL)
    const names = [...el.querySelectorAll('.series-name')].map((n) =>
      n.textContent.trim(),
    )
    expect(names).toContain(EVIL)
    expect(names).toContain('2024')
    const values = [
      ...el.querySelectorAll('.apexcharts-tooltip-dumbbell-endpoint .value'),
    ].map((n) => n.textContent.trim())
    expect(values).toEqual(['80', '95'])
    chart.destroy()
  })

  it('markup a tooltip.y formatter adds to a dumbbell value stays HTML', async () => {
    const chart = await mount({
      chart: { type: 'dumbbell' },
      series: [
        { name: 'a', data: [{ x: 'r', y: 80 }] },
        { name: 'b', data: [{ x: 'r', y: 95 }] },
      ],
      tooltip: { y: { formatter: (v) => `<b>${v}</b>` } },
    })
    const bold = tip(chart).querySelectorAll(
      '.apexcharts-tooltip-dumbbell-endpoint .value b',
    )
    expect([...bold].map((b) => b.textContent)).toEqual(['80', '95'])
    chart.destroy()
  })

  it('a streamgraph shows the title, band names and colour safely', async () => {
    const chart = await mount({
      chart: { type: 'streamgraph', width: 600 },
      xaxis: { categories: [EVIL, 'b', 'c'] },
      series: [
        { name: EVIL, color: BAD_COLOR, data: [3, 5, 8] },
        { name: 'B', data: [7, 6, 2] },
      ],
    })
    const el = tip(chart)
    expectNoInjection(el)
    expect(text(el, '.apexcharts-tooltip-title')).toBe(EVIL)
    const names = [
      ...el.querySelectorAll('.apexcharts-tooltip-stream-band .series-name'),
    ].map((n) => n.textContent)
    expect(names).toContain(EVIL)
    expect(names).toContain('B')
    expect(text(el, '.apexcharts-tooltip-stream-total .value')).toBe('10')
    chart.destroy()
  })

  it('a tooltip.x formatter on a numbered category axis keeps its markup, not the data', async () => {
    const opts = (formatter) => ({
      chart: { type: 'streamgraph', width: 600 },
      xaxis: { categories: [EVIL, 'b'] },
      series: [
        { name: 'A', data: [3, 5] },
        { name: 'B', data: [7, 6] },
      ],
      tooltip: { x: { formatter } },
    })
    // a formatter that looks the category up and hands it back unchanged
    let chart = await mount(
      opts((v, o) =>
        o?.w
          ? o.w.config.xaxis.labels.formatter.categoryNames[Math.floor(v) - 1]
          : v,
      ),
    )
    let el = tip(chart)
    expectNoInjection(el)
    expect(text(el, '.apexcharts-tooltip-title')).toBe(EVIL)
    chart.destroy()

    chart = await mount(opts((v) => `<b>${v}</b>`))
    el = tip(chart)
    expect(el.querySelector('.apexcharts-tooltip-title b').textContent).toBe(
      '1',
    )
    chart.destroy()
  })
})

describe('box plot and candlestick tooltips show values as text', () => {
  it('a box plot shows a string value as text and numbers as before', async () => {
    const chart = await mount({
      chart: { type: 'boxPlot' },
      series: [
        {
          name: 'r',
          data: [
            { x: 'a', y: [EVIL, 2, EVIL, 4, 6] },
            { x: 'b', y: [-5, -2, 0, 3, 6] },
          ],
        },
      ],
    })
    const el = tip(chart)
    expectNoInjection(el)
    const values = [...el.querySelectorAll('.value')].map((n) => n.textContent)
    expect(values).toEqual([EVIL, '2', EVIL, '4', '6'])
    const ok = tip(chart, 0, 1)
    expect([...ok.querySelectorAll('.value')].map((n) => n.textContent)).toEqual(
      ['-5', '-2', '0', '3', '6'],
    )
    chart.destroy()
  })

  it('a candlestick shows a string value as text', async () => {
    const chart = await mount({
      chart: { type: 'candlestick' },
      series: [{ name: 'c', data: [{ x: 1, y: [1, EVIL, 0, 2] }] }],
    })
    const el = tip(chart)
    expectNoInjection(el)
    const values = [...el.querySelectorAll('.value')].map((n) => n.textContent)
    expect(values).toEqual(['1', EVIL, '0', '2'])
    chart.destroy()
  })
})
