// Round three for tooltip titles, range categories and row names.
// An x that is a number (a numeric or datetime axis) cannot carry markup, so
// any formatter's label for it is written as returned, as before the data
// escaping: '1 &deg;' and 'Day&middot;14' render as the sign and the dot.
// A category string is still data and shows as text. A series name handed
// back by reference (a multi-line name is an array in the config) is data
// too and shows as text. '<img src=x onerror=...>' must never become an
// element.
import { describe, it, expect } from 'vitest'
import './__mocks__/ResizeObserver.js'
import ApexCharts from '../../src/entries/standard.js'
import '../../src/entries/treemap.js'

const EVIL = '<img src=x onerror="window.__pwned=1">'

async function mount(options) {
  document.body.innerHTML = '<div id="chart"></div>'
  const chart = new ApexCharts(document.querySelector('#chart'), {
    ...options,
    chart: {
      height: 300,
      width: 500,
      ...options.chart,
      animations: { enabled: false },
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
  return { text: el.textContent, img: el.querySelector('img'), el }
}

/** The default range tooltip for one point, parsed as the tooltip writes it. */
function rangeTip(chart, seriesIndex = 0, dataPointIndex = 0) {
  const w = chart.w
  const custom = Array.isArray(w.config.tooltip.custom)
    ? w.config.tooltip.custom[seriesIndex]
    : w.config.tooltip.custom
  const el = document.createElement('div')
  el.innerHTML = custom({
    ctx: chart.ctx,
    series: w.seriesData.series,
    seriesIndex,
    dataPointIndex,
    w,
  })
  return el
}

const day = (d) => Date.UTC(2024, 0, d)

describe('a numeric x keeps what its formatter returns', () => {
  it("an axis label formatter's entity renders on a numeric line chart", async () => {
    const chart = await mount({
      chart: { type: 'line' },
      series: [
        {
          name: 's',
          data: [
            [1, 10],
            [2, 20],
          ],
        },
      ],
      xaxis: { type: 'numeric', labels: { formatter: (v) => v + ' &deg;' } },
    })
    const v = valuesAt(chart, 0, 0)
    // As the release before the data escaping wrote it.
    expect(v.xVal).toBe('1 &deg;')
    expect(v.xAxisTTVal).toBe('1 &deg;')
    const el = hover(chart, 0, 0, true)
    expect(el.querySelector('.apexcharts-tooltip-title').textContent).toBe(
      '1 °',
    )
    expect(asWritten(v.xAxisTTVal).text).toBe('1 °')
    chart.destroy()
  })

  it("an axis label formatter's entity renders on a datetime line chart", async () => {
    const chart = await mount({
      chart: { type: 'line' },
      series: [
        {
          name: 's',
          data: [
            [day(14), 10],
            [day(15), 20],
          ],
        },
      ],
      xaxis: {
        type: 'datetime',
        labels: {
          formatter: (v, ts) => 'Day&middot;' + new Date(ts).getUTCDate(),
        },
      },
    })
    const v = valuesAt(chart, 0, 0)
    expect(v.xVal).toBe('Day&middot;14')
    expect(v.xAxisTTVal).toBe('Day&middot;14')
    const el = hover(chart, 0, 0, true)
    expect(el.querySelector('.apexcharts-tooltip-title').textContent).toBe(
      'Day·14',
    )
    expect(asWritten(v.xAxisTTVal).text).toBe('Day·14')
    chart.destroy()
  })

  it('tooltip.x and xaxis.tooltip formatters keep their markup on a numeric x', async () => {
    const chart = await mount({
      chart: { type: 'line' },
      series: [
        {
          name: 's',
          data: [
            [1, 10],
            [2, 20],
          ],
        },
      ],
      xaxis: {
        type: 'numeric',
        tooltip: { formatter: (v) => `<b>${v}</b>&deg;` },
      },
      tooltip: { x: { formatter: (v) => v + ' &deg;' } },
    })
    const v = valuesAt(chart, 0, 1)
    expect(v.xVal).toBe('2 &deg;')
    expect(v.xAxisTTVal).toBe('<b>2</b>&deg;')
    expect(asWritten(v.xAxisTTVal).el.querySelector('b').textContent).toBe('2')
    chart.destroy()
  })

  it("the datum's own x read back out of the config is still text", async () => {
    // An axis label formatter that reads the hovered datum's x back out of
    // the config instead of using the number it is given.
    const own = (v, o) =>
      o?.w ? o.w.config.series[o.seriesIndex].data[o.dataPointIndex].x : v
    const chart = await mount({
      chart: { type: 'line' },
      series: [
        {
          name: 's',
          data: [
            { x: 1, y: 10 },
            { x: 2, y: 20 },
          ],
        },
      ],
      xaxis: { type: 'numeric', labels: { formatter: own } },
    })
    // The config's x turned into a string after the parse: the hovered x
    // stays the parsed number, while the formatter hands back the string.
    chart.w.config.series[0].data[0].x = EVIL
    const v = valuesAt(chart, 0, 0)
    expect(asWritten(v.xVal).img).toBeNull()
    expect(asWritten(v.xVal).text).toBe(EVIL)
    expect(asWritten(v.xAxisTTVal).img).toBeNull()
    chart.destroy()
  })
})

describe('a category string is still text', () => {
  it('an axis label formatter that adds an entity to a category shows it literally', async () => {
    const chart = await mount({
      chart: { type: 'bar' },
      series: [{ name: 's', data: [1, 2] }],
      xaxis: {
        categories: [EVIL, 'b'],
        labels: { formatter: (v) => v + ' &deg;' },
      },
    })
    const v = valuesAt(chart, 0, 0)
    expect(asWritten(v.xVal).img).toBeNull()
    expect(asWritten(v.xVal).text).toBe(EVIL + ' &deg;')
    chart.destroy()
  })

  it('a converted category axis is judged by its category, not its slot', async () => {
    const chart = await mount({
      chart: { type: 'line' },
      series: [{ name: 's', data: [1, 2] }],
      xaxis: {
        categories: [EVIL, 'b'],
        labels: { formatter: (v) => v + ' &deg;' },
      },
    })
    expect(chart.w.config.xaxis.convertedCatToNumeric).toBe(true)
    const v = valuesAt(chart, 0, 0)
    expect(asWritten(v.xVal).img).toBeNull()
    expect(asWritten(v.xVal).text).toBe(EVIL + ' &deg;')
    expect(asWritten(v.xAxisTTVal).img).toBeNull()
    chart.destroy()
  })

  it('a numeric category keeps what its formatter returns', async () => {
    const chart = await mount({
      chart: { type: 'bar' },
      series: [{ name: 's', data: [1, 2] }],
      xaxis: {
        categories: [2019, 2020],
        labels: { formatter: (v) => v + ' &deg;' },
      },
    })
    expect(asWritten(valuesAt(chart, 0, 0).xVal).text).toBe('2019 °')
    chart.destroy()
  })
})

describe('range category on a numeric x', () => {
  it("a datetime rangeBar's axis label formatter entity renders", async () => {
    const chart = await mount({
      chart: { type: 'rangeBar' },
      series: [
        {
          name: 'r',
          data: [
            { x: day(31), y: [1, 5] },
            { x: day(30), y: [2, 6] },
          ],
        },
      ],
      xaxis: {
        type: 'datetime',
        labels: {
          // The range tooltip runs the formatter on its own label again, so
          // it formats only a timestamp.
          formatter: (v) =>
            typeof v === 'number' ? 'D&middot;' + new Date(v).getUTCDate() : v,
        },
      },
    })
    const el = rangeTip(chart, 0, 0)
    // As the release before the data escaping wrote it.
    expect(el.querySelector('.category').textContent.trim()).toBe('D·31:')
    chart.destroy()
  })

  it('a numeric rangeBar x keeps the label formatter output', async () => {
    const chart = await mount({
      chart: { type: 'rangeBar' },
      series: [{ name: 'r', data: [{ x: 7, y: [1, 5] }] }],
      xaxis: {
        type: 'numeric',
        labels: { formatter: (v) => v + ' &deg;' },
      },
    })
    expect(rangeTip(chart).querySelector('.category').textContent.trim()).toBe(
      '7 °:',
    )
    chart.destroy()
  })

  it('a string category is still text', async () => {
    const chart = await mount({
      chart: { type: 'rangeBar' },
      series: [{ name: 'r', data: [{ x: EVIL, y: [1, 5] }] }],
      xaxis: { labels: { formatter: (v) => v + ' &deg;' } },
    })
    const el = rangeTip(chart)
    expect(el.querySelector('img')).toBeNull()
    expect(el.querySelector('.category').textContent.trim()).toBe(
      EVIL + ' &deg;:',
    )
    chart.destroy()
  })
})

describe('a series name handed back by reference is text', () => {
  const multi = ['t', EVIL]
  const byRef = (n, o) => o.w.config.series[o.seriesIndex].name

  it('a multi-line name returned from the config shows as text', async () => {
    const chart = await mount({
      chart: { type: 'line' },
      series: [{ name: multi, data: [1, 2] }],
      tooltip: { y: { title: { formatter: byRef } } },
    })
    const out = labelsOf(chart).getSeriesName({
      fn: byRef,
      index: 0,
      seriesIndex: 0,
      j: 0,
    })
    expect(asWritten(out).img).toBeNull()
    expect(asWritten(out).text).toBe(String(chart.w.config.series[0].name))
    const label = hover(chart, 0, 0, true).querySelector(
      '.apexcharts-tooltip-text-y-label',
    )
    expect(label.querySelector('img')).toBeNull()
    expect(label.textContent).toContain(EVIL)
    chart.destroy()
  })

  it('so is one read from globals, joined, copied, or on a pie or heatmap', async () => {
    const formatters = [
      (n, o) => o.w.globals.seriesNames[o.seriesIndex],
      (n, o) => [].concat(o.w.config.series[o.seriesIndex].name).join(' '),
      (n, o) => [].concat(o.w.config.series[o.seriesIndex].name),
    ]
    for (const type of ['line', 'heatmap']) {
      for (const fn of formatters) {
        const chart = await mount({
          chart: { type },
          series: [
            { name: multi, data: [1, 2] },
            { name: 'b', data: [3, 4] },
          ],
          tooltip: { y: { title: { formatter: fn } } },
        })
        for (const i of [0, 1]) {
          const out = labelsOf(chart).getSeriesName({
            fn,
            index: i,
            seriesIndex: i,
            j: 0,
          })
          expect(asWritten(out).img).toBeNull()
        }
        chart.destroy()
      }
    }
    const pieFn = (n, o) => o.w.config.labels[o.seriesIndex]
    const pie = await mount({
      chart: { type: 'pie' },
      series: [1, 2],
      labels: [multi, 'b'],
      tooltip: { y: { title: { formatter: pieFn } } },
    })
    const out = labelsOf(pie).getSeriesName({
      fn: pieFn,
      index: 0,
      seriesIndex: 0,
      j: null,
    })
    expect(asWritten(out).img).toBeNull()
    expect(asWritten(out).text).toBe(String(multi))
    pie.destroy()
  })

  it('markup a title formatter builds as a string stays', async () => {
    const chart = await mount({
      chart: { type: 'line' },
      series: [{ name: multi, data: [1, 2] }],
    })
    const out = labelsOf(chart).getSeriesName({
      fn: (n) => `<b>${n.length}</b>: `,
      index: 0,
      seriesIndex: 0,
      j: 0,
    })
    expect(out).toBe(`<b>${String(multi).length}</b>: `)
    chart.destroy()
  })

  it('the formatter is still given the name as a string', async () => {
    const seen = []
    const chart = await mount({
      chart: { type: 'line' },
      series: [{ name: multi, data: [1, 2] }],
    })
    labelsOf(chart).getSeriesName({
      fn: (n) => {
        seen.push(n)
        return `<b>${n.length}</b>`
      },
      index: 0,
      seriesIndex: 0,
      j: 0,
    })
    // The name holds '<', so a second call on the escaped name may follow
    // to compare the markup; the first call gets the name as given.
    expect(seen[0]).toBe(String(multi))
    expect(seen.every((n) => typeof n === 'string')).toBe(true)
    chart.destroy()
  })

  it('a treemap leaf returned from the config shows as text', async () => {
    const leafRef = (n, o) =>
      o.w.config.series[o.seriesIndex].data[o.dataPointIndex].x
    const chart = await mount({
      chart: { type: 'treemap' },
      series: [
        {
          name: 's',
          data: [
            { x: ['t', EVIL], y: 10 },
            { x: 'b', y: 5 },
          ],
        },
      ],
      tooltip: { y: { title: { formatter: leafRef } } },
    })
    const seen = []
    const out = labelsOf(chart).getSeriesName({
      fn: (n, o) => {
        seen.push(n)
        return leafRef(n, o)
      },
      index: 0,
      seriesIndex: 0,
      j: 0,
      leaf: chart.w.config.series[0].data[0],
    })
    expect(seen).toEqual([String(chart.w.config.series[0].data[0].x)])
    expect(asWritten(out).img).toBeNull()
    expect(asWritten(out).text).toBe(String(chart.w.config.series[0].data[0].x))
    chart.destroy()
  })
})
