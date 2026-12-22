// @ts-check
import BarDataLabels from './common/bar/DataLabels'
import BarHelpers, { isHistogramOverlay } from './common/bar/Helpers'
import CoreUtils from '../modules/CoreUtils'
import Utils from '../utils/Utils'
import Filters from '../modules/Filters'
import Graphics from '../modules/Graphics'
import Animations, { computeStagger } from '../modules/Animations'
import {
  lengthTransitionEnabled,
  renderBarExitGhosts,
  seriesJoin,
  seriesKeys,
} from '../modules/animations/LengthTransition'
import Series from '../modules/Series'
import AxisMapping from '../modules/AxisMapping'
import { prevRecords } from './common/PreviousPaths'
import { seriesEmitter } from '../renderers/Renderer'

/**
 * ApexCharts Bar Class responsible for drawing both Columns and Bars.
 *
 * @module Bar
 **/

class Bar {
  /**
   * @param {import('../types/internal').ChartStateW} w
   * @param {import('../types/internal').ChartContext} ctx
   * @param {import('../types/internal').XYRatios} xyRatios
   */
  constructor(w, ctx, xyRatios) {
    this.ctx = ctx
    this.w = w
    this.barOptions = w.config.plotOptions.bar

    this.isHorizontal = this.barOptions.horizontal
    this.strokeWidth = w.config.stroke.width
    this.isNullValue = false

    this.isRangeBar = w.rangeData.seriesRange.length && this.isHorizontal

    this.isVerticalGroupedRangeBar =
      !w.globals.isBarHorizontal &&
      w.rangeData.seriesRange.length &&
      w.config.plotOptions.bar.rangeBarGroupRows

    this.isFunnel = this.barOptions.isFunnel
    this.isPyramid = this.barOptions.isPyramid
    /** @type {null | { y: number, height: number, topHalf: number, bottomHalf: number }[]} */
    this.pyramidLayout = null
    this.xyRatios = xyRatios

    /** @type {number} */
    this.xRatio = 0
    /** @type {number[]} */
    this.yRatio = []
    /** @type {number} */
    this.invertedXRatio = 0
    /** @type {number} */
    this.invertedYRatio = 0
    /** @type {number[]} */
    this.baseLineY = []
    /** @type {number} */
    this.baseLineInvertedY = 0

    if (this.xyRatios !== null) {
      this.xRatio = xyRatios.xRatio
      this.yRatio = xyRatios.yRatio
      this.invertedXRatio = xyRatios.invertedXRatio
      this.invertedYRatio = xyRatios.invertedYRatio
      this.baseLineY = xyRatios.baseLineY
      this.baseLineInvertedY = xyRatios.baseLineInvertedY
    }
    this.yaxisIndex = 0
    this.translationsIndex = 0
    this.seriesLen = 0
    /** @type {any} */
    this.pathArr = []
    /** @type {Record<number, Map<string, any> | null> | null} */
    this._prevKeyed = null
    /** @type {Record<number, boolean> | null} */
    this._ltCache = null
    /** @type {Record<number, boolean> | null} */
    this._layoutShiftCache = null
    // Set by getPreviousPath when a bar's corner state flipped and the morph
    // has to aim at a padded copy of pathTo; consumed by renderSeries.
    /** @type {string | null} */
    this._pathToInterp = null

    /** @type {any[]} */
    this.series = []
    /** @type {any} */
    this.elSeries = null
    /** @type {number} */
    this.visibleI = 0
    /** @type {boolean} */
    this.isReversed = false

    const ser = new Series(this.w)
    this.lastActiveBarSerieIndex = ser.getActiveConfigSeriesIndex('desc', [
      'bar',
      'column',
    ])

    // The topmost active bar series *within each series group*, keyed by the
    // group's index in `w.labelData.seriesGroups`. A stacked total label is
    // drawn once by whichever series sits on top of the stack; with grouped
    // stacks there is one such series per group, not one per chart, or only the
    // last group would get a total. See #4173.
    this.lastActiveBarSerieIndexByGroup =
      ser.getActiveConfigSeriesIndexByGroup(['bar', 'column'])

    this.columnGroupIndices = []
    const barSeriesIndices = ser.getBarSeriesIndices()
    const coreUtils = new CoreUtils(this.w)
    this.stackedSeriesTotals = coreUtils.getStackedSeriesTotals(
      this.w.config.series
        /**
         * @param {any} s
         * @param {number} i
         */
        .map((s, i) => {
          return barSeriesIndices.indexOf(i) === -1 ? i : -1
        })
        /**
         * @param {any} s
         */
        .filter((s) => {
          return s !== -1
        }),
    )

    this.barHelpers = new BarHelpers(this)
  }

  /**
   * Point the per-series axis state at this series' y axis. Every bar-family
   * renderer calls it before initialPositions, which reads the baseline by
   * this.translationsIndex and flips it for a reversed axis.
   * @param {number} realIndex
   * @return {number} translationsIndex
   */
  setSeriesAxis(realIndex) {
    if (this.yRatio.length > 1) {
      this.yaxisIndex = this.w.globals.seriesYAxisReverseMap[realIndex]
      this.translationsIndex = realIndex
    }
    this.isReversed = this.w.config.yaxis[this.yaxisIndex]?.reversed
    return this.translationsIndex
  }

  /** primary draw method which is called on bar object
   * @memberof Bar
   * @param {any[]} series - user supplied series values
   * @param {number} seriesIndex - the index by which series will be drawn on the svg
   * @return {Element} element which is supplied to parent chart draw method for appending
   **/
  draw(series, seriesIndex) {
    const w = this.w
    const graphics = new Graphics(this.w)

    const coreUtils = new CoreUtils(this.w)
    series = coreUtils.getLogSeries(series)
    this.series = series
    this.yRatio = coreUtils.getLogYRatios(this.yRatio)

    this.barHelpers.initVariables(series, seriesIndex)

    const ret = graphics.group({
      class: 'apexcharts-bar-series apexcharts-plot-series',
    })

    // Highlight filter (opt-in feature): the part of each value drawn solid
    // over its faded whole. Null without the feature.
    const hf = this.ctx.highlightFilter

    if (w.config.dataLabels.enabled) {
      // @ts-ignore — totalItems is set dynamically by bar/Helpers.js initializePoints()
      if (this.totalItems > this.barOptions.dataLabels.maxItems) {
        console.warn(
          'WARNING: DataLabels are enabled but there are too many to display. This may cause performance issue when rendering - ApexCharts',
        )
      }
    }

    for (let i = 0, bc = 0; i < series.length; i++, bc++) {
      let x, y

      const yArrj = [] // hold y values of current iterating series
      const xArrj = [] // hold x values of current iterating series

      const realIndex = w.globals.comboCharts
        ? /** @type {any} */ (seriesIndex)[i]
        : i

      const { columnGroupIndex } = this.barHelpers.getGroupIndex(realIndex)

      // el to which series will be drawn
      const elSeries = graphics.group({
        class: `apexcharts-series`,
        rel: i + 1,
        seriesName: Utils.escapeString(w.seriesData.seriesNames[realIndex]),
        'data:realIndex': realIndex,
      })

      Series.addCollapsedClassToSeries(this.w, elSeries, realIndex)

      if (series[i].length > 0) {
        this.visibleI = this.visibleI + 1
      }

      const translationsIndex = this.setSeriesAxis(realIndex)

      if (this.isPyramid) {
        // Recompute the per-segment trapezoid layout once per series, before
        // drawing any of its segments. Each entry yields the segment's top
        // y / height / top-half-width / bottom-half-width, derived from the
        // running cumulative share of the series total.
        this.pyramidLayout = this.barHelpers.computePyramidLayout(series[i])
      }

      const initPositions = this.barHelpers.initialPositions(realIndex)
      const {
        y: initY,
        yDivision, // yDivision is the GRIDHEIGHT divided by number of datapoints (bars)
        zeroW, // zeroW is the baseline where 0 meets x axis
        x: initX,
        xDivision, // xDivision is the GRIDWIDTH divided by number of datapoints (columns)
        zeroH, // zeroH is the baseline where 0 meets y axis
      } = initPositions
      let barHeight = initPositions.barHeight
      let barWidth = initPositions.barWidth

      y = initY
      x = initX

      if (!this.isHorizontal) {
        xArrj.push(x + (barWidth ?? 0) / 2)
      }

      // eldatalabels
      const elDataLabelsWrap = graphics.group({
        class: 'apexcharts-datalabels',
        'data:realIndex': realIndex,
      })

      // On a data-change update with label motion on, the labels RIDE the bar
      // morph (see DataLabelTransition), so they are drawn visible from the
      // first frame. Only the updateOptions flow used to get that, by way of
      // its early reveal; updateSeries() waited for animationCompleted and
      // hid the labels for the whole morph, which flashed them on a chart
      // updated every second (#5332).
      //
      // The exception is a layout-changing update with nothing riding: the
      // labels then stay hidden through the reflow morph, or they float over
      // sliding bars. A count-up alone does not move them, so it does not
      // lift that hold.
      const dlCfg = w.config.dataLabels
      const holdUntilComplete =
        !dlCfg.animate?.enabled && this.isLengthTransition(realIndex)
      const labelsRide =
        w.globals.dataChanged &&
        !holdUntilComplete &&
        !!(dlCfg.animate?.enabled || dlCfg.countUp?.enabled)

      if (!labelsRide) {
        w.globals.delayedElements.push({
          el: elDataLabelsWrap.node,
          holdUntilComplete,
        })
        elDataLabelsWrap.node.classList.add('apexcharts-element-hidden')
      }

      const elGoalsMarkers = graphics.group({
        class: 'apexcharts-bar-goals-markers',
      })

      const elBarShadows = graphics.group({
        class: 'apexcharts-bar-shadows',
      })

      // A 3D funnel's connector shadows join stages that morph on an update,
      // so they morph with them, each from the shadow on screen (see
      // renderSeries). With none to start from (a mount, a stage added or
      // gone) they wait, hidden, until the stages land.
      const ctx = /** @type {any} */ (this.ctx)
      const shadowsWas = ctx._barShadows
      const shadows = (ctx._barShadows = /** @type {any[]} */ ([]))
      const morphShadows =
        w.globals.dataChanged &&
        w.globals.shouldAnimate &&
        w.config.chart.animations.dynamicAnimation.enabled &&
        shadowsWas?.length === series[i].length - 1

      if (!morphShadows) {
        w.globals.delayedElements.push({
          el: elBarShadows.node,
        })
        elBarShadows.node.classList.add('apexcharts-element-hidden')
      }

      for (let j = 0; j < series[i].length; j++) {
        const strokeWidth = this.barHelpers.getStrokeWidth(i, j, realIndex)

        let paths = /** @type {any} */ (null)
        const pathsParams = {
          indexes: {
            i,
            j,
            realIndex,
            translationsIndex,
            bc,
          },
          x,
          y,
          strokeWidth,
          elSeries,
        }
        if (this.isHorizontal) {
          paths = this.drawBarPaths({
            ...pathsParams,
            ...(this.barHelpers.rows && {
              y: initY + this.barHelpers.barRow(realIndex, j) * yDivision,
            }),
            barHeight,
            zeroW,
            yDivision,
          })
          barWidth = this.series[i][j] / this.invertedYRatio
        } else {
          paths = this.drawColumnPaths({
            ...pathsParams,
            xDivision,
            barWidth,
            zeroH,
          })
          barHeight = this.series[i][j] / this.yRatio[translationsIndex]
        }

        const pathFill = this.barHelpers.getPathFillColor(
          series,
          i,
          j,
          realIndex,
        )

        if (
          this.isFunnel &&
          !this.isPyramid &&
          this.barOptions.isFunnel3d &&
          w.config.plotOptions.funnel?.shape !== 'trapezoid' &&
          this.pathArr.length &&
          j > 0
        ) {
          const barShadow = this.barHelpers.drawBarShadow({
            color:
              typeof pathFill.color === 'string' &&
              pathFill.color?.indexOf('url') === -1
                ? pathFill.color
                : Utils.hexToRgba(w.globals.colors[i]),
            prevPaths: this.pathArr[this.pathArr.length - 1],
            currPaths: paths,
            realIndex,
            j,
          })

          elBarShadows.add(barShadow)
          shadows.push(barShadow)
          this._shadow = morphShadows && [
            barShadow,
            shadowsWas[j - 1].attr('d'),
          ]

          if (w.config.chart.dropShadow.enabled) {
            const filters = new Filters(this.w)
            filters.dropShadow(barShadow, w.config.chart.dropShadow, realIndex)
          }
        }
        this.pathArr.push(paths)

        const barGoalLine = this.barHelpers.drawGoalLine({
          barXPosition: paths.barXPosition,
          barYPosition: paths.barYPosition,
          goalX: paths.goalX,
          goalY: paths.goalY,
          barHeight,
          barWidth,
        })

        if (barGoalLine) {
          elGoalsMarkers.add(barGoalLine)
        }

        y = paths.y
        x = paths.x

        // push current X
        if (j > 0) {
          xArrj.push(x + (barWidth ?? 0) / 2)
        }

        // A null bar is no point to hover: the tooltip skips a null y, as it
        // does a line's gap, and finds the series that has a value there.
        yArrj.push(w.seriesData.series[realIndex]?.[j] === null ? null : y)

        this.renderSeries({
          hl: hf?.bar(this, {
            i,
            j,
            realIndex,
            translationsIndex,
            paths,
            zeroH,
            zeroW,
          }),
          realIndex,
          pathFill: pathFill.color,
          ...(pathFill.useRangeColor ? { lineFill: pathFill.color } : {}),
          j,
          i,
          columnGroupIndex,
          pathFrom: paths.pathFrom,
          pathTo: paths.pathTo,
          strokeWidth,
          elSeries,
          x,
          y,
          series,
          barHeight: Math.abs(paths.barHeight ? paths.barHeight : barHeight),
          barWidth: Math.abs(paths.barWidth ? paths.barWidth : barWidth),
          barXPosition: paths.barXPosition,
          elDataLabelsWrap,
          elGoalsMarkers,
          elBarShadows,
          visibleSeries: this.visibleI,
          type: 'bar',
        })
      }

      // push all x val arrays into main xArr
      w.globals.seriesXvalues[realIndex] = xArrj
      w.globals.seriesYvalues[realIndex] = yArrj

      // Exit ghosts: previous datums whose keys are gone shrink to their
      // baseline edge and fade under the reflowing survivors.
      if (w.globals.previousPaths.length > 0) {
        renderBarExitGhosts({
          w,
          elSeries,
          record: this._prevRecord(realIndex),
          newKeys: this._keys(realIndex),
          isHorizontal: this.isHorizontal,
          speed: w.config.chart.animations.dynamicAnimation.speed,
        })
      }

      ret.add(elSeries)
    }

    return ret
  }

  /** @param {{ hl?: any, realIndex?: any, pathFill?: any, lineFill?: any, j?: any, i?: any, columnGroupIndex?: any, pathFrom?: any, pathTo?: any, strokeWidth?: any, elSeries?: any, x?: any, y?: any, y1?: any, y2?: any, series?: any, barHeight?: any, barWidth?: any, barXPosition?: any, barYPosition?: any, elDataLabelsWrap?: any, elGoalsMarkers?: any, elBarShadows?: any, visibleSeries?: any, type?: any, classes?: any, fadeReveal?: boolean, noLabel?: boolean }} opts */
  renderSeries({
    hl,
    realIndex,
    pathFill,
    lineFill,
    j,
    i,
    columnGroupIndex,
    pathFrom,
    pathTo,
    strokeWidth,
    elSeries,
    x, // x pos
    y, // y pos
    y1, // absolute value
    y2, // absolute value
    series,
    barHeight,
    barWidth,
    barXPosition,
    barYPosition,
    elDataLabelsWrap,
    elGoalsMarkers,
    elBarShadows,
    visibleSeries,
    type,
    classes,
    fadeReveal = false,
    noLabel, // a datum's extra paths (box halves, box lane) label nothing
  }) {
    const w = this.w
    const graphics = new Graphics(this.w, this.ctx)
    // Strata (#2): the bar body path emits through the active renderer (canvas
    // records per-bar paths). Goal-line markers / shadows stay SVG.
    const emit = seriesEmitter(this.ctx, graphics)
    let skipDrawing = false

    // Corner-flip morph target, set by the getPreviousPath call that built the
    // pathFrom we were just handed. Consume it so it can never leak into the
    // next bar.
    const pathToInterp = this._pathToInterp
    this._pathToInterp = null

    // Set up event delegation once per series group instead of per-element listeners
    if (!elSeries._bindingsDelegated) {
      elSeries._bindingsDelegated = true
      graphics.setupEventDelegation(elSeries, `.apexcharts-${type}-area`)
    }

    if (!lineFill) {
      // if user provided a function in colors, we need to eval here
      // Note: the position of this function logic (ex. stroke: { colors: ["",function(){}] }) i.e array index 1 depicts the realIndex/seriesIndex.
      /**
       * @param {number} i
       */
      function fetchColor(i) {
        const exp = w.config.stroke.colors
        let c
        if (Array.isArray(exp) && exp.length > 0) {
          c = exp[i]
          if (!c) c = ''
          if (typeof c === 'function') {
            return c({
              value: w.seriesData.series[i][j],
              dataPointIndex: j,
              w,
            })
          }
        }
        return c
      }

      const checkAvailableColor =
        typeof w.globals.stroke.colors[realIndex] === 'function'
          ? fetchColor(realIndex)
          : w.globals.stroke.colors[realIndex]

      /* fix apexcharts#341 */
      lineFill = this.barOptions.distributed
        ? w.globals.stroke.colors[j]
        : checkAvailableColor
    }

    // Per-bar stagger delay. The base step is auto-scaled so total stagger
    // (across all bars in a row/column) caps at ~half the animation speed -
    // a 5-bar chart and a 50-bar chart finish in similar wall-clock time.
    // For stacked bars: bottom layers (lower `i`) animate first, top layers
    // cascade on a smaller offset so each stack visibly "builds up".
    //
    // Note: animatePathsGradually() multiplies the passed `animationDelay` by
    // `animateGradually.delay` (the "delayFactor"). To express the stagger in
    // real milliseconds we divide by that factor here so the multiplication
    // cancels - otherwise a 40ms intended delay would become 40x150=6000ms.
    //
    // Computed BEFORE the data labels are drawn because the label transition
    // rides on the same clock: each label group is stamped with this bar's
    // delay (data:dlDelay) so a staggered bar's label waits for its bar
    // instead of landing hundreds of ms early.
    const animCfg = w.config.chart.animations
    const gradCfg = animCfg.animateGradually
    // Layout-shifting updates (points entered/exited OR a reorder / bar-chart
    // race) run every survivor on one shared clock: staggered starts read as
    // incoherent churn when bars are also sliding to new slots, and would leave
    // the bars out of sync with the axis/data labels, which move together on a
    // single clock. Pure value updates (no slot change) keep the stagger.
    const staggerEnabled =
      gradCfg &&
      gradCfg.enabled !== false &&
      !(w.globals.dataChanged && this.isLayoutShift(realIndex))
    let delay = 0
    let delayMs = 0
    if (staggerEnabled) {
      const totalBars = w.globals.dataPoints || 1
      const configStep = gradCfg.delay || 0
      const baseDelayMs = Math.min(
        configStep,
        (animCfg.speed * 0.5) / Math.max(1, totalBars),
      )
      delayMs = computeStagger({
        style: 'sequential',
        index: j,
        baseDelay: baseDelayMs,
      })
      // The per-layer cascade is an initial-mount effect only. Every layer of a
      // stack is drawn edge-to-edge against its neighbours, so on an update the
      // whole stack has to move on ONE clock: give layer i+1 a later start than
      // layer i and the seam between them tears open (the lower segment has
      // already shrunk while the one above it has not begun to slide down), so
      // the stack visibly comes apart mid-flight and only closes at the end.
      // On mount every layer rises from the same baseline, so the cascade reads
      // as the stack building up instead.
      if (w.config.chart.stacked && !w.globals.dataChanged) {
        delayMs += i * baseDelayMs * 0.5
      }
      // Convert ms -> delayFactor units so animatePathsGradually's
      // `delay * delayFactor` reproduces our intended ms delay.
      const delayFactor = configStep || 1
      delay = delayMs / delayFactor
    }

    const barDataLabels = new BarDataLabels(this)
    const dataLabelsObj = /** @type {any} */ (
      barDataLabels.handleBarDataLabels({
        x,
        y,
        y1,
        y2,
        i,
        j,
        series,
        realIndex,
        columnGroupIndex,
        barHeight,
        barWidth,
        barXPosition,
        barYPosition,
        visibleSeries,
        hl: hl?.label,
        noLabel,
      })
    )

    // Hand each label its bar's stagger so the two move on one clock; the
    // label transition (DataLabelTransition) holds the label at its previous
    // spot for this long before riding. Only updates ride, so only stamp when
    // this render staggers at all.
    if (delayMs > 0) {
      const dlAnimCfg = w.config.dataLabels
      if (dlAnimCfg.animate?.enabled || dlAnimCfg.countUp?.enabled) {
        const stampDelay = String(Math.round(delayMs))
        dataLabelsObj.dataLabels?.node?.setAttribute('data:dlDelay', stampDelay)
        dataLabelsObj.totalDataLabels?.node?.setAttribute(
          'data:dlDelay',
          stampDelay,
        )
      }
    }

    // Drawn only to slide out of view (see _wasOnScreen): removed once the
    // update has landed, so nothing is left lying off-screen.
    // Culled on the bar's own centre: the label x carries dataLabels.offsetX,
    // which dropped the first or last columns even with labels off.
    let leaving = false
    if (!w.globals.isBarHorizontal) {
      const cx =
        barXPosition === undefined
          ? dataLabelsObj.dataLabelsPos.dataLabelsX
          : barXPosition + barWidth / 2
      const pad = Math.max(barWidth, w.globals.barPadForNumericAxis)
      if (cx + pad < 0 || cx - pad > w.layout.gridWidth) {
        if (this._wasOnScreen(realIndex, j)) leaving = true
        else skipDrawing = true
      }
    }

    const datum = /** @type {any} */ (w.config.series[realIndex]).data[j]
    if (datum && datum.strokeColor) lineFill = datum.strokeColor

    const fill = pathFill

    // A collapsing series reads as null (its values were zeroed by the legend
    // click), but its marks are mid-exit and still hold the slot they had
    // before the click. Leave them painted so the layer shrinks away instead of
    // blinking out and leaving a hole in the stack, see
    // Series.addCollapsedClassToSeries.
    if (
      this.isNullValue &&
      w.globals.collapsingSeriesIndices.indexOf(realIndex) === -1
    ) {
      pathFill = 'none'
    }

    // (The per-bar stagger `delay` is computed above, before the data labels
    // are drawn, so the label transition can be stamped with the same clock.)

    if (!skipDrawing) {
      // Cross-type morph (e.g. pie → bar) uses its own dedicated speed so the
      // transition reads as a distinct step rather than blending into the
      // default dataChange tempo. No-op when the morph feature isn't loaded.
      const morphActive = this.ctx.morphTypeChange?.isActive() === true
      const dataChangeSpeed = morphActive
        ? this.ctx.morphTypeChange.getSpeed()
        : w.config.chart.animations.dynamicAnimation.speed

      // Piece-in morph, objects -> mark: this mark holds hidden while the
      // flying pieces tile it and is revealed the instant its mosaic
      // completes, so it must sit at its final geometry from the first
      // frame. Its own enter tween (staggered per bar, a full
      // animations.speed long) can outlast the piece flight, and a revealed
      // bar still mid-tween replays its animation as a visible bounce.
      const pieceClaimed =
        morphActive && this.ctx.morphTypeChange.claimsTargetMark(realIndex, j)
      if (pieceClaimed) {
        pathFrom = pathTo
        delay = 0
      }

      const renderedPath = /** @type {any} */ (
        emit.renderPaths({
          i,
          j,
          realIndex,
          pathFrom,
          pathTo,
          stroke: lineFill,
          strokeWidth,
          strokeLinecap: w.config.stroke.lineCap,
          fill: pathFill,
          pathToInterp,
          animationDelay: delay,
          initialSpeed: w.config.chart.animations.speed,
          dataChangeSpeed,
          // `classes` is optional: boxPlot, violin and candlestick call
          // renderSeries without it, and interpolating it unguarded stamped a
          // literal "undefined" into every one of their marks' class lists.
          className: `apexcharts-${type}-area${classes ? ` ${classes}` : ''}`,
          chartType: type,
          bindEventsOnPaths: false,
          fadeReveal,
        })
      )

      renderedPath.attr('clip-path', `url(#gridRectBarMask${w.globals.cuid})`)
      if (leaving) renderedPath.node.classList.add('apexcharts-leaving')

      // This stage's funnel shadow, on the stage's clock (see draw).
      const sh = this._shadow
      if (sh) {
        this._shadow = null
        new Animations(w, this.ctx).animatePathsGradually({
          el: sh[0],
          fill: 'none',
          pathFrom: sh[1],
          pathTo: sh[0].attr('d'),
          speed: dataChangeSpeed,
          delay,
        })
      }

      // Cross-type morph, objects -> mark: the piece layer flies the outgoing
      // dots here and tiles this mark with them, so the mark holds hidden
      // until its mosaic is complete and is revealed the moment the seams
      // close. The engine reveals it (and sweeps the attribute on cleanup, so
      // it can never stay hidden past the transition). No-op without the
      // morph feature.
      if (pieceClaimed) {
        renderedPath.node.setAttribute('opacity', '0')
        renderedPath.node.setAttribute('data-piece-hidden', '1')
      }

      const forecast = w.config.forecastDataPoints
      if (forecast.count > 0) {
        if (j >= w.globals.dataPoints - forecast.count) {
          renderedPath.node.setAttribute('stroke-dasharray', forecast.dashArray)
          renderedPath.node.setAttribute('stroke-width', forecast.strokeWidth)
          renderedPath.node.setAttribute('fill-opacity', forecast.fillOpacity)
        }
      }

      if (typeof y1 !== 'undefined' && typeof y2 !== 'undefined') {
        renderedPath.attr('data-range-y1', y1)
        renderedPath.attr('data-range-y2', y2)
      }

      const filters = new Filters(this.w)
      filters.setSelectionFilter(renderedPath, realIndex, j)
      elSeries.add(renderedPath)

      renderedPath.attr({
        cy: dataLabelsObj.dataLabelsPos.bcy,
        cx: dataLabelsObj.dataLabelsPos.bcx,
        j,
        val: w.seriesData.series[realIndex][j],
        barHeight,
        barWidth,
        // Datum identity for the next update's keyed join (see
        // LengthTransition): survivors match by key, not array position.
        'data:pathKey': this._keys(realIndex)[j],
      })

      // Highlight filter: fade this whole and draw its part above it (below
      // the labels, which are appended next).
      hl?.paint(renderedPath, {
        delay,
        delayMs,
        speed: dataChangeSpeed,
        fill,
        elSeries,
        elBarShadows,
        labels: dataLabelsObj.dataLabels,
        pathFrom,
        pathTo,
      })

      // Strata (#2): canvas paints the bar/candle to a bitmap, so there is no
      // path node for the tooltip positioner to read cx/cy/barWidth off. Cache
      // the same values here (keyed by realIndex + j); the tooltip and the
      // keyboard read this when the DOM node is absent. `type` is what the
      // node's class would say (`apexcharts-${type}-area`), the range ends
      // what its data-range attributes would, and `bounds` the extent painted
      // for the datum, in plot px: a box plot paints two paths per datum and
      // a violin adds its box lane to its body, so it grows over each one.
      if (emit.kind === 'canvas') {
        if (!w.globals.barCanvasCoords) w.globals.barCanvasCoords = {}
        if (!w.globals.barCanvasCoords[realIndex]) {
          w.globals.barCanvasCoords[realIndex] = {}
        }
        const prev = w.globals.barCanvasCoords[realIndex][j]
        let bounds = prev?.bounds || null
        const box = renderedPath.bbox()
        if (box.width > 0 || box.height > 0) {
          bounds = {
            left: Math.min(bounds ? bounds.left : Infinity, box.x),
            top: Math.min(bounds ? bounds.top : Infinity, box.y),
            right: Math.max(
              bounds ? bounds.right : -Infinity,
              box.x + box.width,
            ),
            bottom: Math.max(
              bounds ? bounds.bottom : -Infinity,
              box.y + box.height,
            ),
          }
        }
        w.globals.barCanvasCoords[realIndex][j] = {
          cx: dataLabelsObj.dataLabelsPos.bcx,
          cy: dataLabelsObj.dataLabelsPos.bcy,
          barWidth,
          type,
          ...(typeof y1 !== 'undefined' &&
            typeof y2 !== 'undefined' && { rangeY1: y1, rangeY2: y2 }),
          bounds,
        }
      }

      if (dataLabelsObj.dataLabels !== null) {
        elDataLabelsWrap.add(dataLabelsObj.dataLabels)
      }

      if (dataLabelsObj.totalDataLabels) {
        elDataLabelsWrap.add(dataLabelsObj.totalDataLabels)
      }

      elSeries.add(elDataLabelsWrap)

      if (elGoalsMarkers) {
        elSeries.add(elGoalsMarkers)
      }

      if (elBarShadows) {
        elSeries.add(elBarShadows)
      }
    }

    return elSeries
  }

  /** @param {{indexes: any, barHeight: any, strokeWidth: any, zeroW: any, x: any, y: any, yDivision: any, elSeries: any}} opts */
  drawBarPaths({
    indexes,
    barHeight,
    strokeWidth,
    zeroW,
    x,
    y,
    yDivision,
    elSeries,
  }) {
    const w = this.w

    const i = indexes.i
    const j = indexes.j
    let barYPosition

    // A horizontal bar gives every row a band of the height, a date or number
    // x included, as the stacked form always has. Placing those by value put
    // the end rows half outside the plot (there is no vertical counterpart of
    // barPadForNumericAxis) and off the axis labels, which are drawn one per
    // band.
    if (w.config.plotOptions.bar.hideZeroBarsWhenGrouped) {
      const { nonZeroColumns, zeroEncounters } =
        this.barHelpers.getZeroValueEncounters({
          i: indexes.realIndex,
          j,
        })

      if (nonZeroColumns > 0) {
        barHeight = (this.seriesLen * barHeight) / nonZeroColumns
      }
      barYPosition = y + barHeight * this.visibleI
      barYPosition -= barHeight * zeroEncounters
    } else {
      barYPosition = y + barHeight * this.visibleI
    }

    const useTrapezoid =
      this.isFunnel && w.config.plotOptions.funnel.shape === 'trapezoid'
    const pyramidSeg =
      this.isPyramid && this.pyramidLayout ? this.pyramidLayout[j] : null
    const usePyramid = !!pyramidSeg

    if (pyramidSeg) {
      // Pyramid stages own their own y / barHeight (cumulative-share based);
      // ignore the equal-height layout that drawBarPaths computed above.
      barYPosition = pyramidSeg.y
      barHeight = pyramidSeg.height
    } else if (this.isFunnel && !useTrapezoid) {
      const _zeroW = zeroW ?? 0
      zeroW =
        _zeroW -
        /** @type {number} */ (
          /** @type {any} */ (
            this.barHelpers.getXForValue(
              /** @type {any} */ (this.series)[i][j],
              _zeroW,
            )
          ) - _zeroW
        ) /
          2
    }

    x = this.barHelpers.getXForValue(
      /** @type {any} */ (this.series)[i][j],
      zeroW ?? 0,
    )

    let paths
    if (pyramidSeg) {
      paths = /** @type {any} */ (
        this.barHelpers.getPyramidPaths({
          barYPosition,
          barHeight,
          topHalf: pyramidSeg.topHalf,
          bottomHalf: pyramidSeg.bottomHalf,
          realIndex: indexes.realIndex,
          j,
          strokeWidth,
          w,
        })
      )
    } else if (useTrapezoid) {
      paths = /** @type {any} */ (
        this.barHelpers.getFunnelTrapezoidPaths({
          barYPosition,
          barHeight,
          series: /** @type {any} */ (this.series),
          i,
          j,
          realIndex: indexes.realIndex,
          strokeWidth,
          w,
        })
      )
    } else {
      paths = /** @type {any} */ (
        this.barHelpers.getBarpaths({
          barYPosition,
          barHeight,
          x1: zeroW,
          x2: x,
          strokeWidth,
          isReversed: this.isReversed,
          series: this.series,
          realIndex: indexes.realIndex,
          i,
          j,
          w,
        })
      )
    }

    if (useTrapezoid || usePyramid) {
      // These shapes own their own left/right edges; expose them to downstream
      // code (goal lines, dataLabel positioning) so it uses the actual
      // segment geometry instead of the bar-style x1/x derived above.
      zeroW = paths.x1
      x = paths.x
    }

    if (!usePyramid) {
      y = y + yDivision
    }

    if (usePyramid) {
      // Pyramid stages have variable heights, so the standard equal-step
      // `y += yDivision` advance doesn't apply. Point `y` at the current
      // segment's top so `w.globals.seriesYvalues` — pushed below as
      // `yArrj.push(y)` and read by tooltip/hover code — reflects each
      // segment's actual position instead of the leftover initialPositions
      // seed.
      y = barYPosition
    }

    this.barHelpers.barBackground({
      j,
      i,
      y1: barYPosition - barHeight * this.visibleI,
      y2: barHeight * this.seriesLen,
      elSeries,
    })

    return {
      pathTo: paths.pathTo,
      pathFrom: paths.pathFrom,
      x1: zeroW,
      x,
      y,
      goalX: this.barHelpers.getGoalValues(
        'x',
        zeroW,
        /** @type {any} */ (null),
        indexes.realIndex,
        j,
        0,
      ),
      barYPosition,
      barHeight,
    }
  }

  /** @param {{indexes: any, x: any, y: any, xDivision: any, barWidth: any, zeroH: any, strokeWidth: any, elSeries: any}} opts */
  drawColumnPaths({
    indexes,
    x,
    y,
    xDivision,
    barWidth,
    zeroH,
    strokeWidth,
    elSeries,
  }) {
    const w = this.w

    const realIndex = indexes.realIndex
    const translationsIndex = indexes.translationsIndex
    const i = indexes.i
    const j = indexes.j
    const bc = indexes.bc
    let barXPosition

    if (w.axisFlags.isXNumeric) {
      const xForNumericX = this.getBarXForNumericXAxis({
        x,
        j,
        realIndex,
        barWidth,
      })
      x = xForNumericX.x
      barXPosition = xForNumericX.barXPosition
    } else {
      if (w.config.plotOptions.bar.hideZeroBarsWhenGrouped) {
        const { nonZeroColumns, zeroEncounters } =
          this.barHelpers.getZeroValueEncounters({ i: realIndex, j })

        if (nonZeroColumns > 0) {
          barWidth = (this.seriesLen * barWidth) / nonZeroColumns
        }
        barXPosition = x + barWidth * this.visibleI
        barXPosition -= barWidth * zeroEncounters
      } else {
        barXPosition = x + barWidth * this.visibleI
      }
    }

    y = this.barHelpers.getYForValue(
      /** @type {any} */ (this.series)[i][j],
      zeroH,
      translationsIndex,
    )

    const paths = /** @type {any} */ (
      this.barHelpers.getColumnPaths({
        barXPosition,
        barWidth,
        y1: zeroH,
        y2: y,
        strokeWidth,
        isReversed: this.isReversed,
        series: this.series,
        realIndex: realIndex,
        i,
        j,
        w,
      })
    )

    if (!w.axisFlags.isXNumeric) {
      x = x + xDivision
    }

    this.barHelpers.barBackground({
      bc,
      j,
      i,
      x1: barXPosition - strokeWidth / 2 - barWidth * this.visibleI,
      x2: barWidth * this.seriesLen + strokeWidth / 2,
      elSeries,
    })

    return {
      pathTo: paths.pathTo,
      pathFrom: paths.pathFrom,
      x,
      y,
      goalY: this.barHelpers.getGoalValues(
        'y',
        /** @type {any} */ (null),
        zeroH,
        realIndex,
        j,
        translationsIndex,
      ),
      barXPosition,
      barWidth,
    }
  }

  /** @param {{x: any, barWidth: any, realIndex: any, j: any}} opts */
  getBarXForNumericXAxis({ x, barWidth, realIndex, j }) {
    const w = this.w
    // Overlaid histogram bins and grouped rangeBar rows put every series in
    // ONE slot, so the slot holds one bar and no series steps across it.
    const overlay = isHistogramOverlay(w) || !!this.isVerticalGroupedRangeBar
    let sxI = realIndex
    if (!w.seriesData.seriesX[realIndex].length) {
      sxI = w.globals.maxValsInArrayIndex
    }
    if (Utils.isNumber(w.seriesData.seriesX[sxI][j])) {
      // Source of truth for the numeric x mapping: the group's center lands at
      // (x - minX) / xRatio px from the plot origin (see AxisMapping). The brush
      // / selection read-back uses the same helper so drawn bars and reported
      // ranges cannot drift apart.
      x =
        AxisMapping.dataXToPx(w, w.seriesData.seriesX[sxI][j]) -
        (barWidth * (overlay ? 1 : this.seriesLen)) / 2
    }

    // Overlaid histogram series all sit on the bin, rather than stepping across
    // it one series-width at a time. `barWidth` is already the whole bin, so
    // centring on seriesLen bars or stepping would march each series clear of
    // the last.
    return {
      barXPosition: x + (overlay ? 0 : barWidth * this.visibleI),
      x,
    }
  }

  /**
   * Whether datum j of this series was drawn in the previous render and this
   * render morphs from it (an animated, keyed data change).
   *
   * Off-screen marks are not drawn, for speed. But a mark that WAS on screen
   * before an animated update has to be drawn this once, so it can morph to
   * its new off-screen place and slide out under the clip: on a zoom-in the
   * bars or candles leaving the view used to vanish on frame 0 while the rest
   * were still moving. The extra marks are bounded by what was visible
   * before, and large datasets skip the morph for the bulk fade anyway.
   * @param {number} realIndex
   * @param {number} j
   * @returns {boolean}
   */
  _wasOnScreen(realIndex, j) {
    if (!lengthTransitionEnabled(this.w)) return false
    const keyed = this._prevKeyedPaths(realIndex)
    return !!keyed && keyed.has(this._keys(realIndex)[j])
  }

  /**
   * This render's datum keys for a series (see seriesKeys), as stamped on
   * each bar and looked up in the previous render's.
   * @param {number} realIndex
   * @returns {string[]}
   */
  _keys(realIndex) {
    const c = (/** @type {any} */ (this)._keyCache ||= {})
    return (c[realIndex] ||= seriesKeys(this.w, realIndex))
  }

  /**
   * The captured previous-render record for a series (last match wins, same
   * as the historical scan order).
   *
   * @param {number} realIndex
   * @returns {any | null}
   */
  _prevRecord(realIndex) {
    const list = prevRecords(this.w, realIndex)
    for (let k = list.length - 1; k >= 0; k--) {
      if (list[k].paths && list[k].paths.length > 0) return list[k]
    }
    return null
  }

  /**
   * Whether this render uses a bar's `pathFrom` at all (Graphics.revealPlan,
   * the predicate renderPaths itself runs); when it does not, the
   * previous-path lookups and corner padding built for it are skipped. A
   * chart drawing highlight parts (now or a frame ago) keeps them: its parts
   * start from the whole's pathFrom on their own rule. Canvas paints the
   * final frame. `_fadeReveal` is the candles' per-series fade.
   * @returns {boolean}
   */
  _pathFromUsed() {
    const w = this.w
    const hd = w.highlightData
    const parts = /** @type {any} */ (w.globals).prevHighlightParts
    if (hd && (hd.active || parts?.size)) return true
    const r = this.ctx?.renderer
    if (r && r.kind && r.kind !== 'svg') return false
    const p = new Graphics(w, this.ctx).revealPlan(
      '',
      /** @type {any} */ (this)._fadeReveal,
    )
    return p.animate && !p.fade
  }

  /**
   * Previous paths of a series re-keyed by datum key (stamped as
   * `data:pathKey` on each bar path and captured by Series.getPreviousPaths).
   * Returns null when the previous render carries no keys (so the caller
   * falls back to positional matching).
   *
   * @param {number} realIndex
   * @returns {Map<string, {d: string}> | null}
   */
  _prevKeyedPaths(realIndex) {
    if (!this._prevKeyed) this._prevKeyed = {}
    if (this._prevKeyed[realIndex] !== undefined) {
      return this._prevKeyed[realIndex]
    }
    const record = this._prevRecord(realIndex)
    /** @type {Map<string, any> | null} */
    let map = null
    if (record && record.paths.every((/** @type {any} */ p) => p.key != null)) {
      const keyed = new Map()
      record.paths.forEach((/** @type {any} */ p) => {
        keyed.set(p.key, p)
      })
      map = keyed
    }
    this._prevKeyed[realIndex] = map
    return map
  }

  /**
   * Whether this series' update changes its datum layout (points entered,
   * exited, or changed identity). Layout-changing updates run all survivors
   * on one shared clock (no per-bar stagger) so the reflow reads as a single
   * coordinated motion; pure value updates keep the stagger.
   *
   * @param {number} realIndex
   * @returns {boolean}
   */
  isLengthTransition(realIndex) {
    if (!this._ltCache) this._ltCache = {}
    if (this._ltCache[realIndex] !== undefined) return this._ltCache[realIndex]

    const w = this.w
    let result = false
    if (lengthTransitionEnabled(w) && w.globals.previousPaths.length > 0) {
      const record = this._prevRecord(realIndex)
      const dataLen = w.seriesData.series[realIndex]?.length ?? 0
      const keyed = record && this._prevKeyedPaths(realIndex)
      if (!record) {
        result = dataLen > 0 // a brand-new series entering
      } else if (keyed) {
        // Off-screen bars are not drawn, so a zoomed series has fewer paths
        // than points and comparing counts called every value update a
        // layout change. The datum count comes from the previous frame; a
        // drawn datum whose key is gone has left.
        const now = new Set(this._keys(realIndex))
        result =
          (w.globals.prevStreamFrame?.seriesY?.[realIndex]?.length ??
            dataLen) !== dataLen ||
          [...keyed.keys()].some((k) => !now.has(k))
      } else {
        result = record.paths.length !== dataLen
      }
    }
    this._ltCache[realIndex] = result
    return result
  }

  /**
   * Whether this update moves survivors to new slots: a length change
   * (enter/exit, via isLengthTransition) OR a pure reorder (a "bar chart race"
   * swap, same datum set in a new order). Used to drop the per-bar stagger so
   * all bars slide on one shared clock, staying locked to the axis/data labels.
   * Broader than isLengthTransition, which is deliberately enter/exit-only
   * (exit ghosts / baseline enters must not fire on a plain reorder).
   * @param {number} realIndex
   */
  isLayoutShift(realIndex) {
    if (this.isLengthTransition(realIndex)) return true
    if (!this._layoutShiftCache) this._layoutShiftCache = {}
    if (this._layoutShiftCache[realIndex] !== undefined) {
      return this._layoutShiftCache[realIndex]
    }
    // join.changed is true when the datum set changed OR any survivor moved
    // index; allowReorder keeps the join alive for a pure reorder.
    const sj = seriesJoin(this.w, realIndex, true, true)
    const result = !!(sj && sj.join.changed)
    this._layoutShiftCache[realIndex] = result
    return result
  }

  /**
   * Resolve `pathFrom` for a bar on data update, joining old and new datums
   * by KEY (category label / x value) so survivors keep their identity across
   * inserts, prepends, and removals. Three outcomes:
   *
   *  - survivor with stable shape → the previous `d` (smooth reflow morph);
   *  - survivor whose command count changed (corner state flipped, e.g. bar
   *    became new top-of-stack) → `pathTo` (pathFrom === pathTo, a snap);
   *  - genuinely new datum (key absent from the previous render, or the whole
   *    series is new) → null, telling the path builder to use its
   *    grow-from-baseline enter path.
   *
   * Falls back to positional (index j) matching when the previous render
   * carries no datum keys.
   *
   * @param {number} realIndex - stable series index from `data:realIndex`
   * @param {number} j - data-point index within the series
   * @param {string} pathTo - the freshly-built path for this bar (post-roundPathCorners)
   * @param {string} [squarePathTo] - the same bar before roundPathCorners, i.e.
   *   its new slot with square corners. Supplied by the stacked builders so a
   *   bar gaining a corner can travel square and round only on arrival.
   * @returns {string | null}
   **/
  getPreviousPath(realIndex, j, pathTo, squarePathTo) {
    const w = this.w
    // Side channel for the corner-flip case below; renderSeries consumes and
    // clears it on the very next call, so it can never go stale.
    this._pathToInterp = null
    // Nothing reads pathFrom this render (bulk fade, no animation, canvas).
    if (!this._pathFromUsed()) return pathTo
    const record = this._prevRecord(realIndex)
    if (!record) {
      // The series itself is new: enter from the baseline when this render is
      // an animated length transition; otherwise keep the historical snap.
      return lengthTransitionEnabled(w) ? null : pathTo
    }

    let oldD = null
    let isNewDatum = false
    const keyed = this._prevKeyedPaths(realIndex)
    if (keyed) {
      const prev = keyed.get(this._keys(realIndex)[j])
      if (prev) {
        oldD = prev.d
      } else {
        isNewDatum = true
      }
    } else if (typeof record.paths[j] !== 'undefined') {
      oldD = record.paths[j].d
    } else {
      isNewDatum = true
    }

    if (oldD) return this.cornerMorph(oldD, pathTo, squarePathTo)
    if (isNewDatum && lengthTransitionEnabled(w)) {
      return null
    }
    return pathTo
  }

  /**
   * Where a bar morphing from `oldD` to `pathTo` starts, when the two may
   * differ in corner state (see the note inside). When the tween has to aim
   * at a padded twin of the target, the twin is left in _pathToInterp, which
   * the caller has cleared; a pair that cannot be reconciled snaps to
   * `pathTo`. The highlight filter's stacked parts hand their corners over by
   * the same rule.
   *
   * @param {string} oldD
   * @param {string} pathTo
   * @param {string} [squarePathTo]
   * @returns {string}
   */
  cornerMorph(oldD, pathTo, squarePathTo) {
    const fromCount = Bar.pathCommandCount(oldD)
    const toCount = Bar.pathCommandCount(pathTo)
    if (fromCount === toCount) {
      return oldD
    }

    // A corner state flipped without the datum changing. On a stacked chart
    // that happens constantly: collapse a series and whichever layer inherits
    // the top (or bottom) of the stack gains rounded corners, while the layer
    // that left loses them on its way to zero. A rounded rect and a plain one
    // do not have the same command count, and the morph engine can only
    // reconcile that by parking phantom commands on the cursor, which is
    // what drew the mangled, self-intersecting shapes: the leaving bar's
    // control points crossed over each other and it shrank sideways instead
    // of down.
    //
    // The fix is to stop asking the morph engine to bridge the mismatch and
    // hand it two paths of the same shape instead. `roundPathCorners` decides
    // which corners to round from the path's STRUCTURE, not from the radius,
    // so rounding by ZERO returns a path that is geometrically identical to
    // its input but carries the extra commands. That gives a padded twin of
    // whichever side is short, sitting exactly where its original sits.
    //
    // It also animates the corner itself for free. Padding the square side by
    // zero and morphing it against the genuinely rounded side means the
    // radius grows in (or straightens out) across the tween, instead of
    // popping on the first or last frame.
    const graphics = new Graphics(this.w)

    // A rounded corner is only ever correct on the OUTER edge of a stack.
    // While a corner is being handed between two layers, the edge it sits on
    // is an INTERIOR seam, and a corner there cuts two notches that show the
    // neighbour through them, a rounded corner in the middle of a stack.
    // That is the odd look; it is not a morphing artifact.
    //
    // So the rule is about which layer owns the outer edge for the WHOLE
    // tween. A layer arriving from (or leaving to) zero extent owns it
    // throughout and keeps its corner, which simply grows or tucks in with
    // its own height. A layer that keeps real extent on both sides of the
    // update is handing the edge over, and must show no corner while it does.
    // Which side of the update carries the "still has real extent" test
    // differs by direction, because it is always the OTHER end of the tween
    // that says whether this layer is the one arriving at / vacating the
    // edge (it owns it throughout, keeps its corner) or the one handing it
    // over (its edge goes interior, so the corner must not be drawn).
    //   gaining  → was it already there before?  (old extent)
    //   losing   → is it still there after?      (new extent)
    // Below a pixel there is no corner to see anyway.
    const extentOf = (/** @type {string} */ d) => {
      const box = Bar.pathBox(d)
      return box
        ? Math.min(box.maxX - box.minX, box.maxY - box.minY)
        : 0
    }
    const handingOver =
      fromCount < toCount ? extentOf(oldD) > 1 : extentOf(pathTo) > 1

    if (fromCount < toCount) {
      // Gaining a corner. Pad the old rect so the counts match either way.
      const padded = graphics.roundPathCorners(oldD, 0)
      if (Bar.pathCommandCount(padded) === toCount) {
        if (handingOver && squarePathTo) {
          // Inheriting the edge from a departing neighbour: travel square and
          // round only on arrival, once that neighbour is gone. The landing
          // is the final _plotSnap, so the corner appears with the bar
          // already in place.
          const squareTarget = graphics.roundPathCorners(squarePathTo, 0)
          if (Bar.pathCommandCount(squareTarget) === toCount) {
            this._pathToInterp = squareTarget
          }
        }
        return padded
      }
    } else {
      // Losing a corner. The target cannot be padded in place, so aim the
      // tween at a padded twin of it and land on the clean path at the end;
      // the twin is the same geometry, so that final swap is invisible.
      const padded = graphics.roundPathCorners(pathTo, 0)
      if (Bar.pathCommandCount(padded) === fromCount) {
        this._pathToInterp = padded
        if (handingOver) {
          // Handing the edge to a neighbour that is arriving underneath: its
          // edge is interior from frame 0, so the corner has to go now rather
          // than shrink across the tween. Start from its own box, square.
          const square = Bar.squareLike(oldD)
          const squareStart = square
            ? graphics.roundPathCorners(square, 0)
            : null
          if (squareStart && Bar.pathCommandCount(squareStart) === fromCount) {
            return squareStart
          }
        }
        return oldD
      }
    }
    return pathTo
  }

  /**
   * The axis-aligned box a bar path occupies, and the point it starts from.
   *
   * @param {string} d
   * @returns {{minX: number, maxX: number, minY: number, maxY: number, start: [number, number], vertical: boolean} | null}
   */
  static pathBox(d) {
    if (!d) return null
    /** @type {[number, number][]} */
    const pts = []
    const re = /([MLC])([^MLCZz]*)/g
    let m
    while ((m = re.exec(d)) !== null) {
      const nums = m[2].trim().split(/[\s,]+/).map(Number)
      if (nums.length < 2 || nums.some(isNaN)) continue
      // Only the command's END point matters for the box; a C's control points
      // sit on the two legs it joins and never leave the rect.
      pts.push([nums[nums.length - 2], nums[nums.length - 1]])
    }
    if (pts.length < 3) return null

    const xs = pts.map((p) => p[0])
    const ys = pts.map((p) => p[1])
    return {
      minX: Math.min(...xs),
      maxX: Math.max(...xs),
      minY: Math.min(...ys),
      maxY: Math.max(...ys),
      start: pts[0],
      // Column bars run their first leg down a vertical edge, horizontal bars
      // run it along a horizontal one. Rounding moves the start point ALONG
      // that leg, so the axis it does not move on is the one it shares.
      vertical: Math.abs(pts[1][0] - pts[0][0]) < Math.abs(pts[1][1] - pts[0][1]),
    }
  }

  /**
   * Rebuild a bar path as the plain rectangle it was rounded from, same box,
   * same corner order, no radius.
   *
   * The corner the path starts at is the one nearest its start point, because
   * rounding only ever slides that point a radius along the first leg. Knowing
   * that corner and the winding is enough to re-emit the rect exactly as the
   * builders in common/bar/Helpers do, so the result pairs command-for-command
   * with anything built from them.
   *
   * @param {string} d
   * @returns {string | null}
   */
  static squareLike(d) {
    const box = Bar.pathBox(d)
    if (!box) return null
    const { minX, maxX, minY, maxY, start, vertical } = box
    const near = (/** @type {number} */ v, /** @type {number} */ a, /** @type {number} */ b) =>
      Math.abs(v - a) <= Math.abs(v - b) ? [a, b] : [b, a]

    let x1, x2, y1, y2
    if (vertical) {
      // Column: the first leg is vertical, so x is exact and y slid by r.
      x1 = Math.abs(start[0] - minX) <= Math.abs(start[0] - maxX) ? minX : maxX
      x2 = x1 === minX ? maxX : minX
      ;[y1, y2] = near(start[1], minY, maxY)
    } else {
      // Horizontal bar: the first leg is horizontal, so y is exact.
      y1 = Math.abs(start[1] - minY) <= Math.abs(start[1] - maxY) ? minY : maxY
      y2 = y1 === minY ? maxY : minY
      ;[x1, x2] = near(start[0], minX, maxX)
    }

    const closing = d.trim().endsWith('Z') ? ' Z' : ' z'
    return vertical
      ? `M ${x1} ${y1} L ${x1} ${y2} L ${x2} ${y2} L ${x2} ${y1}${closing}`
      : `M ${x1} ${y1} L ${x2} ${y1} L ${x2} ${y2} L ${x1} ${y2}${closing}`
  }

  /**
   * Was this bar MIRRORED in the previous render? Stacked bars carry only
   * top-rounded geometry; a bottom radius is produced by the apexcharts-flip-y
   * (or -x, horizontal) class, so the mirror is the only record of where the
   * radius visually sat. Matched by datum key like getPreviousPath, falling
   * back to position when the previous render carries no keys.
   *
   * @param {number} realIndex
   * @param {number} j
   * @returns {boolean | null} null when there is no previous record to consult
   */
  getPreviousFlip(realIndex, j) {
    const record = this._prevRecord(realIndex)
    if (!record) return null

    const keyed = this._prevKeyedPaths(realIndex)
    const prev = keyed ? keyed.get(this._keys(realIndex)[j]) : record.paths[j]
    return prev ? !!prev.flip : null
  }

  /**
   * Count SVG path commands (M, L, C, Q, Z, etc.). Used to detect whether
   * two paths can be morphed safely: the morph needs matching command counts.
   *
   * @param {string} d
   * @returns {number}
   */
  static pathCommandCount(d) {
    if (!d) return 0
    // The command letters only. Any letter would also count the exponent of
    // a number in scientific notation: a coordinate that should be 0 can come
    // out of float arithmetic as -1.7763568394002505e-15 (the middle candle
    // of a group whose datum sits on the plot's left edge), and that one path
    // read as a corner flip and snapped instead of morphing.
    const matches = d.match(/[MmLlHhVvCcSsQqTtAaZz]/g)
    return matches ? matches.length : 0
  }
}

export default Bar
