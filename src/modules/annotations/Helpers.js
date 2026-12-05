// @ts-check
import CoreUtils from '../CoreUtils'
import Utils from '../../utils/Utils'
import { applyProgressiveReveal } from '../Animations'

export default class Helpers {
  /**
   * @param {import('./Annotations').default} annoCtx
   */
  constructor(annoCtx) {
    this.w = annoCtx.w
    this.annoCtx = annoCtx
  }

  /**
   * @param {Record<string, any>} anno
   * @param {number | null} [annoIndex]
   */
  setOrientations(anno, annoIndex = null) {
    const w = this.w

    if (anno.label.orientation === 'vertical') {
      const i = annoIndex !== null ? annoIndex : 0
      const xAnno = w.dom.baseEl.querySelector(
        `.apexcharts-xaxis-annotations .apexcharts-xaxis-annotation-label[rel='${i}']`,
      )

      if (xAnno !== null) {
        const xAnnoCoord = /** @type {SVGGraphicsElement} */ (xAnno).getBBox()
        const firstLine = xAnno.querySelector('tspan')
        const firstLineHeight = firstLine
          ? firstLine.getBBox().height
          : xAnnoCoord.height
        const multilineOffset = (xAnnoCoord.height - firstLineHeight) / 2
        const textX = String(
          parseFloat(xAnno.getAttribute('x') ?? '0') -
            (xAnnoCoord.height + firstLineHeight) / 2 +
            4,
        )
        xAnno.setAttribute('x', textX)
        xAnno.querySelectorAll('tspan[x]').forEach((line) => {
          line.setAttribute('x', textX)
        })

        const yOffset =
          anno.label.position === 'top' ? xAnnoCoord.width : -xAnnoCoord.width
        xAnno.setAttribute(
          'y',
          String(
            parseFloat(xAnno.getAttribute('y') ?? '0') +
              yOffset -
              multilineOffset,
          ),
        )

        const { x, y } = this.annoCtx.graphics.rotateAroundCenter(xAnno)
        xAnno.setAttribute('transform', `rotate(-90 ${x} ${y})`)
      }
    }
  }

  /**
   * Measure a label's background and draw it. With `deferDraw` it only
   * measures, and returns the step that draws the rect: annotationsBackground
   * measures every label before drawing any, since each rect drawn would force
   * a fresh layout for the next label's reads.
   * @param {any} annoEl
   * @param {Record<string, any>} anno
   * @param {boolean} [deferDraw]
   * @returns {any}
   */
  addBackgroundToAnno(annoEl, anno, deferDraw) {
    const w = this.w

    if (!annoEl || !anno.label.text || !String(anno.label.text).trim()) {
      return null
    }

    // We compute the difference between the bounding client rect and the BBox to
    // correctly scale the drawn rectangle when chart is in a container with a
    //  CSS zoom level != 100%.
    const gridEl = w.dom.baseEl.querySelector('.apexcharts-grid')
    if (!gridEl) return null
    const elGridRect = gridEl.getBoundingClientRect()
    const gridBBox = /** @type {SVGGraphicsElement} */ (gridEl).getBBox()
    const zoom = elGridRect.width / gridBBox.width || 1

    const coords = annoEl.getBoundingClientRect()

    let {
      left: pleft,
      right: pright,
      top: ptop,
      bottom: pbottom,
    } = anno.label.style.padding

    if (anno.label.orientation === 'vertical') {
      ;[ptop, pbottom, pleft, pright] = [pleft, pright, ptop, pbottom]
    }

    // The rect is drawn in the annotation group's LOCAL coordinates, so these
    // client-space deltas have to be measured from the grid's local (0, 0) --
    // not from the left/top edge of whatever the grid group happens to render.
    // Those are the same point only while the grid draws nothing outside its
    // own box, and it draws outside on both axis types this file serves: a
    // datetime axis whose first timescale tick is floored to the calendar
    // boundary before minX (DateTime.js ceilToBoundary), and a numeric bar
    // chart, whose gridlines run out to -barPadForNumericAxis so edge bars are
    // not clipped. bbox.x/y are in local units, hence the zoom multiply.
    const gridLeft = elGridRect.left - gridBBox.x * zoom
    const gridTop = elGridRect.top - gridBBox.y * zoom

    const x1 = (coords.left - gridLeft) / zoom - pleft
    const y1 = (coords.top - gridTop) / zoom - ptop
    const draw = () => {
      const elRect = this.annoCtx.graphics.drawRect(
        x1,
        y1,
        coords.width / zoom + pleft + pright,
        coords.height / zoom + ptop + pbottom,
        anno.label.borderRadius,
        anno.label.style.background,
        1,
        anno.label.borderWidth,
        anno.label.borderColor,
        0,
      )

      if (anno.id) {
        elRect.node.classList.add(anno.id)
      }

      return elRect
    }
    return deferDraw ? draw : draw()
  }

  annotationsBackground() {
    const w = this.w
    /** @type {Function[]} */
    const drawn = []

    /**
     * @param {Record<string, any>} anno
     * @param {number} i
     * @param {string} type
     */
    const add = (anno, i, type) => {
      // Null when the label is missing: addBackgroundToAnno returns null then.
      const annoLabel = /** @type {Element} */ (
        w.dom.baseEl.querySelector(
          `.apexcharts-${type}-annotations .apexcharts-${type}-annotation-label[rel='${i}']`,
        )
      )
      // Measured now, drawn in a second pass: see addBackgroundToAnno.
      const draw = this.addBackgroundToAnno(annoLabel, anno, true)
      if (!draw) return
      drawn.push(() => {
        const elRect = draw()
        // insertBefore, not before(): the SSR DOM has no ChildNode methods.
        const parent = /** @type {Node} */ (annoLabel.parentNode)
        parent?.insertBefore(elRect.node, annoLabel)

        // Mirror the label's progressive reveal onto the background rect so
        // it doesn't pop in before the line draw reaches the annotation x.
        const labelX = annoLabel.getAttribute('x')
        if (labelX !== null) {
          applyProgressiveReveal(elRect, parseFloat(labelX), w)
        }

        if (anno.label.mouseEnter) {
          elRect.node.addEventListener(
            'mouseenter',
            anno.label.mouseEnter.bind(this, anno),
          )
        }
        if (anno.label.mouseLeave) {
          elRect.node.addEventListener(
            'mouseleave',
            anno.label.mouseLeave.bind(this, anno),
          )
        }
        if (anno.label.click) {
          elRect.node.addEventListener(
            'click',
            anno.label.click.bind(this, anno),
          )
        }
      })
    }

    /**
     * @param {Record<string, any>} anno
     * @param {number} i
     */
    w.config.annotations.xaxis.forEach(
      (/** @type {any} */ anno, /** @type {any} */ i) => add(anno, i, 'xaxis'),
    )
    /**
     * @param {Record<string, any>} anno
     * @param {number} i
     */
    w.config.annotations.yaxis.forEach(
      (/** @type {any} */ anno, /** @type {any} */ i) => add(anno, i, 'yaxis'),
    )
    /**
     * @param {Record<string, any>} anno
     * @param {number} i
     */
    w.config.annotations.points.forEach(
      (/** @type {any} */ anno, /** @type {any} */ i) => add(anno, i, 'point'),
    )

    drawn.forEach((draw) => draw())
  }

  /**
   * Does the x position take the category branch of `getX1X2` (a label lookup)
   * rather than projecting through a numeric domain? `getX1X2` and
   * `hasXDomain` both ask this, so the two cannot drift apart.
   *
   * @returns {boolean}
   */
  usesCategoryX() {
    const w = this.w

    return (
      (w.config.xaxis.type === 'category' ||
        w.config.xaxis.convertedCatToNumeric) &&
      !this.annoCtx.invertAxis &&
      !w.axisFlags.dataFormatXNumeric &&
      !w.config.chart.sparkline.enabled
    )
  }

  /**
   * Is there a real domain for an x position to project through?
   *
   * An empty series still gets a laid-out grid and a y scale (the default 0..6,
   * or the configured `yaxis.min`/`max`), which is why a y-axis annotation is
   * always placeable. Nothing bounds the x domain though: `maxX` is left
   * undefined and `xRange` is NaN, and a category axis has no labels to index
   * into. Projecting through that is silently wrong rather than merely absent:
   * NaN sails past the clip comparisons in `getX1X2` (both `NaN > gridWidth`
   * and `NaN < 0` are false), and the category branch hands back the raw value
   * as a pixel offset, so `x: 5` draws 5px from the grid's left edge.
   *
   * Gating each annotation on this replaces the chart-wide `dataPoints` check
   * that used to sit in `drawAxesAnnotations()` (#1832), which suppressed the
   * placeable y-axis annotations along with the unplaceable x ones (#5278).
   *
   * @returns {boolean}
   */
  hasXDomain() {
    const w = this.w

    if (this.annoCtx.invertAxis) {
      // A horizontal bar reads the y scale for horizontal position. Its
      // minX/xRange are never populated (they sit at ±MAX_VALUE / Infinity even
      // with data), so they must not be consulted here.
      return (
        Utils.isNumber(w.globals.minY) && Utils.isNumber(w.globals.yRange[0])
      )
    }

    if (this.usesCategoryX()) {
      return (
        w.labelData.labels.length > 0 || w.labelData.categoryLabels.length > 0
      )
    }

    return Utils.isNumber(w.globals.minX) && Utils.isNumber(w.globals.xRange)
  }

  /**
   * @param {string} type
   * @param {Record<string, any>} anno
   */
  getY1Y2(type, anno) {
    const w = this.w
    const y = type === 'y1' ? anno.y : anno.y2
    const isPx = typeof y === 'string' && y.includes('px')
    let yP
    let clipped = false

    if (this.annoCtx.invertAxis) {
      const labels = w.config.xaxis.convertedCatToNumeric
        ? w.labelData.categoryLabels
        : w.labelData.labels
      const catIndex = labels.indexOf(y)

      // On a horizontal bar the y value names a category, so it has to resolve
      // to one. It doesn't when the chart has no data (no categories exist yet)
      // or when the value simply isn't in the list. Both used to place the
      // annotation at -barHeight instead of dropping it.
      if (!isPx && catIndex === -1) {
        return { yP: 0, clipped: true }
      }

      // The row's geometric centre, which is where Bar.js / RangeBar.js draw
      // the bar. Every category gets an equal band of the grid and the bar
      // (or the shared dumbbell row) is centred in it:
      //   (catIndex + 0.5) * (gridHeight / rowCount)
      //
      // The category <text> `y` is not that centre. XAxis.drawXaxisInversed
      // puts the baseline at `(i + 1 - 1/2.2) * colHeight + labels.offsetY`
      // so the glyphs look centred, a fraction of the band below the bar.
      // With `yaxis.labels.show: false` there is no <text> to read, and the
      // old fallback `(gridHeight / n - 1) * (i + 1) - barHeight` subtracted
      // 1 inside the band height, so the miss grew by a pixel per row (#5078).
      //
      // Range bars key a band per category label (bar/Helpers sets dataPoints
      // to labels.length). Every other horizontal bar uses dataPoints, which
      // is the same length on a normal category chart.
      const rowCount =
        w.rangeData.seriesRange.length && w.globals.isBarHorizontal
          ? w.labelData.labels.length
          : w.globals.dataPoints || labels.length
      yP =
        rowCount > 0 ? (catIndex + 0.5) * (w.layout.gridHeight / rowCount) : 0

      if (anno.seriesIndex !== undefined && w.globals.barHeight) {
        yP += this.barSlotOffset(anno.seriesIndex, w.globals.barHeight)
      }
    } else {
      // An annotation is placed against the scale of whichever series owns its
      // y axis. Two ways that lookup comes up empty, which need opposite
      // answers:
      //
      //  - The yAxisIndex is out of range (e.g. addPointAnnotation({
      //    yAxisIndex: 2 }) on a single-y-axis chart). There is no such axis, so
      //    clip. Reading seriesYAxisMap[idx][0] here would throw and take the
      //    whole render down with it.
      //  - The axis exists but nothing is plotted on it yet (`series: []`, the
      //    shape a chart renders in while its data loads). The axis is drawn and
      //    labelled from the chart-level domain, so project through that.
      if (!w.config.yaxis[anno.yAxisIndex]) {
        return { yP: 0, clipped: true }
      }
      const yAxisMap = w.globals.seriesYAxisMap[anno.yAxisIndex]
      const seriesIndex = yAxisMap?.[0] ?? null
      if (seriesIndex === null && w.seriesData.series.length) {
        return { yP: 0, clipped: true }
      }

      const yMin =
        seriesIndex === null ? w.globals.minY : w.globals.minYArr[seriesIndex]
      const yRange =
        seriesIndex === null
          ? w.globals.maxY - w.globals.minY
          : w.globals.yRange[seriesIndex]

      const yPos =
        w.config.yaxis[anno.yAxisIndex].logarithmic && seriesIndex !== null
          ? new CoreUtils(this.w).getLogVal(
              w.config.yaxis[anno.yAxisIndex].logBase,
              y,
              seriesIndex,
            ) / /** @type {any} */ (w.globals).yLogRatio[seriesIndex]
          : (y - yMin) / (yRange / w.layout.gridHeight)

      yP =
        w.layout.gridHeight - Math.min(Math.max(yPos, 0), w.layout.gridHeight)
      clipped = yPos > w.layout.gridHeight || yPos < 0

      if (anno.marker && (anno.y === undefined || anno.y === null)) {
        yP = 0
      }

      if (w.config.yaxis[anno.yAxisIndex]?.reversed) {
        yP = yPos
      }
    }

    if (isPx) {
      yP = parseFloat(/** @type {string} */ (y))
    }

    return { yP, clipped }
  }

  /**
   * @param {string} type
   * @param {Record<string, any>} anno
   */
  getX1X2(type, anno) {
    const w = this.w
    const x = type === 'x1' ? anno.x : anno.x2
    const min = this.annoCtx.invertAxis ? w.globals.minY : w.globals.minX
    const max = this.annoCtx.invertAxis ? w.globals.maxY : w.globals.maxX
    const range = this.annoCtx.invertAxis
      ? w.globals.yRange[0]
      : w.globals.xRange
    let clipped = false

    // A pixel value and a marker pinned to the grid edge are positioned without
    // consulting a domain, so they stay placeable on an empty chart. Everything
    // else has to project through one, so refuse when there isn't one to
    // project through rather than drawing at a meaningless pixel. See
    // hasXDomain().
    const isPx = typeof x === 'string' && x.includes('px')
    const isEdgeMarker = (x === undefined || x === null) && anno.marker
    if (!isPx && !isEdgeMarker && !this.hasXDomain()) {
      return { x: 0, clipped: true }
    }

    let xP = this.annoCtx.inversedReversedAxis
      ? (max - x) / (range / w.layout.gridWidth)
      : (x - min) / (range / w.layout.gridWidth)

    if (this.usesCategoryX()) {
      xP = this.getStringX(x)
    }

    if (typeof x === 'string' && x.includes('px')) {
      xP = parseFloat(x)
    }

    if ((x === undefined || x === null) && anno.marker) {
      xP = w.layout.gridWidth
    }

    if (
      anno.seriesIndex !== undefined &&
      w.globals.barWidth &&
      !this.annoCtx.invertAxis
    ) {
      xP += this.barSlotOffset(anno.seriesIndex, w.globals.barWidth)
    }

    if (typeof xP !== 'number') {
      xP = 0
      clipped = true
    }
    if (
      parseFloat(xP.toFixed(10)) > parseFloat(w.layout.gridWidth.toFixed(10))
    ) {
      xP = w.layout.gridWidth
      clipped = true
    } else if (xP < 0) {
      xP = 0
      clipped = true
    }

    return { x: xP, clipped }
  }

  /**
   * Offset from a category's centre to the bar of series `i` in it. Bars
   * share the slot only among the series actually laid out side by side:
   * a stacked chart draws them all in one column, and a hidden series (empty
   * data) or a non-bar combo series takes no slot.
   *
   * Grouped-row range bars (`plotOptions.bar.rangeBarGroupRows`) share a
   * slot too. bar/Helpers forces `seriesLen` to 1, so every series is drawn
   * on the row centre — the dumbbell / per-row-colour pattern. A point
   * annotation's `seriesIndex` is 0 when it names the first series, and
   * offsetting by that lifts the marker off the row by
   * `barHeight * (0 - (n - 1) / 2)` (#5078).
   * @param {number} i
   * @param {number} size bar width, or bar height when horizontal
   */
  barSlotOffset(i, size) {
    const w = this.w
    if (
      w.config.chart.stacked ||
      w.config.plotOptions?.bar?.rangeBarGroupRows
    ) {
      return 0
    }
    let n = 0
    let ordinal = 0
    w.seriesData.series.forEach(
      (/** @type {any[]} */ s, /** @type {number} */ si) => {
        const type = /** @type {any} */ (w.config.series[si])?.type
        if (
          s.length &&
          (!w.globals.comboCharts || type === 'bar' || type === 'column')
        ) {
          if (si < i) ordinal++
          n++
        }
      },
    )
    return size * (ordinal - (n - 1) / 2)
  }

  /**
   * @param {number} x
   */
  getStringX(x) {
    const w = this.w
    let rX = x
    // The 1-based slot of `x` in the full category list, when the axis was
    // converted to numeric and `x` names one of its categories.
    let catSlot = 0

    if (
      w.config.xaxis.convertedCatToNumeric &&
      w.labelData.categoryLabels.length
    ) {
      const strX = String(x)
      catSlot =
        w.labelData.categoryLabels.findIndex(
          (/** @type {any} */ l) => String(l) === strX,
        ) + 1
      x = catSlot
    }

    const catIndex = w.labelData.labels
      /**
       * @param {any} item
       */
      .map((/** @type {any} */ item) =>
        Array.isArray(item) ? item.join(' ') : item,
      )
      .indexOf(x)

    const xLabel = w.dom.baseEl.querySelector(
      `.apexcharts-xaxis-texts-g text:nth-child(${catIndex + 1})`,
    )

    if (xLabel) {
      rX = parseFloat(xLabel.getAttribute('x') ?? '0')
    } else if (catIndex > -1) {
      // No label node to read (xaxis.labels.show: false): place the category
      // the way XAxis lays its label out.
      rX = w.axisFlags.isXNumeric
        ? (x - w.globals.minX) / (w.globals.xRange / w.layout.gridWidth)
        : w.globals.padHorizontal +
          ((catIndex + 0.5) * w.layout.gridWidth) / w.globals.dataPoints
    } else if (catSlot > 0 && Utils.isNumber(w.globals.xRange)) {
      // The category exists but has no tick on screen. A converted axis only
      // lists the ticks of the visible window in `labels`, so after a zoom
      // the categories outside it (or between two fractional ticks after a
      // pan) are not there to look up. Project the category's slot through
      // the axis domain instead: off-window ends land outside the grid and
      // getX1X2 clamps them to its edge and marks them clipped, as it does
      // for a numeric or datetime axis. A range whose ends both lie outside a
      // window it covers then fills the plot instead of vanishing.
      rX = (catSlot - w.globals.minX) / (w.globals.xRange / w.layout.gridWidth)
    }

    return rX
  }
}
