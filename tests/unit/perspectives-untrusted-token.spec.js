// A perspective token can arrive in a link (#apex=...), and the documented
// restore is chart.perspectives.apply(ApexCharts.perspectives.fromURL()) on
// page load, so a token is untrusted input. apply() used to merge every key of
// token.options into updateOptions and pass view annotations straight to the
// renderer, so a crafted link could set toolbar icon markup, replace the
// series, or put markup in a point annotation's customSVG or tooltip. A token
// now keeps only the option paths capture() records, and annotation fields
// that reach innerHTML keep only markup the page itself renders; anything else
// shows as text. A token from capture() still restores unchanged.
import { describe, it, expect, afterEach } from 'vitest'
import './__mocks__/ResizeObserver.js'
// perspectives is Tier 2: entries/standard.js does not register it.
import '../../src/features/perspectives.js'
import ApexCharts from '../../src/entries/standard.js'
import { textAsHtml } from '../../src/utils/nameAsHtml.js'

const EVIL = '<img src=x onerror="window.__pwned=1">'
const DEV_SVG = '<circle r="5" class="dev-svg"></circle>'

const sleep = (ms = 30) => new Promise((r) => setTimeout(r, ms))
const encode = (obj) =>
  Buffer.from(JSON.stringify(obj), 'utf-8').toString('base64url')
const link = (obj) => 'https://app.example/dash#apex=' + encode(obj)

const DEV_POINT = {
  x: 'B',
  y: 20,
  marker: { size: 6 },
  customSVG: { SVG: DEV_SVG },
  label: { text: 'Peak' },
  tooltip: { enabled: true, text: 'Rich <b>detail</b>' },
}

/** @type {any} */
let chart

async function mount({ chart: chartOpts = {}, annotations, ...rest } = {}) {
  document.body.innerHTML = '<div id="chart"></div>'
  chart = new ApexCharts(document.querySelector('#chart'), {
    chart: {
      type: 'line',
      height: 300,
      animations: { enabled: false },
      ...chartOpts,
    },
    series: [{ name: 'Revenue', data: [10, 20, 30, 40] }],
    xaxis: { categories: ['A', 'B', 'C', 'D'] },
    annotations: annotations || { points: [DEV_POINT] },
    ...rest,
  })
  await chart.render()
  return chart
}

/** Restore a link the documented way: fromURL() then apply(). */
async function openLink(obj) {
  const shared = ApexCharts.perspectives.fromURL(link(obj))
  expect(shared).not.toBeNull()
  chart.perspectives.apply(shared, { animate: false })
  await sleep()
}

const root = () => chart.w.globals.dom.baseEl
const markers = () => [
  ...root().querySelectorAll('.apexcharts-point-annotation-marker'),
]
const annoTooltip = () => root().querySelector('.apexcharts-annotation-tooltip')

afterEach(() => {
  if (chart) chart.destroy()
  chart = null
  delete window.__pwned
})

describe('perspective tokens from a link are untrusted', () => {
  it('the sanitized copy of a captured token is the token itself', async () => {
    await mount()
    const token = ApexCharts.perspectives.decode(
      chart.perspectives.encode(chart.perspectives.capture()),
    )
    expect(Object.keys(token.options)).toEqual([
      'theme',
      'xaxis',
      'yaxis',
      'title',
      'subtitle',
    ])
    const clean = chart.perspectives._sanitizeToken(token)
    expect(clean.view).toEqual(token.view)
    expect(clean.options).toEqual(token.options)
  })

  it('a token from capture() restores unchanged, page markup included', async () => {
    // xaxis stays out of this token: a captured xaxis carries the resolved
    // (emptied) categories, which moves category annotations on restore.
    await mount({
      chart: { perspectives: { serializeOptions: ['theme', 'title'] } },
    })
    const token = ApexCharts.perspectives.decode(
      chart.perspectives.encode(chart.perspectives.capture()),
    )
    const clean = chart.perspectives._sanitizeToken(token)
    expect(clean.view).toEqual(token.view)
    expect(clean.options).toEqual(token.options)

    // Zoom away, then restore through a link.
    await chart.updateOptions({ xaxis: { min: 2, max: 3 } }, false, false)
    expect(chart.w.config.xaxis.min).toBe(2)
    await openLink(token)

    expect(chart.w.config.xaxis.min).toBeUndefined()
    const p = chart.w.config.annotations.points[0]
    expect(p.customSVG.SVG).toBe(DEV_SVG)
    expect(p.tooltip.text).toBe('Rich <b>detail</b>')

    // The page's own markup still renders as markup.
    expect(
      root().querySelector('.apexcharts-point-annotations-custom-svg .dev-svg'),
    ).not.toBeNull()
    markers()[0].dispatchEvent(new Event('mouseenter'))
    expect(annoTooltip().querySelector('b').textContent).toBe('detail')
  })

  it('a crafted link cannot set toolbar markup or replace the series', async () => {
    await mount({ annotations: {} })
    const toolsBefore = chart.w.config.chart.toolbar.tools.download

    await openLink({
      v: 1,
      view: {},
      options: {
        chart: {
          toolbar: {
            tools: {
              download: EVIL,
              customIcons: [{ icon: EVIL, title: 't', class: 'k' }],
            },
          },
        },
        series: [{ name: 'INJECTED', data: [9, 9, 9, 9] }],
        tooltip: { enabled: true },
        responsive: [{ breakpoint: 9999, options: { series: [] } }],
        // A key the default serializeOptions lists still applies.
        title: { text: 'Shared title' },
      },
    })

    expect(chart.el.querySelector('img')).toBeNull()
    expect(chart.w.config.chart.toolbar.tools.download).toBe(toolsBefore)
    expect(chart.w.config.chart.toolbar.tools.customIcons).toEqual([])
    expect(root().querySelector('.apexcharts-toolbar-custom-icon')).toBeNull()
    expect(chart.w.globals.seriesNames).toEqual(['Revenue'])
    expect(chart.w.config.responsive).toEqual([])
    expect(chart.w.config.title.text).toBe('Shared title')
  })

  it('annotation markup from view.annotations is dropped or shown as text', async () => {
    await mount({ annotations: {} })

    await openLink({
      v: 1,
      view: {
        annotations: {
          static: {
            points: [
              {
                x: 'B',
                y: 20,
                marker: { size: 6 },
                customSVG: { SVG: EVIL },
                label: { text: EVIL },
                tooltip: { enabled: true },
              },
              {
                x: 'C',
                y: 30,
                marker: { size: 6 },
                tooltip: { enabled: true, text: ['ok', EVIL] },
              },
            ],
          },
          dynamic: [
            {
              kind: 'point',
              params: { x: 'D', y: 40, customSVG: { SVG: EVIL } },
            },
          ],
        },
      },
    })

    expect(chart.el.querySelector('img')).toBeNull()
    expect(
      root().querySelector('.apexcharts-point-annotations-custom-svg'),
    ).toBeNull()

    const [p0, p1] = chart.w.config.annotations.points
    expect(p0.customSVG.SVG).toBeUndefined()
    // The label is SVG text, so it keeps the literal string.
    expect(p0.label.text).toBe(EVIL)
    expect(
      root().querySelector('.apexcharts-point-annotation-label').textContent,
    ).toBe(EVIL)
    expect(p0.tooltip.text).toBe(textAsHtml(EVIL))
    expect(p1.tooltip.text).toEqual(['ok', textAsHtml(EVIL)])

    // Hovering shows the literal text, not an element.
    markers()[0].dispatchEvent(new Event('mouseenter'))
    expect(annoTooltip().querySelector('img')).toBeNull()
    expect(annoTooltip().textContent).toBe(EVIL)
    markers()[1].dispatchEvent(new Event('mouseenter'))
    expect(annoTooltip().querySelector('img')).toBeNull()
    expect(annoTooltip().textContent).toBe('ok' + EVIL)

    const replayed = chart.w.globals.memory.methodsToExec.filter(
      (e) => e.label === 'addAnnotation',
    )
    expect(replayed).toHaveLength(1)
    expect(replayed[0].params.customSVG.SVG).toBeUndefined()
  })

  it('options.annotations is ignored by default and sanitized when allowlisted', async () => {
    const payload = {
      v: 1,
      view: {},
      options: {
        annotations: { points: [{ x: 'B', y: 20, customSVG: { SVG: EVIL } }] },
      },
    }

    await mount({ annotations: {} })
    await openLink(payload)
    expect(chart.el.querySelector('img')).toBeNull()
    expect(chart.w.config.annotations.points).toEqual([])
    chart.destroy()

    await mount({
      chart: { perspectives: { serializeOptions: ['annotations', 'theme'] } },
      annotations: {},
    })
    await openLink(payload)
    expect(chart.el.querySelector('img')).toBeNull()
    expect(chart.w.config.annotations.points).toHaveLength(1)
    expect(chart.w.config.annotations.points[0].customSVG.SVG).toBeUndefined()
  })

  it('serializeOptions cannot opt a token into chart, series or tooltip', async () => {
    await mount({
      chart: {
        perspectives: {
          serializeOptions: ['chart', 'series', 'tooltip', 'title'],
        },
      },
      annotations: {},
      title: { text: 'Mine' },
    })
    const captured = chart.perspectives.capture()
    expect(Object.keys(captured.options)).toEqual(['title'])

    await openLink({
      v: 1,
      view: {},
      options: {
        chart: { toolbar: { tools: { download: EVIL } } },
        series: [{ name: 'INJECTED', data: [1, 1, 1, 1] }],
        title: { text: 'Theirs' },
      },
    })
    expect(chart.el.querySelector('img')).toBeNull()
    expect(chart.w.config.chart.toolbar.tools.download).not.toBe(EVIL)
    expect(chart.w.globals.seriesNames).toEqual(['Revenue'])
    expect(chart.w.config.title.text).toBe('Theirs')
  })

  it('prototype keys in a token are dropped', async () => {
    await mount({ annotations: {} })
    const raw =
      '{"v":1,"view":{"annotations":{"static":{"__proto__":{"polluted":1},"points":[]}}},' +
      '"options":{"theme":{"__proto__":{"polluted":1},"constructor":{"prototype":{"polluted":1}},"mode":"dark"}}}'

    const decoded = ApexCharts.perspectives.decode(
      Buffer.from(raw, 'utf-8').toString('base64url'),
    )
    expect(Object.keys(decoded.options.theme)).toEqual(['mode'])
    expect(
      Object.prototype.hasOwnProperty.call(
        decoded.view.annotations.static,
        '__proto__',
      ),
    ).toBe(false)

    // An object parsed by the page itself goes through the same filter.
    chart.perspectives.apply(JSON.parse(raw), { animate: false })
    await sleep()
    expect(({}).polluted).toBeUndefined()
    expect(chart.w.config.theme.polluted).toBeUndefined()
    expect(chart.w.config.theme.mode).toBe('dark')
  })

  it('mergeOptions is page code and is not filtered', async () => {
    await mount({ annotations: {} })
    chart.perspectives.apply(
      { view: {} },
      {
        animate: false,
        mergeOptions: {
          series: [{ name: 'Next', data: [1, 2, 3, 4] }],
          annotations: { points: [{ x: 'B', y: 2, customSVG: { SVG: DEV_SVG } }] },
        },
      },
    )
    await sleep()
    expect(chart.w.globals.seriesNames).toEqual(['Next'])
    expect(chart.w.globals.series[0]).toEqual([1, 2, 3, 4])
    expect(root().querySelector('.dev-svg')).not.toBeNull()
  })

  it('a saved view keeps dynamic annotation markup after it was cleared', async () => {
    await mount({ annotations: {} })
    chart.addPointAnnotation({ x: 'B', y: 20, customSVG: { SVG: DEV_SVG } })
    expect(root().querySelector('.dev-svg')).not.toBeNull()
    const id = chart.perspectives.save('with svg')
    chart.clearAnnotations()
    expect(chart.w.globals.memory.methodsToExec).toHaveLength(0)

    // The page's own markup was seen when the view was captured, so it
    // survives; the same slot from another source does not.
    const { token } = chart.perspectives.list().find((p) => p.id === id)
    const kept = chart.perspectives._sanitizeToken(token)
    expect(kept.view.annotations.dynamic[0].params.customSVG.SVG).toBe(DEV_SVG)

    const forged = JSON.parse(JSON.stringify(token))
    forged.view.annotations.dynamic[0].params.customSVG.SVG = EVIL
    const dropped = chart.perspectives._sanitizeToken(forged)
    expect(dropped.view.annotations.dynamic[0].params.customSVG.SVG).toBeUndefined()
    // The caller's token is never mutated.
    expect(forged.view.annotations.dynamic[0].params.customSVG.SVG).toBe(EVIL)
  })

  it('a view with no token options still replays its dynamic annotations', async () => {
    await mount({
      chart: { perspectives: { serializeOptions: [] } },
      annotations: {},
    })
    chart.addPointAnnotation({ x: 'B', y: 20, customSVG: { SVG: DEV_SVG } })
    const token = chart.perspectives.capture()
    expect(token.options).toBeUndefined()
    chart.clearAnnotations()
    expect(root().querySelector('.dev-svg')).toBeNull()

    chart.perspectives.apply(token, { animate: false })
    await sleep()
    expect(root().querySelector('.dev-svg')).not.toBeNull()
  })
})
