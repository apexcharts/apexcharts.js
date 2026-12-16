// @ts-check
/**
 * Breadcrumb layout constants and config resolution.
 *
 * Kept separate from `Breadcrumb.js` so `Dimensions` can reserve the
 * breadcrumb strip without pulling the DOM renderer into `apexcharts/core`.
 *
 * @module charts/common/breadcrumbConfig
 */

/** Height reserved for the compact strip when a chart asks the layout for room. */
export const BREADCRUMB_HEIGHT = 18

/**
 * Height of the full-size strip. From the CSS: 12px text at line-height 1.2,
 * plus 2px item padding and 2px nav padding on each side, rounded up. The
 * compact variant above drops to 11px text and no nav padding.
 *
 * Only an estimate for sizing the band; `placeInReservedBand` measures the real
 * height once the strip is in the DOM.
 */
export const BREADCRUMB_HEIGHT_FULL = 23

/**
 * Resolve the breadcrumb config: a chart-local override on top of the shared
 * `drilldown.breadcrumb` block, on top of the built-in defaults.
 *
 * @param {any} w
 * @param {any} [localCfg] chart-specific override
 * @returns {any}
 */
export function breadcrumbConfig(w, localCfg) {
  const shared = (w.config.drilldown && w.config.drilldown.breadcrumb) || {}
  // Object.assign rather than object spread: the add-on bundles that inline
  // this (sunburst, icicle) would otherwise each carry a spread helper.
  return Object.assign(
    {
      show: true,
      position: 'top-left',
      separator: ' / ',
      rootLabel: 'All',
      offsetX: 0,
      offsetY: 0,
      formatter: undefined,
    },
    shared,
    localCfg,
  )
}
