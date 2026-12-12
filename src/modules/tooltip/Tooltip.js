// @ts-check
import Labels from './Labels'
import Position from './Position'
import Marker, { renderMarkerSVG } from './Marker'
import Intersect from './Intersect'
import AxesTooltip from './AxesTooltip'
import { BrowserAPIs } from '../../ssr/BrowserAPIs.js'
import Graphics from '../Graphics'
import Series from '../Series'
import XAxis from './../axes/XAxis'
import Utils from './Utils'
import { isCustom } from '../ChartFactory'
import { POINTER_CLEARANCE_BELOW } from './constants'
import {
  nameAsHtml,
  textAsHtml,
  cssColor,
  formatLabel,
} from '../../utils/nameAsHtml.js'
import { legendItemNames, writeLegendText } from '../legend/legendText.js'
import { coincidentPoints } from '../CoincidentMarkers'
import { stillMoving } from '../animations/LengthTransition'

const INTERACTIVE_TOOLTIP_HIDE_DELAY = 150

/**
 * On a short plot an interactive box can sit tens of px from the point, past
 * the plot's edge. The close waits for that trip at this speed (px per ms, a
 * slow deliberate move), up to the cap below, on top of the base delay above.
 */
const SLOW_POINTER_SPEED = 0.2
const INTERACTIVE_TRAVEL_ALLOWANCE_MAX = 600

/**
 * Sideways slack, in px, for a pointer leaving the plot toward an interactive
 * box outside it: a diagonal path to one of the box's corners still counts.
 */
const INTERACTIVE_REACH_SLACK = 24

/**
 * A data value as a formatter that returns HTML receives it. A string that
 * is not a number, or an array, may carry markup, so it arrives escaped and
 * whatever the formatter builds around it can be written as HTML. Anything
 * else (nothing, a boolean, a number, a numeric string) cannot, and arrives
 * unchanged, so a formatter's own entities such as &deg; still render.
 * @param {any} v
 */
const valueAsInput = (v) =>
  Array.isArray(v) ||
  (typeof v === 'string' && (v.trim() === '' || !Number.isFinite(Number(v))))
    ? textAsHtml(v)
    : v

/**
 * A unit dot's datum as `plotOptions.unit.tooltip.formatter` first receives
 * it: its value and y follow valueAsInput, as does a primitive (or array)
 * datum, and every other field (name, label, x, id, custom fields) arrives
 * as given. An object datum is copied only when a field changes, so one
 * whose value needs no escaping keeps its identity.
 * @param {any} datum
 */
function unitDatumAsInput(datum) {
  if (!datum || typeof datum !== 'object' || Array.isArray(datum)) {
    return valueAsInput(datum)
  }
  /** @type {Record<string, any>} */
  const given = {}
  for (const k of ['value', 'y']) {
    const v = valueAsInput(datum[k])
    if (v !== datum[k]) given[k] = v
  }
  return Object.keys(given).length ? { ...datum, ...given } : datum
}

/**
 * The data a legend hover formatter can read back: every name the legend
 * lists (custom items, heatmap ranges, a distributed bar's categories, or
 * else the series names, where pie and radial labels live too) and every
 * series name. A formatter may read any of them, not only the hovered
 * item's (a distributed bar's shared hover reads the hovered category for
 * every item), so all are candidates. These are raw data, never the HTML a
 * marked-up item stores.
 * @param {any} w
 * @param {any[]} names the legend's names, from legendItemNames
 * @returns {any[]}
 */
function legendRawNames(w, names) {
  return [...new Set([...names, ...(w.seriesData.seriesNames ?? [])])].filter(
    (v) => v != null,
  )
}

/**
 * ApexCharts Core Tooltip Class to handle the tooltip generation.
 *
 * @module Tooltip
 **/

export default class Tooltip {
  /**
   * @param {import('../../types/internal').ChartStateW} w
   * @param {import('../../types/internal').ChartContext} ctx
   */
  constructor(w, ctx) {
    this.w = w
    this.ctx = ctx // needed: getGroupedCharts, getSyncedCharts, fireEvent, XAxis instantiation

    this.tooltipUtil = new Utils(this)
    this.tooltipLabels = new Labels(this)
    this.tooltipPosition = new Position(this)
    this.marker = new Marker(this)
    this.intersect = new Intersect(this)
    this.axesTooltip = new AxesTooltip(this)
    this.showOnIntersect = this.tConfig.intersect
    this.showTooltipTitle = this.tConfig.x.show
    this.fixedTooltip = this.tConfig.fixed.enabled
    /**
     * Set by handleMouseOut, read by axisChartsTooltips: did something in this
     * pass decide there is nothing to show? See the comment at its use.
     * @type {boolean}
     */
    this.tooltipHidden = false
    /** @type {HTMLElement | null} */
    this.xaxisTooltip = null
    /** @type {HTMLElement | null} */
    this.xaxisTooltipText = null
    /** @type {HTMLElement | null} */
    this.yaxisTooltip = null
    /** @type {HTMLElement[] | null} */
    this.yaxisTooltipText = null
    /** @type {(HTMLElement | null)[] | null} */
    this.yaxisTTEls = null
    /** @type {any} the bars a shared bar tooltip put in their hover state */
    this.hoverBars = []
    /** @type {number} */
    this.xaxisOffY = 0
    /** @type {number} */
    this.yaxisOffX = 0
    /** @type {number} */
    this.xcrosshairsWidth = 0
    /** @type {Element | null} */
    this.ycrosshairs = null
    /** @type {Element | null} */
    this.ycrosshairsHidden = null
    /** @type {any} */
    this.e = null
    this.isBarShared = !w.globals.isBarHorizontal && this.tConfig.shared
    this.lastHoverTime = Date.now()

    // Properties set in drawTooltip() / create() / event handlers
    /** @type {import('../../types/internal').XYRatios | null} */
    this.xyRatios = null
    /** @type {boolean} */
    this.isXAxisTooltipEnabled = false
    /** @type {boolean[]} */
    this.yaxisTooltips = []
    /** @type {any} */
    this.allTooltipSeriesGroups = []
    /** @type {any} */
    this.xAxisTicksPositions = null
    /** @type {number} */
    this.dataPointsDividedHeight = 0
    /** @type {number} */
    this.dataPointsDividedWidth = 0
    /** @type {HTMLElement | null} */
    this.tooltipTitle = null
    // Resolved lazily and revalidated with baseEl.contains(); see _resolveEl.
    /** @type {any} */
    this._elTooltipCache = null
    /** @type {any} */
    this._elXCrosshairsCache = null
    /** @type {any} */
    this._elGridCache = null
    /** @type {NodeListOf<Element> | null} */
    this.legendLabels = null
    /** @type {any} */
    this.ttItems = null
    /**
     * The hover listeners addSVGEvents put on the svg itself (`hoverArea`),
     * kept so the next call can take them off: see detachHoverAreaListeners.
     * @type {Array<{ el: Element, ev: string, handler: (e: any) => void, opt: any }>}
     */
    this.hoverAreaListeners = []
    /**
     * The options each hover listener was bound with, by the node it is on,
     * for a replay to reach the mark under the pointer: see hoverAt.
     * @type {WeakMap<Element, Record<string, any>>}
     */
    this.hoverOpts = new WeakMap()
    /** @type {ReturnType<typeof setTimeout> | undefined} */
    this.seriesHoverTimeout = undefined
    /** @type {ReturnType<typeof setTimeout> | undefined} */
    this.interactiveHideTimeout = undefined
    /**
     * The close of an interactive box that the pointer left by roaming the
     * plot off every mark (a canvas violin chart: Intersect.handleBarTooltip).
     * Unlike `interactiveHideTimeout`, which every move clears, the moves
     * after the first leave it running.
     * @type {ReturnType<typeof setTimeout> | undefined}
     */
    this.offMarkHideTimeout = undefined
    /**
     * Is the pointer in the hole of a unit glyph, holding its mark's
     * tooltip? Only then does a move out onto bare plot close it, the way
     * leaving ink does: see addUnitHoleListeners.
     * @type {boolean}
     */
    this.unitHoleHeld = false
    /**
     * The replay of an open tooltip that drawTooltip holds for the update's
     * tween; a later render or handleMouseOut drops it.
     * @type {object | null}
     */
    this.pendingReplay = null
    /**
     * Did a hover listener show the tooltip last, not the keyboard? Only the
     * pointer's is replayed after a full render.
     * @type {boolean}
     */
    this.pointerDriven = false
    /** @type {number} */
    this.clientX = 0
    /** @type {number} */
    this.clientY = 0
    /** @type {{ x: number, y: number, ttWidth: number, ttHeight: number }} */
    this.tooltipRect = { x: 0, y: 0, ttWidth: 0, ttHeight: 0 }
  }

  /**
   * The live tooltip config.
   *
   * Deliberately not captured at construction. This module is built once per
   * chart and outlives every update, while `updateOptions` REPLACES
   * `w.config.tooltip` with a merged object, so a held reference freezes the
   * tooltip on the options the chart was born with. That is how a runtime
   * theme toggle left a dark chart carrying a white tooltip (the axes read
   * the live config, the tooltip did not), and how a later `shared`,
   * `intersect` or `x.show` was accepted and silently dropped.
   *
   * The sub-modules read it back through `ttCtx.tConfig`, so they follow.
   */
  get tConfig() {
    return this.w.config.tooltip
  }

  /**
   * The tooltip's last measured size, measured again once it is a second
   * old. Only a first guess: Labels measures again once it has written the
   * rows, before anything is placed off it.
   * @returns {{ ttWidth: number, ttHeight: number }}
   */
  getCachedDimensions() {
    const dims = this.w.globals.dimensionCache
    const tooltipEl = this.getElTooltip()
    let cache = /** @type {any} */ (dims.tooltip)
    if (tooltipEl && !(Date.now() - cache?.lastUpdate < 1000)) {
      const rect = tooltipEl.getBoundingClientRect()
      cache = dims.tooltip = /** @type {any} */ ({
        width: rect.width,
        height: rect.height,
        lastUpdate: Date.now(),
      })
    }
    return { ttWidth: cache?.width || 0, ttHeight: cache?.height || 0 }
  }

  /**
   * @param {{ w: import('../../types/internal').ChartStateW }} [ctx]
   * @returns {HTMLElement | null}
   */
  /**
   * Resolve a chart-level element, keeping the node between calls.
   *
   * Hover paths ask for these several times per frame and every lookup is a
   * `querySelector` across the entire chart DOM, which a CPU profile of a
   * 700-series chart showed dominating hover time. Validity is checked with
   * `baseEl.contains()` — a short walk up the ancestors, not a tree scan.
   *
   * That check is what respects a rebuild: `drawTooltip` DETACHES the
   * existing tooltip before building a replacement (a data-only fastUpdate
   * keeps it), so a rebuilt element leaves the cached node outside
   * `baseEl`, the check fails, and the selector runs again. A full re-render
   * replaces `baseEl`'s subtree with the same consequence.
   *
   * @param {any} ctx      owner of the cache slot (a Tooltip, or another chart)
   * @param {string} key   cache property on that owner
   * @param {string} selector
   * @returns {any}
   */
  _resolveEl(ctx, key, selector) {
    const baseEl = ctx.w?.dom?.baseEl
    if (!baseEl) return null

    const cached = ctx[key]
    if (cached && baseEl.contains(cached)) return cached

    const el = baseEl.querySelector(selector)
    ctx[key] = el
    return el
  }

  /**
   * @param {any} [ctx] another chart's context, for grouped tooltips
   * @returns {HTMLElement | null}
   */
  getElTooltip(ctx) {
    if (!ctx) ctx = this

    // :not() is required: the point-annotation hover tooltip shares the
    // .apexcharts-tooltip class for styling and, once created, can precede
    // the series tooltip in DOM order (drawTooltip re-appends the series
    // tooltip on fastUpdate). Without the guard this would return the
    // annotation tooltip and hijack the series-tooltip machinery.
    return /** @type {HTMLElement | null} */ (
      this._resolveEl(
        ctx,
        '_elTooltipCache',
        '.apexcharts-tooltip:not(.apexcharts-annotation-tooltip)',
      )
    )
  }

  getElXCrosshairs() {
    return this._resolveEl(
      this,
      '_elXCrosshairsCache',
      '.apexcharts-xcrosshairs',
    )
  }

  /**
   * The y-axis tooltip nodes by axis index, null for an axis drawn without
   * one. Cached until the next full render (drawTooltip clears it).
   * @returns {(HTMLElement | null)[]}
   */
  getYaxisTTEls() {
    const w = this.w
    return (this.yaxisTTEls ||= w.config.yaxis.map((_, i) =>
      w.dom.baseEl.querySelector(`.apexcharts-yaxistooltip-${i}`),
    ))
  }

  getElGrid() {
    return this._resolveEl(this, '_elGridCache', '.apexcharts-grid')
  }

  /**
   * @param {import('../../types/internal').XYRatios} xyRatios
   */
  drawTooltip(xyRatios) {
    const w = this.w
    this.xyRatios = xyRatios
    // Re-derive what the constructor seeded. These are read off the config
    // once and then carried, and every update hands us a new config, so a
    // render is the moment to take them again. `showOnIntersect` in
    // particular is forced true further down for some chart shapes, which
    // only makes sense starting from what the user currently asks for.
    this.showOnIntersect = this.tConfig.intersect
    this.showTooltipTitle = this.tConfig.x.show
    this.fixedTooltip = this.tConfig.fixed.enabled
    // The constructor runs before the bar orientation is known.
    this.isBarShared = !w.globals.isBarHorizontal && this.tConfig.shared
    // `tooltip.visible: false` keeps everything a hover resolves (the point
    // under the pointer, the events that report it, crosshairs and hover
    // markers per their own options) and shows no box. The axis tooltips are
    // boxes too, so they are not drawn at all.
    const boxVisible = this.tConfig.visible !== false
    this.isXAxisTooltipEnabled =
      boxVisible && w.config.xaxis.tooltip.enabled && w.globals.axisCharts
    /**
     * @param {number} y
     */
    this.yaxisTooltips = w.config.yaxis.map((y) => {
      return boxVisible && y.show && y.tooltip.enabled && w.globals.axisCharts
        ? true
        : false
    })
    /** @type {any} */
    this.allTooltipSeriesGroups = []
    // A full render replaces the y-axis tooltip divs (and may add or drop
    // axes), so the nodes cached from the last one are detached.
    this.yaxisTTEls = null
    this.hoverBars = []
    // What the last render's hovers learnt about its marks and legend.
    /** @type {any} */
    this._facts = null
    /** @type {string | null} */
    this.legendKey = null

    if (!w.globals.axisCharts) {
      this.showTooltipTitle = false
    }

    // A data-only fast update keeps elWrap (a render builds a new one), and
    // with it this box. Nothing in the box depends on the data, only on the
    // config, which such an update leaves alone (a hover writes the row
    // colours), so it is kept, rows and all, and only the hover is bound
    // again: rebuilding cost a row of nodes and an SVG parse per series per
    // update, and closed an open tooltip on every update. A custom tooltip
    // that replaced the rows rebuilds them.
    //
    // Was it open? Read off the last box before it is looked up again: a
    // full render has detached it, classes intact. A replay still waiting
    // on a tween counts as open.
    const wasOpen =
      !!this.pendingReplay ||
      !!this._elTooltipCache?.classList.contains('apexcharts-active')
    this.pendingReplay = null
    /** @type {any} */
    let tooltipEl = this.getElTooltip()
    const keep =
      tooltipEl?.parentNode === w.dom.elWrap &&
      this.ttItems?.[0]?.parentNode === tooltipEl
    if (!keep) {
      // Remove any existing tooltip element to avoid duplicates on re-draws
      tooltipEl?.remove()
      this.tooltipTitle = null
      tooltipEl = BrowserAPIs.createElementNS(
        'http://www.w3.org/1999/xhtml',
        'div',
      )
      tooltipEl.classList.add('apexcharts-tooltip')
      if (this.tConfig.interactive) {
        tooltipEl.classList.add('apexcharts-tooltip-interactive')
        tooltipEl.addEventListener(
          'mouseenter',
          () => {
            clearTimeout(this.interactiveHideTimeout)
            this.cancelOffMarkHide()
          },
          { passive: true },
        )
        tooltipEl.addEventListener(
          'mouseleave',
          () => {
            clearTimeout(this.interactiveHideTimeout)
            this.handleMouseOut({ tooltipEl })
            if (w.config.chart.group) {
              this.ctx.getGroupedCharts().forEach((ch) => {
                const el = this.getElTooltip(ch)
                if (el) ch.w.globals.tooltip.handleMouseOut({ tooltipEl: el })
              })
            }
          },
          { passive: true },
        )
      }
      if (w.config.tooltip.cssClass) {
        // A space-separated list is a valid class attribute, but classList.add
        // throws on a token with whitespace in it.
        tooltipEl.classList.add(
          ...String(w.config.tooltip.cssClass).split(/\s+/).filter(Boolean),
        )
      }
      tooltipEl.classList.add(
        `apexcharts-theme-${this.tConfig.theme || 'light'}`,
      )

      // `fillSeriesColor` paints each series-group with its series colour.
      // Tag the tooltip so the CSS can drop the glass body (transparent bg,
      // no border, no backdrop-filter) and clip the coloured series-group(s)
      // to the body's rounded corners; otherwise the colour block sits
      // inside a glass shell with visible padding/border around it.
      if (this.tConfig.fillSeriesColor) {
        tooltipEl.classList.add('apexcharts-tooltip-fill-series')
      }

      // `compact`: one tight line instead of a card. The x label loses its own
      // title bar and sits inline before the value, the marker goes, and the
      // padding and font shrink. Meant for panels a normal card would cover
      // (small multiples, sparklines, dashboard tiles). With a SINGLE series the
      // series-name label goes too, because in a one-series panel it repeats
      // what the panel header already says; with several series the names are
      // the only thing distinguishing the rows, so they stay.
      if (this.tConfig.compact) {
        tooltipEl.classList.add('apexcharts-tooltip-compact')
        if (w.config.series.length === 1) {
          tooltipEl.classList.add('apexcharts-tooltip-value-only')
        }
      }

      // Optional user-supplied solid background, set on the CSS variable so
      // the rest of the glass theme (border, shadow) still applies cleanly.
      // An opaque value also visually disables the backdrop blur.
      if (this.tConfig.style && this.tConfig.style.background) {
        tooltipEl.style.setProperty(
          '--apx-tt-bg',
          this.tConfig.style.background,
        )
      }

      // Arrow connector (default on via `tooltip.arrow`). Positioned by
      // Position.applyTooltipPosition() via the `--apx-tt-arrow-y` CSS var.
      // Skip the arrow in these cases:
      //  - `followCursor`: the cursor IS the anchor; arrow would be redundant.
      //  - `fixed.enabled`: tooltip is pinned to a chart corner, not a point,
      //    so an arrow would point nowhere.
      //  - shared tooltip on a multi-series chart: there's no single point to
      //    anchor to, so an arrow would mislead. Exceptions: horizontal-bar
      //    charts (a single row of bars per category: tooltip goes above/below
      //    the row union) and heatmaps (the hover resolves a single cell:
      //    tooltip goes above/below that cell). Both keep a meaningful arrow
      //    target, so they're allowed an arrow despite `shared` being on.
      //  - non-axis charts (pie/donut/radialBar/polarArea): slices radiate
      //    from a centre, so there's no single "anchor edge" for the arrow.
      //  - `fillSeriesColor`: the glass arrow would not match the solid
      //    series-colour body. Better to drop it than render a colour clash.
      const isSharedMulti =
        this.tConfig.shared &&
        w.config.series.length > 1 &&
        !w.globals.isBarHorizontal &&
        w.config.chart.type !== 'heatmap'
      const shouldDrawArrow =
        this.tConfig.arrow &&
        !Utils.isFollowCursor(this.w) &&
        !this.tConfig.fixed.enabled &&
        !isSharedMulti &&
        !this.tConfig.fillSeriesColor &&
        w.globals.axisCharts
      if (shouldDrawArrow) {
        const arrowEl = BrowserAPIs.createElementNS(
          'http://www.w3.org/1999/xhtml',
          'div',
        )
        arrowEl.classList.add('apexcharts-tooltip-arrow')
        tooltipEl.appendChild(arrowEl)
      }

      // accessibility attributes
      if (
        w.config.chart.accessibility.enabled &&
        w.config.chart.accessibility.announcements.enabled
      ) {
        tooltipEl.setAttribute('role', 'tooltip')
        tooltipEl.setAttribute('aria-live', 'polite')
        tooltipEl.setAttribute('aria-atomic', 'true')
        tooltipEl.setAttribute('aria-hidden', 'true')
      }

      w.dom.elWrap.appendChild(tooltipEl)
    }

    // Hidden, never removed: every hover path reads this element (its rows,
    // its `apexcharts-active` state) and returns early without it, so it stays
    // in the DOM and does its work unseen. Set on every render, a kept box
    // included, so an update that flips `visible` takes effect.
    tooltipEl.style.display = boxVisible ? '' : 'none'
    tooltipEl.classList.toggle('apexcharts-tooltip-hidden', !boxVisible)

    if (w.globals.axisCharts) {
      this.axesTooltip.drawXaxisTooltip()
      this.axesTooltip.drawYaxisTooltip()
      this.axesTooltip.setXCrosshairWidth()
      this.axesTooltip.handleYCrosshair()

      const xAxis = new XAxis(this.w, this.ctx, undefined)
      this.xAxisTicksPositions = xAxis.getXAxisTicksPositions()
    }

    // we forcefully set intersect true for these conditions
    if (
      (w.globals.comboCharts ||
        this.tConfig.intersect ||
        w.config.chart.type === 'rangeBar') &&
      !this.tConfig.shared
    ) {
      this.showOnIntersect = true
    }

    if (
      w.config.markers.size === 0 ||
      w.globals.markers.largestSize === 0 ||
      // batched markers have no per-point node to enlarge, so the hover dot is
      // served by the same single marker a markers.size: 0 chart uses
      w.globals.markers.batched
    ) {
      // when user don't want to show points all the time, but only on when hovering on series
      this.marker.drawDynamicPoints()
    }

    // no visible series, exit
    if (w.globals.collapsedSeries.length === w.seriesData.series.length) return

    this.dataPointsDividedHeight = w.layout.gridHeight / w.globals.dataPoints
    this.dataPointsDividedWidth = w.layout.gridWidth / w.globals.dataPoints

    // A row per series is only ever DISPLAYED by a shared tooltip: every
    // non-shared path activates exactly one group (see
    // Labels.toggleActiveInactiveSeries) and writes the hovered series' values
    // into it. Allocating per-series rows for those built ~9.8k DOM nodes on a
    // 700-series chart for a tooltip that shows one line, and left
    // printLabels() rewriting all of them on every hover.
    //
    // Non-cartesian types still index their row by series index, so they keep
    // the old allocation; Labels reads the count back rather than re-deriving
    // the condition.
    let ttItemsCnt = w.seriesData.series.length
    if (w.globals.xyCharts || w.globals.comboCharts) {
      ttItemsCnt =
        this.tConfig.shared && !this.showOnIntersect
          ? w.seriesData.series.length
          : 1
    }

    if (!keep) {
      if (this.showTooltipTitle) {
        this.tooltipTitle = BrowserAPIs.createElementNS(
          'http://www.w3.org/1999/xhtml',
          'div',
        )
        this.tooltipTitle.classList.add('apexcharts-tooltip-title')
        this.tooltipTitle.style.fontFamily =
          this.tConfig.style.fontFamily || w.config.chart.fontFamily
        this.tooltipTitle.style.fontSize = this.tConfig.style.fontSize
        tooltipEl.appendChild(this.tooltipTitle)
      }
      this.ttItems = this.createTTElements(ttItemsCnt)
    }

    this.legendLabels = w.dom.baseEl.querySelectorAll('.apexcharts-legend-text')
    this.addSVGEvents()

    // Kept open across the update: shown again at the same pointer, through
    // the listener a move there would reach now (hoverAt), at once and again
    // once the tween lands. The first show puts the hover dot and enlarged
    // markers back in the same task (resetPointsSize): they would sit at the
    // new value while the line still eases there. The landing draws them, or
    // closes the tooltip if no mark is under the pointer. The marker ease is
    // off meanwhile, or markers riding the tween would lag, and each show is
    // placed as a first one, or the dot glides in from the corner.
    // The keyboard restores its own tooltip (KeyboardNavigation). A mouseup
    // last (a click) is shown as the move it ends: replayed as itself it
    // would fire markerClick again.
    if (wasOpen) {
      if (
        /move|mouseup/.test(this.e?.type) &&
        !w.config.chart.group &&
        // the pointer's, or any kept box on a plot-wide listener; one the
        // keyboard opened over marks has no pointer to look under, and closes
        (this.pointerDriven || (keep && this.hoverAreaListeners[0]))
      ) {
        // at the pointer as it is then: it may have moved during the tween
        const show = () => {
          const e =
            this.e.type === 'mouseup'
              ? {
                  type: 'mousemove',
                  clientX: this.e.clientX,
                  clientY: this.e.clientY,
                  target: this.e.target,
                }
              : this.e
          const opt = this.hoverAt(e)
          if (opt) {
            delete tooltipEl.dataset.positioned
            this.seriesHover(opt, e)
          }
          return !!opt
        }
        const token = (this.pendingReplay = {})
        let n = 600
        const land = () => {
          if (this.pendingReplay !== token || w.globals.isDestroyed) return
          if (
            stillMoving(w) &&
            n-- &&
            typeof requestAnimationFrame == 'function'
          )
            requestAnimationFrame(land)
          else {
            this.pendingReplay = null
            if (!show()) this.handleMouseOut({ tooltipEl })
          }
        }
        w.dom.baseEl.classList.remove('apexcharts-tooltip-active')
        land()
        if (this.pendingReplay === token) {
          show()
          this.marker.resetPointsSize()
          w.dom.baseEl.classList.remove('apexcharts-tooltip-active')
        }
      } else if (keep) this.handleMouseOut({ tooltipEl })
    }
  }

  /**
   * The hover options a move at the pointer of `e` would reach now: the
   * plot-wide listener's, else those of the mark under the pointer, found
   * as the move's bubbling would. Either way `e` is then pointed at what is
   * under the pointer now. Null with nothing of the chart there, no mark
   * there for a chart with no plot-wide listener, or no hit test (a DOM
   * shim, where the plot-wide listener's are kept as the move found them).
   *
   * The plot-wide answer needs the pointing too. Its readers look at the
   * target: a unit chart with holed glyphs, the one unit chart with a
   * plot-wide listener, reads the mark off it. The update has replaced the
   * node the last move landed on, so the mark it held answered no more, and
   * a mark with no hole now under the pointer (a disc among rings) went
   * unseen: the tooltip closed over it.
   * @param {any} e
   * @returns {Record<string, any> | null}
   */
  hoverAt(e) {
    const h = this.hoverAreaListeners[0]
    const root = /** @type {any} */ (this.w.dom.baseEl.getRootNode())
    if (typeof root.elementsFromPoint !== 'function') return h ? h.opt : null
    const svg = this.w.dom.Paper.node
    const { x, y } = Utils.eventPointer(e)
    const hit = root
      .elementsFromPoint(x, y)
      .find((/** @type {Element} */ el) => svg.contains(el))
    if (!hit) return null
    if (h) {
      e.apexHoverTarget = hit
      return h.opt
    }
    for (let el = hit; el && el !== svg; el = el.parentNode) {
      const opt = this.hoverOpts.get(el)
      if (opt) {
        e.apexHoverTarget = hit
        return opt
      }
    }
    return null
  }

  /**
   * @param {number} ttItemsCnt
   */
  createTTElements(ttItemsCnt) {
    /** @type {any[]} */
    const ttItems = []

    const tooltipEl = this.getElTooltip()
    if (!tooltipEl) return ttItems
    for (let i = 0; i < ttItemsCnt; i++) {
      const gTxt = this.createTTElement(i, ttItemsCnt)
      tooltipEl.appendChild(gTxt)
      ttItems.push(gTxt)
    }

    return ttItems
  }

  /**
   * One tooltip row (series group), not yet placed in the tooltip.
   * @param {number} i the row's index
   * @param {number} ttItemsCnt how many rows the tooltip has
   * @returns {HTMLElement}
   */
  createTTElement(i, ttItemsCnt) {
    const w = this.w
    const gTxt = BrowserAPIs.createElementNS(
      'http://www.w3.org/1999/xhtml',
      'div',
    )

    gTxt.classList.add(
      'apexcharts-tooltip-series-group',
      `apexcharts-tooltip-series-group-${i}`,
    )
    gTxt.style.order = String(
      w.config.tooltip.inverseOrder ? ttItemsCnt - i : i + 1,
    )

    const point = BrowserAPIs.createElementNS(
      'http://www.w3.org/1999/xhtml',
      'span',
    )
    point.classList.add('apexcharts-tooltip-marker')

    if (w.config.tooltip.fillSeriesColor) {
      point.style.backgroundColor = w.globals.colors[i]
    } else {
      point.style.color = w.globals.colors[i]
    }

    const mShape = w.config.markers.shape
    let shape = mShape
    if (Array.isArray(mShape)) {
      shape = mShape[i]
    }

    point.setAttribute('shape', shape)
    // Inline SVG renders crisper than the previous unicode-glyph
    // `::before` pseudo-elements (which rendered at different sizes on
    // Windows vs macOS).
    point.innerHTML = renderMarkerSVG(shape)
    gTxt.appendChild(point)

    const gYZ = BrowserAPIs.createElementNS(
      'http://www.w3.org/1999/xhtml',
      'div',
    )
    gYZ.classList.add('apexcharts-tooltip-text')

    gYZ.style.fontFamily =
      this.tConfig.style.fontFamily || w.config.chart.fontFamily
    gYZ.style.fontSize = this.tConfig.style.fontSize

    // Keep the nodes a hover has to write into. Labels.DOMHandling used to
    // re-`querySelector` all of them on every mousemove, which on a shared
    // tooltip is 4-6 scoped lookups per series per frame: a CPU profile of a
    // 700-series chart spent 38% of hover time inside querySelector alone.
    /** @type {Record<string, any>} */
    const refs = { marker: point, text: gYZ }
    ;['y', 'goals', 'z'].forEach((g) => {
      const gValText = BrowserAPIs.createElementNS(
        'http://www.w3.org/1999/xhtml',
        'div',
      )
      gValText.classList.add(`apexcharts-tooltip-${g}-group`)

      const txtLabel = BrowserAPIs.createElementNS(
        'http://www.w3.org/1999/xhtml',
        'span',
      )
      txtLabel.classList.add(`apexcharts-tooltip-text-${g}-label`)
      gValText.appendChild(txtLabel)

      const txtValue = BrowserAPIs.createElementNS(
        'http://www.w3.org/1999/xhtml',
        'span',
      )
      txtValue.classList.add(`apexcharts-tooltip-text-${g}-value`)
      gValText.appendChild(txtValue)

      refs[`${g}Label`] = txtLabel
      refs[`${g}Value`] = txtValue

      gYZ.appendChild(gValText)
    })

    gTxt.appendChild(gYZ)
    /** @type {any} */ ;(gTxt).ttRefs = refs

    return /** @type {HTMLElement} */ (gTxt)
  }

  addSVGEvents() {
    const w = this.w
    const type = w.config.chart.type
    this.detachHoverAreaListeners()
    const tooltipEl = this.getElTooltip()
    if (!tooltipEl) return

    const commonBar = !!(
      type === 'bar' ||
      type === 'candlestick' ||
      type === 'boxPlot' ||
      type === 'violin' ||
      type === 'rangeBar'
    )

    const chartWithmarkers =
      type === 'area' ||
      type === 'line' ||
      type === 'scatter' ||
      type === 'bubble' ||
      type === 'radar'

    // Radar is the only chart that is hit-tested through its markers while not
    // being an xyChart (`Core` puts it in axisCharts but not xyChartsArrTypes),
    // so it matches neither the shared `hoverArea` branch below, which is
    // xyCharts/comboCharts only, nor the `!axisCharts` branch. That left a hole:
    // whenever `showOnIntersect` was false, radar was wired to nothing at all
    // and no tooltip could ever appear.
    //
    // `tooltip.shared: true` lands exactly in that hole, because Config rejects
    // shared together with intersect, so asking for a shared tooltip forces
    // intersect off and takes the hover listeners away with it. Radar therefore
    // needs the per-marker listeners in both modes. See #1575.
    const isPolarMarkerChart = chartWithmarkers && !w.globals.xyCharts

    const hoverArea = w.dom.Paper.node

    const elGrid = this.getElGrid()

    // No plot rect is measured here on purpose. Every consumer takes its own
    // `Utils.plotRect(w)` at the point of use, because the value is
    // viewport-relative and goes stale on scroll, so a rect cached at render
    // time could not be trusted anyway. Measuring it here only forced a
    // synchronous layout of the chart that was just rebuilt: a profile of 30
    // updateSeries calls put 20% of all update time in this one dead read.

    const seriesHoverParams = {
      hoverArea,
      elGrid,
      tooltipEl,
      ttItems: this.ttItems,
    }

    const validSharedChartTypes =
      (w.globals.xyCharts && !this.showOnIntersect) ||
      (w.globals.comboCharts && !this.showOnIntersect) ||
      (commonBar && this.tooltipUtil.hasBars() && this.tConfig.shared)

    if (validSharedChartTypes) {
      this.addPathsEventListeners([hoverArea], seriesHoverParams)
    } else if (Utils.isCanvasBarChart(w)) {
      // Canvas bar-likes, one at a time: bars, candles, boxes and violins are
      // painted, so there is no path to hover. Hover the whole plot and
      // resolve the mark by coordinate (Intersect.getPaintedMark ->
      // renderer.hitTest), as a canvas heatmap does its cells. A bar-like
      // series in a combo of another type needs it as much as a bar chart.
      this.addPathsEventListeners([hoverArea], seriesHoverParams)
    } else if (
      chartWithmarkers &&
      this.showOnIntersect &&
      Utils.isCanvasMarkerChart(w)
    ) {
      // Canvas markers, one at a time: painted, so there is no marker node
      // to hover. Hover the whole plot and resolve the marker by coordinate
      // (Intersect.getPaintedMarker -> renderer.hitTestMarker).
      this.addPathsEventListeners([hoverArea], seriesHoverParams)
    } else if (
      (commonBar && !w.globals.comboCharts) ||
      (chartWithmarkers && this.showOnIntersect) ||
      isPolarMarkerChart
    ) {
      this.addDatapointEventsListeners(seriesHoverParams)
    } else if (
      type === 'heatmap' &&
      w.globals.activeRenderer &&
      w.globals.activeRenderer.kind === 'canvas'
    ) {
      // Canvas heatmap: cells are painted (no per-cell <rect> to hover) and the
      // series groups are empty, so hover the whole plot and resolve the cell by
      // coordinate (Intersect.handleHeatTreeTooltip -> renderer.hitTest).
      this.addPathsEventListeners([hoverArea], seriesHoverParams)
    } else if (
      !w.globals.axisCharts ||
      type === 'heatmap' ||
      type === 'treemap'
    ) {
      const seriesAll = w.dom.baseEl.querySelectorAll('.apexcharts-series')
      this.addPathsEventListeners(seriesAll, seriesHoverParams)
      // A unit glyph with a hole lets the pointer through to the plot, which
      // no series group hears: listen there too (see Unit#_holeHitTest).
      if (type === 'unit' && w.globals.unitHoleHit) {
        this.addUnitHoleListeners(hoverArea, seriesHoverParams)
      }
    }

    if (this.showOnIntersect) {
      const lineAreaPoints = w.dom.baseEl.querySelectorAll(
        '.apexcharts-line-series .apexcharts-marker, .apexcharts-area-series .apexcharts-marker',
      )
      if (lineAreaPoints.length > 0) {
        // if we find any lineSeries, addEventListeners for them
        this.addPathsEventListeners(lineAreaPoints, seriesHoverParams)
      }

      // combo charts may have bars, so add event listeners here too
      if (this.tooltipUtil.hasBars() && !this.tConfig.shared) {
        this.addDatapointEventsListeners(seriesHoverParams)
      }
    }
  }

  /**
   * Has the pointer left the plot toward an interactive box that a short plot
   * put above or below its mark (so past the plot's edge on that side):
   * leaving upward to a box on top, or downward to one below, within reach of
   * the box sideways?
   *
   * @param {HTMLElement | null | undefined} tooltipEl
   * @param {number} clientX
   * @param {boolean} exitedAbove
   * @returns {boolean}
   */
  isHeadingForOutsideBox(tooltipEl, clientX, exitedAbove) {
    if (!tooltipEl || !this.tooltipPosition?.shortPlotPlacement) return false
    if (!tooltipEl.classList.contains('apexcharts-active')) return false
    const side = tooltipEl.dataset.placement
    if (side !== (exitedAbove ? 'top' : 'bottom')) return false
    const r = tooltipEl.getBoundingClientRect()
    return (
      clientX >= r.left - INTERACTIVE_REACH_SLACK &&
      clientX <= r.right + INTERACTIVE_REACH_SLACK
    )
  }

  /**
   * How long an interactive tooltip waits to close once the pointer has left
   * what it captions. Beside a point the box is a few px away and the base
   * delay covers it; on a short plot a box above or below the mark can be a
   * whole margin away, so the wait grows with the distance still to travel.
   *
   * @param {number | undefined} clientX
   * @param {number | undefined} clientY
   * @returns {number}
   */
  interactiveHideDelay(clientX, clientY) {
    const tooltipEl = this.tooltipPosition?.shortPlotPlacement
      ? this.getElTooltip()
      : null
    if (!tooltipEl || clientX == null || clientY == null) {
      return INTERACTIVE_TOOLTIP_HIDE_DELAY
    }
    const r = tooltipEl.getBoundingClientRect()
    const dx = Math.max(r.left - clientX, 0, clientX - r.right)
    const dy = Math.max(r.top - clientY, 0, clientY - r.bottom)
    const travel = Math.hypot(dx, dy) / SLOW_POINTER_SPEED
    return (
      INTERACTIVE_TOOLTIP_HIDE_DELAY +
      Math.min(travel, INTERACTIVE_TRAVEL_ALLOWANCE_MAX)
    )
  }

  /** Call off a close `offMarkHideTimeout` has pending. */
  cancelOffMarkHide() {
    if (this.offMarkHideTimeout === undefined) return
    clearTimeout(this.offMarkHideTimeout)
    this.offMarkHideTimeout = undefined
  }

  drawFixedTooltipRect() {
    const w = this.w

    const tooltipEl = this.getElTooltip()
    if (!tooltipEl) return { x: 0, y: 0, ttWidth: 0, ttHeight: 0 }

    const tooltipRect = tooltipEl.getBoundingClientRect()

    const ttWidth = tooltipRect.width + 10
    const ttHeight = tooltipRect.height + 10
    let x = this.tConfig.fixed.offsetX
    let y = this.tConfig.fixed.offsetY

    const fixed = this.tConfig.fixed.position.toLowerCase()

    if (fixed.indexOf('right') > -1) {
      x = x + w.globals.svgWidth - ttWidth + 10
    }
    if (fixed.indexOf('bottom') > -1) {
      y = y + w.globals.svgHeight - ttHeight - 10
    }

    // Route through the single tooltip-position writer so the fixed-mode
    // path uses the same code as moveTooltip/Intersect.
    // No arrow placement here — fixed-mode tooltips don't track a point.
    this.tooltipPosition.applyTooltipPosition(tooltipEl, { x, y })

    return {
      x,
      y,
      ttWidth,
      ttHeight,
    }
  }

  /**
   * @param {Record<string, any>} seriesHoverParams
   */
  addDatapointEventsListeners(seriesHoverParams) {
    const w = this.w
    const points = w.dom.baseEl.querySelectorAll(
      '.apexcharts-series-markers .apexcharts-marker, .apexcharts-bar-area, .apexcharts-candlestick-area, .apexcharts-boxPlot-area, .apexcharts-violin-area, .apexcharts-rangebar-area',
    )
    this.addPathsEventListeners(points, seriesHoverParams)
  }

  /**
   * @param {any} paths
   * @param {Record<string, any>} opts
   */
  addPathsEventListeners(paths, opts) {
    const self = this

    for (let p = 0; p < paths.length; p++) {
      const extendedOpts = {
        paths: paths[p],
        tooltipEl: opts.tooltipEl,
        elGrid: opts.elGrid,
        hoverArea: opts.hoverArea,
        ttItems: opts.ttItems,
      }
      self.hoverOpts.set(paths[p], extendedOpts)

      const events = [
        'mousemove',
        'mouseup',
        'touchmove',
        'mouseout',
        'touchend',
      ]

      events.map((ev) => {
        const handler = self.onSeriesHover.bind(self, extendedOpts)
        if (paths[p] === opts.hoverArea) {
          self.hoverAreaListeners.push({
            el: paths[p],
            ev,
            handler,
            opt: extendedOpts,
          })
        }
        return paths[p].addEventListener(ev, handler, {
          capture: false,
          passive: true,
        })
      })
    }
  }

  /**
   * Listen on the whole plot for the moves that land in the hole of a unit
   * glyph (a ring, however it winds and is filled). Over its hole the pointer
   * is on the plot's background, which no series group hears, so the tooltip
   * used to close there and reopen on the ink. Only events that reach no
   * series group are taken: a move over a mark is its group's, and handling
   * it twice would let this listener cancel that group's pending draw.
   *
   * Away from holes this listener changes nothing. A move on bare plot is
   * passed on only when it is the first one out of a hole, and then as the
   * mouseout that leaving ink is: it closes at once, or after the grace an
   * interactive box gives the pointer to reach it, which entering the box
   * calls off. Every other bare-plot move is left alone, as no listener
   * heard it before: leaving ink has already started the close, and passing
   * those moves on would cancel that grace and close the box under a pointer
   * on its way to it. A touch dragged out of a hole leaves the box as a
   * touch dragged off ink does, and its touchend closes it.
   *
   * @param {Element} hoverArea the chart's svg
   * @param {Record<string, any>} opts the series hover params
   */
  addUnitHoleListeners(hoverArea, opts) {
    const opt = {
      paths: hoverArea,
      tooltipEl: opts.tooltipEl,
      elGrid: opts.elGrid,
      hoverArea,
      ttItems: opts.ttItems,
    }
    this.unitHoleHeld = false
    ;['mousemove', 'touchmove', 'mouseout', 'touchend'].forEach((ev) => {
      const handler = (/** @type {any} */ e) => {
        const isMove = ev === 'mousemove' || ev === 'touchmove'
        const t = e.target
        if (t && typeof t.closest === 'function' && t.closest('.apexcharts-series')) {
          // On a mark's ink: its group has the pointer, no hole does.
          if (isMove) this.unitHoleHeld = false
          return
        }
        if (isMove && this.unitMarkAt(e, opt)) {
          this.unitHoleHeld = true
          this.onSeriesHover(opt, e)
          return
        }
        // Off every hole, and none was holding the box: nothing to do.
        if (!this.unitHoleHeld) return
        // A drag off the hole: the box stays until the touch lifts.
        if (ev === 'touchmove') return
        this.unitHoleHeld = false
        if (ev === 'mousemove') {
          // The first move out of a hole is the pointer leaving its mark.
          const at = Utils.eventPointer(e)
          this.onSeriesHover(opt, {
            type: 'mouseout',
            target: t,
            relatedTarget: t,
            clientX: at.x,
            clientY: at.y,
          })
          return
        }
        this.onSeriesHover(opt, e)
      }
      this.hoverAreaListeners.push({ el: hoverArea, ev, handler, opt })
      hoverArea.addEventListener(ev, handler, { capture: false, passive: true })
    })
  }

  /**
   * The unit mark under the pointer: the one whose ink the event is on, else
   * the one whose hole it is in (Unit#_holeHitTest). A mouseout is about where
   * the pointer went, not the mark it left, so only the hole test answers it.
   *
   * @param {any} e
   * @param {Record<string, any>} opt
   * @returns {Element | null}
   */
  unitMarkAt(e, opt) {
    if (e.type !== 'mouseout') {
      const hovered = Utils.hoverTarget(e)
      const dot =
        hovered && typeof hovered.closest === 'function'
          ? hovered.closest('.apexcharts-unit-area')
          : null
      if (dot) return dot
    }
    const hit = this.w.globals.unitHoleHit
    if (typeof hit !== 'function' || e.type === 'touchend') return null
    const at = Utils.eventPointer(e, opt)
    return hit(at.x, at.y)
  }

  /**
   * Take off the hover listeners the last addSVGEvents put on the svg. Every
   * other target is a mark or series group that a render draws anew, so its
   * listeners go with it; the svg survives the data-only fast update, which
   * calls addSVGEvents again. Left on, each update stacked another set there,
   * each holding the tooltip element that update replaced: every pointer
   * move ran them all, the oldest drawing into its detached box first while
   * the live box waited out the hover throttle.
   */
  detachHoverAreaListeners() {
    for (const { el, ev, handler } of this.hoverAreaListeners) {
      el.removeEventListener(ev, handler)
    }
    this.hoverAreaListeners = []
  }

  /*
   ** Check to see if the tooltips should be updated based on a mouse / touch event
   * @param {Record<string, any>} opt
   * @param {Event} e
   */
  /** @param {Record<string, any>} opt @param {any} e */
  onSeriesHover(opt, e) {
    this.pointerDriven = true
    if (this.tConfig.interactive) {
      clearTimeout(this.interactiveHideTimeout)
      if (e.type === 'mouseout') {
        // Give the pointer time to cross the gap between the data point and
        // tooltip. Entering the tooltip cancels this deferred close.
        clearTimeout(this.seriesHoverTimeout)
        this.interactiveHideTimeout = setTimeout(
          () => {
            if (!this.w.globals.isDestroyed) this.seriesHover(opt, e)
          },
          this.interactiveHideDelay(e.clientX, e.clientY),
        )
        return
      }
    }

    // Note down the element under the pointer NOW, while the event is still
    // propagating. The draw below can be deferred past the end of dispatch, and
    // by then a chart inside a shadow root reports the host element as the
    // target instead of the bar/marker/cell we need (#3237).
    Utils.hoverTarget(e)

    // If a user is moving their mouse quickly, don't bother updating the tooltip every single frame

    const targetDelay = 20
    const timeSinceLastUpdate = Date.now() - this.lastHoverTime
    if (timeSinceLastUpdate >= targetDelay) {
      // The tooltip was last updated over 100ms ago - redraw it even if the user is still moving their
      // mouse so they get some feedback that their moves are being registered
      this.seriesHover(opt, e)
    } else {
      // The tooltip was last updated less than 100ms ago
      // Cancel any other delayed draw, so we don't show stale data
      clearTimeout(this.seriesHoverTimeout)

      // Schedule the next draw so that it happens about 100ms after the last update
      this.seriesHoverTimeout = setTimeout(() => {
        this.seriesHover(opt, e)
      }, targetDelay - timeSinceLastUpdate)
    }
  }

  /*
   ** The actual series hover function
   * @param {Record<string, any>} opt
   * @param {Event} e
   */
  /** @param {Record<string, any>} opt @param {any} e */
  seriesHover(opt, e) {
    // seriesHover can be scheduled via a ~20ms setTimeout (seriesHoverTimeout);
    // if the chart is destroyed inside that window the timer still fires. Bail so
    // it does not run against a torn-down chart (nulled baseEl / tooltip).
    if (this.w.globals.isDestroyed) return
    this.lastHoverTime = Date.now()
    let chartGroups = []
    const w = this.w

    // Crossfilter filter-mode member (Linked Views #4): its categories are one
    // dimension of a shared record set, unrelated to a sibling's dimension, so
    // the group's index-matched tooltip sync is meaningless there (hovering
    // "Loss" would caption the sibling's same-index bucket, e.g. "Q1"). Such
    // charts neither source nor receive the sync; the coordinator owns their
    // cross-chart behavior.
    const isCfMember = (/** @type {any} */ chart) => {
      const link = chart?.w?.config?.chart?.link
      return !!(link && typeof link.dimension === 'function')
    }

    // if user has more than one charts in group, we need to sync.
    // Use getSyncedCharts() (self + siblings), not getGroupedCharts()
    // (siblings only): the hovered chart must draw its OWN tooltip too,
    // otherwise the one chart under the cursor is the only one left blank.
    if (w.config.chart.group && !isCfMember(this.ctx)) {
      chartGroups = this.ctx
        .getSyncedCharts()
        .filter((/** @type {any} */ ch) => !isCfMember(ch))
    }

    if (
      w.globals.axisCharts &&
      ((w.globals.minX === -Infinity && w.globals.maxX === Infinity) ||
        w.globals.dataPoints === 0)
    ) {
      return
    }

    if (chartGroups.length) {
      // A canvas bar chart with an intersect tooltip hovers its painted marks
      // through one listener on the whole plot, so a move off every mark is
      // a move like any other. Alone, the hit test in handleBarTooltip hides
      // the box there; in a group every member takes the sticky path, which
      // never asks, so the hovered chart asks here. Off every mark the group
      // closes, as when an SVG mark is left (its mouseout), and on one the
      // members are told its series, which no node under the pointer names.
      const painted = this.groupPaintedMark(opt, e)
      if (painted?.noHit && this.showOnIntersect) {
        const at = Utils.eventPointer(e, opt)
        const out = {
          type: 'mouseout',
          target: e.target,
          clientX: at.x,
          clientY: at.y,
        }
        if (
          this.tConfig.interactive &&
          opt.tooltipEl?.classList.contains('apexcharts-active')
        ) {
          // The grace a mouseout gets to reach an interactive box
          // (onSeriesHover), started by the first move off the mark and left
          // to run by the ones after; the box or another mark calls it off.
          if (this.offMarkHideTimeout === undefined) {
            this.offMarkHideTimeout = setTimeout(
              () => {
                this.offMarkHideTimeout = undefined
                if (!this.w.globals.isDestroyed) this.seriesHover(opt, out)
              },
              this.interactiveHideDelay(at.x, at.y),
            )
          }
          return
        }
        e = out
      }

      // Plot to plot: every member measures the pointer from its own plot's
      // corner (`Utils.plotRect`), so that is what the pointer is mapped
      // between, not the grid groups' boxes, whose offsets from their plots
      // depend on what each grid draws.
      const sourceRect = opt.elGrid ? Utils.plotRect(w) : null
      const pointer = e.type === 'touchmove' ? e.touches[0] : e
      /**
       * @param {Record<string, any>} ch
       */
      chartGroups.forEach((ch) => {
        const tooltipEl = this.getElTooltip(ch)
        const elGrid = ch.w.globals.tooltip.getElGrid()
        const targetRect = elGrid ? Utils.plotRect(ch.w) : null
        const clientX =
          sourceRect && targetRect
            ? targetRect.left +
              ((pointer.clientX - sourceRect.left) / sourceRect.width) *
                targetRect.width
            : pointer.clientX
        const clientY =
          sourceRect && targetRect
            ? targetRect.top +
              ((pointer.clientY - sourceRect.top) / sourceRect.height) *
                targetRect.height
            : pointer.clientY

        const newOpts = {
          paths: opt.paths,
          tooltipEl,
          elGrid: elGrid || opt.elGrid,
          hoverArea: opt.hoverArea,
          ttItems: ch.w.globals.tooltip.ttItems,
          clientX,
          clientY,
          // the realIndex of the painted mark hovered, null off every one
          paintedSeries: painted
            ? painted.noHit
              ? null
              : painted.i
            : undefined,
        }

        // all the charts should have the same minX and maxX (same xaxis) for multiple tooltips to work correctly
        if (
          ch.w.globals.minX === this.w.globals.minX &&
          ch.w.globals.maxX === this.w.globals.maxX
        ) {
          ch.w.globals.tooltip.seriesHoverByContext({
            chartCtx: ch,
            ttCtx: ch.w.globals.tooltip,
            opt: newOpts,
            e,
          })
        }
      })
    } else {
      this.seriesHoverByContext({
        chartCtx: this.ctx,
        ttCtx: this.w.globals.tooltip,
        opt,
        e,
      })
    }
  }

  /**
   * The painted mark a pointer move over a canvas bar chart's plot is on,
   * when its tooltip is synced to a group (seriesHover), in any tooltip mode:
   * the members need its series to highlight, which no node under the
   * pointer names. Only an intersect tooltip closes off every mark. Null for
   * any other hover. Being on one calls off a close `offMarkHideTimeout` has
   * pending, as handleBarTooltip does.
   * @param {Record<string, any>} opt
   * @param {any} e
   * @returns {any}
   */
  groupPaintedMark(opt, e) {
    if (
      e.type !== 'mousemove' &&
      e.type !== 'touchmove' &&
      e.type !== 'mouseup'
    ) {
      return null
    }
    if (opt.paths !== opt.hoverArea || !Utils.isCanvasBarChart(this.w)) {
      return null
    }
    const mark = this.intersect.getPaintedMark(e, opt)
    if (!mark.noHit) this.cancelOffMarkHide()
    return mark
  }

  /** @param {{chartCtx: any, ttCtx: any, opt: any, e: any}} opts */
  seriesHoverByContext({ chartCtx, ttCtx, opt, e }) {
    const w = chartCtx.w
    const tooltipEl = this.getElTooltip(chartCtx)

    if (!tooltipEl) return

    // use cached dimensions instead of live getBoundingClientRect
    const cachedDims = ttCtx.getCachedDimensions()
    ttCtx.tooltipRect = {
      x: 0,
      y: 0,
      ttWidth: cachedDims.ttWidth,
      ttHeight: cachedDims.ttHeight,
    }
    ttCtx.e = e

    // highlight the current hovered bars
    if (
      ttCtx.tooltipUtil.hasBars() &&
      !w.globals.comboCharts &&
      !ttCtx.isBarShared
    ) {
      if (this.tConfig.onDatasetHover.highlightDataSeries) {
        const series = new Series(chartCtx.w)
        const parent = Utils.hoverTarget(e)?.parentNode
        if (
          (opt.paths === opt.hoverArea && Utils.isCanvasBarChart(w)) ||
          (opt.paintedSeries !== undefined && !parent?.getAttribute?.('rel'))
        ) {
          // Painted marks have no node, so what is under the pointer says
          // nothing of the series (its parent has no `rel`, and an unnamed
          // series threw); the hit test says which one it is, the hovered
          // chart's own when a synced group passes it on (seriesHover), as
          // an SVG mark passes on its series group. Off every mark, the
          // highlight goes, as it does when an SVG bar is left.
          let i = opt.paintedSeries
          if (i === undefined) {
            const mark = ttCtx.intersect.getPaintedMark(e, opt)
            i = mark.noHit ? null : mark.i
          }
          const group =
            i == null
              ? null
              : Array.from(
                  w.dom.baseEl.querySelectorAll('.apexcharts-series'),
                ).find((g) => g.getAttribute('data:realIndex') === String(i))
          series.toggleSeriesOnHover(group ? e : { type: 'mouseout' }, group)
        } else if (parent?.getAttribute?.('rel')) {
          series.toggleSeriesOnHover(e, parent)
        } else {
          // Nothing under the pointer names a series (an unnamed one threw),
          // so the highlight goes, as when a bar is left.
          series.toggleSeriesOnHover(
            /** @type {any} */ ({ type: 'mouseout' }),
            parent,
          )
        }
      }
    }

    if (w.globals.axisCharts) {
      ttCtx.axisChartsTooltips({
        e,
        opt,
        tooltipRect: ttCtx.tooltipRect,
      })
    } else {
      // non-plot charts i.e pie/donut/circle
      ttCtx.nonAxisChartsTooltips({
        e,
        opt,
        tooltipRect: ttCtx.tooltipRect,
      })
    }

    if (ttCtx.fixedTooltip) {
      ttCtx.drawFixedTooltipRect()
    }
  }

  // tooltip handling for line/area/bar/columns/scatter
  /** @param {{e: any, opt: any}} opts */
  axisChartsTooltips({ e, opt }) {
    const w = this.w
    let x, y

    // Every hit-test below is measured against the grid, so without one there
    // is nothing to hover. `drawSeriesTooltip` already treats a missing grid as
    // normal, and a pointer event can still arrive with the grid gone: a
    // cross-type morph tears down the axis chrome while the listeners bound to
    // the old plot are still live.
    if (!opt.elGrid) return

    // The plot itself, not the grid group's box, which starts a pixel below
    // it and so counted the plot's top row of pixels as off the plot.
    const seriesBound = Utils.plotRect(w)

    const clientX =
      opt.clientX ??
      (e.type === 'touchmove' ? e.touches[0].clientX : e.clientX)
    const clientY =
      opt.clientY ??
      (e.type === 'touchmove' ? e.touches[0].clientY : e.clientY)

    this.clientY = clientY
    this.clientX = clientX

    const offPlotVertically =
      clientY < seriesBound.top ||
      clientY > seriesBound.top + seriesBound.height

    // An interactive box that a short plot pushed past the plot's edge is
    // reached by moving out of the plot toward it, across the chart's own
    // margin. Leaving that way only starts the close, the same grace a
    // mouseout gets, and entering the box cancels it. The box still captions
    // its point meanwhile, so the captured indices stay until it closes (a
    // click in it reports them). Leaving any other way closes at once, and so
    // does the deferred mouseout pass itself: that pass IS the grace, and
    // deferring again would double it.
    if (
      offPlotVertically &&
      e?.type !== 'mouseout' &&
      this.tConfig?.interactive &&
      this.isHeadingForOutsideBox(
        opt.tooltipEl,
        clientX,
        clientY < seriesBound.top,
      )
    ) {
      clearTimeout(this.interactiveHideTimeout)
      this.interactiveHideTimeout = setTimeout(
        () => {
          if (this.w.globals.isDestroyed) return
          w.interact.capturedSeriesIndex = -1
          w.interact.capturedDataPointIndex = -1
          this.handleMouseOut(opt)
        },
        this.interactiveHideDelay(clientX, clientY),
      )
      return
    }

    w.interact.capturedSeriesIndex = -1
    w.interact.capturedDataPointIndex = -1

    if (offPlotVertically) {
      this.handleMouseOut(opt)
      return
    }

    // Back over the plot: a close this chart deferred on the way out is void.
    // (In a group only the hovered chart's own events clear its timer; a
    // sibling's is cleared here, by its own pass.)
    if (this.tConfig?.interactive) clearTimeout(this.interactiveHideTimeout)

    // Point-annotation hover tooltip (apexcharts/apexcharts.js#2424): while
    // one is showing (pointer over an annotation marker), keep the series
    // tooltip hidden, as both boxes would anchor to the same spot and read
    // as a glitch. The annotation's mouseleave deactivates it, so the very
    // next mousemove restores the series tooltip.
    if (
      w.dom.elWrap.querySelector(
        '.apexcharts-annotation-tooltip.apexcharts-active',
      )
    ) {
      this.handleMouseOut(opt)
      return
    }

    if (
      Array.isArray(this.tConfig.enabledOnSeries) &&
      !w.config.tooltip.shared &&
      // The plot-wide listener a canvas bar chart hovers its marks through
      // (one at a time) names no series; the hit test does, and
      // Intersect.handleBarTooltip checks that one.
      !(
        opt.paths === opt.hoverArea &&
        this.showOnIntersect &&
        (Utils.isCanvasBarChart(w) || Utils.isCanvasMarkerChart(w))
      )
    ) {
      // The plot-wide listener of a sticky tooltip names no series either;
      // create() checks the one it resolves.
      const index = parseInt(opt.paths.getAttribute('index'), 10)
      if (!isNaN(index) && this.tConfig.enabledOnSeries.indexOf(index) < 0) {
        this.handleMouseOut(opt)
        return
      }
    }

    const tooltipEl = this.getElTooltip()
    if (!tooltipEl) return
    const xcrosshairs = this.getElXCrosshairs()

    // A 2-D cell chart is hit-tested per CELL, not per x index, so it has its
    // own handler and must never fall into the sticky/synced path below: that
    // path resolves one x index, prints every series row for it, and anchors
    // the card to the axis rather than the cell. In a group (a trellis panel
    // is always grouped) that turned a one-line cell tooltip into an
    // all-rows card pinned to the first column.
    const isCellChart = ['heatmap', 'treemap'].includes(w.config.chart.type)

    let syncedCharts = []
    if (w.config.chart.group && !isCellChart) {
      // we need to fallback to sticky tooltip in case charts are synced
      syncedCharts = this.ctx.getSyncedCharts()
    }

    const isStickyTooltip =
      w.globals.xyCharts ||
      (w.config.chart.type === 'bar' &&
        !w.globals.isBarHorizontal &&
        this.tooltipUtil.hasBars() &&
        this.tConfig.shared) ||
      (w.globals.comboCharts && this.tooltipUtil.hasBars())

    if (
      e.type === 'mousemove' ||
      e.type === 'touchmove' ||
      e.type === 'mouseup'
    ) {
      // there is no series to hover over
      if (
        w.globals.collapsedSeries.length +
          w.globals.ancillaryCollapsedSeries.length ===
        w.seriesData.series.length
      ) {
        return
      }

      if (xcrosshairs !== null) {
        xcrosshairs.classList.add('apexcharts-active')
      }

      const hasYAxisTooltip = this.yaxisTooltips?.filter(
        (/** @type {any} */ b) => {
          return b === true
        },
      )
      // ycrosshairs is set dynamically during drawTooltip()
      const _yc = /** @type {any} */ (this).ycrosshairs
      if (_yc !== null && hasYAxisTooltip?.length) {
        _yc.classList.add('apexcharts-active')
      }

      // The handlers below can decide there is nothing under the pointer and
      // hide the tooltip: off the plot horizontally, or on a null datum. That
      // decision used to be undone a few lines later, where this branch ends by
      // activating the tooltip unconditionally, and an activated tooltip that
      // was never positioned keeps whatever geometry it last had. So it came
      // back in the margin still captioning the previous column, or, if nothing
      // had been shown yet, as an empty 2px box pinned at the chart's top-left.
      // The vertical guard at the top of this method returns for exactly this
      // reason; these paths could not, because they hide from inside a helper.
      this.tooltipHidden = false

      if (
        !isCellChart &&
        ((isStickyTooltip && !this.showOnIntersect) || syncedCharts.length > 1)
      ) {
        this.handleStickyTooltip(e, clientX, clientY, opt)
      } else {
        if (
          w.config.chart.type === 'heatmap' ||
          w.config.chart.type === 'treemap'
        ) {
          const markerXY = this.intersect.handleHeatTreeTooltip({
            e,
            opt,
            x,
            y,
            type: w.config.chart.type,
          })
          if (markerXY.noHit) {
            // canvas heatmap: pointer is off every cell -> hide, don't pin one
            this.handleMouseOut(opt)
            return
          }
          x = markerXY.x
          y = markerXY.y

          this.placeCellTooltip(tooltipEl, markerXY)
        } else {
          // A marker under the pointer is what is hovered, whatever the
          // chart's first series is: a scatter of outliers over box plots,
          // or line markers over columns, are drawn over the bar-likes.
          // Painted to canvas it has no node, so the renderer finds it, and
          // first, as markers paint last there.
          const paintedMarker = this.intersect.getPaintedMarker(e, opt)
          if (paintedMarker) {
            this.intersect.handlePaintedMarkerTooltip({
              e,
              opt,
              marker: paintedMarker,
            })
          } else if (
            Utils.hoverTarget(e)?.classList?.contains('apexcharts-marker') &&
            // a marker of a data point, not a series' hover dot, which
            // names none
            Utils.hoverTarget(e).hasAttribute('rel')
          ) {
            // intersect - line/area/scatter/bubble
            this.intersect.handleMarkerTooltip({
              e,
              opt,
              x,
              y,
            })
          } else if (this.tooltipUtil.hasBars()) {
            this.intersect.handleBarTooltip({
              e,
              opt,
            })
          } else if (
            opt.paths === opt.hoverArea &&
            Utils.isCanvasMarkerChart(w)
          ) {
            // A canvas marker chart hovered off every marker.
            this.intersect.leavePaintedMark(e, opt)
          }
        }
      }

      // Hidden above: leave it hidden. The axis tooltips go with it, which
      // handleMouseOut has already seen to.
      if (this.tooltipHidden) return

      if (this.yaxisTooltips && this.yaxisTooltips.length) {
        for (let yt = 0; yt < w.config.yaxis.length; yt++) {
          this.axesTooltip.drawYaxisTooltipText(yt, clientY)
        }
      }

      w.dom.baseEl.classList.add('apexcharts-tooltip-active')
      opt.tooltipEl.classList.add('apexcharts-active')
      if (
        w.config.chart.accessibility.enabled &&
        w.config.chart.accessibility.announcements.enabled
      ) {
        opt.tooltipEl.removeAttribute('aria-hidden')
      }
    } else if (e.type === 'mouseout' || e.type === 'touchend') {
      this.handleMouseOut(opt)
    }
  }

  /**
   * Where a pie / donut / polarArea slice wants its tooltip anchored, in
   * elWrap-relative pixels.
   *
   * Pie.js stamps the arc centroid on the path as `data:cx` / `data:cy`, in
   * the slice's OWN user space: below the inner group's translate, and below
   * the pie group's customScale. Reading those as if they were SVG-root
   * coordinates silently drops both, and the inner translate is exactly the
   * offset that centres a pie in a chart wider than it is tall, so on such a
   * chart the tooltip landed a couple of hundred pixels to the left of the
   * slice it described. The element's screen matrix accounts for every
   * ancestor transform at once, including the translate a slice picks up while
   * it is slid out on click.
   *
   * @param {any} el a slice path carrying data:cx / data:cy
   * @returns {{x: number, y: number} | null} null when it carries neither
   */
  getSliceAnchor(el) {
    const w = this.w
    const cx = parseFloat(el?.getAttribute('data:cx') ?? '')
    const cy = parseFloat(el?.getAttribute('data:cy') ?? '')
    if (isNaN(cx) || isNaN(cy)) return null

    const wrapBound = w.dom.elWrap.getBoundingClientRect()
    const ctm = typeof el.getScreenCTM === 'function' ? el.getScreenCTM() : null

    if (!ctm) {
      // No matrix support (jsdom): fall back to the SVG root's own offset,
      // which is right whenever nothing above the slice is transformed.
      const svgBound = w.dom.Paper.node.getBoundingClientRect()
      return {
        x: svgBound.left - wrapBound.left + cx,
        y: svgBound.top - wrapBound.top + cy,
      }
    }

    return {
      x: ctm.a * cx + ctm.c * cy + ctm.e - wrapBound.left,
      y: ctm.b * cx + ctm.d * cy + ctm.f - wrapBound.top,
    }
  }

  // tooltip handling for pie/donuts
  /** @param {{e: any, opt: any, tooltipRect: any}} opts */
  nonAxisChartsTooltips({ e, opt, tooltipRect }) {
    const w = this.w
    const isUnit = w.config.chart.type === 'unit'
    // Unit chart: the listener sits on the cluster GROUP (or, for a glyph
    // with a hole, on the plot), but the hovered element is the individual
    // dot. Resolve it so each dot tooltips its own identity (category + index
    // within the category) instead of every dot repeating the cluster
    // aggregate.
    const unitDot = isUnit ? this.unitMarkAt(e, opt) : null
    // Off the ink into a glyph's own hole: still on that mark.
    if (unitDot && e.type === 'mouseout') return
    // A move over the plot itself that is on no mark closes. The hole
    // listener passes on only the moves that are in a hole, so this is a
    // replay after an update (hoverAt) finding the pointer on no mark.
    const offUnitMarks =
      isUnit &&
      !unitDot &&
      opt.paths === opt.hoverArea &&
      (e.type === 'mousemove' || e.type === 'touchmove')
    const rel = unitDot
      ? unitDot.closest('.apexcharts-series')?.getAttribute('rel')
      : opt.paths.getAttribute('rel')

    const tooltipEl = this.getElTooltip()
    if (!tooltipEl) return

    const seriesBound = w.dom.elWrap.getBoundingClientRect()

    if ((e.type === 'mousemove' || e.type === 'touchmove') && !offUnitMarks) {
      w.dom.baseEl.classList.add('apexcharts-tooltip-active')
      tooltipEl.classList.add('apexcharts-active')
      if (
        w.config.chart.accessibility.enabled &&
        w.config.chart.accessibility.announcements.enabled
      ) {
        tooltipEl.removeAttribute('aria-hidden')
      }

      if (isUnit) {
        // Over a label / gap (no dot): leave the last tooltip untouched.
        if (!unitDot) return
        this.renderUnitTooltip(unitDot)
      } else {
        this.tooltipLabels.drawSeriesTexts({
          ttItems: opt.ttItems,
          i: parseInt(rel, 10) - 1,
          shared: false,
        })
      }

      // opt.paths is the <g class="apexcharts-series"> group element;
      // data:cx / data:cy are set on the child <path> arc element inside it
      const arcPath = opt.paths.querySelector('path[data\\:cx]') || opt.paths
      const anchor = w.config.tooltip.intersect
        ? this.getSliceAnchor(arcPath)
        : null

      // Above the slice or the pointer, and below it only when the page has no
      // room above (a small pie near the top of the viewport or of a clipping
      // card). Sideways it stays on the visible page: a pie sparkline is
      // narrower than its tooltip.
      // This event's own pointer. `w.interact` is filled in by a listener on
      // the chart's root, which this event reaches only after the slice's
      // listener has run, so on the first move into a slice it still held
      // the previous position and the box opened there.
      const pointer = Utils.eventPointer(e, opt)
      const pos = anchor
        ? this.tooltipPosition.placeOverAnchor(
            anchor.x,
            anchor.y,
            tooltipRect.ttWidth,
            tooltipRect.ttHeight,
            10,
          )
        : this.tooltipPosition.placeOverAnchor(
            pointer.x - seriesBound.left,
            pointer.y - seriesBound.top,
            tooltipRect.ttWidth,
            tooltipRect.ttHeight,
            10,
            POINTER_CLEARANCE_BELOW,
          )
      tooltipEl.style.left = pos.x + 'px'
      tooltipEl.style.top = pos.y + 'px'

      if (w.config.legend.tooltipHoverFormatter) {
        this.applyLegendHoverText(rel - 1, rel - 1, false)
      }
    } else if (
      e.type === 'mouseout' ||
      e.type === 'touchend' ||
      offUnitMarks
    ) {
      tooltipEl.classList.remove('apexcharts-active')
      w.dom.baseEl.classList.remove('apexcharts-tooltip-active')
      if (w.config.legend.tooltipHoverFormatter) {
        this.applyLegendHoverText(-1, 0, false)
      }
    }
  }

  /**
   * Run `legend.tooltipHoverFormatter` for a hover: the hovered series'
   * legend text (every visible series' when shared) goes through the
   * formatter, and every other item goes back to its own name. Items are
   * found by their `i`, not their position, which `legend.inverseOrder`
   * reverses. A series index of -1 matches none, so it only resets.
   * @param {number} series
   * @param {number} j
   * @param {boolean | null} shared
   */
  applyLegendHoverText(series, j, shared) {
    const w = this.w
    // Every move in the same column, and every hide, asks for what is
    // already written: the next render or data update asks again.
    const key = `${shared || series},${j}`
    if (key === this.legendKey) return
    this.legendKey = key
    const els = this.legendLabels ?? []
    /** @type {any[] | null} */
    let raws = null
    /** @type {any[] | null} */
    let names = null
    for (let k = 0; k < els.length; k++) {
      const l = /** @type {HTMLElement} */ (els[k])
      const lsIndex = parseInt(l.getAttribute('i') ?? '', 10)
      // What the legend wrote: the escaped HTML of an item a legend.formatter
      // marked up (data:html), else the plain text of a text item.
      const stored = decodeURIComponent(
        l.getAttribute('data:default-text') ?? '',
      )
      const isHtml = l.hasAttribute('data:html')
      const hovered = shared
        ? w.globals.collapsedSeriesIndices.indexOf(lsIndex) < 0
        : lsIndex === series
      if (!hovered) {
        // Every other item goes back to what the legend wrote.
        if (isHtml) l.innerHTML = stored
        else l.textContent = stored
        continue
      }
      /** @param {any} n */
      const run = (n) =>
        w.config.legend.tooltipHoverFormatter(n, {
          seriesIndex: shared ? lsIndex : series,
          dataPointIndex: j,
          w,
        })
      // A text item's text is a label: the formatter gets it as the legend
      // wrote it, and formatLabel decides whether the label changed the
      // markup (a wrapped, cut or recased name). A marked-up item's text is
      // already escaped HTML and goes as it is, once.
      const first = run(stored)
      const out =
        isHtml || Array.isArray(first)
          ? first
          : formatLabel(stored, run, { out: first })
      // The raw names and labels behind the items, which a formatter can
      // read back from the config or globals.
      names = names ?? legendItemNames(w)
      raws = raws ?? legendRawNames(w, names)
      if (Array.isArray(out)) {
        // A formatter builds its markup as a string, so an array is data and
        // shows as text. Only the stored HTML of a marked-up item is written
        // as it is.
        l.innerHTML = out
          .map((v) => (isHtml && v === stored ? v : textAsHtml(v)))
          .join(' ')
      } else if (out != null && raws.some((r) => nameAsHtml(r, out) !== out)) {
        // The raw name handed back, by reference or in one of its spellings.
        l.textContent = String(out)
      } else {
        // Every raw name counts (a shared hover can read another item's), but
        // legendHtml only escapes occurrences of a name that can open a tag,
        // so a name of quotes cannot edit the formatter's own attributes.
        const own = names[lsIndex]
        const rest = raws.filter((r) => r !== own)
        if (isHtml) {
          // HTML, with every occurrence of a raw name escaped. The stored
          // HTML is never passed as a name, or its own markup would be escaped.
          writeLegendText(l, out, own, ...rest)
        } else {
          // Text when the formatter added no markup once the stored text and
          // the raw names are taken out, else HTML with each of those escaped.
          writeLegendText(l, out, stored, own, ...rest)
        }
      }
    }
  }

  /**
   * Fill the tooltip for one hovered unit-chart dot. Each dot carries `i` (its
   * category / series index) and `j` (its index within that category). The
   * default body reads "#<j+1> of <count>"; `plotOptions.unit.tooltip.formatter`
   * overrides just the body text (it is handed i/j so it can look up per-unit
   * data), and the global `tooltip.custom` still overrides the whole markup.
   * @param {Element} dotEl the hovered `.apexcharts-unit-area` node
   */
  renderUnitTooltip(dotEl) {
    const w = this.w
    const tooltipEl = this.getElTooltip()
    if (!tooltipEl) return

    const i = parseInt(dotEl.getAttribute('i') || '0', 10)
    const j = parseInt(dotEl.getAttribute('j') || '0', 10)

    // A user-supplied global custom tooltip owns the whole markup; hand it the
    // resolved per-unit i/j (dataPointIndex) so it can render per-unit content.
    if (typeof w.config.tooltip.custom === 'function') {
      this.tooltipLabels.handleCustomTooltip({ i, j, y1: null, y2: null, w })
      return
    }

    const seriesName = w.seriesData.seriesNames[i] || `series-${i + 1}`
    // Raw category value (e.g. 1000 people) vs. the number of DOTS actually
    // drawn for it (e.g. 10 when unitValue is 100, or fewer after a maxUnits
    // clip). "#j of count" indexes dots, so count must be the dot count; read it
    // from the hovered dot's own cluster group so it always matches the render.
    const value = Math.round(Number(w.seriesData.series[i]) || 0)
    const group = dotEl.parentNode
    const count =
      group && group.querySelectorAll
        ? group.querySelectorAll('.apexcharts-unit-area').length
        : value
    const unitOpts = w.config.plotOptions.unit || {}
    const unitValue = unitOpts.unitValue > 0 ? unitOpts.unitValue : 1

    // Per-unit datum (object-form input): this dot's own data object/primitive.
    const catData = w.seriesData.unitData && w.seriesData.unitData[i]
    const datum = catData ? catData[j] : undefined
    const datumObj = datum && typeof datum === 'object' ? datum : null
    // A per-unit fillColor tints the tooltip marker to match the dot. It is
    // data, so only characters a colour can use reach the style attribute.
    const color = cssColor(
      (datumObj && datumObj.fillColor) ||
        (w.globals.colors && w.globals.colors[i]) ||
        '#008FFB',
    )
    // The dot's own name/label and value (object form), else the primitive.
    const label = datumObj
      ? (datumObj.name ?? datumObj.label ?? datumObj.x ?? null)
      : null
    const dVal = datumObj ? (datumObj.value ?? datumObj.y ?? null) : datum

    let body
    const fmt = unitOpts.tooltip && unitOpts.tooltip.formatter
    if (typeof fmt === 'function') {
      // The datum and the series name are data. The formatter gets the
      // labels as given and a value or y that may carry markup escaped, so
      // o => o.datum.value + ' people' shows it as text and a lookup by name
      // still finds it. formatLabel decides whether the labels (the series
      // name and every other datum field) changed the markup; its second run
      // gets the value and y as escaped here, not held again.
      const rawDatum = unitDatumAsInput(datum)
      const datumIsObj =
        !!rawDatum && typeof rawDatum === 'object' && !Array.isArray(rawDatum)
      const rawInput = { datum: rawDatum, seriesName }
      /** @param {any} d the datum for a run: as given, or formatLabel's copy */
      const withValues = (d) => {
        if (d === rawDatum) return d
        if (!datumIsObj) return rawDatum
        for (const k of ['value', 'y']) if (k in rawDatum) d[k] = rawDatum[k]
        return d
      }
      /** @param {{ datum: any, seriesName: any }} input */
      const run = (input) =>
        fmt({
          seriesName: input.seriesName,
          seriesIndex: i,
          dataPointIndex: j,
          count,
          value,
          unitValue,
          datum: withValues(input.datum),
          color,
          w,
        })
      const first = run(rawInput)
      if (Array.isArray(first)) {
        // A formatter builds its markup as a string, so an array is data and
        // shows as text, joined as String() joins it. A value or y handed
        // escaped is already text, so it is written as it is.
        const handed = new Set()
        if (datumIsObj) {
          for (const k of ['value', 'y']) {
            if (rawDatum[k] !== datum[k]) handed.add(rawDatum[k])
          }
        } else if (rawDatum !== datum) {
          handed.add(rawDatum)
        }
        /** @param {any} v @returns {string} */
        const shown = (v) =>
          Array.isArray(v)
            ? v.map(shown).join(',')
            : handed.has(v)
              ? String(v)
              : textAsHtml(v)
        body = shown(first)
      } else {
        const out = formatLabel(rawInput, run, { out: first })
        // The formatter returns HTML, but data it hands back unchanged shows
        // as text. Every string or multi-line field of the datum is a
        // candidate (not only the one the default body picks: an id or a
        // custom field too), as is the series name. A hand-back is the same
        // value or one of its string spellings (a multi-line name joins with
        // ',' or ' '), which nameAsHtml recognises. Nothing returned is not
        // a hand-back.
        const rawCandidates = datumObj
          ? Object.keys(datumObj)
              .map((k) => datumObj[k])
              .filter((v) => typeof v === 'string' || Array.isArray(v))
          : [datum]
        rawCandidates.push(seriesName)
        body = out
        for (const raw of rawCandidates) {
          if (raw == null || out == null) continue
          const asText = nameAsHtml(raw, out)
          if (asText !== out) {
            body = asText
            break
          }
        }
      }
    } else if (datum !== undefined && datum !== null) {
      // Per-unit datum: show its own name/label and value when present, else the
      // primitive value itself. Both are data and show as text.
      body =
        label != null && dVal != null
          ? `${textAsHtml(label)}: ${textAsHtml(dVal)}`
          : label != null
            ? textAsHtml(label)
            : dVal != null
              ? textAsHtml(dVal)
              : `#${(j + 1).toLocaleString()} of ${count.toLocaleString()}`
    } else {
      // Flat-count input: the dot has no data of its own, so give its position.
      body = `#${(j + 1).toLocaleString()} of ${count.toLocaleString()}`
      // When one dot stands for many units, spell that out.
      if (unitValue !== 1) {
        body += ` &middot; ${unitValue.toLocaleString()} per dot`
      }
    }

    const fontFamily = w.config.chart.fontFamily || 'inherit'
    const fontSize =
      (w.config.tooltip.style && w.config.tooltip.style.fontSize) || '12px'

    // The arrow is a sibling of the content; detach so innerHTML keeps it.
    // The title is the series name (or category label) with no formatter in
    // between, so it is always text, whatever type the data gave it.
    const arrowEl = tooltipEl.querySelector('.apexcharts-tooltip-arrow')
    tooltipEl.innerHTML =
      `<div class="apexcharts-tooltip-title" style="font-family: ${fontFamily}; font-size: ${fontSize};">${textAsHtml(seriesName)}</div>` +
      `<div class="apexcharts-tooltip-series-group apexcharts-active" style="display: flex;">` +
      `<span class="apexcharts-tooltip-marker" style="background-color: ${color};"></span>` +
      `<div class="apexcharts-tooltip-text" style="font-family: ${fontFamily}; font-size: ${fontSize};">` +
      `<div class="apexcharts-tooltip-y-group">` +
      `<span class="apexcharts-tooltip-text-y-value">${body}</span>` +
      `</div></div></div>`
    if (arrowEl) tooltipEl.appendChild(arrowEl)

    // Content changed the box size; refresh the cached rect so the positioning
    // that follows centres on the true width/height.
    const rect = tooltipEl.getBoundingClientRect()
    this.tooltipRect.ttWidth = rect.width
    this.tooltipRect.ttHeight = rect.height
  }

  /**
   * Put the box where Intersect.handleHeatTreeTooltip placed it for a
   * heatmap or treemap cell. Shared by the pointer and by keyboard focus on
   * a box that follows the pointer (KeyboardNavigation._hoverFocusedCell).
   * @param {HTMLElement} tooltipEl
   * @param {{ x: number, y: number, positioned?: boolean, placement?: string, arrowX?: number }} markerXY
   */
  placeCellTooltip(tooltipEl, markerXY) {
    // Legacy beside-the-cell placement writes style directly. Arrow-mode
    // heatmaps have already positioned via applyTooltipPosition (which
    // also sets the arrow and data-placement), so don't overwrite it.
    if (markerXY.positioned) return
    tooltipEl.style.left = markerXY.x + 'px'
    tooltipEl.style.top = markerXY.y + 'px'
    // Only set when the box left a short plot (top/bottom); beside the
    // cell this path has never written one, and must not leave one
    // behind. (A treemap without followCursor draws an arrow here.)
    if (markerXY.placement) {
      tooltipEl.dataset.placement = markerXY.placement
      tooltipEl.style.setProperty('--apx-tt-arrow-x', markerXY.arrowX + 'px')
    } else if (tooltipEl.dataset.placement) {
      delete tooltipEl.dataset.placement
    }
  }

  /**
   * @param {Event} e
   * @param {number} clientX
   * @param {number} clientY
   * @param {Record<string, any>} opt
   */
  handleStickyTooltip(e, clientX, clientY, opt) {
    const w = this.w
    const capj = this.tooltipUtil.getNearestValues({
      context: this,
      hoverArea: opt.hoverArea,
      clientX,
      clientY,
    })

    const j = capj.j
    let capturedSeries = capj.capturedSeries

    if (
      capturedSeries !== null &&
      w.globals.collapsedSeriesIndices.includes(capturedSeries ?? -1)
    )
      capturedSeries = null

    // Bars at the first/last data point straddle the plot edge: their centers
    // sit at 0 and `gridWidth`, so half of `barPadForNumericAxis` hangs outside
    // the plot on each side. Hovering that half still has to resolve a tooltip,
    // so widen the bound by the pad rather than clipping at the plot box.
    //
    // A WHOLE pixel beyond that is out; a fraction of one is still on the
    // edge. A grid rarely lands on a whole pixel (1194.29 wide, origin at
    // .36), so its leftmost column of pixels measures a hair NEGATIVE, and
    // that is exactly where a line chart's first marker sits: a bare `< 0`
    // hid the tooltip on the point being pointed at.
    const edgePad = w.globals.barPadForNumericAxis || 0
    if (
      capj.hoverX <= -edgePad - 1 ||
      capj.hoverX >= w.layout.gridWidth + edgePad + 1
    ) {
      this.handleMouseOut(opt)
      return
    }

    if (capturedSeries !== null) {
      this.handleStickyCapturedSeries(e, capturedSeries ?? -1, opt, j ?? 0)
    } else {
      // couldn't capture any series. check if shared X is same,
      // if yes, draw a grouped tooltip
      if (this.tooltipUtil.isXoverlap(j ?? 0) || w.globals.isBarHorizontal) {
        const firstVisibleSeries = w.seriesData.series.findIndex(
          /**
           * @param {any} s
           * @param {number} i
           */
          (s, i) => !w.globals.collapsedSeriesIndices.includes(i),
        )
        this.create(e, this, firstVisibleSeries, j ?? 0, opt.ttItems)
      }
    }
  }

  /**
   * @param {Event} e
   * @param {number} capturedSeries
   * @param {Record<string, any>} opt
   * @param {number} j
   */
  handleStickyCapturedSeries(e, capturedSeries, opt, j) {
    const w = this.w
    if (!this.tConfig.shared) {
      const ignoreNull = w.seriesData.series[capturedSeries][j] === null
      if (ignoreNull) {
        this.handleMouseOut(opt)
        return
      }
    }

    if (typeof w.seriesData.series[capturedSeries][j] !== 'undefined') {
      if (
        this.tConfig.shared &&
        this.tooltipUtil.isXoverlap(j) &&
        this.tooltipUtil.isInitialSeriesSameLen()
      ) {
        this.create(e, this, capturedSeries, j, opt.ttItems)
      } else {
        this.create(e, this, capturedSeries, j, opt.ttItems, false)
      }
    } else {
      if (this.tooltipUtil.isXoverlap(j)) {
        const firstVisibleSeries = w.seriesData.series.findIndex(
          /**
           * @param {any} s
           * @param {number} i
           */
          (s, i) => !w.globals.collapsedSeriesIndices.includes(i),
        )
        this.create(e, this, firstVisibleSeries, j, opt.ttItems)
      }
    }
  }

  /**
   * Take the hover state off the bars a shared bar tooltip entered (see
   * create()), and only those: a bar the pointer itself entered is restored
   * by its own mouseleave. Sweeping every bar in the chart fired the user's
   * dataPointMouseLeave once per bar, with no event, on every move.
   */
  deactivateHoverFilter() {
    const paths = this.hoverBars
    if (!paths.length) return
    this.hoverBars = []
    const graphics = new Graphics(this.w, this.ctx)

    for (let b = 0; b < paths.length; b++) {
      graphics.pathMouseLeave(paths[b], /** @type {any} */ (undefined))
    }
  }

  /**
   * @param {Record<string, any>} opt
   */
  handleMouseOut(opt) {
    const w = this.w

    this.pendingReplay = null
    this.tooltipHidden = true
    // The next show looks the page's clipping ancestors up again, in case the
    // chart moved in between.
    this.tooltipPosition.resetPlacementCache()

    const xcrosshairs = this.getElXCrosshairs()
    w.dom.baseEl.classList.remove('apexcharts-tooltip-active')

    // Did anything show or grow since the last hide? This runs per move
    // over the axis margins, and per marker left.
    const shown = opt.tooltipEl.classList.contains('apexcharts-active')
    opt.tooltipEl.classList.remove('apexcharts-active')
    // Clear the first-paint marker so the next show repositions without
    // animating from the now-stale prior coords. Paired with the
    // `data-positioned` write in Position.applyTooltipPosition.
    delete opt.tooltipEl.dataset.positioned
    if (
      w.config.chart.accessibility.enabled &&
      w.config.chart.accessibility.announcements.enabled
    ) {
      opt.tooltipEl.setAttribute('aria-hidden', 'true')
    }
    this.deactivateHoverFilter()
    // A canvas heatmap's dataPointMouseLeave for the cell it was over.
    this.intersect.hoverCell(null)
    if (
      w.config.chart.type !== 'bubble' &&
      (shown || this.marker.dirty || this.marker.enlargedPoints.size)
    ) {
      this.marker.resetPointsSize()
    }
    if (xcrosshairs !== null) {
      xcrosshairs.classList.remove('apexcharts-active')
    }
    // ycrosshairs is set dynamically during drawTooltip()
    const _yc2 = /** @type {any} */ (this).ycrosshairs
    if (_yc2 !== null) {
      _yc2.classList.remove('apexcharts-active')
    }
    if (this.isXAxisTooltipEnabled) {
      this.xaxisTooltip?.classList.remove('apexcharts-active')
    }
    if (this.yaxisTooltips && this.yaxisTooltips.length) {
      this.getYaxisTTEls().forEach((el) =>
        el?.classList.remove('apexcharts-active'),
      )
    }

    if (w.config.legend.tooltipHoverFormatter) {
      this.applyLegendHoverText(-1, 0, false)
    }
  }

  /**
   * The point's marker may be the topmost of several series' markers drawn
   * at one spot. `coincident` lists them all (CoincidentMarkers), taken from
   * the marker when the caller has not already: a point with no marker
   * leaves it out.
   * @param {Event} e
   * @param {number} seriesIndex
   * @param {number} dataPointIndex
   * @param {import('../CoincidentMarkers').CoincidentPoint[] | null} [coincident]
   */
  markerClick(e, seriesIndex, dataPointIndex, coincident) {
    const w = this.w
    const points =
      coincident !== undefined
        ? coincident
        : coincidentPoints(w, { i: seriesIndex, j: dataPointIndex })
    /** @returns {Record<string, any>} */
    const opts = () => ({
      seriesIndex,
      dataPointIndex,
      w,
      ...(points && { coincident: points.map((p) => ({ ...p })) }),
    })
    if (typeof w.config.chart.events.markerClick === 'function') {
      w.config.chart.events.markerClick(e, this.ctx, opts())
    }
    this.ctx.events.fireEvent('markerClick', [e, this.ctx, opts()])
  }

  /**
   * Marks (#11): whether the chart's type (or any series' type) is a registered
   * custom series, whose marks live outside the built-in marker DOM.
   * @returns {boolean}
   */
  _hasCustomSeries() {
    const w = this.w
    if (isCustom(w.config.chart.type)) return true
    const series = w.config.series || []
    return series.some(
      (/** @type {any} */ s) => s && s.type && isCustom(s.type),
    )
  }

  /**
   * @param {Event} e
   * @param {any} context
   * @param {number} capturedSeries
   * @param {number} j
   * @param {any} ttItems
   * @param {boolean | null} shared
   */
  create(e, context, capturedSeries, j, ttItems, shared = null) {
    const w = this.w
    const ttCtx = context

    if (e.type === 'mouseup') {
      this.markerClick(e, capturedSeries, j)
    }

    if (shared === null) shared = this.tConfig.shared

    if (
      !this.tConfig.shared &&
      Array.isArray(this.tConfig.enabledOnSeries) &&
      this.tConfig.enabledOnSeries.indexOf(capturedSeries) < 0
    ) {
      const tooltipEl = this.getElTooltip()
      if (tooltipEl) this.handleMouseOut({ tooltipEl })
      return
    }

    const hasMarkers = this.tooltipUtil.hasMarkers(capturedSeries)
    // Strata (#2): in canvas mode there are no per-point marker nodes, so the
    // DOM-driven position path (hasMarkers) is skipped and the tooltip would
    // stay pinned at the origin. The pixel coords live in w.globals.pointsArray
    // (populated by the canvas emit sites), so route positioning through the
    // pointsArray-based dynamic positioners instead.
    const canvasMode = this.ctx?.renderer?.kind === 'canvas'
    // Bars/candles keep the hasBars() -> moveStickyTooltipOverBars path (which
    // reads the canvas coord cache); only non-bar canvas series (line/area/
    // scatter markers) route through the pointsArray positioners here.
    const canvasNonBar = canvasMode && !this.tooltipUtil.hasBars()
    // A line, area or scatter series beside the bars of a combo is painted
    // too, so when it is the one captured there is no marker node for
    // hasMarkers to find, where on SVG its marker is enlarged and the box
    // goes to its point. It takes the pointsArray positioners as well; only
    // a captured bar-like stays with the bars.
    const canvasPointSeries =
      canvasMode &&
      !canvasNonBar &&
      !Utils.isBarLikeType(
        /** @type {any} */ (w.config.series[capturedSeries])?.type ??
          w.config.chart.type,
      )
    // Marks (#11): custom series paint their own marks (no .apexcharts-marker
    // nodes to enlarge/position), but they populate w.globals.pointsArray just
    // like canvas does. So when a custom-series chart has no markers and no
    // bars, route positioning through the same pointsArray positioners; without
    // this the tooltip activates but never moves off the origin.
    const marksMode =
      !canvasMode &&
      !hasMarkers &&
      !this.tooltipUtil.hasBars() &&
      this._hasCustomSeries()
    const dynamicPoints = canvasNonBar || canvasPointSeries || marksMode

    const handlePoints = () => {
      if (
        w.globals.markers.largestSize > 0 &&
        !canvasMode &&
        !w.globals.markers.batched
      ) {
        ttCtx.marker.enlargePoints(j)
      } else {
        // canvas: markers paint to a bitmap with no node to enlarge, so the
        // box is positioned off the cached pointsArray coords instead. Batched
        // markers are one path per series, with the same consequence.
        ttCtx.tooltipPosition.moveDynamicPointsOnHover(j)
      }
    }

    if (w.config.legend.tooltipHoverFormatter) {
      this.applyLegendHoverText(capturedSeries, j, shared)
    }

    // The datum's own range. `seriesRange` is a table per unique x, so its
    // j-th row is another point's whenever an x repeats, and 2D-array input
    // leaves it without y1/y2 at all.
    const y1 = w.rangeData.seriesRangeStart?.[capturedSeries]?.[j]
    const y2 = w.rangeData.seriesRangeEnd?.[capturedSeries]?.[j]
    const commonSeriesTextsParams = {
      ttItems,
      i: capturedSeries,
      j,
      ...(y1 !== undefined && { y1 }),
      ...(y2 !== undefined && { y2 }),
    }
    if (shared) {
      ttCtx.tooltipLabels.drawSeriesTexts({
        ...commonSeriesTextsParams,
        shared: this.showOnIntersect ? false : this.tConfig.shared,
      })

      // A shared tooltip speaks for every series at `j`, so in a combo the
      // line's hover dots and the columns' hover state both follow it,
      // whichever series the pointer is nearest. Only the box goes to the
      // captured series' mark. Gating the bars on the captured series having
      // no markers left the dots on the last column the line was nearest to.
      const capturedPoints = hasMarkers || dynamicPoints
      if (
        capturedPoints ||
        (w.globals.comboCharts &&
          !canvasMode &&
          this.tooltipUtil.hasVisibleMarkers())
      ) {
        handlePoints()
      }
      if (this.tooltipUtil.hasBars()) {
        if (canvasMode) {
          // canvas: bars/candles paint to the bitmap, so the paths /
          // hover-filter machinery below is DOM-only. Position straight off
          // the cached bar coords.
          if (!capturedPoints) {
            ttCtx.tooltipPosition.moveStickyTooltipOverBars(j, capturedSeries)
          }
        } else if (
          [...this.tooltipUtil.getElBars()].some((b) => b.querySelector('path'))
        ) {
          // Any drawn bar mark. A DOM probe, not a getBBox, so a move does
          // not force a layout.
          // hover state, activate snap filter
          const graphics = new Graphics(this.w, this.ctx)
          const paths = w.dom.Paper.find(`.apexcharts-bar-area[j='${j}']`)

          // de-activate first
          this.deactivateHoverFilter()

          if (!capturedPoints) {
            ttCtx.tooltipPosition.moveStickyTooltipOverBars(j, capturedSeries)
          }

          for (let b = 0; b < paths.length; b++) {
            graphics.pathMouseEnter(
              /** @type {any} */ (paths[b]),
              /** @type {any} */ (undefined),
            )
          }
          this.hoverBars = paths
        }
      }
    } else {
      ttCtx.tooltipLabels.drawSeriesTexts({
        shared: false,
        ...commonSeriesTextsParams,
      })

      if (this.tooltipUtil.hasBars()) {
        ttCtx.tooltipPosition.moveStickyTooltipOverBars(j, capturedSeries)
      }

      if (hasMarkers) {
        ttCtx.tooltipPosition.moveMarkers(capturedSeries, j)
      } else if (dynamicPoints) {
        // canvas / custom marks: no marker node to enlarge; position off the
        // cached pointsArray coords. (bars already positioned above.)
        ttCtx.tooltipPosition.moveDynamicPointOnHover(j, capturedSeries)
      }
    }
    // The markers and dots moved above are this hover's: handleMouseOut
    // puts them back even if the box was never shown.
    ttCtx.marker.dirty = true
  }
}
