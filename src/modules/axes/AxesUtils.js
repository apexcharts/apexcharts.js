// @ts-check
import Formatters from '../Formatters'
import Graphics from '../Graphics'
import CoreUtils from '../CoreUtils'
import DateTime from '../../utils/DateTime'

export default class AxesUtils {
  /**
   * Minimum clear space, in px, between two upright category x-axis labels.
   * Matches the default `gap` the data-label overlap pass keeps between two
   * labels (`DataLabels.avoidOverlaps`), so "touching" means the same thing
   * for every kind of label. The rotation test reserves it too, so a set of
   * labels that is kept upright is one the overlap test can draw in full.
   */
  static X_LABEL_GAP = 2

  /**
   * Thinning step for category names stacked down a side axis (heatmap rows,
   * horizontal bar categories): draw every `step`-th name so the drawn ones
   * do not overlap. A name needs `fontSize * 1.4` px per text line; when every
   * name fits the step is 1 and nothing is thinned. Callers keep the names at
   * `index % step === 0`, so the first name (the top row) always stays and the
   * kept names stay evenly spaced.
   *
   * @param {number} extent px the names share (the plot height)
   * @param {number} count number of names
   * @param {string | number} fontSize the labels' font size (`'11px'` or 11)
   * @param {number} [lines] text lines in the tallest name
   * @returns {number}
   */
  static categoryLabelStep(extent, count, fontSize, lines = 1) {
    const fs = parseInt(String(fontSize), 10) || 11
    const maxLabels = Math.max(1, Math.floor(extent / (fs * 1.4 * lines)))
    return count > maxLabels ? Math.ceil(count / maxLabels) : 1
  }

  /**
   * True when an x-axis label centred on `x` lies wholly left of the grid,
   * so XAxis does not draw it. TimeScale asks the same question so that the
   * tick it treats as the first drawn one is a tick that is drawn.
   *
   * @param {number} x label centre, in grid px
   * @param {number} width the label's measured width
   * @returns {boolean}
   */
  static isLeftOfGrid(x, width) {
    return x + width / 2 < 0
  }

  /**
   * @param {import('../../types/internal').ChartStateW} w
   */
  constructor(w, { theme = null, timeScale = null } = {}) {
    this.w = w
    /** @type {any} */
    this.theme = theme
    /** @type {any} */
    this.timeScale = timeScale
  }

  // Based on the formatter function, get the label text and position
  /**
   * @param {any[]} labels
   * @param {Array<Record<string, any>>} timescaleLabels
   * @param {number} x
   * @param {number} i
   * @param {any[]} drawnLabels
   */
  getLabel(
    labels,
    timescaleLabels,
    x,
    i,
    drawnLabels = [],
    fontSize = '12px',
    isLeafGroup = true,
  ) {
    const w = this.w
    const rawLabel = typeof labels[i] === 'undefined' ? '' : labels[i]
    let label = rawLabel

    const xlbFormatter = w.formatters.xLabelFormatter
    const customFormatter = w.config.xaxis.labels.formatter

    const xFormat = new Formatters(this.w)
    const timestamp = rawLabel

    // A datetimeBoundaries time scale already ran the formatter per tick,
    // and its text replaces this result below: skip the second call.
    const formattedByTimeScale =
      timescaleLabels.length > 0 &&
      customFormatter !== undefined &&
      w.config.xaxis.labels.datetimeBoundaries

    if (isLeafGroup && !formattedByTimeScale) {
      label = /** @type {any} */ (xFormat).xLabelFormat(
        xlbFormatter,
        rawLabel,
        timestamp,
        {
          i,
          dateFormatter: new DateTime(this.w).formatDate,
          w,
        },
      )

      if (customFormatter !== undefined) {
        label = customFormatter(rawLabel, labels[i], {
          i,
          dateFormatter: new DateTime(this.w).formatDate,
          w,
        })
      }
    }

    if (timescaleLabels.length > 0) {
      x = timescaleLabels[i].position
      label = timescaleLabels[i].value
    } else {
      if (w.config.xaxis.type === 'datetime' && customFormatter === undefined) {
        label = ''
      }
    }

    if (typeof label === 'undefined') label = ''

    label = Array.isArray(label) ? label : label.toString()

    // Measured when something first reads it. Measuring lays the SVG out
    // again, and on a crowded axis most labels are blanked without anyone
    // asking for their size.
    // The rotation is decided now, so a late read measures the label the way
    // this render lays it out.
    const measured = label
    const rotated = w.layout.rotateXLabels && isLeafGroup
    /** @type {{ width: number, height: number } | undefined} */
    let rect
    const measure = () =>
      (rect ??= this.labelTextRect(measured, fontSize, isLeafGroup, rotated))

    const allowDuplicatesInTimeScale =
      !w.config.xaxis.labels.showDuplicates && this.timeScale

    if (
      !Array.isArray(label) &&
      (String(label) === 'NaN' ||
        (drawnLabels.indexOf(label) >= 0 && allowDuplicatesInTimeScale))
    ) {
      label = ''
    }

    return {
      x,
      text: label,
      get textRect() {
        return measure()
      },
    }
  }

  /**
   * Size of an x-axis label as XAxis measures it, rotated when the layout
   * rotates leaf labels.
   *
   * @param {any} label text, or lines of text
   * @param {string} fontSize
   * @param {boolean} [isLeafGroup]
   * @param {boolean} [rotated] measure with the rotation transform; defaults
   *   to the current layout
   */
  labelTextRect(
    label,
    fontSize,
    isLeafGroup = true,
    rotated = this.w.layout.rotateXLabels && isLeafGroup,
  ) {
    const w = this.w
    const graphics = new Graphics(w)
    if (rotated) {
      return graphics.getTextRects(
        label,
        parseInt(fontSize, 10).toString(),
        null,
        `rotate(${w.config.xaxis.labels.rotate} 0 0)`,
        false,
      )
    }
    return graphics.getTextRects(label, parseInt(fontSize, 10).toString())
  }

  /**
   * @param {number} i
   * @param {any} label
   * @param {number} labelsLen
   */
  checkLabelBasedOnTickamount(i, label, labelsLen) {
    const w = this.w

    let ticks = w.config.xaxis.tickAmount
    if (ticks === 'dataPoints') ticks = Math.round(w.layout.gridWidth / 120)

    if (ticks > labelsLen) return label
    const tickMultiple = Math.round(labelsLen / (ticks + 1))

    if (i % tickMultiple === 0) {
      return label
    } else {
      /** @type {any} */ ;(label).text = ''
    }

    return label
  }

  /**
   * @param {number} i
   * @param {any} label
   * @param {number} labelsLen
   * @param {any[]} drawnLabels
   * @param {Array<Record<string, any>>} drawnLabelsRects
   */
  checkForOverflowingLabels(
    i,
    label,
    labelsLen,
    drawnLabels,
    drawnLabelsRects,
  ) {
    const w = this.w

    if (i === 0) {
      // check if first label is being truncated
      if (w.globals.skipFirstTimelinelabel) {
        /** @type {any} */ ;(label).text = ''
      }
    }

    if (i === labelsLen - 1) {
      // check if last label is being truncated
      if (w.globals.skipLastTimelinelabel) {
        /** @type {any} */ ;(label).text = ''
      }
    }

    if (w.config.xaxis.labels.hideOverlappingLabels && drawnLabels.length > 0) {
      const prev = drawnLabelsRects[drawnLabelsRects.length - 1]
      const rotated = w.layout.rotateXLabels
      // Trimmed upright labels are cut to their slot, so they cannot collide
      // and must all stay (#3096). Rotated labels are trimmed along their
      // length only, which does not stop them crowding: thin those as usual.
      if (
        w.config.xaxis.labels.trim &&
        w.config.xaxis.type !== 'datetime' &&
        !rotated
      ) {
        return label
      }
      const lbl = /** @type {any} */ (label)
      const tooClose = rotated
        ? lbl.x <
          prev.x +
            prev.textRect.width /
              // Floor the rotation at 1deg: rotateAlways:true forces
              // rotateXLabels even with rotate:0, and a 0 divisor here makes
              // the spread Infinity, blanking every label after the first.
              (Math.max(Math.abs(w.config.xaxis.labels.rotate), 1) / 12)
        : // Upright text is centred on its x, so two labels clear each other
          // when their centres are at least half of both widths apart, plus
          // a gap so they do not touch. A label already inside the previous
          // one's half-width is too close whatever its own width, so it is
          // blanked without measuring it.
          lbl.x - prev.x < prev.textRect.width / 2 + AxesUtils.X_LABEL_GAP ||
          lbl.x - prev.x <
            (prev.textRect.width + lbl.textRect.width) / 2 +
              AxesUtils.X_LABEL_GAP
      if (tooClose) {
        lbl.text = ''
      }
    }

    return label
  }

  /**
   * @param {number} i
   * @param {any[]} labels
   */
  checkForReversedLabels(i, labels) {
    const w = this.w
    if (w.config.yaxis[i] && w.config.yaxis[i].reversed) {
      labels.reverse()
    }
    return labels
  }

  /**
   * @param {number} index
   */
  yAxisAllSeriesCollapsed(index) {
    const gl = this.w.globals

    /**
     * @param {number} si
     */
    return !gl.seriesYAxisMap[index].some((si) => {
      return gl.collapsedSeriesIndices.indexOf(si) === -1
    })
  }

  // Method to translate annotation.yAxisIndex values from
  // seriesName-as-a-string values to seriesName-as-an-array values (old style
  // series mapping to new style).
  /**
   * @param {number} index
   */
  translateYAxisIndex(index) {
    const w = this.w
    const gl = w.globals
    const yaxis = w.config.yaxis
    const newStyle =
      w.seriesData.series.length > yaxis.length ||
      /**
       * @param {Record<string, any>} a
       */
      yaxis.some((a) => Array.isArray(a.seriesName))
    if (newStyle) {
      return index
    } else {
      return gl.seriesYAxisReverseMap[index]
    }
  }

  /**
   * @param {number} index
   */
  isYAxisHidden(index) {
    const w = this.w
    const yaxis = w.config.yaxis[index]

    if (!yaxis.show || this.yAxisAllSeriesCollapsed(index)) {
      return true
    }
    if (!yaxis.showForNullSeries) {
      const seriesIndices = w.globals.seriesYAxisMap[index]
      const coreUtils = new CoreUtils(this.w)
      // A y axis that no series maps to holds an `undefined` placeholder. It
      // stays drawn while the chart has any series and hides on an empty one.
      /**
       * @param {number} si
       */
      return seriesIndices.every((si) =>
        si === undefined ? !w.config.series.length : coreUtils.isSeriesNull(si),
      )
    }
    return false
  }

  /**
   * The y axis label colours, an array cycled out to one entry per tick of
   * axis `realIndex`. A copy: the config array is the user's and stays as set.
   * @param {string[] | string} yColors
   * @param {number} realIndex
   */
  getYAxisForeColor(yColors, realIndex) {
    const scale = this.w.globals.yAxisScale[realIndex]
    if (!Array.isArray(yColors) || !scale) return yColors
    const out = yColors.slice()
    for (let i = out.length; i < scale.result.length; i++) {
      out.push(out[i - yColors.length])
    }
    return out
  }

  /**
   * @param {number} x
   * @param {number} tickAmount
   * @param {Record<string, any>} axisBorder
   * @param {Record<string, any>} axisTicks
   * @param {number} realIndex
   * @param {any} labelsDivider
   * @param {any} elYaxis
   */
  drawYAxisTicks(
    x,
    tickAmount,
    axisBorder,
    axisTicks,
    realIndex,
    labelsDivider,
    elYaxis,
  ) {
    const w = this.w
    const graphics = new Graphics(this.w)

    // initial label position = 0;
    let tY = w.layout.translateY + w.config.yaxis[realIndex].labels.offsetY
    if (w.globals.isBarHorizontal) {
      tY = 0
    } else if (w.config.chart.type === 'heatmap') {
      tY += labelsDivider / 2
    }

    if (axisTicks.show && tickAmount > 0) {
      if (w.config.yaxis[realIndex].opposite === true) x = x + axisTicks.width

      for (let i = tickAmount; i >= 0; i--) {
        const elTick = graphics.drawLine(
          x + axisBorder.offsetX - axisTicks.width + axisTicks.offsetX,
          tY + axisTicks.offsetY,
          x + axisBorder.offsetX + axisTicks.offsetX,
          tY + axisTicks.offsetY,
          axisTicks.color,
        )
        elYaxis.add(elTick)
        tY += labelsDivider
      }
    }
  }

  /**
   * Drop the `<title>` from every axis label that is already drawn in full.
   *
   * That `<title>` exists for one case (#2281): the label had to be shortened
   * to fit, so the only way back to the full text is a hover. On a label that
   * fits, it is an exact copy of what is already on screen, and a browser
   * raises a native tooltip over it that repeats the visible text and cannot
   * be turned off (#5318). It also takes over the `<text>`'s accessible name,
   * which the text content would otherwise supply by itself.
   *
   * Labels are shortened in a later pass over the rendered DOM, not where the
   * `<title>` is attached, so this can only run once every axis is drawn and
   * corrected.
   *
   * @param {Element | null | undefined} baseEl
   */
  static pruneRedundantLabelTitles(baseEl) {
    if (!baseEl) return

    const labels = baseEl.querySelectorAll(
      '.apexcharts-xaxis-label, .apexcharts-xaxis-group-label, .apexcharts-yaxis-label',
    )

    labels.forEach((label) => {
      const title = label.querySelector('title')
      if (!title) return

      // A multiline label is one tspan per line and its title joins the lines
      // with a space, so read the drawn text back the same way.
      const drawn = Array.prototype.filter
        .call(label.childNodes, (/** @type {Node} */ node) => node !== title)
        .map((/** @type {Node} */ node) => (node.textContent ?? '').trim())
        .filter((/** @type {string} */ part) => part !== '')
        .join(' ')

      if (drawn === (title.textContent ?? '').trim()) {
        title.remove()
      }
    })
  }
}
