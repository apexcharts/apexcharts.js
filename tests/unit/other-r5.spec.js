// Round 5 of the data label rule, for the treemap branch tooltip, the
// sunburst and icicle node tooltip, and perspective tokens.
//
// A user formatter whose result is written as HTML gets the raw label first,
// as it always did, so lookups, comparisons and formatters that escape their
// own input work unchanged. For a label holding '<', '"' or "'" it also runs
// on the escaped label, and when the two results make different markup the
// escaped run's result is shown. The treemap branch formatter and the node
// tooltip's tooltip.y.formatter read the name through o.node.name too, so
// the second run gets a copy of the node with the name escaped.
//
// A perspective token can arrive in a link. Its
// plotOptions.bar.dumbbell.tooltip.differenceLabel is written into the
// dumbbell tooltip's HTML, so it keeps only markup the page itself renders.
import { describe, it, expect, afterEach } from 'vitest'
import './__mocks__/ResizeObserver.js'
import '../../src/features/perspectives.js'
import ApexCharts from '../../src/entries/standard.js'
import '../../src/features/dumbbell'
import '../../src/entries/treemap.js'
import '../../src/entries/sunburst.js'
import '../../src/entries/icicle.js'
import { textAsHtml } from '../../src/utils/nameAsHtml.js'

const EVIL = '<img src=x onerror="window.__pwned=1">'
const SQUOTE = "x' onmouseover='window.__pwned=1"

const sleep = (ms = 30) => new Promise((r) => setTimeout(r, ms))
const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

/** @type {any} */
let chart = null
afterEach(() => {
  chart?.destroy()
  chart = null
})

/** Nothing the data carried became an element or an event attribute. */
function noMarkupFromData(root) {
  expect(root.querySelector('img')).toBeNull()
  expect(root.querySelector('[onerror]')).toBeNull()
  expect(root.querySelector('[onmouseover]')).toBeNull()
}

async function mountTree(type, name, extra = {}) {
  document.body.innerHTML = '<div id="chart"></div>'
  chart = new ApexCharts(document.querySelector('#chart'), {
    chart: { type, width: 600, height: 400, animations: { enabled: false } },
    series: [
      {
        data: [
          {
            x: name,
            children: [
              { x: 'a', y: 10 },
              { x: 'b', y: 20 },
            ],
          },
          { x: 'Q', children: [{ x: 'q', y: 5 }] },
        ],
      },
    ],
    ...extra,
  })
  await chart.render()
  return chart
}

// The mark under test is found by its attribute or text (both give the raw
// name), so a hostile name never has to go inside a selector.
function hover(type, name) {
  const marks = {
    sunburst: '.apexcharts-sunburst-arc',
    icicle: '.apexcharts-icicle-cell',
    treemap: '.apexcharts-treemap-parent-header',
  }
  const el = [...document.querySelectorAll(marks[type])].find((n) =>
    type === 'treemap'
      ? n.parentNode.getAttribute('data:name') === name ||
        n.getAttribute('aria-label')?.startsWith(name)
      : n.getAttribute('data:name') === name,
  )
  expect(el).toBeTruthy()
  el.dispatchEvent(
    new window.MouseEvent('mouseenter', { clientX: 20, clientY: 20 }),
  )
  return type === 'treemap'
    ? document.querySelector('.apexcharts-treemap-tooltip')
    : document.querySelector('.apexcharts-tooltip')
}

const branch = (formatter) => ({
  plotOptions: { treemap: { parents: { tooltip: { formatter } } } },
})

describe('treemap parents.tooltip.formatter (formatLabel)', () => {
  it('keeps a name wrapped through o.node.name inert', async () => {
    await mountTree(
      'treemap',
      EVIL,
      branch((o) => '<b class="n">' + o.node.name + '</b>'),
    )
    const tip = hover('treemap', EVIL)
    noMarkupFromData(tip)
    expect(tip.querySelector('b.n').textContent).toBe(EVIL)
  })

  it('keeps a single quote from closing a single-quoted attribute', async () => {
    await mountTree(
      'treemap',
      SQUOTE,
      branch(
        (o) => "<span class='t' title='" + o.name + "'>" + o.name + '</span>',
      ),
    )
    const tip = hover('treemap', SQUOTE)
    noMarkupFromData(tip)
    const span = tip.querySelector('span.t')
    expect(span.getAttribute('title')).toBe(SQUOTE)
    expect(span.textContent).toBe(SQUOTE)
  })

  it('first call gets the raw name and the live node', async () => {
    const seen = []
    await mountTree(
      'treemap',
      EVIL,
      branch((o) => {
        seen.push(o)
        return '<b>' + o.node.name + '</b>'
      }),
    )
    hover('treemap', EVIL)
    expect(seen[0].name).toBe(EVIL)
    expect(seen[0].node.name).toBe(EVIL)
    expect(seen[0].node.children.length).toBe(2)
    expect(seen[1].node).not.toBe(seen[0].node)
    expect(seen[1].node.name).toBe(seen[1].name)
    expect(seen[1].node.children).not.toBe(seen[0].node.children)
    expect(seen[1].node.children.length).toBe(2)
    // The live node keeps its raw name after the second run.
    expect(seen[0].node.name).toBe(EVIL)
  })

  it('benign control: a lookup by a name holding "<" finds its entry', async () => {
    const totals = { '<18': 1200 }
    await mountTree(
      'treemap',
      '<18',
      branch((o) => `<b class="n">${o.name}</b> <i>${totals[o.name]}</i>`),
    )
    const tip = hover('treemap', '<18')
    expect(tip.querySelector('i').textContent).toBe('1200')
    expect(tip.querySelector('b.n').textContent).toBe('<18')
  })

  it('benign control: a formatter that escapes the name is not escaped twice', async () => {
    const name = 'R&D <West> "core"'
    await mountTree(
      'treemap',
      name,
      branch((o) => `<b class="n" title="${esc(o.name)}">${esc(o.name)}</b>`),
    )
    const tip = hover('treemap', name)
    const b = tip.querySelector('b.n')
    expect(b.textContent).toBe(name)
    expect(b.getAttribute('title')).toBe(name)
  })

  it("benign control: an apostrophe in a name renders as written", async () => {
    await mountTree(
      'treemap',
      "Men's",
      branch((o) => `<b class="n">${o.name}</b>`),
    )
    const tip = hover('treemap', "Men's")
    expect(tip.querySelector('b.n').textContent).toBe("Men's")
  })

  it('benign control: a cut counts the characters of the raw name', async () => {
    await mountTree('treemap', '5 < 6 widgets', branch((o) => o.name.slice(0, 5)))
    const tip = hover('treemap', '5 < 6 widgets')
    expect(tip.textContent).toBe('5 < 6')
  })
})

const yFormatter = (formatter) => ({ tooltip: { y: { formatter } } })

describe.each(['sunburst', 'icicle'])(
  '%s tooltip.y.formatter reading the node name',
  (type) => {
    it('escapes a hand-back of opts.node.name', async () => {
      await mountTree(type, EVIL, yFormatter((v, o) => o.node.name))
      const tip = hover(type, EVIL)
      noMarkupFromData(tip)
      expect(
        tip.querySelector('.apexcharts-tooltip-text-y-value').textContent,
      ).toContain(EVIL)
    })

    it('keeps a wrapped node name inert while the added markup stays', async () => {
      await mountTree(
        type,
        EVIL,
        yFormatter((v, o) => `<b class="n">${o.node.name}</b> ${v}`),
      )
      const tip = hover(type, EVIL)
      noMarkupFromData(tip)
      expect(tip.querySelector('b.n').textContent).toBe(EVIL)
    })

    it('keeps a single quote in the name inside its attribute', async () => {
      await mountTree(
        type,
        SQUOTE,
        yFormatter((v, o) => `<i class='n' title='${o.node.name}'>${v}</i>`),
      )
      const tip = hover(type, SQUOTE)
      noMarkupFromData(tip)
      expect(tip.querySelector('i.n').getAttribute('title')).toBe(SQUOTE)
    })

    it('first call gets the value and the live node', async () => {
      const seen = []
      await mountTree(
        type,
        EVIL,
        yFormatter((v, o) => {
          seen.push([v, o.node])
          return `<b>${v}</b>`
        }),
      )
      hover(type, EVIL)
      expect(seen[0][0]).toBe(30)
      expect(seen[0][1].name).toBe(EVIL)
      expect(seen[0][1]._parent).toBeDefined()
    })

    it('benign control: a value formatter and a lookup by name render as before', async () => {
      const share = { '<18': '42%' }
      await mountTree(
        type,
        '<18',
        yFormatter(
          (v, o) => `<b class="v">${v}</b> <i>${share[o.node.name]}</i>`,
        ),
      )
      const tip = hover(type, '<18')
      expect(tip.querySelector('b.v').textContent).toBe('30')
      expect(tip.querySelector('i').textContent).toBe('42%')
    })
  },
)

// ── perspective tokens: dumbbell differenceLabel ───────────────────────────

const encode = (obj) =>
  Buffer.from(JSON.stringify(obj), 'utf-8').toString('base64url')

async function mountDumbbell(extra = {}, keys = ['plotOptions']) {
  document.body.innerHTML = '<div id="chart"></div>'
  const { plotOptions, ...rest } = extra
  chart = new ApexCharts(document.querySelector('#chart'), {
    chart: {
      type: 'dumbbell',
      height: 300,
      animations: { enabled: false },
      perspectives: { enabled: true, serializeOptions: keys },
    },
    plotOptions: { bar: { horizontal: true }, ...plotOptions },
    series: [
      { name: '2019', data: [{ x: 'a', y: 10 }, { x: 'b', y: 20 }] },
      { name: '2020', data: [{ x: 'a', y: 15 }, { x: 'b', y: 12 }] },
    ],
    ...rest,
  })
  await chart.render()
  return chart
}

const dlToken = (label) => ({
  v: 1,
  view: {},
  options: {
    plotOptions: { bar: { dumbbell: { tooltip: { differenceLabel: label } } } },
  },
})

const differenceLabel = () =>
  chart.w.config.plotOptions.bar.dumbbell.tooltip.differenceLabel

/** The dumbbell tooltip for one row, parsed the way the tooltip writes it. */
function dumbbellTip(dataPointIndex = 0) {
  const w = chart.w
  const custom = Array.isArray(w.config.tooltip.custom)
    ? w.config.tooltip.custom[0]
    : w.config.tooltip.custom
  const el = document.createElement('div')
  el.innerHTML = custom({
    ctx: chart.ctx,
    series: w.seriesData.series,
    seriesIndex: 0,
    dataPointIndex,
    w,
  })
  return el
}

const gapLabel = (el) =>
  el.querySelector('.apexcharts-tooltip-dumbbell-gap .category').textContent

describe('perspective token: dumbbell differenceLabel', () => {
  it('a token label holding markup shows as text', async () => {
    await mountDumbbell()
    chart.perspectives.apply(dlToken(EVIL), { animate: false })
    await sleep()
    expect(differenceLabel()).not.toContain('<')
    const el = dumbbellTip()
    noMarkupFromData(el)
    expect(gapLabel(el)).toBe(`${EVIL}: `)
  })

  it('an encoded link carrying it shows it as text', async () => {
    await mountDumbbell()
    chart.perspectives.apply(encode(dlToken(EVIL)), { animate: false })
    await sleep()
    noMarkupFromData(dumbbellTip())
    expect(gapLabel(dumbbellTip())).toBe(`${EVIL}: `)
  })

  it('a drilldown level carrying it shows it as text', async () => {
    await mountDumbbell({}, ['drilldown'])
    chart.perspectives.apply(
      {
        v: 1,
        view: {},
        options: {
          drilldown: {
            series: [
              {
                id: 'lvl',
                data: [{ x: 'a', y: 1 }],
                plotOptions: {
                  bar: { dumbbell: { tooltip: { differenceLabel: EVIL } } },
                },
              },
            ],
          },
        },
      },
      { animate: false },
    )
    await sleep()
    const lvl = chart.w.config.drilldown.series[0]
    expect(lvl.plotOptions.bar.dumbbell.tooltip.differenceLabel).toBe(
      textAsHtml(EVIL),
    )
  })

  it('control: a plain token label applies unchanged', async () => {
    await mountDumbbell()
    chart.perspectives.apply(dlToken('Gap'), { animate: false })
    await sleep()
    expect(differenceLabel()).toBe('Gap')
    const el = dumbbellTip()
    expect(gapLabel(el)).toBe('Gap: ')
    expect(el.querySelector('.apexcharts-tooltip-dumbbell-gap .value').textContent).toBe('5')
  })

  it("control: the page's own markup label survives a token carrying it", async () => {
    const OWN = '<b class="dl">Gap</b>'
    await mountDumbbell({
      plotOptions: { bar: { dumbbell: { tooltip: { differenceLabel: OWN } } } },
    })
    chart.perspectives.apply(dlToken(OWN), { animate: false })
    await sleep()
    expect(differenceLabel()).toBe(OWN)
    expect(dumbbellTip().querySelector('b.dl').textContent).toBe('Gap')
  })

  it('control: a captured token restores the label it recorded', async () => {
    const OWN = '<b class="dl">Gap</b>'
    await mountDumbbell({
      plotOptions: { bar: { dumbbell: { tooltip: { differenceLabel: OWN } } } },
    })
    const token = chart.perspectives.capture()
    expect(token.options.plotOptions.bar.dumbbell.tooltip.differenceLabel).toBe(
      OWN,
    )
    chart.updateOptions(
      { plotOptions: { bar: { dumbbell: { tooltip: { differenceLabel: 'Δ' } } } } },
      false,
      false,
    )
    await sleep()
    chart.perspectives.apply(encode(token), { animate: false })
    await sleep()
    expect(differenceLabel()).toBe(OWN)
    expect(dumbbellTip().querySelector('b.dl').textContent).toBe('Gap')
  })
})
