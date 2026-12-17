// @ts-check
import CoreUtils from './CoreUtils'
import Utils from '../utils/Utils'
import {
  NICE_SCALE_ALLOWED_MAG_MSD,
  NICE_SCALE_DEFAULT_TICKS,
} from '../utils/Constants'

// Math.floor / Math.ceil of value / step, except that a quotient within
// rounding error of a whole number counts as that number. 0.3 / 0.1 is
// 2.9999999999999996, and flooring it would add a tick below data that
// already sits on a step.
//
// The tolerance is relative so it scales with magnitude, but capped at 1e-6
// step-units. A larger cap lets the snap cross data that is genuinely
// off-step at large offsets (near 1e13 the relative term is already about
// 0.1 step), which clips the data. Missing the snap only adds back one
// padding tick, the same as plain Math.floor / Math.ceil.
/**
 * @param {number} value
 * @param {number} step
 */
function nearestWhole(value, step) {
  const q = value / step
  const n = Math.round(q)
  const tol = Math.min(8 * Number.EPSILON * Math.max(1, Math.abs(n)), 1e-6)
  return Math.abs(q - n) <= tol ? n : null
}
/**
 * @param {number} value
 * @param {number} step
 */
function floorSteps(value, step) {
  const n = nearestWhole(value, step)
  if (n === null || Utils.stripNumber(n * step, 7) > value) return Math.floor(value / step)
  return n
}
/**
 * @param {number} value
 * @param {number} step
 */
function ceilSteps(value, step) {
  const n = nearestWhole(value, step)
  if (n === null || Utils.stripNumber(n * step, 7) < value) return Math.ceil(value / step)
  return n
}

export default class Scales {
  /**
   * @param {import('../types/internal').ChartStateW} w
   */
  constructor(w) {
    this.w = w
    this.coreUtils = new CoreUtils(this.w)
  }

  /**
   * One configured y bound as a number, or undefined when there is nothing
   * usable to override the computed extent with. Range (one axis) and
   * scaleMultipleYAxes (several) both resolve bounds here.
   *
   * A bound may be a number or a function of the computed extent (#2098).
   * Anything else was already dropped by Config.normalizeAxisBounds, and a
   * function is free to return nothing at all (#5328).
   *
   * @param {any} bound the configured `min` or `max`
   * @param {number} computed what the data alone says this extent is
   * @returns {number|undefined}
   */
  resolveBound(bound, computed) {
    if (typeof bound === 'number') return bound
    if (typeof bound !== 'function') return undefined
    const resolved = bound(computed)
    return Utils.isNumber(resolved) ? resolved : undefined
  }

  // http://stackoverflow.com/questions/326679/choosing-an-attractive-linear-scale-for-a-graphs-y-axis
  // This routine creates the Y axis values for a graph.
  /**
   * @param {number} yMin
   * @param {number} yMax
   */
  niceScale(yMin, yMax, index = 0) {
    // Calculate Min amd Max graphical labels and graph
    // increments.
    //
    // Output will be an array of the Y axis values that
    // encompass the Y values.
    const jsPrecision = 1e-11 // JS precision errors
    const w = this.w
    const gl = w.globals
    let axisCnf
    let maxTicks
    let gotMin
    let gotMax
    if (gl.isBarHorizontal) {
      axisCnf = w.config.xaxis
      // The most ticks we can fit into the svg chart dimensions
      maxTicks = Math.max((gl.svgWidth - 100) / 25, 2) // Guestimate
    } else {
      axisCnf = w.config.yaxis[index]
      maxTicks = Math.max((gl.svgHeight - 100) / 15, 2)
    }
    if (!Utils.isNumber(maxTicks)) {
      maxTicks = 10
    }
    gotMin = axisCnf.min !== undefined && axisCnf.min !== null
    gotMax = axisCnf.max !== undefined && axisCnf.max !== null
    let gotStepSize =
      axisCnf.stepSize !== undefined && axisCnf.stepSize !== null
    let gotTickAmount =
      axisCnf.tickAmount !== undefined && axisCnf.tickAmount !== null
    let ticks = gotTickAmount
      ? axisCnf.tickAmount
      : NICE_SCALE_DEFAULT_TICKS[
          Math.min(
            Math.round(maxTicks / 2),
            NICE_SCALE_DEFAULT_TICKS.length - 1,
          )
        ]

    // In case we have a multi axis chart:
    // Ensure subsequent series start with the same tickAmount as series[0],
    // because the tick lines are drawn based on series[0]. This does not
    // override user defined options for any yaxis.
    if (gl.isMultipleYAxis && !gotTickAmount && gl.multiAxisTickAmount > 0) {
      ticks = gl.multiAxisTickAmount
      gotTickAmount = true
    }

    if (ticks === 'dataPoints') {
      ticks = gl.dataPoints - 1
    } else {
      // Ensure ticks is an integer
      ticks = Math.abs(Math.round(ticks))
    }

    if (
      (yMin === Number.MIN_VALUE && yMax === 0) ||
      (!Utils.isNumber(yMin) && !Utils.isNumber(yMax)) ||
      (yMin === Number.MIN_VALUE && yMax === -Number.MAX_VALUE)
    ) {
      // when all values are 0
      yMin = Utils.isNumber(axisCnf.min) ? axisCnf.min : 0
      yMax = Utils.isNumber(axisCnf.max) ? axisCnf.max : yMin + ticks
      gl.allSeriesCollapsed = false
    }

    if (yMin > yMax) {
      // if somehow due to some wrong config, user sent max less than min,
      // adjust the min/max again
      console.warn(
        'axis.min cannot be greater than axis.max: swapping min and max',
      )
      const temp = yMax
      yMax = yMin
      yMin = temp
    }

    if (yMin === yMax || yMin + (yMax - yMin) / ticks === yMin) {
      // If yMin and yMax are identical, or only differ by rounding, then
      // adjust the yMin and yMax values to actually
      // make a graph. Also avoids division by zero errors.
      yMin = yMin === 0 ? 0 : yMin - 1 // choose an integer in case yValueDecimals=0
      yMax = yMax === 0 ? 2 : yMax + 1 // choose an integer in case yValueDecimals=0
    }

    const result = []

    if (ticks < 1) {
      ticks = 1
    }
    let tiks = ticks

    // Determine Range
    let range = Math.abs(yMax - yMin)

    // Snap min or max to zero if close
    const proximityRatio = 0.15
    if (!gotMin && yMin > 0 && yMin / range < proximityRatio) {
      yMin = 0
      gotMin = true
    }
    if (!gotMax && yMax < 0 && -yMax / range < proximityRatio) {
      yMax = 0
      gotMax = true
    }
    range = Math.abs(yMax - yMin)

    // Calculate a pretty step value based on ticks

    // Initial stepSize
    let stepSize = range / tiks
    let niceStep = stepSize
    const mag = Math.floor(Math.log10(niceStep))
    const magPow = Math.pow(10, mag)
    // ceil() is used below in conjunction with the values populating
    // niceScaleAllowedMagMsd[][] to ensure that (niceStep * tiks)
    // produces a range that doesn't clip data points after stretching
    // the raw range out a little to match the prospective new range.
    let magMsd = Math.ceil(niceStep / magPow)
    // See utils/Constants.js for info on what NICE_SCALE_ALLOWED_MAG_MSD does
    magMsd = NICE_SCALE_ALLOWED_MAG_MSD[0][magMsd]
    niceStep = magMsd * magPow

    // Initial stepSize
    stepSize = niceStep

    // Get step value
    if (gl.isBarHorizontal && axisCnf.stepSize && axisCnf.type !== 'datetime') {
      stepSize = axisCnf.stepSize
      gotStepSize = true
    } else if (gotStepSize) {
      stepSize = axisCnf.stepSize
    }
    if (gotStepSize) {
      if (axisCnf.forceNiceScale) {
        // Check that given stepSize is sane with respect to the range.
        //
        // The user can, by setting forceNiceScale = true,
        // define a stepSize that will be scaled to a useful value before
        // it's checked for consistency.
        //
        // If, for example, the range = 4 and the user defined stepSize = 8
        // (or 8000 or 0.0008, etc), then stepSize is inapplicable as
        // it is. Reducing it to 0.8 will fit with 5 ticks.
        //
        const stepMag = Math.floor(Math.log10(stepSize))
        stepSize *= Math.pow(10, mag - stepMag)
      }
    }

    // Start applying some rules
    if (gotMin && gotMax) {
      let crudeStep = range / tiks
      // min and max (range) cannot be changed
      if (gotTickAmount) {
        if (gotStepSize) {
          if (Utils.mod(range, stepSize) != 0) {
            // stepSize conflicts with range
            const gcdStep = Utils.getGCD(stepSize, crudeStep)
            // gcdStep is a multiple of range because crudeStep is a multiple.
            // gcdStep is also a multiple of stepSize, so it partially honoured
            // All three could be equal, which would be very nice
            // if the computed stepSize generates too many ticks they will be
            // reduced later, unless the number is prime, in which case,
            // the chart will display all of them or just one (plus the X axis)
            // depending on svg dimensions. Setting forceNiceScale: true will force
            // the display of at least the default number of ticks.
            if (crudeStep / gcdStep < 10) {
              stepSize = gcdStep
            } else {
              // stepSize conflicts and no reasonable adjustment, but must
              // honour tickAmount
              stepSize = crudeStep
            }
          } else {
            // stepSize fits
            if (Utils.mod(stepSize, crudeStep) == 0) {
              // crudeStep is a multiple of stepSize, or vice versa
              // but we know that crudeStep will generate tickAmount ticks
              stepSize = crudeStep
            } else {
              // stepSize conflicts with tickAmount
              // if the user is setting up a multi-axis chart and wants
              // synced axis ticks then they should not define stepSize
              // or ensure there is no conflict between any of their options
              // on any axis.
              crudeStep = stepSize
              // De-prioritizing ticks from now on
              gotTickAmount = false
            }
          }
        } else {
          // no user stepSize, honour tickAmount
          stepSize = crudeStep
        }
      } else {
        // default ticks in use, tiks can change
        if (gotStepSize) {
          if (Utils.mod(range, stepSize) == 0) {
            // user stepSize fits
            crudeStep = stepSize
          } else {
            stepSize = crudeStep
          }
        } else {
          // no user stepSize
          if (Utils.mod(range, stepSize) == 0) {
            // generated nice stepSize fits
            crudeStep = stepSize
          } else {
            tiks = Math.ceil(range / stepSize)
            crudeStep = range / tiks
            const gcdStep = Utils.getGCD(range, stepSize)
            if (range / gcdStep < maxTicks) {
              crudeStep = gcdStep
            }
            stepSize = crudeStep
          }
        }
      }
      tiks = Math.round(range / stepSize)
    } else {
      // Snap range to ticks
      if (!gotMin && !gotMax) {
        if (gl.isMultipleYAxis && gotTickAmount) {
          // Ensure graph doesn't clip.
          const tMin = stepSize * floorSteps(yMin, stepSize)
          let tMax = tMin + stepSize * tiks
          if (tMax < yMax) {
            stepSize *= 2
          }
          yMin = tMin
          tMax = yMax
          yMax = yMin + stepSize * tiks
          // Snap min or max to zero if possible
          range = Math.abs(yMax - yMin)
          if (yMin > 0 && yMin < Math.abs(tMax - yMax)) {
            yMin = 0
            yMax = stepSize * tiks
          }
          if (yMax < 0 && -yMax < Math.abs(tMin - yMin)) {
            yMax = 0
            yMin = -stepSize * tiks
          }
        } else {
          let lo = floorSteps(yMin, stepSize)
          let hi = ceilSteps(yMax, stepSize)
          if (lo >= hi) {
            // A spread far narrower than a step can snap both bounds to the
            // same multiple; plain floor and ceil keep the axis a range.
            lo = Math.floor(yMin / stepSize)
            hi = Math.ceil(yMax / stepSize)
          }
          yMin = stepSize * lo
          yMax = stepSize * hi
        }
      } else if (gotMax) {
        if (gotTickAmount) {
          yMin = yMax - stepSize * tiks
        } else {
          const yMinPrev = yMin
          yMin = stepSize * floorSteps(yMin, stepSize)
          if (yMin >= yMax || (yMin > yMinPrev && yMax - yMin < stepSize)) {
            yMin = stepSize * Math.floor(yMinPrev / stepSize)
          }
          if (
            Math.abs(yMax - yMin) / Utils.getGCD(range, stepSize) >
            maxTicks
          ) {
            // Use default ticks to compute yMin then shrinkwrap
            yMin = yMax - stepSize * ticks
            yMin += stepSize * Math.floor((yMinPrev - yMin) / stepSize)
          }
        }
      } else if (gotMin) {
        if (gotTickAmount) {
          yMax = yMin + stepSize * tiks
        } else {
          const yMaxPrev = yMax
          yMax = stepSize * ceilSteps(yMax, stepSize)
          if (yMax <= yMin || (yMax < yMaxPrev && yMax - yMin < stepSize)) {
            yMax = stepSize * Math.ceil(yMaxPrev / stepSize)
          }
          if (
            Math.abs(yMax - yMin) / Utils.getGCD(range, stepSize) >
            maxTicks
          ) {
            // Use default ticks to compute yMin then shrinkwrap
            yMax = yMin + stepSize * ticks
            yMax += stepSize * Math.ceil((yMaxPrev - yMax) / stepSize)
          }
        }
      }
      range = Math.abs(yMax - yMin)
      // Final check and possible adjustment of stepSize to prevent
      // overriding the user's min or max choice.
      if (gotMin || gotMax) {
        stepSize = Utils.getGCD(range, stepSize)
      }
      tiks = Math.round(range / stepSize)
    }

    // Shrinkwrap ticks to the range
    if (!gotTickAmount && !(gotMin || gotMax)) {
      tiks = Math.ceil((range - jsPrecision) / (stepSize + jsPrecision))
      // No user tickAmount, or min or max, we are free to adjust to avoid a
      // prime number. This helps when reducing ticks for small svg dimensions.
      if (tiks > 16 && Utils.getPrimeFactors(tiks).length < 2) {
        tiks++
      }
    }

    // Prune tiks down to range if series is all integers. Since tiks > range,
    // range is very low (< 10 or so). Skip this step if gotTickAmount is true
    // because either the user set tickAmount or the chart is multiscale and
    // this axis is not determining the number of grid lines.
    // A fractional user min or max makes the range fractional even when the
    // data is all integers; one tick per unit does not apply then.
    if (
      !gotTickAmount &&
      axisCnf.forceNiceScale &&
      gl.yValueDecimal === 0 &&
      Number.isInteger(range) &&
      tiks > range
    ) {
      tiks = range
      stepSize = Math.round(range / tiks)
    }

    if (
      tiks > maxTicks &&
      (!(gotTickAmount || gotStepSize) || axisCnf.forceNiceScale)
    ) {
      // Reduce the number of ticks nicely if chart svg dimensions shrink too far.
      // The reduced tick set should always be a subset of the full set.
      //
      // This following products of prime factors method works as follows:
      // We compute the prime factors of the full tick count (tiks), then all the
      // possible products of those factors in order from smallest to biggest,
      // until we find a product P such that: tiks/P < maxTicks.
      //
      // Example:
      // Computing products of the prime factors of 30.
      //
      //   tiks | pf  |  1     2     3      4      5      6  <-- compute order
      //   --------------------------------------------------
      //     30 |  5  |              5             5      5  <-- Multiply all
      //        |  3  |        3            3      3      3  <-- primes in each
      //        |  2  |  2                  2             2  <-- column = P
      //   --------------------------------------------------
      //                15    10     6      5      2      1  <-- tiks/P
      //
      //   tiks = 30 has prime factors [2, 3, 5]
      //   The loop below computes the products [2,3,5,6,15,30].
      //   The last product of P = 2*3*5 is skipped since 30/P = 1.
      //   This yields tiks/P = [15,10,6,5,2,1], checked in order until
      //   tiks/P < maxTicks.
      //
      //   Pros:
      //      1) The ticks in the reduced set are always members of the
      //         full set of ticks.
      //   Cons:
      //      1) None: if tiks is prime, we get all or one, nothing between, so
      //      the worst case is to display all, which is the status quo. Really
      //      only a problem visually for larger tick numbers, say, > 7.
      //
      const pf = Utils.getPrimeFactors(tiks)
      const last = pf.length - 1
      let tt = tiks
      reduceLoop: for (var xFactors = 0; xFactors < last; xFactors++) {
        for (var lowest = 0; lowest <= last - xFactors; lowest++) {
          const stop = Math.min(lowest + xFactors, last)
          let t = tt
          let div = 1
          for (var next = lowest; next <= stop; next++) {
            div *= pf[next]
          }
          t /= div
          if (t < maxTicks) {
            tt = t
            break reduceLoop
          }
        }
      }
      if (tt === tiks) {
        // Could not reduce ticks at all, go all in and display just the
        // X axis and one tick.
        stepSize = range
      } else {
        stepSize = range / tt
      }
      tiks = Math.round(range / stepSize)
    }

    // Record final tiks for use by other series that call niceScale().
    // Note: some don't, like logarithmicScale(), etc.
    if (
      gl.isMultipleYAxis &&
      gl.multiAxisTickAmount == 0 &&
      gl.ignoreYAxisIndexes.indexOf(index) < 0
    ) {
      gl.multiAxisTickAmount = tiks
    }

    // build Y label array.

    const preservePrecision =
      Math.max(Math.abs(yMin), Math.abs(yMax)) / stepSize > 1e6
    let val = yMin - stepSize
    // Ensure we don't under/over shoot due to JS precision errors.
    // This also fixes (amongst others):
    // https://github.com/apexcharts/apexcharts.js/issues/430
    const err = stepSize * jsPrecision
    do {
      val += stepSize
      // Adding stepSize repeatedly leaves a tick that should be zero at a
      // tiny value such as -5.55e-17, which is labelled "-0.0"
      if (Math.abs(val) < err) val = 0
      result.push(preservePrecision ? val : Utils.stripNumber(val, 7))
    } while (yMax - val > err)

    return {
      result,
      niceMin: result[0],
      niceMax: result[result.length - 1],
    }
  }

  /** @param {number} yMin @param {number} yMax @param {number|string} ticks @param {number} _index unused, kept for the positional step @param {number|undefined} step */
  linearScale(yMin, yMax, ticks = 10, _index = 0, step = undefined) {
    const range = Math.abs(yMax - yMin)
    let result = []

    if (yMin === yMax) {
      result = [yMin]

      return {
        result,
        niceMin: result[0],
        niceMax: result[result.length - 1],
      }
    }

    if (/** @type {any} */ (ticks) === 'dataPoints') {
      ticks = this.w.globals.dataPoints - 1
    }

    /** @type {number} */
    const ticksNum = /** @type {number} */ (ticks)

    // A step derived from the range has to land on yMax; a given one doesn't.
    const derivedStep = !step
    const rawStep = step || range / ticksNum
    step = rawStep

    const MIN_PRECISION = 2
    let multiplier = 0
    if (step !== 0 && isFinite(step)) {
      // calculate the order of magnitude (e.g., 0.001 -> -3, 10 -> 1)
      const magnitude = Math.floor(Math.log10(Math.abs(step)))
      // increase precision for smaller magnitudes to avoid losing significant digits
      const precision = Math.max(MIN_PRECISION, -magnitude + MIN_PRECISION)
      multiplier = Math.pow(10, precision)
      step = Math.round((step + Number.EPSILON) * multiplier) / multiplier
    }

    if (derivedStep && multiplier) {
      // Adding the rounded step up would carry its rounding error into every
      // tick (200 / 19 gave a last tick of 200.07), so place each tick from
      // the unrounded step and round it on its own. The ends stay exact.
      result.push(yMin)
      for (let i = 1; i < ticksNum; i++) {
        const t = yMin + i * rawStep
        result.push(Math.round((t + Number.EPSILON) * multiplier) / multiplier)
      }
      result.push(yMax)
    } else {
      let tickCount = ticksNum

      let v = yMin

      while (tickCount >= 0) {
        result.push(v)
        v = Utils.preciseAddition(v, step)
        tickCount -= 1
      }
    }

    return {
      result,
      niceMin: result[0],
      niceMax: result[result.length - 1],
    }
  }

  /**
   * Resolve an axis' tickAmount into a numeric interval count, or null when the
   * axis does not constrain it. Matches niceScale: tickAmount counts INTERVALS,
   * so N yields N + 1 labels.
   * @param {any} axisCnf
   * @returns {number | null}
   */
  _resolveLogTickAmount(axisCnf) {
    let ta = axisCnf.tickAmount
    if (ta === 'dataPoints') ta = this.w.globals.dataPoints - 1
    return Utils.isNumber(ta) && ta >= 1 ? Number(ta) : null
  }

  /**
   * Drop ticks from an evenly spaced list until it holds at most
   * `tickAmount + 1` of them, keeping both endpoints and even spacing.
   * @param {number[]} values
   * @param {number | null} tickAmount
   * @returns {number[]}
   */
  _thinToTickAmount(values, tickAmount) {
    if (tickAmount === null || !Utils.isNumber(tickAmount) || tickAmount < 1) {
      return values
    }
    const want = tickAmount + 1
    if (values.length <= want) return values

    // Only a stride that divides the interval count evenly keeps the remaining
    // ticks evenly spaced AND retains both endpoints, so choose the divisor
    // landing closest to the requested count without exceeding it. Powers of
    // the base cannot hit every requested count, so this undershoots rather
    // than emitting uneven gaps or an unrequested extra label.
    const intervals = values.length - 1
    let best = null
    for (let stride = 1; stride <= intervals; stride++) {
      if (intervals % stride !== 0) continue
      const count = intervals / stride + 1
      if (count > want) continue
      if (best === null || count > best.count) best = { stride, count }
    }
    if (!best) return [values[0], values[values.length - 1]]

    const out = []
    for (let i = 0; i < values.length; i += best.stride) out.push(values[i])
    return out
  }

  /**
   * Logarithm of `value` to `base`, snapped to the nearest integer when it is
   * within rounding error of one. Math.log(1000) / Math.log(10) is
   * 2.9999999999999996 (also 1e6, 1e-3, 27 in base 3, ...), so Math.floor()
   * and Math.ceil() of the plain quotient land one power off.
   * @param {number} value
   * @param {number} base
   * @returns {number}
   */
  _logOf(value, base) {
    const l = Math.log(value) / Math.log(base)
    const r = Math.round(l)
    return Math.abs(l - r) < 1e-9 ? r : l
  }

  /**
   * @param {number} yMin
   * @param {number} yMax
   * @param {number} base
   * @param {number | null} [tickAmount]
   */
  logarithmicScaleNice(yMin, yMax, base, tickAmount = null) {
    // Basic validation to avoid for loop starting at -inf.
    if (yMax <= 0) yMax = Math.max(yMin, base)
    if (yMin <= 0) yMin = Math.min(yMax, base)

    const logs = []

    // Get powers of base for our max and min
    const logMax = Math.ceil(this._logOf(yMax, base) + 1)
    const logMin = Math.floor(this._logOf(yMin, base))

    for (let i = logMin; i < logMax; i++) {
      logs.push(Math.pow(base, i))
    }

    // Thinning keeps the first and last entry, so the DOMAIN is untouched and
    // only the label density changes. The painted geometry reads niceMin and
    // niceMax, so it must not move here.
    const result = this._thinToTickAmount(logs, tickAmount)

    return {
      result,
      niceMin: result[0],
      niceMax: result[result.length - 1],
    }
  }

  /**
   * How many full multiples of `base` the domain spans. Used to decide whether
   * a log scale is meaningful at all, independent of the domain's magnitude.
   * @param {number} yMin
   * @param {number} yMax
   * @param {number} base
   * @returns {number}
   */
  _logDomainSpan(yMin, yMax, base) {
    // logBase is only defaulted on yaxis; a horizontal bar reads cnf.xaxis here.
    if (!base) base = 10
    // A base of 1 or less has no logarithm to speak of - treat as degenerate
    // rather than dividing by Math.log(1) === 0.
    if (base <= 1) return 0

    // Mirror the clamps logarithmicScale()/logarithmicScaleNice() apply, so the
    // span tested here is the span that would actually be drawn.
    if (yMax <= 0) yMax = Math.max(yMin, base)
    if (yMin <= 0) yMin = Math.min(yMax, base)
    if (yMin <= 0 || yMax <= 0) return 0

    return Math.abs(this._logOf(yMax, base) - this._logOf(yMin, base))
  }

  /**
   * @param {number} yMin
   * @param {number} yMax
   * @param {number} base
   * @param {number | null} [tickAmount]
   */
  logarithmicScale(yMin, yMax, base, tickAmount = null) {
    // Basic validation to avoid for loop starting at -inf.
    if (yMax <= 0) yMax = Math.max(yMin, base)
    if (yMin <= 0) yMin = Math.min(yMax, base)

    const logs = []

    // Get the logarithmic range.
    const logMax = this._logOf(yMax, base)
    const logMin = this._logOf(yMin, base)

    // Get the exact logarithmic range.
    // (This is the exact number of multiples of the base there are between yMin and yMax).
    const logRange = logMax - logMin

    // Round the logarithmic range to get the number of ticks we will create.
    // If the chosen min/max values are multiples of each other WRT the base, this will be neat.
    // If the chosen min/max aren't, we will at least still provide USEFUL ticks.
    //
    // This scale interpolates geometrically rather than snapping to powers of
    // the base, so it can honour any requested count exactly: tickAmount is an
    // interval count and the loop below emits one more label than that.
    // Math.round(logRange) is 0 for a domain spanning under half a base
    // multiple, which divided by zero and left a single-label axis, so the
    // fallback has a floor of 1.
    const ticks =
      tickAmount !== null ? tickAmount : Math.max(1, Math.round(logRange))

    // Get the logarithmic spacing between ticks.
    const logTickSpacing = logRange / ticks

    // Create as many ticks as there is range in the logs.
    for (
      let i = 0, logTick = logMin;
      i < ticks;
      i++, logTick += logTickSpacing
    ) {
      logs.push(Math.pow(base, logTick))
    }

    // Add a final tick at the yMax.
    logs.push(Math.pow(base, logMax))

    return {
      result: logs,
      niceMin: yMin,
      niceMax: yMax,
    }
  }

  /**
   * @param {number} index
   * @param {number} minY
   * @param {number} maxY
   */
  setYScaleForIndex(index, minY, maxY) {
    const gl = this.w.globals
    const cnf = this.w.config

    const y = gl.isBarHorizontal ? cnf.xaxis : cnf.yaxis[index]

    if (typeof gl.yAxisScale[index] === 'undefined') {
      ;/** @type {any} */ (gl).yAxisScale[index] = []
    }

    // Zero, a negative or the MIN_VALUE sentinel has no logarithm. The floor
    // was the base, clipping smaller values: drop it to the power of the base
    // at or below the smallest positive value this axis plots.
    if (y.logarithmic && minY <= Number.MIN_VALUE) {
      const s = this.w.seriesData.series
      const map = gl.isMultipleYAxis && gl.seriesYAxisMap[index]
      const b = y.logBase || 10
      const m = (map ? map.map((i) => s[i]) : s)
        .flat()
        .reduce((a, v) => (v > 0 && (!a || v < a) ? v : a), 0)
      minY = m && Math.min(b, b ** Math.floor(this._logOf(m, b)))
    }

    const range = Math.abs(maxY - minY)

    // A log scale is degenerate when the domain spans less than one full
    // multiple of the base. The old test used the LINEAR difference alone
    // (`range <= 5`), which silently demoted every small-magnitude domain to a
    // linear scale: [1e-5, 1e-3] spans two decades but its linear range is
    // 0.00099, so `logarithmic: true` was ignored without a word (#1341).
    // The linear escape is kept as a back-compat hold, so this only ever ADDS
    // a log scale and never takes one away from a chart that has it today.
    const spansABase =
      y.logarithmic && this._logDomainSpan(minY, maxY, y.logBase) >= 1
    const validLogScale = y.logarithmic && (spansABase || range > 5)

    if (y.logarithmic && !validLogScale) {
      gl.invalidLogScale = true
    }

    if (validLogScale) {
      gl.allSeriesCollapsed = false
      // tickAmount never reached the log generators, so a log axis emitted one
      // label per base multiple no matter what was configured: a 1..1e9 domain
      // printed ten labels whether you asked for two or six (#4873, #3345).
      const logTickAmount = this._resolveLogTickAmount(y)
      ;/** @type {any} */ (gl).yAxisScale[index] = y.forceNiceScale
        ? this.logarithmicScaleNice(minY, maxY, y.logBase, logTickAmount)
        : this.logarithmicScale(minY, maxY, y.logBase, logTickAmount)
    } else {
      if (
        maxY === -Number.MAX_VALUE ||
        !Utils.isNumber(maxY) ||
        minY === Number.MAX_VALUE ||
        !Utils.isNumber(minY)
      ) {
        // no data in the chart.
        // Either all series collapsed or user passed a blank array.
        // Show the user's yaxis with their scale options but with a range.
        ;/** @type {any} */ (gl).yAxisScale[index] = this.niceScale(
          Number.MIN_VALUE,
          0,
          index,
        )
      } else {
        // there is some data. Turn off the allSeriesCollapsed flag
        gl.allSeriesCollapsed = false
        ;/** @type {any} */ (gl).yAxisScale[index] = this.niceScale(
          minY,
          maxY,
          index,
        )
      }
    }
  }

  /**
   * @param {number} minX
   * @param {number} maxX
   */
  setXScale(minX, maxX) {
    const w = this.w
    const gl = w.globals
    if (maxX === -Number.MAX_VALUE || !Utils.isNumber(maxX)) {
      // no data in the chart. Either all series collapsed or user passed a blank array
      gl.xAxisScale = this.linearScale(0, 10, 10)
    } else {
      const x = w.config.xaxis
      // the same test Range uses before it applies xaxis.max
      const fixedMax = typeof x.max === 'number'
      // a streaming range window wins over the step
      let step = x.range === undefined ? x.stepSize : undefined
      // A step fixes the tick count and the axis ends on the last step. One
      // too fine to draw keeps the default count instead.
      let fit = step > 0 && !gl.isBarHorizontal && x.type !== 'datetime'
      const defaultTicks = gl.xTickAmount
      if (fit && fixedMax) {
        // A fixed max can't move, so like niceScale() does for the y axis the
        // step is only used when it divides the range; otherwise, or when a
        // tickAmount is also set, max and the tick count win as before. A
        // zoom writes min and max wherever the drag ended, so a zoomed window
        // keeps the default ticks rather than switching to step ticks only
        // when its width happens to divide.
        const n = Math.round((maxX - minX) / step)
        const divides = n >= 1 && Math.abs((maxX - minX) / step - n) < 1e-9
        if (
          divides &&
          n <= 1e3 &&
          x.tickAmount === undefined &&
          !w.interact.zoomed
        ) {
          gl.xTickAmount = n
        } else {
          step = undefined
        }
        fit = false
      } else if (fit) {
        const n = Math.ceil((maxX - minX) / step - 1e-9)
        n > 1e3 ? (step = undefined) : (gl.xTickAmount = n)
      }

      let s = this.linearScale(minX, maxX, gl.xTickAmount, 0, step)
      if (fit && step) {
        // linearScale rounds the step, so it can fall short of the data
        while (s.niceMax < maxX && gl.xTickAmount < 1e3)
          s = this.linearScale(minX, maxX, ++gl.xTickAmount, 0, step)
        if (s.niceMax < maxX) {
          // a step that never reaches the data keeps the default count
          gl.xTickAmount = defaultTicks
          s = this.linearScale(minX, maxX, defaultTicks)
        } else {
          gl.maxX = s.niceMax
        }
      }
      gl.xAxisScale = s
    }
    return gl.xAxisScale
  }

  scaleMultipleYAxes() {
    const cnf = this.w.config
    const gl = this.w.globals

    this.coreUtils.setSeriesYAxisMappings()

    const axisSeriesMap = gl.seriesYAxisMap
    const minYArr = gl.minYArr
    const maxYArr = gl.maxYArr

    // Axes opted in to share a zero baseline are deferred so we can compute a
    // common zero ratio after every axis's natural min/max is known.
    /** @type {Array<{ ai: number, minY: number, maxY: number }>} */
    const alignZeroParticipants = []
    const canAlignZero = !gl.isBarHorizontal

    // Compute min..max for each yaxis
    gl.allSeriesCollapsed = true
    /**
     * @param {number[]} axisSeries
     * @param {number} ai
     */
    axisSeriesMap.forEach((axisSeries, ai) => {
      /** @type {any[]} */
      const groupNames = []
      /**
       * @param {number} as
       */
      axisSeries.forEach((as) => {
        const group = /** @type {Record<string,any>} */ (cnf.series[as])?.group
        if (groupNames.indexOf(group) < 0) {
          groupNames.push(group)
        }
      })
      if (axisSeries.length > 0) {
        let minY = Number.MAX_VALUE
        let maxY = -Number.MAX_VALUE
        let lowestY = minY
        let highestY = maxY
        let seriesType
        if (cnf.chart.stacked) {
          // Series' on this axis with the same group name will be stacked.
          // Sum series in each group separately
          const mapSeries = new Array(gl.dataPoints).fill(0)
          /** @type {any[]} */
          const sumSeries = []
          /** @type {any[]} */
          const posSeries = []
          /** @type {any[]} */
          const negSeries = []
          groupNames.forEach(() => {
            sumSeries.push(mapSeries.map(() => Number.MIN_VALUE))
            posSeries.push(mapSeries.map(() => Number.MIN_VALUE))
            negSeries.push(mapSeries.map(() => Number.MIN_VALUE))
          })
          for (let i = 0; i < axisSeries.length; i++) {
            // Assume chart type but the first series that has a type overrides.
            if (
              !seriesType &&
              /** @type {Record<string,any>} */ (cnf.series[axisSeries[i]]).type
            ) {
              seriesType = /** @type {Record<string,any>} */ (cnf.series[axisSeries[i]]).type
            }
            // Sum all series for this yaxis at each corresponding datapoint
            // For bar and column charts we need to keep positive and negative
            // values separate, for each group separately.
            const si = axisSeries[i]
            const collapsed = !(
              gl.collapsedSeriesIndices.indexOf(si) < 0 &&
              gl.ancillaryCollapsedSeriesIndices.indexOf(si) < 0
            )
            if (!collapsed) {
              gl.allSeriesCollapsed = false
              groupNames.forEach((gn, gni) => {
                // Undefined group names will be grouped together as their own
                // group.
                if (/** @type {Record<string,any>} */ (cnf.series[si]).group === gn) {
                  for (
                    let j = 0;
                    j < this.w.seriesData.series[si].length;
                    j++
                  ) {
                    const val = this.w.seriesData.series[si][j]
                    if (val >= 0) {
                      posSeries[gni][j] += val
                    } else {
                      negSeries[gni][j] += val
                    }
                    sumSeries[gni][j] += val
                    // For non bar-like series' we need these point max/min values.
                    lowestY = Math.min(lowestY, val)
                    highestY = Math.max(highestY, val)
                  }
                }
              })
            }
          }
          if (!seriesType) {
            seriesType = cnf.chart.type
          }
          if (seriesType === 'bar' || seriesType === 'column') {
            groupNames.forEach((gn, gni) => {
              minY = Math.min(minY, Math.min.apply(null, negSeries[gni]))
              maxY = Math.max(maxY, Math.max.apply(null, posSeries[gni]))
            })
          } else {
            groupNames.forEach((gn, gni) => {
              lowestY = Math.min(lowestY, Math.min.apply(null, sumSeries[gni]))
              highestY = Math.max(
                highestY,
                Math.max.apply(null, sumSeries[gni]),
              )
            })
            minY = lowestY
            maxY = highestY
          }
          if (minY === Number.MIN_VALUE && maxY === Number.MIN_VALUE) {
            // No series data
            maxY = -Number.MAX_VALUE
          }
        } else {
          for (let i = 0; i < axisSeries.length; i++) {
            const si = axisSeries[i]
            minY = Math.min(minY, minYArr[si])
            maxY = Math.max(maxY, maxYArr[si])
            const collapsed = !(
              gl.collapsedSeriesIndices.indexOf(si) < 0 &&
              gl.ancillaryCollapsedSeriesIndices.indexOf(si) < 0
            )
            if (!collapsed) {
              gl.allSeriesCollapsed = false
            }
          }
        }
        const yaxe = cnf.yaxis[ai]
        // A function bound that returns nothing usable leaves the data extent.
        minY = this.resolveBound(yaxe.min, minY) ?? minY
        maxY = this.resolveBound(yaxe.max, maxY) ?? maxY

        // Determine whether this axis joins the zero-alignment group. User-set
        // min/max win over alignment (silent override would violate intent),
        // log axes have no zero in log space, and unresolved bounds are skipped.
        const participates =
          canAlignZero &&
          yaxe.alignZero === true &&
          !yaxe.logarithmic &&
          yaxe.min === undefined &&
          yaxe.max === undefined &&
          gl.ignoreYAxisIndexes.indexOf(ai) < 0 &&
          Utils.isNumber(minY) &&
          Utils.isNumber(maxY)

        if (participates) {
          alignZeroParticipants.push({ ai, minY, maxY })
        } else {
          // Set the scale for this yaxis
          this.setYScaleForIndex(ai, minY, maxY)
          // Set individual series min and max to nice values
          /**
           * @param {number} si
           */
          axisSeries.forEach((si) => {
            minYArr[si] = gl.yAxisScale[ai].niceMin
            maxYArr[si] = gl.yAxisScale[ai].niceMax
          })
        }
      } else {
        // No series referenced by this yaxis
        this.setYScaleForIndex(ai, 0, -Number.MAX_VALUE)
      }
    })

    // Second pass: align the y=0 pixel position across opted-in axes. We run
    // niceScale first on each participant's natural bounds so the tick step
    // and rounding are honored, then extend the bottom (or top) tick(s) of
    // each axis so the post-niceScale ratio matches R* — defined as the max
    // of natural ratios so no mixed-sign axis loses its negative range.
    if (alignZeroParticipants.length >= 2) {
      // Pass 2a: run niceScale on each participant's natural bounds.
      alignZeroParticipants.forEach((p) => {
        this.setYScaleForIndex(p.ai, p.minY, p.maxY)
        axisSeriesMap[p.ai].forEach((si) => {
          minYArr[si] = gl.yAxisScale[p.ai].niceMin
          maxYArr[si] = gl.yAxisScale[p.ai].niceMax
        })
      })

      // Pass 2b: target ratio from post-niceScale bounds (niceScale may have
      // rounded values outward, so natural ratios are no longer reliable).
      let targetRatio = 0
      alignZeroParticipants.forEach((p) => {
        const scale = gl.yAxisScale[p.ai]
        const range = scale.niceMax - scale.niceMin
        if (range > 0) {
          const r = -scale.niceMin / range
          if (r > targetRatio) targetRatio = r
        }
      })
      if (targetRatio > 1) targetRatio = 1
      if (targetRatio < 0) targetRatio = 0

      // Pass 2c: rebuild each participant's tick array with a step sized to
      // the new range so we keep tick counts reasonable AND land close to R*.
      // For each axis we (a) compute the exact target bound that satisfies R*,
      // (b) pick a nice step that yields roughly the original tick count over
      // the new range, then (c) snap both bounds to step multiples. The
      // residual ratio drift is bounded by one step / new-range.
      /** @param {number} raw */
      const niceRoundUp = (raw) => {
        if (raw <= 0) return 1
        const mag = Math.floor(Math.log10(raw))
        const magPow = Math.pow(10, mag)
        const msd = raw / magPow // in [1, 10)
        let mult
        if (msd <= 1 + 1e-9) mult = 1
        else if (msd <= 2 + 1e-9) mult = 2
        else if (msd <= 2.5 + 1e-9) mult = 2.5
        else if (msd <= 5 + 1e-9) mult = 5
        else mult = 10
        return mult * magPow
      }

      alignZeroParticipants.forEach((p) => {
        const scale = gl.yAxisScale[p.ai]
        if (!scale.result || scale.result.length < 2) return
        const range = scale.niceMax - scale.niceMin
        if (range <= 0) return
        const r = -scale.niceMin / range
        if (Math.abs(r - targetRatio) <= 1e-9) return

        // Direction: positive-leaning (r < R*) extends min down,
        // negative-leaning (r > R*) extends max up.
        const extendMin = r < targetRatio && targetRatio < 1 - 1e-9
        const extendMaxOnly = !extendMin && r > targetRatio && targetRatio > 1e-9
        if (!extendMin && !extendMaxOnly) return

        const targetNiceMin = extendMin
          ? (-targetRatio * scale.niceMax) / (1 - targetRatio)
          : scale.niceMin
        const targetNiceMax = extendMaxOnly
          ? (-scale.niceMin * (1 - targetRatio)) / targetRatio
          : scale.niceMax

        const newRange = targetNiceMax - targetNiceMin
        if (newRange <= 0) return
        const desiredTicks = Math.max(scale.result.length, 5)
        const newStep = niceRoundUp(newRange / Math.max(desiredTicks - 1, 1))
        if (newStep <= 0) return

        let newNiceMin
        let newNiceMax
        if (extendMin) {
          // Snap min down to a step multiple, then derive max from R* so
          // alignment stays exact. Grow max further if data demands it.
          newNiceMin = Math.floor(targetNiceMin / newStep + 1e-9) * newStep
          const requiredMax =
            targetRatio > 1e-9
              ? (newNiceMin * (targetRatio - 1)) / targetRatio
              : scale.niceMax
          const maxNeeded = Math.max(requiredMax, scale.niceMax)
          newNiceMax = Math.ceil(maxNeeded / newStep - 1e-9) * newStep
        } else {
          // Symmetric: snap max up, derive min from R*.
          newNiceMax = Math.ceil(targetNiceMax / newStep - 1e-9) * newStep
          const requiredMin =
            targetRatio < 1 - 1e-9
              ? (-targetRatio * newNiceMax) / (1 - targetRatio)
              : scale.niceMin
          const minNeeded = Math.min(requiredMin, scale.niceMin)
          newNiceMin = Math.floor(minNeeded / newStep + 1e-9) * newStep
        }

        scale.result = []
        for (
          let v = newNiceMin;
          v <= newNiceMax + newStep * 1e-9;
          v = Utils.preciseAddition(v, newStep)
        ) {
          scale.result.push(Utils.stripNumber(v, 7))
        }
        scale.niceMin = newNiceMin
        scale.niceMax = newNiceMax
        axisSeriesMap[p.ai].forEach((si) => {
          minYArr[si] = scale.niceMin
          maxYArr[si] = scale.niceMax
        })
      })
    } else if (alignZeroParticipants.length === 1) {
      // Single opt-in is a no-op for alignment; still finalize its scale.
      const p = alignZeroParticipants[0]
      this.setYScaleForIndex(p.ai, p.minY, p.maxY)
      axisSeriesMap[p.ai].forEach((si) => {
        minYArr[si] = gl.yAxisScale[p.ai].niceMin
        maxYArr[si] = gl.yAxisScale[p.ai].niceMax
      })
    }
  }
}
