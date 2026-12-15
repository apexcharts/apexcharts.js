// @ts-check
import AxesUtils from '../axes/AxesUtils'
import { BAR_PATHWAY_TYPES } from '../settings/TypeAliases'
import Graphics from '../Graphics'
import Utils from '../../utils/Utils'

export default class DimGrid {
  /**
   * The x span the numeric bar edge pad is sized on: the wider of the
   * user-set xaxis.min / max window and the data's. Taken from the initial
   * config, not the zoomed one, so zoom and pan keep the base pad stable.
   *
   * @param {any} w
   * @returns {number}
   */
  static initialXSpan(w) {
    const gl = w.globals
    const { min: userMin, max: userMax } = gl.initialConfig?.xaxis || {}
    const lo = typeof userMin === 'number' ? userMin : gl.initialMinX
    const hi = typeof userMax === 'number' ? userMax : gl.initialMaxX
    return Math.max(
      Math.abs(hi - lo),
      Math.abs(gl.initialMaxX - gl.initialMinX),
    )
  }

  /**
   * The slot of a lone datetime bar on that span: a day, as on a daily chart
   * over a month, or a 31st of a longer window, and a quarter of it at most.
   * BarHelpers.barSlotXSpan sizes the bar on the same slot, so the bar and
   * its pad keep to one window through zoom and pan.
   *
   * @param {number} span
   * @returns {number}
   */
  static loneDatetimeSlot(span) {
    return Math.min(span / 4, Math.max(86400000, span / 31))
  }

  /**
   * Smallest positive gap between neighbouring x values once the series are
   * merged onto one axis. A k-way merge over the series arrays, which needs
   * each one ascending: a non-ascending array (newest-first data) is merged
   * from a sorted copy, or every gap would read as one huge slot.
   *
   * A legend-collapsed series is left out. Its seriesX is not its own: Data
   * hands it the x of the first visible series for the exit morph, which in
   * a combo may be a line, and a line's 15 min would squeeze the columns. In
   * a plain bar chart that first visible series is in the merge already, so
   * leaving the borrowed copy out changes nothing there. Either way the
   * hidden series' own spacing stops counting, so hiding the densest series
   * widens the bars left to their own spacing.
   *
   * @param {any} w
   * @param {number[]} [own] only these series (a combo renderer's own)
   * @returns {number}
   */
  static unionMinXGap(w, own) {
    const seriesX = w.seriesData?.seriesX || []
    const collapsed = DimGrid.collapsedIndices(w)

    /** @type {any[][]} */
    const arrays = []
    for (let i = 0; i < seriesX.length; i++) {
      const xs = seriesX[i]
      if (own && own.indexOf(i) < 0) continue
      if (collapsed.indexOf(i) > -1) continue
      if (Array.isArray(xs) && xs.length > 0) {
        arrays.push(
          xs.some((v, n) => v < xs[n - 1])
            ? xs.filter((v) => v === +v).sort((a, b) => a - b)
            : xs,
        )
      }
    }
    if (!arrays.length) return 0

    const cursor = new Array(arrays.length).fill(0)
    let prev = NaN
    let min = Infinity

    for (;;) {
      let next = Infinity
      let from = -1
      for (let k = 0; k < arrays.length; k++) {
        const xs = arrays[k]
        // step over anything that is not a usable number
        while (cursor[k] < xs.length && typeof xs[cursor[k]] !== 'number') {
          cursor[k]++
        }
        if (cursor[k] >= xs.length) continue
        const v = xs[cursor[k]]
        if (v !== v) {
          cursor[k]++
          k--
          continue
        }
        if (v < next) {
          next = v
          from = k
        }
      }
      if (from === -1) break
      cursor[from]++
      if (prev === prev) {
        const d = next - prev
        if (d > 0 && d < min) min = d
      }
      prev = next
    }

    return isFinite(min) ? min : 0
  }

  /**
   * Legend-collapsed series, outright or as an ancillary series whose y axis
   * stays drawn: their seriesX is borrowed (see unionMinXGap).
   *
   * @param {any} w
   * @returns {number[]}
   */
  static collapsedIndices(w) {
    const gl = w.globals
    return (gl.collapsedSeriesIndices || []).concat(
      gl.ancillaryCollapsedSeriesIndices || [],
    )
  }

  /**
   * Smallest positive gap between neighbouring x values inside any ONE of
   * `own`, the way Range takes minXDiff over every series, with collapsed
   * series left out (their x is borrowed). It is minXDiff as the bar series
   * alone would have it, so a combo's pad matches its columns alone.
   *
   * @param {any} w
   * @param {number[]} own
   * @returns {number}
   */
  static seriesMinXGap(w, own) {
    const seriesX = w.seriesData?.seriesX || []
    const collapsed = DimGrid.collapsedIndices(w)
    let min = Infinity
    for (const i of own) {
      let xs = seriesX[i]
      if (collapsed.indexOf(i) > -1 || !Array.isArray(xs)) continue
      if (xs.some((v, n) => v < xs[n - 1])) {
        xs = xs.filter((v) => v === +v).sort((a, b) => a - b)
      }
      for (let j = 1; j < xs.length; j++) {
        const d = xs[j] - xs[j - 1]
        if (d > 0 && d < min) min = d
      }
    }
    return isFinite(min) ? min : 0
  }

  /**
   * The x span one bar slot covers with 2+ points, for the bar renderer
   * drawing `own` (every series outside a combo): its series' union gap, else
   * the axis's minXDiff, else 0 (the category-style fallback).
   *
   * @param {any} w
   * @param {number[]} [own]
   * @returns {number}
   */
  static barSlot(w, own) {
    let slot = DimGrid.unionMinXGap(w, own)
    if (!(slot > 0) || !isFinite(slot)) {
      // nothing usable in the x arrays: keep what the axis worked out
      const min = w.globals.minXDiff
      slot = min > 0 && isFinite(min) && min !== 0.5 ? min : 0
    }
    return slot
  }

  /**
   * The series each bar renderer of a combo draws, bucketed as
   * Core._classifySeriesByType hands them out; null outside a combo, where
   * one renderer draws every series. Candlesticks and box plots share one
   * renderer and so one slot, merged over both: on the same x that is the
   * candle slot they always had, and boxes off the candle grid narrow both
   * marks to the merged gap instead of overlapping the candles.
   *
   * @param {any} w
   * @returns {number[][] | null}
   */
  static barGroups(w) {
    const chartType = w.config.chart.type || 'line'
    /** @type {Record<string, number[]>} */
    const own = {}
    let combo = w.globals.comboCharts
    ;(w.config.series || []).forEach(
      (/** @type {any} */ s, /** @type {number} */ i) => {
        let type =
          s?.type === 'column'
            ? 'bar'
            : s?.type || (chartType === 'column' ? 'bar' : chartType)
        if (type !== chartType && type !== 'scatter') combo = true
        if (!BAR_PATHWAY_TYPES.includes(type)) return
        if (type === 'boxPlot') type = 'candlestick'
        ;(own[type] ||= []).push(i)
      },
    )
    if (!combo) return null
    // Core drops horizontal bars from a combo, so they need no room
    if (w.config.plotOptions.bar.horizontal) delete own.bar
    return Object.values(own)
  }

  /**
   * The series whose x gaps size the slot of a renderer drawing `own`: its
   * whole renderer group in a combo (see barGroups), else `own` itself.
   *
   * @param {any} w
   * @param {number[]} [own]
   * @returns {number[] | undefined}
   */
  static slotSeries(w, own) {
    if (!own || !own.length) return own
    const groups = DimGrid.barGroups(w)
    return (groups && groups.find((g) => g.includes(own[0]))) || own
  }

  /**
   * The x gap a combo's numeric edge pad is sized on: minXDiff over each bar
   * renderer's own series, as a chart of those series alone has it, not over
   * every series, where a line's denser spacing left the edge columns
   * hanging over the y axis (#5479). Each renderer draws on its own slot, so
   * the pad takes the widest. 0 outside a combo, where the pad keeps minXDiff
   * as it always had. A chart whose every series is a column under
   * chart.type 'line' (or none) reads as a combo to Core but is a plain
   * column chart: one group holding every series, so it gets 0 too.
   *
   * @param {any} w
   * @returns {number}
   */
  static padBarSlot(w) {
    const groups = DimGrid.barGroups(w)
    if (!groups) return 0
    const n = (w.config.series || []).length
    if (groups.length === 1 && groups[0].length === n) return 0
    let slot = 0
    for (const g of groups) {
      slot = Math.max(
        slot,
        DimGrid.seriesMinXGap(w, g) || DimGrid.barSlot(w, g),
      )
    }
    return slot
  }

  /**
   * @param {import('./Dimensions').default} dCtx
   */
  constructor(dCtx) {
    this.w = dCtx.w
    this.dCtx = dCtx
  }

  /**
   * @param {number} gridWidth
   */
  gridPadForColumnsInNumericAxis(gridWidth) {
    const { w } = this
    const { config: cnf, globals: gl } = w

    if (
      gl.noData ||
      gl.collapsedSeries.length + gl.ancillaryCollapsedSeries.length ===
        cnf.series.length
    ) {
      return 0
    }

    /**
     * @param {string} type
     */
    const hasBar = (type) => BAR_PATHWAY_TYPES.includes(type)

    const type = cnf.chart.type
    let barWidth = 0
    let seriesLen = hasBar(type) ? cnf.series.length : 1

    if (gl.comboBarCount > 0) {
      seriesLen = gl.comboBarCount
    }

    /**
     * @param {any} c
     */
    gl.collapsedSeries.forEach((/** @type {any} */ c) => {
      if (hasBar(c.type)) {
        seriesLen -= 1
      }
    })

    if (cnf.chart.stacked) {
      seriesLen = 1
    }

    const barsPresent = hasBar(type) || gl.comboBarCount > 0
    const span = DimGrid.initialXSpan(w)
    let xRange = span

    if (
      barsPresent &&
      w.axisFlags.isXNumeric &&
      !gl.isBarHorizontal &&
      seriesLen > 0 &&
      xRange !== 0
    ) {
      // A lone point has no gap to measure (minXDiff is a 0.5 sentinel);
      // in a combo, minXDiff of the bar series alone (see padBarSlot)
      const minXDiff =
        gl.dataPoints <= 1
          ? cnf.xaxis.type === 'datetime'
            ? DimGrid.loneDatetimeSlot(span)
            : gl.minXDiff
          : DimGrid.padBarSlot(w) || gl.minXDiff

      if (xRange <= 3) {
        xRange = gl.dataPoints
      }

      const xRatio = xRange / gridWidth
      let xDivision = minXDiff && minXDiff / xRatio > 0 ? minXDiff / xRatio : 0

      if (xDivision > gridWidth / 2) {
        xDivision /= 2
      }
      // Here, barWidth is assumed to be the width occupied by a group of bars.
      // There will be one bar in the group for each series plotted.
      // Note: This version of the following math is different to that over in
      // Helpers.js. Don't assume they should be the same. Over there,
      // xDivision is computed differently and it's used on different charts.
      // They were the same, but the solution to
      // https://github.com/apexcharts/apexcharts.js/issues/4178
      // was to remove the division by seriesLen.
      barWidth =
        (xDivision * parseInt(cnf.plotOptions.bar.columnWidth, 10)) / 100

      if (barWidth < 1) {
        barWidth = 1
      }
      // A few bars (three daily ones) made this a whole group of a wide
      // slot, close to 200px a side of an empty plot. Cap it at an eighth of
      // the grid; denser charts sit under the cap and keep their margin. Never
      // under what the edge mark needs to stay whole: half its group, measured
      // on the grid left once the pad comes off (s slots across the data, a
      // cw fraction of each): p = (cw / 2) * (g - 2p) / s, plus its stroke.
      const cw = parseInt(cnf.plotOptions.bar.columnWidth, 10) / 100 || 0
      const s = minXDiff > 0 ? span / minXDiff : 1
      const need = ((cw / 2) * gridWidth) / (s + cw) + 4
      barWidth = Math.min(barWidth, Math.max(need, gridWidth / 8))

      barWidth = Math.max(
        barWidth,
        this._edgeNeedInWindow(cw, gridWidth, barWidth, span, minXDiff),
      )

      gl.barPadForNumericAxis = barWidth
    }

    return barWidth
  }

  /**
   * The pad the edge bar group needs while a window narrower than the data is
   * applied (zoom, pan, xaxis.min/max/range), 0 otherwise.
   *
   * The pad above is sized from the full data range, but the bars are sized
   * from the window on screen (minX..maxX), so zooming in widens them while
   * the pad stays put and the edge bars hang past the plot and get cut
   * (#5368, #2651). This is the same edge solve on the window's slot count.
   * It only ever raises the pad, and only once the window is narrow enough
   * that the full range pad no longer fits the edge bar, so a moderate zoom
   * keeps the un-zoomed layout and the plot only narrows as far as the
   * bars need.
   *
   * @param {number} cw column width as a fraction of the slot
   * @param {number} gridWidth the grid width before the pad comes off
   * @param {number} pad the pad sized from the full data range
   * @param {number} initialSpan the initial axis window's span
   * @param {number} minXDiff the bars' slot, a day for a lone date
   */
  _edgeNeedInWindow(cw, gridWidth, pad, initialSpan, minXDiff) {
    const gl = this.w.globals
    const fullSpan = Math.max(
      initialSpan,
      Math.abs(gl.initialMaxX - gl.initialMinX),
    )
    const visibleSpan = Math.abs(gl.maxX - gl.minX)
    if (
      !(visibleSpan > 0 && visibleSpan < fullSpan) ||
      !(minXDiff > 0) ||
      // a px columnWidth is the same width at any zoom
      String(this.w.config.plotOptions.bar.columnWidth).indexOf('%') === -1
    ) {
      return 0
    }
    // Under one slot across, the bar is wider than the window whatever the
    // pad, and solving for it would squeeze the plot to nothing.
    const s = Math.max(visibleSpan / minXDiff, 1)
    const half = ((cw / 2) * gridWidth) / (s + cw)
    // The 4px stroke allowance ramps in over the last few px before the half
    // group reaches the pad, so the pad never steps mid-gesture, and a dense
    // chart whose half group sits well inside the pad keeps its layout.
    return half + Math.min(4, Math.max(0, half - pad + 4))
  }

  /**
   * Reserve room to the right of the plot for stacked *total* dataLabels on a
   * 100% horizontal bar chart.
   *
   * The total label is placed just past the end of the stack. Under
   * `stackType: '100%'` every stack ends at the axis maximum, i.e. exactly at
   * the right edge of the plot, so the label was drawn outside the grid and
   * clipped by the SVG viewport. See #3579.
   *
   * Scoped to the 100% case on purpose: with ordinary stacking the axis
   * maximum is a rounded "nice" number that normally sits beyond the longest
   * stack, so there is already room and padding every such chart would move
   * layouts that render correctly today.
   *
   * Raises `xPadRight`, which narrows `gridWidth` without translating the plot
   * origin, so the y-axis and its labels stay put and only the bars get
   * shorter.
   */
  gridPadForStackedTotalDataLabels() {
    const { w } = this
    const totalConfig = w.config.plotOptions.bar.dataLabels.total

    if (
      !w.globals.isBarHorizontal ||
      !w.config.chart.stacked ||
      w.config.chart.stackType !== '100%' ||
      !totalConfig.enabled
    ) {
      return
    }

    const totals = w.seriesData.stackedSeriesTotals || []
    if (!totals.length) return

    const formatter = totalConfig.formatter || w.config.dataLabels.formatter
    // getLargestStringFromArr compares `.length`, so these must be strings.
    const labels = totals.map(
      (/** @type {any} */ val, /** @type {number} */ j) =>
        String(
          formatter
            ? formatter(val, { ...w, seriesIndex: 0, dataPointIndex: j, w })
            : val,
        ),
    )

    const graphics = new Graphics(w)
    const rect = graphics.getTextRects(
      Utils.getLargestStringFromArr(labels),
      parseFloat(totalConfig.style.fontSize).toString(),
      totalConfig.style.fontFamily,
    )

    // The label starts at the stack end plus offsetX, so the space it needs is
    // its own width plus that offset, and a couple of px so the glyphs are not
    // flush against the viewport edge.
    const needed = rect.width + Math.abs(totalConfig.offsetX || 0) + 2
    this.dCtx.xPadRight = Math.max(this.dCtx.xPadRight, needed)
  }

  gridPadFortitleSubtitle() {
    const { w } = this
    const { globals: gl } = w
    let gridShrinkOffset = this.dCtx.isSparkline || !gl.axisCharts ? 0 : 10

    const titleSubtitle = ['title', 'subtitle']

    titleSubtitle.forEach((t) => {
      if (w.config[t].text !== undefined) {
        gridShrinkOffset += w.config[t].margin
      } else {
        gridShrinkOffset += this.dCtx.isSparkline || !gl.axisCharts ? 0 : 5
      }
    })

    if (
      w.config.legend.show &&
      w.config.legend.position === 'bottom' &&
      !w.config.legend.floating &&
      !gl.axisCharts
    ) {
      gridShrinkOffset += 10
    }

    const titleCoords = this.dCtx.dimHelpers.getTitleSubtitleCoords('title')
    const subtitleCoords =
      this.dCtx.dimHelpers.getTitleSubtitleCoords('subtitle')

    // The breathing room this leaves between the bottom of the title block and
    // the top of the plot. `gridPadForBreadcrumb` runs next and sits the strip
    // in it, so it only has to reserve whatever the strip does not already fit
    // into. Without this it reserved a full band on top of room that was
    // already there, and the strip floated in the middle of the gap.
    this.dCtx.titleBlockPad = gridShrinkOffset

    w.layout.gridHeight -=
      titleCoords.height + subtitleCoords.height + gridShrinkOffset
    w.layout.translateY +=
      titleCoords.height + subtitleCoords.height + gridShrinkOffset
  }

  /**
   * @param {{width: number, height: number}[]} yTitleCoords
   * @param {{width: number, height: number}[]} yaxisLabelCoords
   */
  setGridXPosForDualYAxis(yTitleCoords, yaxisLabelCoords) {
    const { w } = this
    const axesUtils = new AxesUtils(this.w, { theme: this.dCtx.theme })

    /**
     * @param {ApexYAxis} yaxe
     * @param {number} index
     */
    w.config.yaxis.forEach((/** @type {any} */ yaxe, /** @type {any} */ index) => {
      if (
        w.globals.ignoreYAxisIndexes.indexOf(index) === -1 &&
        !yaxe.floating &&
        !axesUtils.isYAxisHidden(index)
      ) {
        if (yaxe.opposite) {
          w.layout.translateX -=
            yaxisLabelCoords[index].width +
            yTitleCoords[index].width +
            // `|| 11`: a CSS keyword ('inherit') parses to NaN (#5064)
            (parseInt(yaxe.labels.style.fontSize, 10) || 11) / 1.2 +
            12
        }

        // fixes apexcharts.js#1599
        if (w.layout.translateX < 2) {
          w.layout.translateX = 2
        }
      }
    })
  }
}
