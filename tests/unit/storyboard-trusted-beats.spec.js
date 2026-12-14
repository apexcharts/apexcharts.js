// chart.storyboard runs each beat through the perspectives restore. A token
// from a link is untrusted, so perspectives.apply() sanitizes it: point
// annotation customSVG markup is dropped and tooltip markup shows as text. A
// beat the page passes to bind({ beats }) is page code, so the storyboard
// applies it through an internal trusted path and the beat renders as it did
// before tokens were sanitized. The trusted path is unreachable from a token
// or from apply() options: the same payload through apply(), with any
// trusted-looking flag, is still sanitized.
import { describe, it, expect, afterEach } from 'vitest'
import './__mocks__/ResizeObserver.js'
import './__mocks__/IntersectionObserver.js'
// storyboard is Tier 2 and pulls in the perspectives feature.
import '../../src/features/storyboard.js'
import ApexCharts from '../../src/entries/standard.js'
import { textAsHtml } from '../../src/utils/nameAsHtml.js'

const BEAT_SVG = '<circle r="5" class="beat-svg"></circle>'
const RICH = 'Rich <b>detail</b>'

const BEAT_POINT = {
  x: 'B',
  y: 20,
  marker: { size: 6 },
  customSVG: { SVG: BEAT_SVG },
  label: { text: 'Peak' },
  tooltip: { enabled: true, text: RICH },
}

/** The same bare view a storyboard beat normalizes to. */
const fullView = () => ({
  annotations: {
    static: {
      points: [JSON.parse(JSON.stringify(BEAT_POINT))],
      xaxis: [],
      yaxis: [],
      texts: [],
      images: [],
    },
    dynamic: [],
  },
})

const sleep = (ms = 30) => new Promise((r) => setTimeout(r, ms))
const encode = (obj) =>
  Buffer.from(JSON.stringify(obj), 'utf-8').toString('base64url')
const link = (obj) => 'https://app.example/dash#apex=' + encode(obj)

/** @type {any} */
let chart

async function mount() {
  document.body.innerHTML =
    '<div id="chart"></div><p id="beat1">One</p><p id="beat2">Two</p>'
  chart = new ApexCharts(document.querySelector('#chart'), {
    chart: { type: 'line', height: 300, animations: { enabled: false } },
    series: [{ name: 'Revenue', data: [10, 20, 30, 40] }],
    xaxis: { categories: ['A', 'B', 'C', 'D'] },
  })
  await chart.render()
  return chart
}

const root = () => chart.w.globals.dom.baseEl
const customSvg = () =>
  root().querySelector('.apexcharts-point-annotations-custom-svg .beat-svg')
const hoverTooltip = () => {
  const marker = root().querySelector('.apexcharts-point-annotation-marker')
  expect(marker).not.toBeNull()
  marker.dispatchEvent(new Event('mouseenter'))
  return root().querySelector('.apexcharts-annotation-tooltip')
}

/** The rendered annotation is the sanitized form of BEAT_POINT. */
function expectSanitized() {
  const p = chart.w.config.annotations.points[0]
  expect(p).toBeTruthy()
  expect(p.customSVG.SVG).toBeUndefined()
  expect(p.tooltip.text).toBe(textAsHtml(RICH))
  expect(customSvg()).toBeNull()
  const tip = hoverTooltip()
  expect(tip.querySelector('b')).toBeNull()
  expect(tip.textContent).toContain('<b>detail</b>')
}

afterEach(() => {
  if (chart) chart.destroy()
  chart = null
  delete (/** @type {any} */ (Object.prototype).polluted)
})

describe('storyboard beats are page code', () => {
  it('a beat keeps its customSVG and tooltip markup', async () => {
    await mount()
    const n = chart.storyboard.bind({
      beats: [
        {
          el: document.querySelector('#beat1'),
          view: { annotations: { static: { points: [BEAT_POINT] } } },
        },
      ],
    })
    expect(n).toBe(1)
    chart.storyboard.goTo(0, { animate: false })
    await sleep()

    const p = chart.w.config.annotations.points[0]
    expect(p.customSVG.SVG).toBe(BEAT_SVG)
    expect(p.tooltip.text).toBe(RICH)
    expect(customSvg()).not.toBeNull()
    expect(hoverTooltip().querySelector('b').textContent).toBe('detail')
  })

  it('a full-token beat keeps option overrides outside serializeOptions', async () => {
    await mount()
    chart.storyboard.bind({
      beats: [
        {
          el: document.querySelector('#beat1'),
          view: {
            view: fullView(),
            options: { colors: ['#ff0000'], title: { text: 'Beat 1' } },
          },
        },
      ],
    })
    chart.storyboard.goTo(0, { animate: false })
    await sleep()

    expect(chart.w.config.colors).toEqual(['#ff0000'])
    expect(chart.w.config.title.text).toBe('Beat 1')
    expect(chart.w.config.annotations.points[0].customSVG.SVG).toBe(BEAT_SVG)
  })

  it('a trusted beat still drops prototype-reaching keys', async () => {
    await mount()
    // JSON.parse makes __proto__ an own key, which a merge would follow.
    const view = JSON.parse(
      '{"view":{"__proto__":{"polluted":1}},' +
        '"options":{"__proto__":{"polluted":1},' +
        '"title":{"text":"Safe","__proto__":{"polluted":1}}}}',
    )
    chart.storyboard.bind({
      beats: [{ el: document.querySelector('#beat1'), view }],
    })
    chart.storyboard.goTo(0, { animate: false })
    await sleep()

    expect(chart.w.config.title.text).toBe('Safe')
    expect(/** @type {any} */ ({}).polluted).toBeUndefined()
  })

  it('a beat read from a data-apex-view attribute is sanitized like a link', async () => {
    await mount()
    document.querySelector('#beat1').setAttribute('data-apex-beat', 'one')
    document
      .querySelector('#beat1')
      .setAttribute('data-apex-view', encode({ v: 1, view: fullView() }))
    expect(chart.storyboard.bind()).toBe(1)
    chart.storyboard.goTo('one', { animate: false })
    await sleep()

    expectSanitized()
  })
})

describe('the trusted path is unreachable from a token or apply()', () => {
  it('the same payload through a link is still sanitized', async () => {
    await mount()
    const shared = ApexCharts.perspectives.fromURL(
      link({ v: 1, view: fullView() }),
    )
    expect(shared).not.toBeNull()
    chart.perspectives.apply(shared, { animate: false })
    await sleep()

    expectSanitized()
  })

  it('trusted-looking flags on opts, on the token, or as extra arguments do nothing', async () => {
    await mount()
    const token = {
      v: 1,
      trusted: true,
      _trusted: true,
      sanitize: false,
      view: { ...fullView(), trusted: true },
      options: { trusted: true },
    }
    const shared = ApexCharts.perspectives.fromURL(link(token))
    expect(shared.trusted).toBe(true)
    chart.perspectives.apply(
      shared,
      /** @type {any} */ ({
        animate: false,
        trusted: true,
        _trusted: true,
        sanitize: false,
        unsafe: true,
      }),
      // @ts-ignore apply takes two arguments; a third must be ignored.
      true,
    )
    await sleep()

    expectSanitized()
  })

  it('a string token passed to apply() is sanitized too', async () => {
    await mount()
    chart.perspectives.apply(encode({ v: 1, trusted: true, view: fullView() }), {
      animate: false,
    })
    await sleep()

    expectSanitized()
  })
})
