// Fourth round for the tooltip. legend.tooltipHoverFormatter checked its
// result only against the legend's stored text, so a formatter that read the
// raw name back (globals, config, a multi-line array, another item's name, or
// after a legend.formatter changed the text) wrote it as HTML, and one that
// cut, wrapped or recased the name left its markup live. The unit tooltip
// formatter wrote an array result as HTML, and a name, id or custom field
// the formatter cut or joined with markup stayed live too.
// The formatter still gets the label as given first (formatLabel), so
// lookups and formatters that escape their own input render as before. When
// the label holds '<', '"' or "'", it runs again on the escaped label, and
// that result is used when the label changed the markup. A raw hand-back
// (of any legend or series name, or any datum field) and an array result
// show as text, and a marked-up item escapes every raw name too.
import { describe, it, expect } from 'vitest'
import './__mocks__/ResizeObserver.js'
// Not in the default bundle, so imported the way an app would.
import '../../src/entries/unit.js'
import ApexCharts from '../../src/entries/standard.js'

const EVIL = '<img src=x onerror="window.__pwned=1">'

async function mountLine(legend, names = [EVIL, 'b'], options = {}) {
  document.body.innerHTML = '<div id="chart"></div>'
  const chart = new ApexCharts(document.querySelector('#chart'), {
    chart: { type: 'line', height: 300, animations: { enabled: false } },
    series: [
      { name: names[0], data: [1, 2, 3] },
      { name: names[1], data: [4, 5, 6] },
    ],
    ...options,
    legend: { show: true, ...legend },
  })
  await chart.render()
  return chart
}

const legendTexts = () => [
  ...document.querySelectorAll('.apexcharts-legend-text'),
]
const legendImg = () => document.querySelector('.apexcharts-legend img')
const hover = (chart, i = 0, j = 1, shared = false) =>
  chart.w.globals.tooltip.applyLegendHoverText(i, j, shared)

const fromGlobals = (n, o) => o.w.globals.seriesNames[o.seriesIndex]
const fromConfig = (n, o) => o.w.config.series[o.seriesIndex].name

// What HEAD wrote: the formatter's result as HTML, read back serialised.
const asHead = (html) => {
  const d = document.createElement('div')
  d.innerHTML = html
  return d.innerHTML
}

// A formatter that escapes its own input, as careful apps do.
const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

// Breaks out of a single-quoted attribute and fires on the library's own
// keyframes, with no '<' or '"' in it.
const SQ =
  "Sales East'style='animation:opaque 1s'onanimationstart='window.__pwned=1"
const slug = (n) =>
  "<span class='lg-" +
  String(n).toLowerCase().replace(/\s+/g, '-') +
  "'>" +
  n +
  '</span>'

describe('legend hover: a raw name read back shows as text', () => {
  it('a multi-line name returned from globals', async () => {
    const chart = await mountLine({ tooltipHoverFormatter: fromGlobals }, [
      ['a', EVIL],
      'b',
    ])
    hover(chart)
    expect(legendImg()).toBeNull()
    expect(legendTexts()[0].textContent).toBe('a ' + EVIL)
    chart.destroy()
  })

  it('a multi-line name returned from the config', async () => {
    const chart = await mountLine({ tooltipHoverFormatter: fromConfig }, [
      ['a', EVIL],
      'b',
    ])
    hover(chart)
    expect(legendImg()).toBeNull()
    expect(legendTexts()[0].textContent).toBe('a ' + EVIL)
    chart.destroy()
  })

  it('a multi-line name joined with a space', async () => {
    const chart = await mountLine(
      {
        tooltipHoverFormatter: (n, o) =>
          o.w.config.series[o.seriesIndex].name.join(' '),
      },
      [['a', EVIL], 'b'],
    )
    hover(chart)
    expect(legendImg()).toBeNull()
    expect(legendTexts()[0].textContent).toBe('a ' + EVIL)
    chart.destroy()
  })

  it('a multi-line name after an identity legend.formatter', async () => {
    const chart = await mountLine(
      { formatter: (n) => n, tooltipHoverFormatter: fromGlobals },
      [['a', EVIL], 'b'],
    )
    hover(chart)
    expect(legendImg()).toBeNull()
    expect(legendTexts()[0].textContent).toBe('a ' + EVIL)
    chart.destroy()
  })

  it('after a legend.formatter that added text', async () => {
    const chart = await mountLine(
      { formatter: (n) => n + ' (5)', tooltipHoverFormatter: fromGlobals },
      [EVIL, 'b'],
      { tooltip: { shared: true } },
    )
    hover(chart, -1, 1, true)
    expect(legendImg()).toBeNull()
    expect(legendTexts()[0].textContent).toBe(EVIL)
    expect(legendTexts()[1].textContent).toBe('b')
    chart.destroy()
  })

  it('on a marked-up item, from globals and from the config', async () => {
    for (const fmt of [fromGlobals, fromConfig]) {
      const chart = await mountLine(
        { formatter: (n) => '<i>' + n + '</i>', tooltipHoverFormatter: fmt },
        [EVIL, 'b'],
        { tooltip: { shared: true } },
      )
      hover(chart, -1, 1, true)
      expect(legendImg()).toBeNull()
      expect(legendTexts()[0].textContent).toBe(EVIL)
      chart.destroy()
    }
  })

  it('a marked-up item escapes the raw name inside added markup', async () => {
    const chart = await mountLine({
      formatter: (n) => '<i>' + n + '</i>',
      tooltipHoverFormatter: (n, o) =>
        '<b>' + o.w.globals.seriesNames[o.seriesIndex] + '</b>',
    })
    hover(chart)
    const a = legendTexts()[0]
    expect(legendImg()).toBeNull()
    expect(a.querySelector('b').textContent).toBe(EVIL)
    chart.destroy()
  })

  it('a pie label array returned from the config', async () => {
    document.body.innerHTML = '<div id="chart"></div>'
    const chart = new ApexCharts(document.querySelector('#chart'), {
      chart: { type: 'pie', height: 300, animations: { enabled: false } },
      series: [3, 2],
      labels: [['a', EVIL], 'b'],
      legend: {
        tooltipHoverFormatter: (n, o) => o.w.config.labels[o.seriesIndex],
      },
    })
    await chart.render()
    hover(chart, 0, 0)
    expect(legendImg()).toBeNull()
    expect(legendTexts()[0].textContent).toBe('a ' + EVIL)
    chart.destroy()
  })

  it('a pie label string returned from globals', async () => {
    document.body.innerHTML = '<div id="chart"></div>'
    const chart = new ApexCharts(document.querySelector('#chart'), {
      chart: { type: 'pie', height: 300, animations: { enabled: false } },
      series: [3, 2],
      labels: [EVIL, 'b'],
      legend: {
        formatter: (n) => n + ' (3)',
        tooltipHoverFormatter: (n, o) =>
          '<b>' + o.w.globals.seriesNames[o.seriesIndex] + '</b>',
      },
    })
    await chart.render()
    hover(chart, 0, 0)
    expect(legendImg()).toBeNull()
    expect(legendTexts()[0].querySelector('b').textContent).toBe(EVIL)
    chart.destroy()
  })

  it('the item resets to the literal name after an array hover', async () => {
    const chart = await mountLine({ tooltipHoverFormatter: fromGlobals })
    hover(chart)
    hover(chart, -1, 0)
    const a = legendTexts()[0]
    expect(legendImg()).toBeNull()
    expect(a.textContent).toBe(EVIL)
    chart.destroy()
  })

  it('control: a benign multi-line name shows as before', async () => {
    const chart = await mountLine({ tooltipHoverFormatter: fromGlobals }, [
      ['a', 'c'],
      'b',
    ])
    hover(chart)
    expect(legendTexts()[0].textContent).toBe('a c')
    chart.destroy()
  })

  it('control: a benign name read back on a marked-up item', async () => {
    const chart = await mountLine(
      {
        formatter: (n) => '<i>' + n + '</i>',
        tooltipHoverFormatter: fromConfig,
      },
      ['benign', 'b'],
    )
    hover(chart)
    expect(legendTexts()[0].textContent).toBe('benign')
    chart.destroy()
  })

  it("another series' name read back", async () => {
    const chart = await mountLine(
      {
        tooltipHoverFormatter: (n, o) =>
          n + ' vs <b>' + o.w.globals.seriesNames[1 - o.seriesIndex] + '</b>',
      },
      ['a', EVIL],
    )
    hover(chart)
    const a = legendTexts()[0]
    expect(legendImg()).toBeNull()
    expect(a.querySelector('b').textContent).toBe(EVIL)
    expect(a.textContent).toBe('a vs ' + EVIL)
    chart.destroy()
  })

  async function mountDistributed(categories, tooltipHoverFormatter) {
    document.body.innerHTML = '<div id="chart"></div>'
    const chart = new ApexCharts(document.querySelector('#chart'), {
      chart: { type: 'bar', height: 300, animations: { enabled: false } },
      plotOptions: { bar: { distributed: true } },
      tooltip: { shared: true, intersect: false },
      series: [{ data: [1, 2] }],
      xaxis: { categories },
      legend: { show: true, tooltipHoverFormatter },
    })
    await chart.render()
    return chart
  }

  it("a distributed bar's shared hover reading the hovered category", async () => {
    for (const fmt of [
      (n, o) => '<b>' + o.w.globals.labels[o.dataPointIndex] + '</b>',
      (n, o) =>
        o.w.config.xaxis.categories[o.dataPointIndex] +
        ' <b>' +
        o.w.globals.series[0][o.dataPointIndex] +
        '</b>',
    ]) {
      const chart = await mountDistributed(['b', EVIL], fmt)
      hover(chart, -1, 1, true)
      expect(legendImg()).toBeNull()
      // Every item shows the hovered (second) category, as text.
      for (const l of legendTexts()) expect(l.textContent).toContain(EVIL)
      chart.destroy()
    }
  })

  it('control: a benign distributed category reads as before', async () => {
    const fmt = (n, o) => '<b>' + o.w.globals.labels[o.dataPointIndex] + '</b>'
    const chart = await mountDistributed(['b', 'Benign <> name'], fmt)
    hover(chart, -1, 1, true)
    const [a] = legendTexts()
    expect(a.querySelector('b').textContent).toBe('Benign <> name')
    chart.destroy()
  })
})

describe('legend hover: a name that changes the markup is formatted escaped', () => {
  it('the first call gets the raw name, the second the escaped one', async () => {
    const seen = []
    const chart = await mountLine({
      tooltipHoverFormatter: (n) => {
        seen.push(n)
        return n
      },
    })
    hover(chart)
    expect(seen[0]).toBe(EVIL)
    expect(seen.length).toBe(2)
    expect(seen[1]).not.toContain('<')
    expect(legendImg()).toBeNull()
    expect(legendTexts()[0].textContent).toBe(EVIL)
    chart.destroy()
  })

  it('a name without < " or \' is formatted once, as given', async () => {
    const seen = []
    const chart = await mountLine(
      {
        tooltipHoverFormatter: (n) => {
          seen.push(n)
          return n
        },
      },
      ['R&D > ops', 'b'],
    )
    hover(chart)
    expect(seen).toEqual(['R&D > ops'])
    expect(legendTexts()[0].textContent).toBe('R&D > ops')
    chart.destroy()
  })

  it('a single-quoted attribute the name would close', async () => {
    for (const fmt of [
      slug,
      (n) => "<span data-k='" + n.toLowerCase() + "'>" + n + '</span>',
      (n) => "<span title='" + n + "'>x</span>",
    ]) {
      const chart = await mountLine({ tooltipHoverFormatter: fmt }, [SQ, 'b'])
      hover(chart)
      const span = legendTexts()[0].querySelector('span')
      expect(span.hasAttribute('onanimationstart')).toBe(false)
      expect(span.hasAttribute('style')).toBe(false)
      chart.destroy()
    }
  })

  it('control: a benign apostrophe in a slug class is written as before', async () => {
    const chart = await mountLine({ tooltipHoverFormatter: slug }, [
      "Women's wear",
      'b',
    ])
    hover(chart)
    const span = legendTexts()[0].querySelector('span')
    expect(span.textContent).toBe("Women's wear")
    // A quote-only name cannot give an attribute a value: the formatter runs
    // once, and the quote ends the class as it did before.
    expect(span.getAttribute('class')).toBe('lg-women')
    expect(
      span.getAttributeNames().filter((a) => /^on|^style$/.test(a)),
    ).toEqual([])
    chart.destroy()
  })

  it('a word-wrap formatter keeps its line breaks', async () => {
    const name = 'Revenue <img src=x onerror="window.__pwned=1">'
    const chart = await mountLine(
      { tooltipHoverFormatter: (n) => n.split(' ').join('<br>') },
      [name, 'b'],
    )
    hover(chart)
    const a = legendTexts()[0]
    // The wrap glues '<img' to the next '<br', which the browser reads as one
    // unknown, inert element, so nothing can run and the line breaks stay.
    expect(legendImg()).toBeNull()
    expect(a.querySelectorAll('[onerror], [src]').length).toBe(0)
    expect(a.querySelectorAll('br').length).toBeGreaterThan(0)
    chart.destroy()
  })

  it('a truncating formatter', async () => {
    const chart = await mountLine(
      {
        tooltipHoverFormatter: (n) =>
          n.length > 40 ? n.slice(0, 40) + '...' : n,
      },
      [EVIL + ' and a long tail to cut', 'b'],
    )
    hover(chart)
    expect(legendImg()).toBeNull()
    expect(legendTexts()[0].textContent.startsWith('<img src=x')).toBe(true)
    chart.destroy()
  })

  it('an upper-casing formatter', async () => {
    const chart = await mountLine({
      tooltipHoverFormatter: (n) => n.toUpperCase(),
    })
    hover(chart)
    expect(legendImg()).toBeNull()
    expect(legendTexts()[0].textContent).toBe(EVIL.toUpperCase())
    chart.destroy()
  })

  it('the name handed back inside an array shows once, not as entities', async () => {
    const chart = await mountLine({ tooltipHoverFormatter: (n) => [n, '(2)'] })
    hover(chart)
    expect(legendImg()).toBeNull()
    expect(legendTexts()[0].textContent).toBe(EVIL + ' (2)')
    chart.destroy()
  })

  it('a name holding a quote', async () => {
    const chart = await mountLine(
      { tooltipHoverFormatter: (n) => `<span title="${n}">${n}</span>` },
      ['Say "hi" onmouseover="window.__pwned=1"', 'b'],
    )
    hover(chart)
    const span = legendTexts()[0].querySelector('span')
    expect(span.hasAttribute('onmouseover')).toBe(false)
    expect(span.getAttribute('title')).toBe(
      'Say "hi" onmouseover="window.__pwned=1"',
    )
    chart.destroy()
  })

  it('control: a name without < or " arrives as given, so lookups work', async () => {
    const totals = { 'R&D': 10, 'x > 5': 20 }
    const chart = await mountLine(
      { tooltipHoverFormatter: (n) => n + ' <b>' + totals[n] + '</b>' },
      ['R&D', 'x > 5'],
      { tooltip: { shared: true } },
    )
    hover(chart, -1, 0, true)
    const [a, b] = legendTexts()
    expect(a.textContent).toBe('R&D 10')
    expect(a.querySelector('b').textContent).toBe('10')
    expect(b.textContent).toBe('x > 5 20')
    chart.destroy()
  })

  it('control: a benign word wrap still breaks lines', async () => {
    const chart = await mountLine(
      { tooltipHoverFormatter: (n) => n.split(' ').join('<br>') },
      ['Revenue total', 'b'],
    )
    hover(chart)
    const a = legendTexts()[0]
    expect(a.querySelectorAll('br').length).toBe(1)
    expect(a.textContent).toBe('Revenuetotal')
    chart.destroy()
  })
})

describe('legend hover: labels holding < or " render as on HEAD', () => {
  // Each formatter is used once per item; the result is compared with what
  // HEAD wrote, the same result as HTML.
  async function check(names, fmt, i = 0) {
    const chart = await mountLine({ tooltipHoverFormatter: fmt }, names)
    hover(chart, i, 1)
    const html = legendTexts()[i].innerHTML
    const head = asHead(
      fmt(names[i], { seriesIndex: i, dataPointIndex: 1, w: chart.w }),
    )
    chart.destroy()
    return { html, head }
  }

  it("a lookup by the hovered name: totals['<18']", async () => {
    const totals = { '<18': 10, '18-64': 20 }
    const fmt = (n) => n + ' (' + totals[n] + ')'
    const r = await check(['<18', '18-64'], fmt)
    expect(r.html).toBe(r.head)
    expect(r.html).toContain('(10)')
    const fmtB = (n) => n + ' <b>' + totals[n] + '</b>'
    const rB = await check(['<18', '18-64'], fmtB)
    expect(rB.html).toBe(rB.head)
    expect(rB.html).toContain('<b>10</b>')
  })

  it('a formatter that escapes its own input', async () => {
    const r = await check(['<18', 'b'], (n) => '<b>' + esc(n) + '</b>')
    expect(r.html).toBe(r.head)
    expect(r.html).toBe('<b>&lt;18</b>')
  })

  it("a lookup by a name holding a quote: prices['12\" Pizza']", async () => {
    const prices = { '12" Pizza': 9 }
    const r = await check(
      ['12" Pizza', 'b'],
      (n) => n + ' <b>' + prices[n] + '</b>',
    )
    expect(r.html).toBe(r.head)
    expect(r.html).toContain('<b>9</b>')
  })
})

function mountUnit(series, formatter, extra = {}) {
  document.body.innerHTML = '<div id="chart"></div>'
  const chart = new ApexCharts(document.querySelector('#chart'), {
    chart: {
      type: 'unit',
      width: 600,
      height: 400,
      animations: { enabled: false },
    },
    series,
    ...extra,
    plotOptions: {
      unit: { clusterLabels: { show: false }, tooltip: { formatter } },
    },
  })
  chart.render()
  return chart
}

const dotAt = (chart, i, j) =>
  [...chart.w.dom.baseEl.querySelectorAll('.apexcharts-unit-area')].find(
    (d) =>
      d.getAttribute('i') === String(i) && d.getAttribute('j') === String(j),
  )

function unitBody(series, formatter, extra) {
  const chart = mountUnit(series, formatter, extra)
  chart.w.globals.tooltip.renderUnitTooltip(dotAt(chart, 0, 0))
  const tt = chart.w.dom.baseEl.querySelector('.apexcharts-tooltip')
  const body = tt.querySelector('.apexcharts-tooltip-text-y-value')
  const out = {
    img: tt.querySelector('img'),
    b: body.querySelector('b'),
    span: body.querySelector('span'),
    text: body.textContent,
    html: body.innerHTML,
  }
  chart.destroy()
  return out
}

const evilDatum = [
  {
    name: 's',
    data: [
      { name: EVIL, value: 1 },
      { name: 'm', value: 2 },
    ],
  },
]

describe('unit tooltip: a datum field at any depth is a label', () => {
  it('a name four levels down or past 200 entries shows as text', () => {
    const deep = unitBody(
      [
        {
          name: 's',
          data: [
            {
              name: "Men's",
              value: 1,
              meta: { owner: { profile: { name: EVIL } } },
            },
            {
              name: 'n2',
              value: 2,
              meta: { owner: { profile: { name: 'Bo' } } },
            },
          ],
        },
      ],
      (o) =>
        '<b>' + o.datum.name + '</b> (' + o.datum.meta.owner.profile.name + ')',
    )
    expect(deep.img).toBeNull()
    expect(deep.text).toBe("Men's (" + EVIL + ')')
    const log = [...Array.from({ length: 200 }, (_, i) => 'e' + i), EVIL]
    const long = unitBody(
      [
        {
          name: 's',
          data: [
            { name: 'n1', value: 1, log },
            { name: 'n2', value: 2 },
          ],
        },
      ],
      (o) =>
        '<b>' + o.datum.name + '</b> ' + o.datum.log[o.datum.log.length - 1],
    )
    expect(long.img).toBeNull()
    expect(long.text).toBe('n1 ' + EVIL)
  })
})

describe('unit tooltip: an array result shows as text', () => {
  it('o => [o.datum.name]', () => {
    const r = unitBody(evilDatum, (o) => [o.datum.name])
    expect(r.img).toBeNull()
    expect(r.text).toBe(EVIL)
  })

  it('o => [o.datum.name, o.datum.value]', () => {
    const r = unitBody(evilDatum, (o) => [o.datum.name, o.datum.value])
    expect(r.img).toBeNull()
    expect(r.text).toBe(EVIL + ',1')
  })

  it('o => [o.seriesName]', () => {
    const r = unitBody(
      [{ name: EVIL, data: [{ name: 'n', value: 1 }] }],
      (o) => [o.seriesName],
    )
    expect(r.img).toBeNull()
    expect(r.text).toBe(EVIL)
  })

  it('o => [o.seriesName] with flat series and labels', () => {
    const r = unitBody([3, 2], (o) => [o.seriesName], { labels: [EVIL, 'b'] })
    expect(r.img).toBeNull()
    expect(r.text).toBe(EVIL)
  })

  it('an array holding a raw name read back from w', () => {
    const r = unitBody(evilDatum, (o) => [
      o.w.seriesData.unitData[o.seriesIndex][o.dataPointIndex].name,
    ])
    expect(r.img).toBeNull()
    expect(r.text).toBe(EVIL)
  })

  it('control: a benign array joins as before', () => {
    const r = unitBody(
      [{ name: 's', data: [{ name: 'n', value: 5 }] }],
      (o) => [o.datum.name, o.datum.value],
    )
    expect(r.text).toBe('n,5')
  })

  it('control: an ampersand in an array shows once', () => {
    const r = unitBody(
      [{ name: 's', data: [{ name: 'R&D', value: 5 }] }],
      (o) => [o.datum.name],
    )
    expect(r.text).toBe('R&D')
  })
})

describe('unit tooltip: labels that change the markup are formatted escaped', () => {
  it('the first call gets the raw datum and series name', () => {
    const seen = []
    const r = unitBody(
      [{ name: EVIL, data: [{ name: EVIL, team: EVIL, value: 1 }] }],
      (o) => {
        seen.push({ name: o.datum.name, team: o.datum.team, s: o.seriesName })
        return '<b>' + o.datum.name + '</b>'
      },
    )
    expect(seen[0]).toEqual({ name: EVIL, team: EVIL, s: EVIL })
    expect(seen.length).toBe(2)
    for (const v of Object.values(seen[1])) expect(v).not.toContain('<')
    expect(r.img).toBeNull()
    expect(r.b.textContent).toBe(EVIL)
  })

  it('an id handed back, directly or read from w', () => {
    for (const fmt of [
      (o) => o.datum.id,
      (o) => o.w.seriesData.unitData[o.seriesIndex][o.dataPointIndex].id,
    ]) {
      const r = unitBody(
        [
          {
            name: 's',
            data: [
              { id: EVIL, value: 1 },
              { id: 'b', value: 2 },
            ],
          },
        ],
        fmt,
      )
      expect(r.img).toBeNull()
      expect(r.text).toBe(EVIL)
    }
  })

  it('an id or a custom field joined with other text', () => {
    const r = unitBody(
      [{ name: 's', data: [{ id: EVIL, name: 'Alex', value: 1 }] }],
      (o) => o.datum.name + ' (#' + o.datum.id + ')',
    )
    expect(r.img).toBeNull()
    expect(r.text).toBe('Alex (#' + EVIL + ')')
    const t = unitBody(
      [{ name: 's', data: [{ name: 'n', value: 1, team: EVIL }] }],
      (o) => o.datum.name + ' <b>' + o.datum.team + '</b>',
    )
    expect(t.img).toBeNull()
    expect(t.b.textContent).toBe(EVIL)
  })

  it('a custom field in an array result shows as text', () => {
    const r = unitBody(
      [{ name: 's', data: [{ name: 'n', value: 1, team: EVIL }] }],
      (o) => [o.datum.name, o.datum.team],
    )
    expect(r.img).toBeNull()
    expect(r.text).toBe('n,' + EVIL)
  })

  it('a single-quoted attribute the name would close', () => {
    for (const fmt of [
      (o) => "<span title='" + o.datum.name + "'>x</span>",
      (o) => slug(o.datum.name),
      (o) => "<span title='" + o.seriesName + "'>x</span>",
    ]) {
      const r = unitBody([{ name: SQ, data: [{ name: SQ, value: 1 }] }], fmt)
      expect(r.span.hasAttribute('onanimationstart')).toBe(false)
      expect(r.span.hasAttribute('style')).toBe(false)
    }
  })

  it('o => o.datum.name + ": " + o.datum.value', () => {
    const r = unitBody(evilDatum, (o) => o.datum.name + ': ' + o.datum.value)
    expect(r.img).toBeNull()
    expect(r.text).toBe(EVIL + ': 1')
  })

  it('label and x joined with markup', () => {
    for (const key of ['label', 'x']) {
      const r = unitBody(
        [{ name: 's', data: [{ [key]: EVIL, value: 1 }] }],
        (o) => '<b>' + o.datum[key] + '</b> today',
      )
      expect(r.img).toBeNull()
      expect(r.b.textContent).toBe(EVIL)
    }
  })

  it('a truncated or upper-cased name', () => {
    const cut = unitBody(evilDatum, (o) => o.datum.name.slice(0, 30) + '...')
    expect(cut.img).toBeNull()
    const up = unitBody(evilDatum, (o) => o.datum.name.toUpperCase())
    expect(up.img).toBeNull()
    expect(up.text).toBe(EVIL.toUpperCase())
  })

  it('the series name joined with markup', () => {
    const r = unitBody(
      [{ name: EVIL, data: [{ name: 'n', value: 1 }] }],
      (o) => '<b>' + o.seriesName + '</b>: ' + o.datum.value,
    )
    expect(r.img).toBeNull()
    expect(r.b.textContent).toBe(EVIL)
  })

  it('a raw name read back from w is still a hand-back', () => {
    const r = unitBody(
      evilDatum,
      (o) => o.w.seriesData.unitData[o.seriesIndex][o.dataPointIndex].name,
    )
    expect(r.img).toBeNull()
    expect(r.text).toBe(EVIL)
  })

  it('control: a name without < or " arrives as given', () => {
    const totals = { 'R&D': 42, 'x > 5': 7 }
    let seen
    const r = unitBody(
      [{ name: 's', data: [{ name: 'R&D', value: 5 }] }],
      (o) => {
        seen = o.datum
        return o.datum.name + ': ' + totals[o.datum.name]
      },
    )
    expect(r.text).toBe('R&D: 42')
    expect(seen.name).toBe('R&D')
    const r2 = unitBody(
      [{ name: 's', data: [{ name: 'x > 5', value: 5 }] }],
      (o) => '<b>' + o.datum.name + '</b> ' + totals[o.datum.name],
    )
    expect(r2.b.textContent).toBe('x > 5')
    expect(r2.text).toBe('x > 5 7')
  })

  it('control: a benign datum keeps its identity and series name', () => {
    let same
    let name
    unitBody(
      [{ name: 'Team A', data: [{ name: 'n', label: 'L', value: 5 }] }],
      (o) => {
        same =
          o.datum === o.w.seriesData.unitData[o.seriesIndex][o.dataPointIndex]
        name = o.seriesName
        return 'x'
      },
    )
    expect(same).toBe(true)
    expect(name).toBe('Team A')
  })

  it('control: a formatter returning nothing does not show a field', () => {
    const r = unitBody(evilDatum, () => undefined)
    expect(r.img).toBeNull()
    expect(r.text).not.toContain('img')
  })

  it('control: a benign datum is formatted once', () => {
    let calls = 0
    unitBody(
      [{ name: 'Team A', data: [{ name: 'R&D > ops', value: 5 }] }],
      () => {
        calls++
        return 'x'
      },
    )
    expect(calls).toBe(1)
  })
})

describe('unit tooltip: labels holding < or " render as on HEAD', () => {
  // HEAD wrote the formatter's result as HTML; compare with that.
  function check(name, fmt) {
    const r = unitBody([{ name: 's', data: [{ name, value: 1 }] }], fmt)
    const head = asHead(fmt({ datum: { name, value: 1 }, seriesName: 's' }))
    return { ...r, head }
  }

  it("a lookup by name: totals['<18']", () => {
    const totals = { '<18': 10 }
    const r = check('<18', (o) => o.datum.name + ': ' + totals[o.datum.name])
    expect(r.html).toBe(r.head)
    expect(r.text).toBe('<18: 10')
    const rB = check(
      '<18',
      (o) => '<b>' + o.datum.name + '</b> ' + totals[o.datum.name],
    )
    expect(rB.html).toBe(rB.head)
    expect(rB.text).toBe('<18 10')
  })

  it('a formatter that escapes its own input', () => {
    const r = check('<18', (o) => '<b>' + esc(o.datum.name) + '</b>')
    expect(r.html).toBe(r.head)
    expect(r.html).toBe('<b>&lt;18</b>')
  })

  it("a lookup by a name holding a quote: prices['12\" Pizza']", () => {
    const prices = { '12" Pizza': 9 }
    const r = check(
      '12" Pizza',
      (o) => '<b>' + o.datum.name + '</b> ' + prices[o.datum.name],
    )
    expect(r.html).toBe(r.head)
    expect(r.text).toBe('12" Pizza 9')
  })
})
