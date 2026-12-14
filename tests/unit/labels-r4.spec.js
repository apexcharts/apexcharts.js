// Round four for tooltip titles, range categories and row names: the label
// rule. A data label (a category, a series or pie name, a treemap leaf, a
// range category) handed to a formatter whose result is written only as HTML
// (tooltip.x.formatter, xaxis.tooltip.formatter, tooltip.y.title.formatter)
// goes through formatLabel: the formatter's first call gets the label as
// given, so lookups by name and formatters that escape their own input work
// as before. When the label holds '<', '"' or "'", the formatter also runs on
// the escaped label, and that run's result is used when the label changed
// the markup (cut, wrapped, recased or joined into a tag or an attribute).
// A label handed back unchanged is still text. The axis label formatter also
// draws SVG text, so it keeps the raw label and its result in the tooltip
// is text, as in round three.
import { describe, it, expect } from 'vitest'
import './__mocks__/ResizeObserver.js'
import ApexCharts from '../../src/entries/standard.js'
import '../../src/entries/treemap.js'
import { textAsHtml } from '../../src/utils/nameAsHtml.js'

const EVIL = '<img src=x onerror="window.__pwned=1">'
const LONG = EVIL + ' and a long tail to cut'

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

/** The text a value shows once written as HTML, and whether it made an img. */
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

/** A row title for series i, as getSeriesName writes it. */
function rowTitle(chart, fn, i = 0, j = 0, leaf = null) {
  return labelsOf(chart).getSeriesName({
    fn,
    index: i,
    seriesIndex: i,
    j,
    leaf,
  })
}

const truncate = (v) => {
  const s = String(v)
  return s.length > 30 ? s.slice(0, 30) + '...' : s
}
// The formatter's second run cut the label with each character that can
// write markup held as one character, so what shows, as text, is exactly the
// cut the raw label gets.
const cutShort = (text) => text === truncate(LONG)
const splitBr = (v) => String(v).split(' ').join('<br>')
const upper = (v) => String(v).toUpperCase()
const joinComma = (v) => (Array.isArray(v) ? v.join(', ') : String(v))
const trim = (v) => String(v).trim()

const lineWith = (categories, extra = {}) => ({
  chart: { type: 'bar' },
  series: [{ name: 's', data: categories.map((_, k) => k + 1) }],
  xaxis: { categories },
  ...extra,
})

describe('tooltip.x.formatter on a category', () => {
  const cases = [
    ['truncate', LONG, truncate],
    ['split and <br>', LONG, splitBr],
    ['toUpperCase', EVIL, upper],
    ['trim', '  ' + EVIL + '  ', trim],
  ]
  for (const [name, category, fn] of cases) {
    it(`${name} leaves the category inert in the title`, async () => {
      const chart = await mount(
        lineWith([category, 'b'], { tooltip: { x: { formatter: fn } } }),
      )
      const v = valuesAt(chart, 0, 0)
      expect(asWritten(v.xVal).img).toBeNull()
      expect(asWritten(v.xAxisTTVal).img).toBeNull()
      // A wrap glues '<img' to the next '<br', one unknown inert element,
      // so the name's text is not shown whole there.
      if (name !== 'split and <br>') {
        expect(asWritten(v.xVal).text.toLowerCase()).toContain('<img')
      }
      chart.destroy()
    })
  }

  it('split and <br> keeps the breaks it adds', async () => {
    const chart = await mount(
      lineWith([LONG, 'b'], { tooltip: { x: { formatter: splitBr } } }),
    )
    const out = asWritten(valuesAt(chart, 0, 0).xVal)
    expect(out.el.querySelectorAll('br').length).toBeGreaterThan(0)
    expect(out.img).toBeNull()
    chart.destroy()
  })

  it("a multi-line category joined with ', ' is inert", async () => {
    const chart = await mount(
      lineWith([['t', EVIL], 'b'], {
        tooltip: { x: { formatter: joinComma } },
      }),
    )
    const out = asWritten(valuesAt(chart, 0, 0).xVal)
    expect(out.img).toBeNull()
    expect(out.text).toBe('t, ' + EVIL)
    chart.destroy()
  })

  it('markup the formatter wraps round the category stays', async () => {
    const chart = await mount(
      lineWith([EVIL, 'b'], {
        tooltip: { x: { formatter: (v) => '<b>' + v + '</b>' } },
      }),
    )
    const out = asWritten(valuesAt(chart, 0, 0).xVal)
    expect(out.img).toBeNull()
    expect(out.el.querySelector('b').textContent).toBe(EVIL)
    chart.destroy()
  })

  it('the formatter gets the category as given first', async () => {
    const seen = []
    const chart = await mount(
      lineWith([EVIL, "R&D's x > 5"], {
        tooltip: {
          x: {
            formatter: (v) => {
              seen.push(v)
              return v
            },
          },
        },
      }),
    )
    // A category handed back is text, with one call.
    seen.length = 0
    valuesAt(chart, 0, 0)
    valuesAt(chart, 0, 1)
    expect(seen).toEqual([EVIL, "R&D's x > 5"])
    chart.destroy()
  })

  it('a second call on the escaped category only checks the markup', async () => {
    const seen = []
    const chart = await mount(
      lineWith([EVIL, "R&D's x > 5", 'plain'], {
        tooltip: {
          x: {
            formatter: (v) => {
              seen.push(v)
              return '<b>' + v + '</b>'
            },
          },
        },
      }),
    )
    seen.length = 0
    const evil = asWritten(valuesAt(chart, 0, 0).xVal)
    // The second call gets the category with each character that can write
    // markup held as one character of its own.
    expect(seen[0]).toBe(EVIL)
    expect(seen[1]).toHaveLength(EVIL.length)
    expect(seen[1]).not.toMatch(/[<>"']/)
    expect(evil.img).toBeNull()
    expect(evil.el.querySelector('b').textContent).toBe(EVIL)

    seen.length = 0
    const benign = valuesAt(chart, 0, 1).xVal
    expect(seen[0]).toBe("R&D's x > 5")
    expect(benign).toBe("<b>R&D's x > 5</b>")

    seen.length = 0
    expect(valuesAt(chart, 0, 2).xVal).toBe('<b>plain</b>')
    expect(seen).toEqual(['plain'])
    chart.destroy()
  })

  it('the category handed back from the config is still text', async () => {
    const chart = await mount(
      lineWith([EVIL, 'b'], {
        tooltip: {
          x: {
            formatter: (v, o) => o.w.config.xaxis.categories[o.dataPointIndex],
          },
        },
      }),
    )
    const out = asWritten(valuesAt(chart, 0, 0).xVal)
    expect(out.img).toBeNull()
    expect(out.text).toBe(EVIL)
    chart.destroy()
  })

  it('the x-axis label keeps the raw category as SVG text', async () => {
    const chart = await mount(
      lineWith([EVIL, 'b'], { tooltip: { x: { formatter: truncate } } }),
    )
    const texts = [
      ...chart.w.dom.baseEl.querySelectorAll('.apexcharts-xaxis-label'),
    ].map((t) => t.textContent)
    expect(texts.some((t) => t.includes('<img'))).toBe(true)
    expect(chart.w.dom.baseEl.querySelector('img')).toBeNull()
    chart.destroy()
  })
})

describe('xaxis.tooltip.formatter on a category', () => {
  for (const [name, fn] of [
    ['truncate', truncate],
    ['split and <br>', splitBr],
    ['toUpperCase', upper],
  ]) {
    it(`${name} leaves the category inert`, async () => {
      const chart = await mount(
        lineWith([LONG, 'b'], {
          xaxis: { categories: [LONG, 'b'], tooltip: { formatter: fn } },
        }),
      )
      const v = valuesAt(chart, 0, 0)
      expect(asWritten(v.xAxisTTVal).img).toBeNull()
      // A wrap glues '<img' to the next '<br', one unknown inert element,
      // so the name's text is not shown whole there.
      if (name !== 'split and <br>') {
        expect(asWritten(v.xAxisTTVal).text.toLowerCase()).toContain('<img')
      }
      chart.destroy()
    })
  }
})

describe('the axis label formatter keeps the raw category', () => {
  it('a truncating label formatter is text in the title and SVG on the axis', async () => {
    const seen = []
    const chart = await mount(
      lineWith([LONG, 'b'], {
        xaxis: {
          categories: [LONG, 'b'],
          labels: {
            formatter: (v) => {
              seen.push(v)
              return truncate(v)
            },
          },
        },
      }),
    )
    expect(seen).toContain(LONG)
    expect(seen).not.toContain(textAsHtml(LONG))
    const out = asWritten(valuesAt(chart, 0, 0).xVal)
    expect(out.img).toBeNull()
    expect(out.text).toBe(truncate(LONG))
    const texts = [
      ...chart.w.dom.baseEl.querySelectorAll('.apexcharts-xaxis-label'),
    ].map((t) => t.textContent)
    expect(texts.some((t) => t.startsWith('<img'))).toBe(true)
    chart.destroy()
  })
})

describe('benign labels render as before', () => {
  it("'R&D', 'x > 5' and an apostrophe through tooltip.x.formatter", async () => {
    const chart = await mount(
      lineWith(['R&D', 'x > 5', "O'Brien"], {
        tooltip: { x: { formatter: (v) => '<b>' + upper(v) + '</b>' } },
      }),
    )
    const text = [0, 1, 2].map((j) => asWritten(valuesAt(chart, 0, j).xVal))
    expect(text.map((t) => t.text)).toEqual(['R&D', 'X > 5', "O'BRIEN"])
    expect(text.every((t) => t.el.querySelector('b'))).toBe(true)
    chart.destroy()
  })

  it('a lookup formatter keyed by category still finds its entry', async () => {
    const names = { a: 'Alpha', 'R&D': 'Research &amp; <i>Dev</i>' }
    const chart = await mount(
      lineWith(['a', 'R&D'], {
        tooltip: { x: { formatter: (v) => names[v] ?? v } },
      }),
    )
    expect(asWritten(valuesAt(chart, 0, 0).xVal).text).toBe('Alpha')
    const rd = asWritten(valuesAt(chart, 0, 1).xVal)
    expect(rd.text).toBe('Research & Dev')
    expect(rd.el.querySelector('i')).not.toBeNull()
    chart.destroy()
  })

  it("a lookup by '<18' or '12\" Pizza' finds its entry", async () => {
    const names = { '<18': 'Minors', '12" Pizza': 'Large' }
    const cats = Object.keys(names)
    const lookup = (v) => names[v] ?? 'MISS'
    const wrap = (v) => '<b>' + v + '</b> ' + names[v]
    const chart = await mount(
      lineWith(cats, {
        tooltip: { x: { formatter: lookup } },
        xaxis: { categories: cats, tooltip: { formatter: wrap } },
      }),
    )
    expect(valuesAt(chart, 0, 0).xVal).toBe('Minors')
    expect(valuesAt(chart, 0, 1).xVal).toBe('Large')
    expect(valuesAt(chart, 0, 0).xAxisTTVal).toBe('<b><18</b> Minors')
    expect(valuesAt(chart, 0, 1).xAxisTTVal).toBe('<b>12" Pizza</b> Large')
    chart.destroy()
  })

  it('a self-escaping formatter and a benign cut render as before', async () => {
    const own = (v) => '<i>' + textAsHtml(v) + '</i>'
    const cut = (v) => String(v).slice(0, 5)
    const chart = await mount(
      lineWith(['<18', '<18 years old'], {
        tooltip: { x: { formatter: own } },
        xaxis: {
          categories: ['<18', '<18 years old'],
          tooltip: { formatter: cut },
        },
      }),
    )
    const v = valuesAt(chart, 0, 0)
    expect(v.xVal).toBe('<i>&lt;18</i>')
    expect(asWritten(v.xVal).text).toBe('<18')
    const c = valuesAt(chart, 0, 1)
    expect(c.xAxisTTVal).toBe('<18 y')
    expect(asWritten(c.xAxisTTVal).text).toBe('<18 y')
    chart.destroy()
  })

  it('a category closing a single-quoted attribute stays inert', async () => {
    const SQ =
      "Sales East'style='animation:opaque 1s'onanimationstart='window.__pwned=1"
    const slug = (v) =>
      "<span class='lg-" +
      String(v).toLowerCase().replace(/\s+/g, '-') +
      "'>" +
      v +
      '</span>'
    const chart = await mount(
      lineWith([SQ, "Women's"], {
        tooltip: { x: { formatter: slug } },
        xaxis: { categories: [SQ, "Women's"], tooltip: { formatter: slug } },
      }),
    )
    const v = valuesAt(chart, 0, 0)
    for (const html of [v.xVal, v.xAxisTTVal]) {
      const span = asWritten(html).el.querySelector('span')
      expect(span.attributes.length).toBe(1)
      expect(span.textContent).toBe(SQ)
    }
    const span = asWritten(valuesAt(chart, 0, 1).xVal).el.querySelector('span')
    // A quote-only name cannot give an attribute a value, so the formatter
    // runs once and its result is written as before.
    expect(span.getAttribute('class')).toBe('lg-women')
    expect(
      span.getAttributeNames().filter((a) => /^on|^style$/.test(a)),
    ).toEqual([])
    expect(span.textContent).toBe("Women's")
    chart.destroy()
  })

  it("a numeric x keeps its formatter's '&deg;'", async () => {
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
      xaxis: { type: 'numeric' },
      tooltip: { x: { formatter: (v) => v + ' &deg;' } },
    })
    expect(asWritten(valuesAt(chart, 0, 0).xVal).text).toBe('1 °')
    chart.destroy()
  })

  it("a datetime x keeps its formatter's '&middot;'", async () => {
    const day = (d) => Date.UTC(2024, 0, d)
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
      xaxis: { type: 'datetime' },
      tooltip: {
        x: { formatter: (v) => 'Day&middot;' + new Date(v).getUTCDate() },
      },
    })
    expect(asWritten(valuesAt(chart, 0, 0).xVal).text).toBe('Day·14')
    chart.destroy()
  })
})

describe('tooltip.y.title.formatter on a name', () => {
  for (const [name, fn] of [
    ['truncate', truncate],
    ['split and <br>', splitBr],
    ['toUpperCase', upper],
  ]) {
    it(`${name} leaves a series name inert`, async () => {
      const chart = await mount({
        chart: { type: 'line' },
        series: [{ name: LONG, data: [1, 2] }],
        tooltip: { y: { title: { formatter: fn } } },
      })
      const out = asWritten(rowTitle(chart, fn))
      expect(out.img).toBeNull()
      // A wrap glues '<img' to the next '<br', one unknown inert element,
      // so the name's text is not shown whole there.
      if (name !== 'split and <br>') {
        expect(out.text.toLowerCase()).toContain('<img')
      }
      chart.destroy()
    })
  }

  it('the hovered row shows the name inert', async () => {
    const chart = await mount({
      chart: { type: 'line' },
      series: [{ name: LONG, data: [1, 2] }],
      tooltip: { y: { title: { formatter: truncate } } },
    })
    const tt = chart.w.globals.tooltip
    tt.tooltipLabels.drawSeriesTexts({
      shared: true,
      ttItems: tt.ttItems,
      i: 0,
      j: 0,
    })
    const label = chart.w.dom.baseEl.querySelector(
      '.apexcharts-tooltip-text-y-label',
    )
    expect(label.querySelector('img')).toBeNull()
    expect(cutShort(label.textContent)).toBe(true)
    chart.destroy()
  })

  it('a pie label and a treemap leaf are inert too', async () => {
    const pie = await mount({
      chart: { type: 'pie' },
      series: [1, 2],
      labels: [LONG, 'b'],
      tooltip: { y: { title: { formatter: truncate } } },
    })
    const p = asWritten(rowTitle(pie, truncate, 0, null))
    expect(p.img).toBeNull()
    expect(cutShort(p.text)).toBe(true)
    pie.destroy()

    const tree = await mount({
      chart: { type: 'treemap' },
      series: [
        {
          name: 's',
          data: [
            { x: LONG, y: 10 },
            { x: 'b', y: 5 },
          ],
        },
      ],
      tooltip: { y: { title: { formatter: upper } } },
    })
    const t = asWritten(
      rowTitle(tree, upper, 0, 0, tree.w.config.series[0].data[0]),
    )
    expect(t.img).toBeNull()
    expect(t.text).toBe(LONG.toUpperCase())
    tree.destroy()
  })

  it('a name arrives as given first, so a lookup works', async () => {
    const totals = {
      "R&D's": 'R&amp;D total',
      '<18': 'Minors',
      '12" Pizza': '$12',
      plain: 'Plain total',
    }
    const seen = []
    const fn = (n) => {
      seen.push(n)
      return totals[n] + ': '
    }
    const chart = await mount({
      chart: { type: 'line' },
      series: Object.keys(totals).map((name) => ({ name, data: [1, 2] })),
      tooltip: { y: { title: { formatter: fn } } },
    })
    const expected = ['R&amp;D total: ', 'Minors: ', '$12: ', 'Plain total: ']
    Object.keys(totals).forEach((name, i) => {
      seen.length = 0
      expect(rowTitle(chart, fn, i)).toBe(expected[i])
      expect(seen[0]).toBe(name)
    })
    // A name with no '<' or quote is formatted once.
    expect(seen).toEqual(['plain'])
    chart.destroy()
  })

  it('a lookup that wraps the name and a self-escaping formatter render as before', async () => {
    const totals = { '<18': 'Minors', '12" Pizza': '$12' }
    const wrap = (n) => '<b>' + n + '</b> ' + totals[n]
    const own = (n) => '<i>' + textAsHtml(n) + '</i>'
    const chart = await mount({
      chart: { type: 'line' },
      series: Object.keys(totals).map((name) => ({ name, data: [1, 2] })),
      tooltip: { y: { title: { formatter: wrap } } },
    })
    expect(rowTitle(chart, wrap, 0)).toBe('<b><18</b> Minors')
    expect(rowTitle(chart, wrap, 1)).toBe('<b>12" Pizza</b> $12')
    expect(rowTitle(chart, own, 0)).toBe('<i>&lt;18</i>')
    expect(rowTitle(chart, own, 1)).toBe('<i>12&quot; Pizza</i>')
    expect(asWritten(rowTitle(chart, own, 0)).text).toBe('<18')
    chart.destroy()
  })

  it('a benign cut of a pie label counts its raw characters', async () => {
    const cut = (n) => (n.length > 9 ? n.slice(0, 9) + '...' : n)
    const pie = await mount({
      chart: { type: 'pie' },
      series: [1, 2],
      labels: ['Age <5 years old', 'b'],
      tooltip: { y: { title: { formatter: cut } } },
    })
    const out = rowTitle(pie, cut, 0, null)
    expect(out).toBe('Age <5 ye...')
    expect(asWritten(out).text).toBe('Age <5 ye...')
    pie.destroy()
  })

  it('a name closing a single-quoted attribute stays inert', async () => {
    const SQ =
      "Sales East'style='animation:opaque 1s'onanimationstart='window.__pwned=1"
    const slug = (n) =>
      "<span class='lg-" +
      n.toLowerCase().replace(/\s+/g, '-') +
      "'>" +
      n +
      '</span>'
    const chart = await mount({
      chart: { type: 'line' },
      series: [
        { name: SQ, data: [1, 2] },
        { name: "Women's", data: [3, 4] },
      ],
      tooltip: { y: { title: { formatter: slug } } },
    })
    const evil = asWritten(rowTitle(chart, slug, 0)).el.querySelector('span')
    expect(evil.attributes.length).toBe(1)
    expect(evil.textContent).toBe(SQ)
    const benign = asWritten(rowTitle(chart, slug, 1)).el.querySelector('span')
    // A quote-only name cannot give an attribute a value: written as before.
    expect(benign.getAttribute('class')).toBe('lg-women')
    expect(
      benign.getAttributeNames().filter((a) => /^on|^style$/.test(a)),
    ).toEqual([])
    expect(benign.textContent).toBe("Women's")
    chart.destroy()
  })

  it('the library title still shows the raw name as text', async () => {
    const chart = await mount({
      chart: { type: 'line' },
      series: [{ name: EVIL, data: [1, 2] }],
    })
    const f = labelsOf(chart).getFormatters(0)
    const out = asWritten(rowTitle(chart, f.yLbTitleFormatter))
    expect(out.img).toBeNull()
    expect(out.text).toBe(EVIL + ': ')
    chart.destroy()
  })
})

describe('range tooltip', () => {
  it("a timeline category through tooltip.x.formatter 'D:' + v is inert", async () => {
    const chart = await mount({
      chart: { type: 'rangeBar' },
      plotOptions: { bar: { horizontal: true } },
      series: [
        {
          name: 's',
          data: [
            { x: EVIL, y: [1, 5] },
            { x: 'ok', y: [2, 6] },
          ],
        },
      ],
      tooltip: { x: { formatter: (v) => 'D:' + v } },
    })
    const el = rangeTip(chart, 0, 0)
    expect(el.querySelector('img')).toBeNull()
    expect(el.querySelector('.category').textContent.trim()).toBe(
      'D:' + EVIL + ':',
    )
    expect(rangeTip(chart, 0, 1).querySelector('.category').textContent).toBe(
      'D:ok: ',
    )
    chart.destroy()
  })

  it("a rangeBar multi-line category joined with ', ' is inert", async () => {
    const chart = await mount({
      chart: { type: 'rangeBar' },
      series: [
        {
          name: 's',
          data: [
            { x: ['t', EVIL], y: [1, 5] },
            { x: 'ok', y: [2, 6] },
          ],
        },
      ],
      tooltip: { x: { formatter: joinComma } },
    })
    const el = rangeTip(chart, 0, 0)
    expect(el.querySelector('img')).toBeNull()
    expect(el.querySelector('.category').textContent.trim()).toBe(
      't, ' + EVIL + ':',
    )
    chart.destroy()
  })

  it('a range series name through a truncating title formatter is inert', async () => {
    const chart = await mount({
      chart: { type: 'rangeBar' },
      plotOptions: { bar: { horizontal: true } },
      series: [{ name: LONG, data: [{ x: 'a', y: [1, 5] }] }],
      tooltip: { y: { title: { formatter: truncate } } },
    })
    const el = rangeTip(chart)
    expect(el.querySelector('img')).toBeNull()
    expect(cutShort(el.querySelector('.series-name').textContent)).toBe(true)
    chart.destroy()
  })

  it('a benign range category and name arrive as given', async () => {
    const seen = []
    const chart = await mount({
      chart: { type: 'rangeBar' },
      plotOptions: { bar: { horizontal: true } },
      series: [{ name: "R&D's", data: [{ x: 'x > 5', y: [1, 5] }] }],
      tooltip: {
        x: {
          formatter: (v) => {
            seen.push(v)
            return v
          },
        },
        y: {
          title: {
            formatter: (n) => {
              seen.push(n)
              return '<b>' + n + '</b>'
            },
          },
        },
      },
    })
    seen.length = 0
    const el = rangeTip(chart)
    expect(seen).toContain("R&D's")
    expect(seen).toContain('x > 5')
    expect(el.querySelector('.series-name b').textContent).toBe("R&D's")
    expect(el.querySelector('.category').textContent.trim()).toBe('x > 5:')
    chart.destroy()
  })

  it("a range lookup by '<18' or '12\" Pizza' finds its entry", async () => {
    const names = { '<18': 'Minors', '12" Pizza': 'Large' }
    const seen = []
    const chart = await mount({
      chart: { type: 'rangeBar' },
      plotOptions: { bar: { horizontal: true } },
      series: [
        { name: '<18', data: [{ x: '<18', y: [1, 5] }] },
        { name: '12" Pizza', data: [{ x: '12" Pizza', y: [2, 6] }] },
      ],
      tooltip: {
        x: {
          formatter: (v) => {
            seen.push(v)
            return names[v] ?? v
          },
        },
        y: {
          title: {
            formatter: (n) => {
              seen.push(n)
              return '<b>' + n + '</b> ' + names[n]
            },
          },
        },
      },
    })
    for (const [i, key] of Object.keys(names).entries()) {
      seen.length = 0
      const el = rangeTip(chart, i, 0)
      expect(seen).toContain(key)
      expect(el.querySelector('.category').textContent.trim()).toBe(
        names[key] + ':',
      )
      expect(el.querySelector('.series-name b').textContent).toBe(key)
      expect(el.querySelector('.series-name').textContent).toBe(
        key + ' ' + names[key],
      )
    }
    chart.destroy()
  })

  it("a range category compared with 'A<B' still matches", async () => {
    const chart = await mount({
      chart: { type: 'rangeBar' },
      plotOptions: { bar: { horizontal: true } },
      series: [{ name: 's', data: [{ x: 'A<B', y: [1, 5] }] }],
      tooltip: {
        x: {
          formatter: (v) =>
            typeof v === 'number' ? v : v === 'A<B' ? 'match' : 'nomatch:' + v,
        },
      },
    })
    expect(rangeTip(chart).querySelector('.category').textContent.trim()).toBe(
      'match:',
    )
    chart.destroy()
  })

  it('a range name or category closing a single-quoted attribute stays inert', async () => {
    const SQ =
      "Sales East'style='animation:opaque 1s'onanimationstart='window.__pwned=1"
    const slug = (v) =>
      "<span class='lg-" +
      String(v).toLowerCase().replace(/\s+/g, '-') +
      "'>" +
      v +
      '</span>'
    const chart = await mount({
      chart: { type: 'rangeBar' },
      plotOptions: { bar: { horizontal: true } },
      series: [{ name: SQ, data: [{ x: SQ, y: [1, 5] }] }],
      tooltip: { x: { formatter: slug }, y: { title: { formatter: slug } } },
    })
    const el = rangeTip(chart)
    for (const sel of ['.series-name span', '.category span']) {
      const span = el.querySelector(sel)
      expect(span.attributes.length).toBe(1)
      expect(span.textContent).toBe(SQ)
    }
    chart.destroy()
  })
})
