// A legend.formatter (or legend.tooltipHoverFormatter) that puts the series
// name or pie label next to a value wrote the whole result as HTML, so a name
// such as '<img src=x onerror=...>' became a live element. The name is data:
// a result that adds no markup around it is written as text, and markup a
// formatter does add stays, with the name inside it escaped.
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import ApexCharts from '../../src/entries/standard.js'
import { SSRRenderer } from '../../src/ssr/SSRRenderer.js'
import { BrowserAPIs } from '../../src/ssr/BrowserAPIs.js'
import {
  legendHtml,
  writeLegendText,
} from '../../src/modules/legend/legendText.js'

const EVIL = '<img src=x onerror="window.__pwned=1">'

async function mount(options) {
  document.body.innerHTML = '<div id="chart"></div>'
  const chart = new ApexCharts(document.querySelector('#chart'), {
    chart: { type: 'line', height: 300, animations: { enabled: false } },
    series: [
      { name: EVIL, data: [1, 2, 3] },
      { name: 'b', data: [2, 3, 4] },
    ],
    ...options,
    legend: { show: true, ...options.legend },
  })
  await chart.render()
  return chart
}

const legendTexts = () => [
  ...document.querySelectorAll('.apexcharts-legend-text'),
]
const defaultText = (el) =>
  decodeURIComponent(el.getAttribute('data:default-text') ?? '')

describe('legend.formatter keeps the name as text', () => {
  it('a name next to a count shows as literal text', async () => {
    const chart = await mount({
      legend: {
        formatter: (n, o) =>
          n + ' - ' + o.w.globals.series[o.seriesIndex].length,
      },
    })
    const [a, b] = legendTexts()
    expect(a.querySelector('img')).toBeNull()
    expect(a.textContent).toBe(EVIL + ' - 3')
    expect(a.hasAttribute('data:html')).toBe(false)
    expect(b.textContent).toBe('b - 3')
    chart.destroy()
  })

  it('a benign name with markup characters keeps all of its text', async () => {
    const chart = await mount({
      series: [
        { name: 'North & South <region>', data: [1, 2, 3] },
        { name: 'b', data: [2, 3, 4] },
      ],
      legend: { formatter: (n) => n + ' (3)' },
    })
    expect(legendTexts()[0].textContent).toBe('North & South <region> (3)')
    chart.destroy()
  })

  it('markup the formatter adds stays, the name inside it is escaped', async () => {
    const chart = await mount({ legend: { formatter: (n) => `<b>${n}</b>` } })
    const [a, b] = legendTexts()
    expect(a.querySelector('img')).toBeNull()
    expect(a.querySelector('b').textContent).toBe(EVIL)
    expect(a.hasAttribute('data:html')).toBe(true)
    // the stored text a hover writes back holds the escaped name only
    expect(defaultText(a)).not.toContain('<img')
    expect(b.querySelector('b').textContent).toBe('b')
    chart.destroy()
  })

  it('an entity the formatter adds is HTML, the name stays text', async () => {
    const chart = await mount({
      legend: { formatter: (n) => n + '&nbsp;(3)' },
    })
    const a = legendTexts()[0]
    expect(a.querySelector('img')).toBeNull()
    expect(a.textContent).toBe(EVIL + ' (3)')
    chart.destroy()
  })

  it('an identity formatter still writes text', async () => {
    const chart = await mount({ legend: { formatter: (n) => n } })
    const a = legendTexts()[0]
    expect(a.querySelector('img')).toBeNull()
    expect(a.textContent).toBe(EVIL)
    expect(a.hasAttribute('data:html')).toBe(false)
    chart.destroy()
  })

  it('a trimmed name is still recognised as the name', async () => {
    const chart = await mount({
      series: [
        { name: '  ' + EVIL, data: [1, 2, 3] },
        { name: 'b', data: [2, 3, 4] },
      ],
      legend: { formatter: (n) => String(n).trim() },
    })
    const a = legendTexts()[0]
    expect(a.querySelector('img')).toBeNull()
    expect(a.textContent).toBe(EVIL)
    chart.destroy()
  })

  it('pie labels in the array form show as text', async () => {
    const chart = await mount({
      chart: { type: 'pie', height: 300, animations: { enabled: false } },
      series: [44, 55],
      labels: [EVIL, 'b'],
      legend: {
        formatter: (n, o) => [n, ' - ', o.w.globals.series[o.seriesIndex]],
      },
    })
    const [a, b] = legendTexts()
    expect(a.querySelector('img')).toBeNull()
    expect(a.textContent).toBe(EVIL + '  -  44')
    expect(b.textContent).toBe('b  -  55')
    chart.destroy()
  })

  it('a multi-line name is recognised in both spellings', async () => {
    const chart = await mount({
      series: [
        { name: ['<i>a</i>', 'b'], data: [1, 2, 3] },
        { name: 'c', data: [2, 3, 4] },
      ],
      legend: {
        formatter: (n) =>
          Array.isArray(n) ? `<b>${n.join(' ')}</b> ${String(n)}` : n,
      },
    })
    const a = legendTexts()[0]
    expect(a.querySelector('i')).toBeNull()
    expect(a.querySelector('b').textContent).toBe('<i>a</i> b')
    expect(a.textContent).toBe('<i>a</i> b <i>a</i>,b')
    chart.destroy()
  })
})

// The legend HTML HEAD wrote for a result that differs from the name: the
// result itself, parsed as HTML.
const asHead = (out) => {
  const el = document.createElement('span')
  el.innerHTML = String(Array.isArray(out) ? out.join(' ') : out)
  return el.innerHTML
}
const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

describe('names that only look like markup render as HEAD wrote them', () => {
  const totals = {
    '<18': 42,
    '12" Pizza': 9,
    "Women's": 7,
    'R&D': 5,
    'x > 5': 3,
  }
  const names = Object.keys(totals)
  const cases = {
    'a lookup that adds markup': (n) => '<b>' + n + '</b> ' + totals[n],
    'a lookup that adds text': (n) => n + ' (' + totals[n] + ')',
    'a formatter that escapes its own input': (n) => '<i>' + esc(n) + '</i>',
  }
  for (const [title, formatter] of Object.entries(cases)) {
    it(title, async () => {
      const chart = await mount({
        series: names.map((name, k) => ({ name, data: [k, k + 1, k + 2] })),
        legend: { formatter },
      })
      legendTexts().forEach((el, k) => {
        expect(el.innerHTML).toBe(asHead(formatter(names[k])))
      })
      chart.destroy()
    })
  }
})

describe('legend.tooltipHoverFormatter keeps the name as text', () => {
  it('a marked-up item stays safe through a hover and its reset', async () => {
    const chart = await mount({
      legend: {
        formatter: (n) => `<b>${n}</b>`,
        tooltipHoverFormatter: (n, o) => `${n} <i>${o.dataPointIndex}</i>`,
      },
    })
    const tt = chart.w.globals.tooltip
    tt.applyLegendHoverText(0, 1, false)
    let a = legendTexts()[0]
    expect(a.querySelector('img')).toBeNull()
    expect(a.querySelector('b').textContent).toBe(EVIL)
    expect(a.querySelector('i').textContent).toBe('1')

    tt.applyLegendHoverText(-1, 0, false)
    a = legendTexts()[0]
    expect(a.querySelector('img')).toBeNull()
    expect(a.querySelector('i')).toBeNull()
    expect(a.querySelector('b').textContent).toBe(EVIL)
    chart.destroy()
  })

  it('a text item resets to its literal text', async () => {
    const chart = await mount({
      legend: {
        formatter: (n) => n + ' - 3',
        tooltipHoverFormatter: (n) => n,
      },
    })
    const tt = chart.w.globals.tooltip
    tt.applyLegendHoverText(0, 0, false)
    tt.applyLegendHoverText(-1, 0, false)
    const a = legendTexts()[0]
    expect(a.querySelector('img')).toBeNull()
    expect(a.textContent).toBe(EVIL + ' - 3')
    chart.destroy()
  })

  // What a hover over a text item writes: the item's stored text is the data
  // the hover formatter was handed, so the same rule applies to its result.
  it('a hover result adding markup around a text item escapes the name', () => {
    const el = document.createElement('span')
    const base = EVIL + ' - 3'
    const html = writeLegendText(el, `${base} - <strong>5</strong>`, base)
    expect(html).not.toBeNull()
    expect(el.querySelector('img')).toBeNull()
    expect(el.querySelector('strong').textContent).toBe('5')
    expect(el.textContent).toBe(EVIL + ' - 3 - 5')
  })
})

describe('legendHtml', () => {
  it('is null (text) when the formatter added no markup', () => {
    expect(legendHtml(EVIL, EVIL)).toBeNull()
    expect(legendHtml(EVIL + ' - 3', EVIL)).toBeNull()
    expect(legendHtml([EVIL, ' - ', 4], EVIL)).toBeNull()
    expect(legendHtml('a > b', 'a')).toBeNull()
    expect(legendHtml(undefined, 'a')).toBeNull()
  })

  it('escapes every occurrence of the name inside added markup', () => {
    // fully escaped, quotes and '>' included, so a name inside an attribute
    // the formatter writes cannot close it
    expect(legendHtml(`<b>${EVIL}</b>|${EVIL}`, EVIL)).toBe(
      '<b>&lt;img src=x onerror=&quot;window.__pwned=1&quot;&gt;</b>|' +
        '&lt;img src=x onerror=&quot;window.__pwned=1&quot;&gt;',
    )
    // A name that cannot open a tag is left as is: escaping a name of quotes
    // or other punctuation could edit the formatter's own attributes.
    expect(legendHtml('<b>R&D</b>', 'R&D')).toBe('<b>R&D</b>')
    expect(legendHtml('<b title="x">y</b>', '"')).toBe('<b title="x">y</b>')
  })

  it('leaves a markup-free name and the formatter markup alone', () => {
    expect(legendHtml('<b>Sales</b> 3', 'Sales')).toBe('<b>Sales</b> 3')
    expect(legendHtml('<b>0</b>', '')).toBe('<b>0</b>')
  })

  it('treats regex characters in a name literally', () => {
    expect(legendHtml('<b>a.*(<i</b>', 'a.*(<i')).toBe('<b>a.*(&lt;i</b>')
  })
})

describe('SSR legend with a formatter', () => {
  let savedWindow, savedDocument, savedNavigator
  beforeEach(() => {
    savedWindow = global.window
    savedDocument = global.document
    savedNavigator = global.navigator
    global.window = undefined
    global.document = undefined
    global.navigator = undefined
    BrowserAPIs._resetShim()
  })
  afterEach(() => {
    global.window = savedWindow
    global.document = savedDocument
    global.navigator = savedNavigator
    BrowserAPIs._resetShim()
  })

  it('renderToHTML emits no raw tag from a pie label', async () => {
    const html = await SSRRenderer.renderToHTML(
      {
        chart: { type: 'pie' },
        series: [44, 55],
        labels: [EVIL, 'b'],
        legend: {
          formatter: (n, o) => [n, ' - ', o.w.globals.series[o.seriesIndex]],
        },
      },
      { width: 400, height: 300 },
    )
    expect(html).not.toContain('<img')
    expect(html).toContain('&lt;img')
  })
})
