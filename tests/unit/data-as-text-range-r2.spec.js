// Range, box, violin and treemap branch tooltips, second pass. A value that
// is a number cannot carry markup, so what a formatter returns for it is
// written as it comes back (an entity such as '&deg;' renders). Any other
// value is data: a user formatter is handed it as escaped text, so markup the
// formatter adds stays and the data inside shows as text. Names given as
// arrays, and colours concatenated into a style attribute, are data too.
import { describe, it, expect } from 'vitest'
import ApexCharts from '../../src/entries/standard.js'
import '../../src/features/dumbbell'
import '../../src/entries/boxPlot.js'
import '../../src/entries/candlestick.js'
import '../../src/entries/raincloud.js'
import '../../src/entries/treemap.js'

const EVIL = '<img src=x onerror="window.__pwned=1">'
const BAD_COLOR =
  'red&#59 position:fixed&#59 background-image:url(https://x.invalid/b)"><img src=y onerror="window.__pwned=1">'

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
  const custom = Array.isArray(w.config.tooltip.custom)
    ? w.config.tooltip.custom[seriesIndex]
    : w.config.tooltip.custom
  const html = custom({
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

/** Nothing the data carried became an element, an attribute or a declaration. */
function expectNoInjection(el) {
  expect(el.querySelector('img')).toBeNull()
  expect(el.querySelector('[onerror]')).toBeNull()
  el.querySelectorAll('[style]').forEach((n) => {
    expect(n.getAttribute('style')).not.toMatch(/["<>&]/)
    expect(n.style.position).toBe('')
    expect(n.style.backgroundImage).toBe('')
  })
}

const text = (el, sel) => el.querySelector(sel).textContent.trim()

describe('range values: a number keeps what its formatter returns', () => {
  it('a y-axis label formatter entity renders for numeric start and end', async () => {
    for (const type of ['rangeBar', 'rangeArea']) {
      const chart = await mount({
        chart: { type },
        series: [
          {
            name: 'r',
            data: [
              { x: 'a', y: [1, 5] },
              { x: 'b', y: [2, '6'] },
            ],
          },
        ],
        yaxis: { labels: { formatter: (v) => v + ' &deg;C' } },
      })
      const a = tip(chart, 0, 0)
      expect(text(a, '.start-value')).toBe('1 °C')
      expect(text(a, '.end-value')).toBe('5 °C')
      // a numeric string is a number too
      const b = tip(chart, 0, 1)
      expect(text(b, '.end-value')).toBe('6 °C')
      chart.destroy()
    }
  })

  it('a tooltip.y formatter entity renders for numeric values', async () => {
    const chart = await mount({
      chart: { type: 'rangeBar' },
      series: [{ name: 'r', data: [{ x: 'a', y: [1, 5] }] }],
      tooltip: { y: { formatter: (v) => v + ' &euro;' } },
    })
    const el = tip(chart)
    expect(text(el, '.start-value')).toBe('1 €')
    expect(text(el, '.end-value')).toBe('5 €')
    chart.destroy()
  })

  it('a dumbbell endpoint keeps the entity a y-axis formatter returns', async () => {
    const chart = await mount({
      chart: { type: 'dumbbell' },
      series: [
        { name: 'a', data: [{ x: 'r', y: 80 }] },
        { name: 'b', data: [{ x: 'r', y: 95 }] },
      ],
      yaxis: { labels: { formatter: (v) => v + ' &deg;' } },
    })
    const values = [
      ...tip(chart).querySelectorAll('.apexcharts-tooltip-dumbbell-endpoint .value'),
    ].map((n) => n.textContent.trim())
    expect(values).toEqual(['80 °', '95 °'])
    chart.destroy()
  })
})

describe('range values: data a user formatter sees stays text', () => {
  const PREFIXED = '6' + EVIL

  it('a rangeArea end with a numeric prefix and a unit formatter shows as text', async () => {
    const chart = await mount({
      chart: { type: 'rangeArea' },
      tooltip: { y: { formatter: (v) => v + ' h' } },
      series: [
        {
          name: 's',
          data: [
            { x: 'A', y: [1, PREFIXED] },
            { x: 'B', y: [2, 6] },
            { x: 'C', y: [3, 7] },
          ],
        },
      ],
    })
    const el = tip(chart)
    expectNoInjection(el)
    expect(text(el, '.start-value')).toBe('1 h')
    expect(text(el, '.end-value')).toBe(PREFIXED + ' h')
    const ok = tip(chart, 0, 1)
    expect(text(ok, '.end-value')).toBe('6 h')
    chart.destroy()
  })

  it('markup a tooltip.y formatter adds around string data stays, the data does not', async () => {
    const chart = await mount({
      chart: { type: 'rangeBar' },
      tooltip: { y: { formatter: (v) => `<b>${v}</b>` } },
      series: [{ name: 's', data: [{ x: 'A', y: [EVIL, 3] }] }],
    })
    const el = tip(chart)
    expectNoInjection(el)
    expect(el.querySelector('.start-value b').textContent).toBe(EVIL)
    expect(el.querySelector('.end-value b').textContent).toBe('3')
    chart.destroy()
  })

  it('a y-axis label formatter around string data still shows text', async () => {
    const chart = await mount({
      chart: { type: 'rangeBar' },
      yaxis: { labels: { formatter: (v) => v + ' &deg;' } },
      series: [{ name: 's', data: [{ x: 'A', y: [EVIL, 3] }] }],
    })
    const el = tip(chart)
    expectNoInjection(el)
    expect(text(el, '.start-value')).toBe(EVIL + ' &deg;')
    expect(text(el, '.end-value')).toBe('3 °')
    chart.destroy()
  })

  it('a timeline tooltip.x formatter is handed string data as escaped text', async () => {
    const chart = await mount({
      chart: { type: 'rangeBar' },
      plotOptions: { bar: { horizontal: true } },
      tooltip: { x: { formatter: (v) => `<b>${v}</b> h` } },
      series: [{ name: 's', data: [{ x: 'A', y: [1, PREFIXED] }, { x: 'B', y: [2, 4] }] }],
    })
    const el = tip(chart)
    expectNoInjection(el)
    expect(el.querySelector('.end-value b').textContent).toBe(PREFIXED)
    expect(el.querySelector('.start-value b').textContent).toBe('1')
    chart.destroy()
  })
})

describe('array names and categories in range, box and violin tooltips', () => {
  const ARR = ['t', EVIL]

  it('a range title through an identity tooltip.y.title formatter shows as text', async () => {
    const chart = await mount({
      chart: { type: 'rangeBar' },
      tooltip: { y: { title: { formatter: (s) => s } } },
      series: [{ name: ARR, data: [{ x: 'A', y: [1, 5] }] }],
    })
    const el = tip(chart)
    expectNoInjection(el)
    expect(text(el, '.series-name')).toBe(String(ARR))
    chart.destroy()
  })

  it('a multi-line category handed back through String(v) shows as text', async () => {
    const chart = await mount({
      chart: { type: 'rangeBar' },
      tooltip: { x: { formatter: (v) => String(v) } },
      series: [{ name: 's', data: [{ x: ARR, y: [1, 5] }] }],
    })
    const el = tip(chart)
    expectNoInjection(el)
    expect(text(el, '.category')).toBe(String(ARR) + ':')
    chart.destroy()
  })

  it('violin and raincloud show an array series name as text', async () => {
    for (const type of ['violin', 'raincloud']) {
      const chart = await mount({
        chart: { type, width: 600 },
        series: [{ name: ARR, data: [{ x: 'A', y: [1, 2, 3, 4, 5, 6, 7] }] }],
      })
      const el = tip(chart)
      expectNoInjection(el)
      expect(text(el, '.apexcharts-tooltip-violin-name')).toBe(String(ARR))
      chart.destroy()
    }
  })

  it('a candlestick or box plot combo shows the other series name as text', async () => {
    const cases = [
      {
        chart: { type: 'candlestick' },
        series: [
          { name: ARR, type: 'line', data: [{ x: 'A', y: 3 }] },
          { name: 'c', type: 'candlestick', data: [{ x: 'A', y: [1, 5, 0, 3] }] },
        ],
      },
      {
        chart: { type: 'boxPlot' },
        series: [
          { name: ARR, type: 'scatter', data: [{ x: 'A', y: 3 }] },
          { name: 'b', type: 'boxPlot', data: [{ x: 'A', y: [1, 2, 3, 4, 5] }] },
        ],
      },
    ]
    for (const opts of cases) {
      const chart = await mount(opts)
      const el = tip(chart, 0, 0)
      expectNoInjection(el)
      const box = el.querySelector('.apexcharts-custom-tooltip')
      expect(box.textContent).toContain(String(ARR) + ':')
      expect(box.querySelector('strong').textContent).toBe('3')
      chart.destroy()
    }
  })
})

describe('treemap branch tooltip colour', () => {
  it('a header background cannot leave the style attribute', async () => {
    const chart = await mount({
      chart: { type: 'treemap', width: 800, height: 500 },
      tooltip: { fillSeriesColor: true },
      plotOptions: {
        treemap: { parents: { header: { style: { background: BAD_COLOR } } } },
      },
      series: [
        {
          data: [
            { x: 'G', children: [{ x: 'a', y: 10 }, { x: 'b', y: 20 }] },
            { x: 'H', children: [{ x: 'c', y: 30 }] },
          ],
        },
      ],
    })
    const header = chart.el.querySelector('.apexcharts-treemap-parent-header')
    expect(header).not.toBeNull()
    header.dispatchEvent(
      new window.MouseEvent('mouseenter', { clientX: 10, clientY: 10 }),
    )
    const t = document.querySelector('.apexcharts-treemap-tooltip')
    expect(t).not.toBeNull()
    expectNoInjection(t)
    const group = t.querySelector('.apexcharts-tooltip-series-group')
    expect(group.getAttribute('style')).toMatch(/background-color:red/)
    chart.destroy()
  })

  it('a plain colour still fills the branch tooltip', async () => {
    const chart = await mount({
      chart: { type: 'treemap', width: 800, height: 500 },
      tooltip: { fillSeriesColor: true },
      plotOptions: {
        treemap: {
          parents: { header: { style: { background: 'rgba(10, 20, 30, 0.5)' } } },
        },
      },
      series: [{ data: [{ x: 'G', children: [{ x: 'a', y: 10 }] }] }],
    })
    chart.el
      .querySelector('.apexcharts-treemap-parent-header')
      .dispatchEvent(new window.MouseEvent('mouseenter', { clientX: 10, clientY: 10 }))
    const group = document.querySelector(
      '.apexcharts-treemap-tooltip .apexcharts-tooltip-series-group',
    )
    expect(group.getAttribute('style')).toContain(
      'background-color:rgba(10, 20, 30, 0.5)',
    )
    chart.destroy()
  })
})
