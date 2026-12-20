/**
 * The 8.x keyless notice: one console line per page, two seconds after the
 * first render, on a keyless production host only. apex-commons owns the rule
 * (`noticeKeyless`); this checks what ApexCharts feeds it: the release, every
 * key a chart can carry, and the premium trial watermark.
 *
 * The built bundles are checked the same way by
 * `tests/license/check-keyless-notice.mjs`, because a minifier that dropped the
 * call would leave this suite green.
 */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { keylessNoticeText, LicenseManager } from 'apex-commons'
import '../../src/features/ink.js'
import ApexCharts from '../../src/entries/standard.js'
import { RELEASE } from '../../src/release.generated.js'
import { noticeKeylessChart } from '../../src/modules/license/ChartBadge.js'
import { Environment } from '../../src/utils/Environment.js'
import {
  createChartWithOptions,
  createChartsWithOptions,
} from './utils/utils.js'
import {
  communityKey,
  installTestSigningKey,
  signedKey,
} from './utils/license-keys.js'

installTestSigningKey()

const TEXT = keylessNoticeText(RELEASE)
const PRODUCTION = { hostname: 'example.com', protocol: 'https:' }
const LOCAL = { hostname: 'localhost', protocol: 'http:' }

const line = () => ({
  chart: { type: 'line' },
  series: [{ name: 'A', data: [1, 2, 3] }],
  xaxis: { categories: ['a', 'b', 'c'] },
})

function resetPage() {
  delete globalThis.__apex_notice_v1__
  delete globalThis.__apexcharts_badge_v1__
  LicenseManager.licenseKey = null
  LicenseManager.validationResult = null
  LicenseManager._resetSignatureState()
  if (window.Apex) delete window.Apex.license
}

describe('keyless console notice (8.x)', () => {
  let warnSpy
  const notices = () => warnSpy.mock.calls.filter((c) => c[0] === TEXT).length

  beforeEach(() => {
    resetPage()
    vi.useFakeTimers()
    vi.stubGlobal('location', PRODUCTION)
    warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
    vi.spyOn(console, 'error').mockImplementation(() => {})
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
    resetPage()
    document.body.innerHTML = ''
  })

  it('reports this release, with no badge in 8.x', () => {
    expect(RELEASE.product).toBe('apexcharts')
    expect(RELEASE.badge).toBe(false)
    expect(TEXT).toContain(`ApexCharts ${RELEASE.version} has no license key`)
    expect(TEXT).toContain('https://apexcharts.com/community-key/')
  })

  it('logs once, two seconds after a keyless render, for any number of charts', () => {
    const charts = createChartsWithOptions(line(), line())
    vi.advanceTimersByTime(1999)
    expect(notices()).toBe(0)
    vi.advanceTimersByTime(1)
    expect(notices()).toBe(1)

    // A later render on the same page never logs again.
    const third = createChartWithOptions(line())
    vi.advanceTimersByTime(5000)
    expect(notices()).toBe(1)
    charts.concat(third).forEach((c) => c.destroy())
  })

  it('is silent on a development host', () => {
    vi.stubGlobal('location', LOCAL)
    const chart = createChartWithOptions(line())
    vi.advanceTimersByTime(5000)
    expect(notices()).toBe(0)
    chart.destroy()
  })

  it('is silent with a page key, even one set after render', () => {
    const chart = createChartWithOptions(line())
    ApexCharts.setLicense(communityKey('2026-01-01', '2099-01-01'))
    vi.advanceTimersByTime(5000)
    expect(notices()).toBe(0)
    chart.destroy()
  })

  it('is silent with chart.license on the chart that rendered first', () => {
    const chart = createChartWithOptions({
      ...line(),
      chart: {
        type: 'line',
        license: signedKey('2020-01-01', '2099-01-01', 'pro'),
      },
    })
    vi.advanceTimersByTime(5000)
    expect(notices()).toBe(0)
    chart.destroy()
  })

  it('is silent with chart.license on a later chart only', () => {
    const [first, second] = createChartsWithOptions(line(), {
      ...line(),
      chart: { type: 'line', license: 'APEX-not-a-key' },
    })
    vi.advanceTimersByTime(5000)
    expect(notices()).toBe(0)
    first.destroy()
    second.destroy()
  })

  it('is silent with Apex.license', () => {
    window.Apex = window.Apex || {}
    window.Apex.license = signedKey('2020-01-01', '2099-01-01', 'premium')
    const chart = createChartWithOptions(line())
    vi.advanceTimersByTime(5000)
    expect(notices()).toBe(0)
    chart.destroy()
  })

  it('is silent while the premium trial watermark shows', () => {
    const chart = createChartWithOptions({
      ...line(),
      chart: { type: 'line', ink: { enabled: true } },
    })
    expect(
      chart.w.dom.elWrap.querySelector('[data-apexcharts-watermark]'),
    ).not.toBe(null)
    vi.advanceTimersByTime(5000)
    expect(notices()).toBe(0)
    chart.destroy()
  })

  // A host product (Stock, Analyst, Grid Enterprise) draws its own trial
  // watermark as a direct child of its container, around the chart.
  const hostMark = (host) => {
    const mark = document.createElement('div')
    mark.setAttribute('data-apexcharts-watermark', '')
    host.appendChild(mark)
  }
  const chartInHost = () => {
    document.body.innerHTML =
      '<div id="host"><div class="pane"><div id="inner"></div></div></div>'
    const chart = new ApexCharts(document.querySelector('#inner'), {
      ...line(),
      chart: { type: 'line', animations: { enabled: false } },
    })
    chart.render()
    return chart
  }

  it("is silent while a host product's watermark shows around the chart", () => {
    const chart = chartInHost()
    hostMark(document.querySelector('#host'))
    expect(
      chart.w.dom.elWrap.querySelector('[data-apexcharts-watermark]'),
    ).toBe(null)
    vi.advanceTimersByTime(5000)
    expect(notices()).toBe(0)
    chart.destroy()
  })

  it('is silent when a host watermark is around a later chart only', () => {
    const first = createChartWithOptions(line())
    const host = document.createElement('div')
    const inner = document.createElement('div')
    host.appendChild(inner)
    document.body.appendChild(host)
    const second = new ApexCharts(inner, {
      ...line(),
      chart: { type: 'line', animations: { enabled: false } },
    })
    second.render()
    hostMark(host)
    vi.advanceTimersByTime(5000)
    expect(notices()).toBe(0)
    first.destroy()
    second.destroy()
  })

  it('sees a host watermark across a shadow root', () => {
    document.body.innerHTML = '<div id="host"></div>'
    const host = document.querySelector('#host')
    const root = host.attachShadow({ mode: 'open' })
    const inner = document.createElement('div')
    root.appendChild(inner)
    hostMark(root)
    const chart = new ApexCharts(inner, {
      ...line(),
      chart: { type: 'line', animations: { enabled: false } },
    })
    chart.render()
    vi.advanceTimersByTime(5000)
    expect(notices()).toBe(0)
    chart.destroy()
  })

  it('still logs when a watermark sits beside the chart, not around it', () => {
    document.body.innerHTML =
      '<div id="host"><div id="inner"></div><div id="other"></div></div>'
    hostMark(document.querySelector('#other'))
    const chart = new ApexCharts(document.querySelector('#inner'), {
      ...line(),
      chart: { type: 'line', animations: { enabled: false } },
    })
    chart.render()
    vi.advanceTimersByTime(5000)
    expect(notices()).toBe(1)
    chart.destroy()
  })

  it('logs once the watermarked chart is gone, on the next render', () => {
    const premium = createChartWithOptions({
      ...line(),
      chart: { type: 'line', ink: { enabled: true } },
    })
    vi.advanceTimersByTime(5000)
    premium.destroy()
    const free = createChartWithOptions(line())
    vi.advanceTimersByTime(2000)
    expect(notices()).toBe(1)
    free.destroy()
  })

  it('never runs outside a browser (SSR)', () => {
    vi.spyOn(Environment, 'isBrowser').mockReturnValue(false)
    noticeKeylessChart({ config: { chart: {} } })
    vi.advanceTimersByTime(5000)
    expect(notices()).toBe(0)
    expect(globalThis.__apex_notice_v1__).toBeUndefined()
  })
})
