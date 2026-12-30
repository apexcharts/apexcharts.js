// @ts-check
import DateTime from '../utils/DateTime'
import Utils from '../utils/Utils'

/**
 * ApexCharts Formatter Class for setting value formatters for axes as well as tooltips.
 *
 * @module Formatters
 **/

class Formatters {
  /**
   * @param {import('../types/internal').ChartStateW} w
   */
  constructor(w) {
    this.w = w
    this.tooltipKeyFormat = 'dd MMM'
  }

  /**
   * @param {Function} fn
   * @param {any} val
   * @param {any} timestamp
   * @param {any} _opts
   */
  xLabelFormat(fn, val, timestamp, _opts) {
    const w = this.w

    if (w.config.xaxis.type === 'datetime') {
      if (w.config.xaxis.labels.formatter === undefined) {
        // if user has not specified a custom formatter, use the default tooltip.x.format
        if (w.config.tooltip.x.formatter === undefined) {
          const datetimeObj = new DateTime(this.w)
          return datetimeObj.formatDate(
            datetimeObj.getDate(val),
            w.config.tooltip.x.format,
          )
        }
      }
    }

    return fn(val, timestamp, _opts)
  }

  /**
   * @param {any} val
   */
  defaultGeneralFormatter(val) {
    if (Array.isArray(val)) {
      return val.map((v) => {
        return v
      })
    } else {
      return val
    }
  }

  /**
   * @param {any} v
   * @param {ApexYAxis} yaxe
   */
  defaultYFormatter(v, yaxe) {
    const w = this.w

    if (Utils.isNumber(v)) {
      if (w.globals.yValueDecimal !== 0) {
        v = v.toFixed(
          yaxe.decimalsInFloat !== undefined
            ? yaxe.decimalsInFloat
            : w.globals.yValueDecimal,
        )
      } else {
        // We have an integer value but the label is not an integer. We can
        // deduce this is due to the number of ticks exceeding the even lower
        // integer range. Add an additional decimal place only in this case.
        const f = v.toFixed(0)
        // Number(f) converts the string "2" to 2 so we can use strict equality
        v = Number(f) === v ? f : v.toFixed(1)
      }
    }
    return v
  }

  setLabelFormatters() {
    const w = this.w
    const fmt = w.formatters
    const inferredNumericX =
      w.axisFlags.isXNumeric &&
      w.axisFlags.dataFormatXNumeric &&
      w.config.xaxis.type !== 'datetime' &&
      !w.config.xaxis.convertedCatToNumeric &&
      !w.globals.isBarHorizontal

    fmt.xaxisTooltipFormatter = (/** @type {any} */ val) => {
      return this.defaultGeneralFormatter(val)
    }

    fmt.ttKeyFormatter = (/** @type {any} */ val) => {
      return this.defaultGeneralFormatter(val)
    }

    fmt.ttZFormatter = (/** @type {any} */ val) => {
      return val
    }

    fmt.legendFormatter = (/** @type {any} */ val) => {
      return this.defaultGeneralFormatter(val)
    }

    // Reset with the other slots, or a tooltip.y.formatter removed through
    // updateOptions keeps formatting the tooltip.
    fmt.ttVal = undefined

    // formatter function will always overwrite format property
    if (w.config.xaxis.labels.formatter !== undefined) {
      fmt.xLabelFormatter = w.config.xaxis.labels.formatter
    } else {
      fmt.xLabelFormatter = (/** @type {any} */ val) => {
        if (Utils.isNumber(val)) {
          // On a horizontal bar this formats the VALUE axis, so the x range
          // says nothing about its decimals: the branch below covers it.
          if (
            !w.config.xaxis.convertedCatToNumeric &&
            !w.globals.isBarHorizontal &&
            (w.config.xaxis.type === 'numeric' || inferredNumericX)
          ) {
            const ticks = w.globals.xAxisScale?.result
            if (
              inferredNumericX &&
              Array.isArray(ticks) &&
              ticks.every(Number.isInteger)
            ) {
              return val.toFixed(0)
            }
            if (Utils.isNumber(w.config.xaxis.decimalsInFloat)) {
              return val.toFixed(w.config.xaxis.decimalsInFloat)
            } else {
              // Decimals derived from the tick step's order of magnitude
              // (≈ diff/10). Replaces the old "diff < 100 → 1 decimal"
              // heuristic which lost precision for small ranges (e.g.
              // diff = 0.004 used to print every label as "0.0").
              const diff = w.globals.maxX - w.globals.minX
              if (diff > 0) {
                const step = diff / 10
                const decimals = Math.max(0, -Math.floor(Math.log10(step)))
                return val.toFixed(decimals)
              }
              return val.toFixed(0)
            }
          }

          if (w.globals.isBarHorizontal) {
            // Use the scalar minY, not the minYArr array: subtracting an array
            // only works by coercion for a single y-axis (a 2+ y-axis horizontal
            // boxPlot/violin coerces to NaN, silently skipping this branch).
            const range = w.globals.maxY - w.globals.minY
            // Enough decimals for the first tick and the step between ticks,
            // or an axis from 0 to 0.05 reads 0.0 on every tick but one.
            const ticks = w.globals.yAxisScale[0]?.result ?? []
            return val.toFixed(
              Math.max(
                range < 4 ? 1 : 0,
                ...[ticks[0], ticks[1] - ticks[0]].map((v) =>
                  Utils.decimalPlaces(Number(Number(v).toPrecision(3))),
                ),
              ),
            )
          }
          return val.toFixed(0)
        }
        return val
      }
    }

    if (typeof w.config.tooltip.x.formatter === 'function') {
      fmt.ttKeyFormatter = w.config.tooltip.x.formatter
    } else if (
      w.config.xaxis.labels.formatter === undefined &&
      inferredNumericX
    ) {
      const xLabelFormatter = /** @type {(val: any) => any} */ (
        fmt.xLabelFormatter
      )
      fmt.ttKeyFormatter = (/** @type {any} */ val) =>
        Number.isInteger(val) ? val.toFixed(0) : xLabelFormatter(val)
    } else {
      fmt.ttKeyFormatter = fmt.xLabelFormatter
    }

    if (typeof w.config.xaxis.tooltip.formatter === 'function') {
      fmt.xaxisTooltipFormatter = w.config.xaxis.tooltip.formatter
    }

    if (Array.isArray(w.config.tooltip.y)) {
      fmt.ttVal = w.config.tooltip.y
    } else {
      if (w.config.tooltip.y.formatter !== undefined) {
        fmt.ttVal = w.config.tooltip.y
      }
    }

    if (w.config.tooltip.z.formatter !== undefined) {
      fmt.ttZFormatter = w.config.tooltip.z.formatter
    }

    // legend formatter - if user wants to append any global values of series to legend text
    if (w.config.legend.formatter !== undefined) {
      fmt.legendFormatter = w.config.legend.formatter
    }

    // formatter function will always overwrite format property
    fmt.yLabelFormatters = []
    /**
     * @param {ApexYAxis} yaxe
     * @param {number} i
     */
    w.config.yaxis.forEach((yaxe, i) => {
      if (yaxe.labels.formatter !== undefined) {
        fmt.yLabelFormatters[i] = yaxe.labels.formatter
      } else if (w.config.chart.type === 'violin') {
        // Density grids often carry long fractional values; round violin axis
        // labels to at most 2 decimals (trailing zeros stripped). A
        // user-supplied yaxis formatter (checked above) still wins.
        const round = (/** @type {any} */ v) =>
          typeof v === 'number' && isFinite(v)
            ? `${Math.round(v * 100) / 100}`
            : v
        fmt.yLabelFormatters[i] = (/** @type {any} */ val) => {
          if (!w.globals.xyCharts) return val
          return Array.isArray(val) ? val.map(round) : round(val)
        }
      } else {
        fmt.yLabelFormatters[i] = (/** @type {any} */ val) => {
          if (!w.globals.xyCharts) return val

          if (Array.isArray(val)) {
            return val.map((v) => {
              return this.defaultYFormatter(v, yaxe)
            })
          } else {
            return this.defaultYFormatter(val, yaxe)
          }
        }
      }
    })

    return w.globals
  }

  heatmapLabelFormatters() {
    const w = this.w
    if (w.config.chart.type === 'heatmap') {
      // n names need n+1 ticks to sit centred in n rows. Padding here, not in
      // HeatMap.draw, gives create, the update fast path's axis-scale
      // signature and its chrome refresh the same scale.
      const names = w.seriesData.seriesNames.slice()
      if (w.config.yaxis[0].reversed) {
        names.unshift('')
      } else {
        names.push('')
      }
      w.globals.yAxisScale[0].result = /** @type {any} */ (names)

      //  get the longest string from the labels array and also apply label formatter to it
      /**
       * @param {any} a
       * @param {any} b
       */
      const longest = /** @type {any} */ (
        w.seriesData.seriesNames.reduce(
          (/** @type {any} */ a, /** @type {any} */ b) =>
            a.length > b.length ? a : b,
          0,
        )
      )
      w.globals.yAxisScale[0].niceMax = longest
      w.globals.yAxisScale[0].niceMin = longest
    }
  }
}

export default Formatters
