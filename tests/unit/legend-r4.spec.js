// A legend.formatter that cuts, wraps, recases or slugs the name (truncation,
// split(' ').join('<br>'), capitalising, a class built from the name) hid the
// name from the occurrence rule, so a name holding '<' or a quote became a
// live element or closed an attribute. The formatter still gets the raw name
// first, exactly as before. When that result is HTML and the name holds '<',
// '"' or "'", the formatter also runs on the escaped name, and that result is
// written instead only when the two make different markup (formatLabel).
// Non-HTML sinks (aria-label) keep the result for the raw name.
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import ApexCharts from '../../src/entries/standard.js'
import { SSRRenderer } from '../../src/ssr/SSRRenderer.js'
import { BrowserAPIs } from '../../src/ssr/BrowserAPIs.js'
import {
  legendFormatterHtmlResult,
  legendItemNames,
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

const line = (name, legend) =>
  mount({
    series: [
      { name, data: [1, 2, 3] },
      { name: 'b', data: [2, 3, 4] },
    ],
    legend,
  })

const legendTexts = () => [
  ...document.querySelectorAll('.apexcharts-legend-text'),
]
const legendItems = () => [
  ...document.querySelectorAll('.apexcharts-legend-series'),
]
const defaultText = (el) =>
  decodeURIComponent(el.getAttribute('data:default-text') ?? '')
const noInjected = () =>
  expect(document.querySelector('.apexcharts-legend img')).toBeNull()

const truncate = (n) => (n.length > 40 ? n.slice(0, 40) + '...' : n)
const slugClass = (n) =>
  "<span class='lg-" +
  String(n).toLowerCase().replace(/\s+/g, '-') +
  "'>" +
  n +
  '</span>'
// A name that closes a single-quoted attribute and adds a handler
const SQ =
  "Sales East'style='animation:opaque 1s'onanimationstart='window.__pwned=1"

describe('legend.formatter that transforms a name', () => {
  it('capitalising a name keeps the markup in it inert', async () => {
    const chart = await line('a' + EVIL, {
      formatter: (n) => n.charAt(0).toUpperCase() + n.slice(1),
    })
    noInjected()
    expect(legendTexts()[0].textContent).toBe('A' + EVIL)
    chart.destroy()
  })

  it('replacing characters in a name keeps it inert', async () => {
    const chart = await line('net_' + EVIL, {
      formatter: (n) => n.replace(/_/g, ' '),
    })
    noInjected()
    expect(legendTexts()[0].textContent).toBe('net ' + EVIL.replace(/_/g, ' '))
    chart.destroy()
  })

  it('truncating a name cuts the escaped text, never opening a tag', async () => {
    const chart = await line(EVIL + ' and a long tail to cut', {
      formatter: truncate,
    })
    noInjected()
    const a = legendTexts()[0]
    expect(a.textContent.startsWith('<img src=x onerror=')).toBe(true)
    expect(a.textContent.endsWith('...')).toBe(true)
    // what a hover hands its formatter and writes back holds no raw tag
    expect(a.hasAttribute('data:html')).toBe(true)
    expect(defaultText(a)).not.toContain('<img')
    chart.destroy()
  })

  it('a truncated name inside formatter markup keeps the markup', async () => {
    const pad =
      '<img src=x onerror=window.__pwned=1 data-pad=' + 'a'.repeat(32) + '>'
    const chart = await line(pad, {
      formatter: (n) => '<span>' + truncate(n) + '</span>',
    })
    noInjected()
    const span = legendTexts()[0].querySelector('span')
    expect(span).not.toBeNull()
    expect(span.textContent.startsWith('<img src=x')).toBe(true)
    chart.destroy()
  })

  it('wrapping a name at spaces keeps the breaks and the name as text', async () => {
    const name = 'Revenue <img/src/onerror=window.__pwned=1>'
    const chart = await line(name, {
      formatter: (n) => n.split(' ').join('<br>'),
    })
    noInjected()
    const a = legendTexts()[0]
    expect(a.querySelectorAll('br').length).toBe(1)
    expect(a.textContent).toBe('Revenue<img/src/onerror=window.__pwned=1>')
    chart.destroy()
  })

  it('a quote in a name cannot close an attribute the formatter writes', async () => {
    const name = 'x" onmouseover="window.__pwned=1'
    const chart = await line(name, {
      formatter: (n) =>
        '<span title="' + n + '">' + n.toUpperCase() + '</span>',
    })
    const span = legendTexts()[0].querySelector('span')
    expect(span.getAttribute('title')).toBe(name)
    expect(span.hasAttribute('onmouseover')).toBe(false)
    expect(span.textContent).toBe(name.toUpperCase())
    chart.destroy()
  })

  it('a single quote in a name cannot close a slugged class', async () => {
    const chart = await line(SQ, { formatter: slugClass })
    const span = legendTexts()[0].querySelector('span')
    expect(span.getAttributeNames()).toEqual(['class'])
    expect(span.getAttribute('class')).toBe(
      'lg-' + SQ.toLowerCase().replace(/\s+/g, '-'),
    )
    expect(span.textContent).toBe(SQ)
    chart.destroy()
  })

  it('a truncated name in a single-quoted data attribute stays in it', async () => {
    const name =
      "Ax' style='animation:opaque 1s' onanimationstart='window.__pwned=1"
    const chart = await line(name, {
      formatter: (n) =>
        "<span data-k='" + n.toLowerCase().slice(0, 60) + "'>" + n + '</span>',
    })
    const span = legendTexts()[0].querySelector('span')
    expect(span.getAttributeNames()).toEqual(['data-k'])
    expect(span.textContent).toBe(name)
    chart.destroy()
  })

  it('a raw name the formatter reads back from the config is escaped', async () => {
    const chart = await line(EVIL, {
      formatter: (n, o) =>
        '<b>' +
        n.toUpperCase() +
        '</b> ' +
        o.w.config.series[o.seriesIndex].name,
    })
    noInjected()
    const a = legendTexts()[0]
    expect(a.querySelector('b').textContent).toBe(EVIL.toUpperCase())
    expect(a.textContent).toBe(EVIL.toUpperCase() + ' ' + EVIL)
    chart.destroy()
  })

  it('a hover over a transformed item and its reset stay inert', async () => {
    const chart = await line(EVIL + ' and a long tail to cut', {
      formatter: truncate,
      tooltipHoverFormatter: (n, o) => `${n} <i>${o.dataPointIndex}</i>`,
    })
    const tt = chart.w.globals.tooltip
    tt.applyLegendHoverText(0, 1, false)
    noInjected()
    expect(legendTexts()[0].querySelector('i').textContent).toBe('1')
    tt.applyLegendHoverText(-1, 0, false)
    noInjected()
    expect(legendTexts()[0].querySelector('i')).toBeNull()
    chart.destroy()
  })
})

describe('pie labels through a transforming legend.formatter', () => {
  const pie = (labels, legend) =>
    mount({
      chart: { type: 'pie', height: 300, animations: { enabled: false } },
      series: [44, 55],
      labels,
      legend,
    })

  it('a multi-line label joined with <br> keeps the break, label as text', async () => {
    const chart = await pie([[EVIL, 'line 2'], 'b'], {
      formatter: (n) => (Array.isArray(n) ? n.join('<br>') : n),
    })
    noInjected()
    const a = legendTexts()[0]
    expect(a.querySelectorAll('br').length).toBe(1)
    expect(a.textContent).toBe(EVIL + 'line 2')
    chart.destroy()
  })

  it('an upper-cased label with entity text stays text', async () => {
    const label =
      '<img src=x onerror="&#119;&#105;&#110;&#100;&#111;&#119;.&#95;&#95;&#112;&#119;&#110;&#101;&#100;=1">'
    const chart = await pie([label, 'b'], {
      formatter: (n) => '<b>' + String(n).toUpperCase() + '</b>',
    })
    noInjected()
    expect(legendTexts()[0].querySelector('b').textContent).toBe(
      label.toUpperCase(),
    )
    chart.destroy()
  })

  it('an array the formatter returns for a recased label stays text', async () => {
    const chart = await pie([['a', EVIL], 'b'], {
      formatter: (n) =>
        Array.isArray(n) ? n.map((s) => s.toUpperCase()) : n.toUpperCase(),
    })
    noInjected()
    expect(legendTexts()[0].textContent).toBe('A ' + EVIL.toUpperCase())
    chart.destroy()
  })
})

describe('benign names render as before', () => {
  it('the formatter gets each raw name first; a rerun only sees it escaped', async () => {
    const seen = []
    const names = ['<18', '12" Pizza', "Women's", 'R&D']
    const chart = await mount({
      series: names.map((name, k) => ({ name, data: [k, k + 1, k + 2] })),
      legend: {
        formatter: (n) => {
          seen.push(n)
          return '<b>' + n + '</b>'
        },
      },
    })
    // Markup that cannot do harm never makes the formatter run again, so
    // every name is formatted once, raw, as before.
    expect(seen).toEqual(names)
    expect(
      legendTexts().map((el) => el.querySelector('b').textContent),
    ).toEqual(names)
    chart.destroy()
  })

  it('a cut that opens no tag shows the raw cut, as before', async () => {
    const cut = (n) => (n.length > 7 ? n.slice(0, 7) + '…' : n)
    const chart = await mount({
      series: [
        { name: 'Size <10 units', data: [1, 2, 3] },
        { name: 'A "quoted" name', data: [2, 3, 4] },
      ],
      legend: { formatter: cut },
    })
    const [a, b] = legendTexts()
    expect(a.textContent).toBe('Size <1…')
    expect(b.textContent).toBe('A "quot…')
    chart.destroy()
  })

  it('an apostrophe name in a slugged class keeps its text', async () => {
    const chart = await line("Women's wear", { formatter: slugClass })
    const span = legendTexts()[0].querySelector('span')
    // A quote-only name cannot give an attribute a value, so the formatter
    // runs once and its result is written as before: the quote ends the
    // class and the rest is an inert attribute name.
    expect(span.getAttribute('class')).toBe('lg-women')
    expect(
      span.getAttributeNames().filter((a) => /^on|^style$/.test(a)),
    ).toEqual([])
    expect(span.textContent).toBe("Women's wear")
    chart.destroy()
  })

  it("'R&D', 'x > 5' and an apostrophe reach the formatter once, unchanged", async () => {
    const seen = []
    const chart = await mount({
      series: [
        { name: 'R&D', data: [1, 2, 3] },
        { name: 'x > 5', data: [2, 3, 4] },
        { name: "O'Brien", data: [3, 4, 5] },
      ],
      legend: {
        formatter: (n) => {
          seen.push(n)
          return n.toUpperCase() + ' (3)'
        },
      },
    })
    expect(seen).toEqual(['R&D', 'x > 5', "O'Brien"])
    const [a, b, c] = legendTexts()
    expect(a.textContent).toBe('R&D (3)')
    expect(b.textContent).toBe('X > 5 (3)')
    expect(c.textContent).toBe("O'BRIEN (3)")
    for (const el of [a, b, c]) {
      expect(el.hasAttribute('data:html')).toBe(false)
    }
    expect(defaultText(a)).toBe('R&D (3)')
    chart.destroy()
  })

  it('markup around a benign name stays, the name shown once', async () => {
    const chart = await mount({
      series: [
        { name: 'x > 5', data: [1, 2, 3] },
        { name: 'R&D', data: [2, 3, 4] },
      ],
      legend: { formatter: (n) => '<b>' + n + '</b>' },
    })
    const [a, b] = legendTexts()
    expect(a.querySelector('b').textContent).toBe('x > 5')
    expect(b.querySelector('b').textContent).toBe('R&D')
    chart.destroy()
  })

  it('a lookup by name keeps working for a name without markup', async () => {
    const totals = { North: 42, b: 7 }
    const chart = await mount({
      series: [
        { name: 'North', data: [1, 2, 3] },
        { name: 'b', data: [2, 3, 4] },
      ],
      legend: { formatter: (n) => `${n}: <b>${totals[n]}</b>` },
    })
    const [a, b] = legendTexts()
    expect(a.textContent).toBe('North: 42')
    expect(b.textContent).toBe('b: 7')
    chart.destroy()
  })

  it('a formatter that only appends text still finds a markup name', async () => {
    const totals = { [EVIL]: 42 }
    const chart = await mount({
      legend: { formatter: (n) => n + ': ' + totals[n] },
    })
    noInjected()
    const a = legendTexts()[0]
    expect(a.textContent).toBe(EVIL + ': 42')
    expect(a.hasAttribute('data:html')).toBe(false)
    expect(defaultText(a)).toBe(EVIL + ': 42')
    chart.destroy()
  })

  it('a multi-line name without markup arrives as the same array', async () => {
    const seen = []
    const chart = await mount({
      series: [
        { name: ['a', 'b'], data: [1, 2, 3] },
        { name: 'c', data: [2, 3, 4] },
      ],
      legend: {
        formatter: (n) => {
          seen.push(n)
          return n
        },
      },
    })
    expect(seen[0]).toBe(chart.w.seriesData.seriesNames[0])
    expect(legendTexts()[0].textContent).toBe('a b')
    chart.destroy()
  })

  it('no legend.formatter: a markup name is plain text as before', async () => {
    const chart = await mount({ legend: {} })
    noInjected()
    const a = legendTexts()[0]
    expect(a.textContent).toBe(EVIL)
    expect(a.hasAttribute('data:html')).toBe(false)
    expect(defaultText(a)).toBe(EVIL)
    chart.destroy()
  })
})

describe('non-HTML sinks keep the result for the raw name', () => {
  it('aria-label reads the raw name, never its escaped form', async () => {
    const chart = await mount({
      chart: {
        type: 'line',
        height: 300,
        animations: { enabled: false },
        accessibility: { enabled: true, keyboard: { enabled: true } },
      },
      series: [
        { name: 'a<b "c"', data: [1, 2, 3] },
        { name: 'b', data: [2, 3, 4] },
      ],
      legend: { formatter: (n) => n.toUpperCase() },
    })
    const label = legendItems()[0].getAttribute('aria-label')
    expect(label.startsWith('A<B "C"')).toBe(true)
    expect(label).not.toContain('&')
    expect(legendTexts()[0].textContent).toBe('A<B "C"')
    chart.destroy()
  })
})

describe('legendFormatterHtmlResult', () => {
  it('returns the raw result for a name without < or quotes', () => {
    const text = '<b>R&D</b>'
    expect(legendFormatterHtmlResult(() => 'unused', 'R&D', text)).toBe(text)
  })

  it('keeps a result written as text without a second call', () => {
    let calls = 0
    const format = (n) => {
      calls++
      return n + ': 42'
    }
    expect(legendFormatterHtmlResult(format, EVIL, EVIL + ': 42')).toBe(
      EVIL + ': 42',
    )
    expect(calls).toBe(0)
  })

  it('keeps the raw result when the escaped run makes the same markup', () => {
    const totals = { '<18': 42, '12" Pizza': 9 }
    const format = (n) => '<b>' + n + '</b> ' + totals[n]
    for (const raw of Object.keys(totals)) {
      expect(legendFormatterHtmlResult(format, raw, format(raw))).toBe(
        format(raw),
      )
    }
  })

  it('returns the escaped result for a transformed markup name', () => {
    const out = legendFormatterHtmlResult(
      (n) => n.toUpperCase(),
      EVIL,
      EVIL.toUpperCase(),
    )
    expect(out).toBe('&#60;IMG SRC=X ONERROR=&#34;WINDOW.__PWNED=1&#34;&#62;')
  })

  it('never keeps a raw result that would be written as HTML', () => {
    // a formatter that treats the short raw name differently from its
    // longer escaped form
    const raw = '<img src=x onerror=f()>'
    const format = (n) => (n.length < 25 ? n.toUpperCase() : n)
    const shown = legendFormatterHtmlResult(format, raw, format(raw))
    const el = document.createElement('span')
    writeLegendText(el, shown, raw)
    expect(el.querySelector('img')).toBeNull()
    // The second run sees a name of the same length, so it is recased too,
    // and shows as text.
    expect(el.textContent).toBe(raw.toUpperCase())
  })
})

describe('legendItemNames', () => {
  it('lists the raw names a legend item shows, per chart kind', async () => {
    let chart = await mount({
      chart: { type: 'bar', height: 300, animations: { enabled: false } },
      plotOptions: { bar: { distributed: true } },
      series: [{ name: 's', data: [1, 2] }],
      xaxis: { categories: [EVIL, 'b'] },
    })
    expect(legendItemNames(chart.w)).toEqual([EVIL, 'b'])
    chart.destroy()

    chart = await mount({
      chart: { type: 'heatmap', height: 300, animations: { enabled: false } },
      series: [{ name: 's', data: [1, 2] }],
      plotOptions: {
        heatmap: {
          colorScale: {
            ranges: [
              { from: 0, to: 1, color: '#00A100', name: EVIL },
              { from: 1, to: 5, color: '#128FD9' },
            ],
          },
        },
      },
    })
    expect(legendItemNames(chart.w)).toEqual([EVIL, '1 - 5'])
    chart.destroy()

    chart = await mount({ legend: { customLegendItems: ['x', 'y'] } })
    expect(legendItemNames(chart.w)).toEqual(['x', 'y'])
    chart.destroy()

    chart = await mount({ legend: {} })
    expect(legendItemNames(chart.w)).toBe(chart.w.seriesData.seriesNames)
    chart.destroy()
  })
})

describe('SSR legend with a transforming formatter', () => {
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

  it('renderToHTML capitalises a series name without a raw tag', async () => {
    const html = await SSRRenderer.renderToHTML(
      {
        chart: { type: 'line' },
        series: [
          { name: 'a' + EVIL, data: [1, 2, 3] },
          { name: 'b', data: [2, 3, 4] },
        ],
        legend: {
          show: true,
          formatter: (n) => n.charAt(0).toUpperCase() + n.slice(1),
        },
      },
      { width: 400, height: 300 },
    )
    expect(html).not.toMatch(/<img/i)
    expect(html).toContain('A&lt;img src=x onerror=&quot;')
  })

  it('renderToHTML wraps a multi-line pie label with <br>, label escaped', async () => {
    const html = await SSRRenderer.renderToHTML(
      {
        chart: { type: 'pie' },
        series: [44, 55],
        labels: [[EVIL, 'line 2'], 'b'],
        legend: {
          formatter: (n) => (Array.isArray(n) ? n.join('<br>') : n),
        },
      },
      { width: 400, height: 300 },
    )
    expect(html).not.toMatch(/<img/i)
    expect(html).toContain(
      '&#60;img src=x onerror=&#34;window.__pwned=1&#34;&#62;<br>line 2',
    )
  })

  // the markup a browser builds from the server HTML, legend texts only
  const ssrLegendTexts = (html) => [
    ...new savedWindow.DOMParser()
      .parseFromString(html, 'text/html')
      .querySelectorAll('.apexcharts-legend-text'),
  ]
  const ssrLine = (names, formatter) =>
    SSRRenderer.renderToHTML(
      {
        chart: { type: 'line' },
        series: names.map((name, k) => ({ name, data: [k, k + 1, k + 2] })),
        legend: { show: true, formatter },
      },
      { width: 400, height: 300 },
    )

  it('renderToHTML: a single quote in a slugged class adds no attribute', async () => {
    const [a] = ssrLegendTexts(await ssrLine([SQ, 'b'], slugClass))
    const span = a.querySelector('span')
    expect(span.getAttributeNames()).toEqual(['class'])
    expect(span.textContent).toBe(SQ)
  })

  it('renderToHTML: lookups on names with < or a quote render as before', async () => {
    const totals = { '<18': 42, '12" Pizza': 9, "Women's": 7 }
    const [a, b, c] = ssrLegendTexts(
      await ssrLine(
        Object.keys(totals),
        (n) => '<b>' + n + '</b> ' + totals[n],
      ),
    )
    expect(a.querySelector('b').textContent).toBe('<18')
    expect(a.textContent).toBe('<18 42')
    expect(b.textContent).toBe('12" Pizza 9')
    expect(c.textContent).toBe("Women's 7")
  })
})
