// @ts-check
/**
 * ChartBadge - what ApexCharts tells apex-commons about a keyless page.
 *
 * In 8.x this is the console notice only: once per page, on a keyless
 * production host, apex-commons logs one line saying the next major shows a
 * small badge there and where the free Community key is. Nothing is drawn and
 * no layout changes. apex-commons owns the rules (development hosts, the 2s
 * wait for a late key, once per page across products and copies); this module
 * only supplies the release and the two things commons cannot see from the
 * outside: the keys a chart may carry, and whether the trial watermark is up.
 *
 * Kept out of `build/shared-modules.mjs`, like LicenseEnforcer, so its named
 * exports are safe.
 *
 * @module modules/license/ChartBadge
 */

import { noticeKeyless, Watermark } from 'apex-commons'
import { RELEASE } from '../../release.generated.js'
import { Environment } from '../../utils/Environment.js'
import { resolveKey, trialWatermarkShown } from './LicenseEnforcer'

/**
 * Page-wide record, shared by every copy of this module: whether any chart has
 * rendered with its own `chart.license`, and the wrappers of the charts
 * mounted on the page. commons asks only the first chart's predicates, so a
 * key or a host watermark around a later chart must reach it through here.
 */
const STATE_KEY = '__apexcharts_badge_v1__'

/** @returns {{ chartKey: boolean, wraps: Set<any> }} */
function pageState() {
  const host = /** @type {any} */ (globalThis)
  if (!host[STATE_KEY] || typeof host[STATE_KEY] !== 'object') {
    host[STATE_KEY] = { chartKey: false, wraps: new Set() }
  }
  if (!(host[STATE_KEY].wraps instanceof Set)) host[STATE_KEY].wraps = new Set()
  return host[STATE_KEY]
}

/**
 * Whether a host product (Stock, Analyst, Grid Enterprise) shows its own trial
 * watermark around this chart: any ancestor of `elWrap`, across shadow roots,
 * with a direct `data-apexcharts-watermark` child. The attribute is the same
 * in every apex-commons copy, so a host's inlined copy is seen too.
 * @param {any} elWrap
 * @returns {boolean}
 */
function hostWatermarkAround(elWrap) {
  /** @type {any} */
  let node = elWrap
  while (node) {
    if (Watermark.node(node)) return true
    // A shadow root (nodeType 11) has no parentNode; step out to its host.
    node = node.parentNode || (node.nodeType === 11 ? node.host : null)
  }
  return false
}

/**
 * Whether any trial watermark is up on the page: a chart's own premium
 * watermark, or a host product's watermark around any mounted chart. Asked
 * again when the 2s timer fires, so a host watermark added after mount counts.
 * @returns {boolean}
 */
function anyTrialWatermark() {
  if (trialWatermarkShown()) return true
  for (const elWrap of pageState().wraps) {
    if (elWrap.isConnected !== false && hostWatermarkAround(elWrap)) return true
  }
  return false
}

/**
 * Called at the end of every mount. Browser only: a server render never logs
 * it, and the hydrating client render asks again.
 * @param {any} w
 */
export function noticeKeylessChart(w) {
  try {
    if (!Environment.isBrowser()) return
    const state = pageState()
    if (w && w.config && w.config.chart && w.config.chart.license) {
      state.chartKey = true
    }
    // Drop charts that have left the page, so the record stays as small as
    // the live charts on it.
    state.wraps.forEach((el) => {
      if (el.isConnected === false) state.wraps.delete(el)
    })
    const elWrap = w && w.dom && w.dom.elWrap
    if (elWrap) state.wraps.add(elWrap)
    noticeKeyless(RELEASE, {
      // chart.license, then the page key (setLicense), then Apex.license, plus
      // a chart.license on any chart rendered since. Any key, valid or not,
      // keeps the line quiet: an invalid key already reports itself.
      resolveKey: () =>
        resolveKey(w) || (pageState().chartKey ? 'chart' : null),
      // The trial watermark already says enough; one mark at a time. A host
      // product's watermark counts too: a Community key would not remove it.
      trialWatermark: anyTrialWatermark,
    })
  } catch {
    // A console notice must never break rendering.
  }
}
