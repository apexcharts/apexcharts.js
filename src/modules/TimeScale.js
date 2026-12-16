// @ts-check
import DateTime from '../utils/DateTime'
import Dimensions from './dimensions/Dimensions'
import Graphics from './Graphics'
import AxesUtils from './axes/AxesUtils'

const SECOND = 1000
const MINUTE = 60 * SECOND
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR
const WEEK = 7 * DAY
const APPROX_MONTH = 30 * DAY
const APPROX_YEAR = 365 * DAY

// Sub-day units, whose length in ms never changes.
/** @type {Record<string, number>} */
const FIXED_MS = { second: SECOND, minute: MINUTE, hour: HOUR }

const MIN_ZOOM_DAYS = 10 / (24 * 60 * 60)

// Ladder of "nice" tick intervals, ordered from finest to coarsest.
// Each entry is { unit, step, approxMs }. `approxMs` is used only by the
// picker to estimate tick count for a span; actual generation uses calendar-
// aware addInterval, so month/year ticks land on the correct boundaries
// regardless of variable month length, leap years, or DST.
//
// Step values are constrained so the unit divides the step cleanly:
//   second/minute step ∈ {1, 5, 15, 30}  (divides 60)
//   hour          step ∈ {1, 3, 6, 12}   (divides 24)
//   day           step = 1
//   week          step ∈ {1, 2}
//   month         step ∈ {1, 3, 6}       (divides 12)
//   year          step ∈ {1, 2, 5, 10, 25, 50, 100}
const TICK_LADDER = [
  { unit: 'second', step: 1, approxMs: SECOND },
  { unit: 'second', step: 5, approxMs: 5 * SECOND },
  { unit: 'second', step: 15, approxMs: 15 * SECOND },
  { unit: 'second', step: 30, approxMs: 30 * SECOND },
  { unit: 'minute', step: 1, approxMs: MINUTE },
  { unit: 'minute', step: 5, approxMs: 5 * MINUTE },
  { unit: 'minute', step: 15, approxMs: 15 * MINUTE },
  { unit: 'minute', step: 30, approxMs: 30 * MINUTE },
  { unit: 'hour', step: 1, approxMs: HOUR },
  { unit: 'hour', step: 3, approxMs: 3 * HOUR },
  { unit: 'hour', step: 6, approxMs: 6 * HOUR },
  { unit: 'hour', step: 12, approxMs: 12 * HOUR },
  { unit: 'day', step: 1, approxMs: DAY },
  { unit: 'day', step: 2, approxMs: 2 * DAY },
  { unit: 'week', step: 1, approxMs: WEEK },
  { unit: 'week', step: 2, approxMs: 2 * WEEK },
  { unit: 'month', step: 1, approxMs: APPROX_MONTH },
  { unit: 'month', step: 3, approxMs: 3 * APPROX_MONTH },
  { unit: 'month', step: 6, approxMs: 6 * APPROX_MONTH },
  { unit: 'year', step: 1, approxMs: APPROX_YEAR },
  { unit: 'year', step: 2, approxMs: 2 * APPROX_YEAR },
  { unit: 'year', step: 5, approxMs: 5 * APPROX_YEAR },
  { unit: 'year', step: 10, approxMs: 10 * APPROX_YEAR },
  { unit: 'year', step: 25, approxMs: 25 * APPROX_YEAR },
  { unit: 'year', step: 50, approxMs: 50 * APPROX_YEAR },
  { unit: 'year', step: 100, approxMs: 100 * APPROX_YEAR },
]

const DEFAULT_TICK_COUNT = 10

/**
 * v6 single-interval TimeScale — replaces the v5 multi-generator approach
 * with one calendar-aware algorithm:
 *
 *   1. Pick a single {unit, step} interval that yields ~10 ticks
 *   2. Walk calendar boundaries via ceilToBoundary + addInterval (uniform stride)
 *   3. Format with a range-aware format string that folds coarser context into
 *      every label (e.g. month-scale spanning years renders "Mar 2023" not
 *      "Mar"). All labels use the same format — no mix-and-match between units.
 *
 * Public output contract (`w.labelData.timescaleLabels[i]`):
 *   { dateString, position, value, unit, year, month }
 *
 * @module TimeScale
 */
class TimeScale {
  /**
   * @param {import('../types/internal').ChartStateW} w
   * @param {import('../types/internal').ChartContext} ctx
   */
  constructor(w, ctx) {
    this.w = w
    this.ctx = ctx // needed for new Dimensions(this.ctx) recalc
    /** @type {{ unit: string, step: number, approxMs: number } | null} */
    this.tickInterval = null
    /** @type {Array<any>} */
    this.timeScaleArray = []
    this.utc = w.config.xaxis.labels.datetimeUTC
    // Per-label priority from datetimeBoundaries, null when it is off.
    /** @type {number[] | null} */
    this.labelRanks = null
    // Index of the tick formatted as the first drawn one, -1 when none.
    this.labelFirst = -1
  }

  /**
   * Compute raw ticks for a datetime axis spanning [minX, maxX]. Single
   * uniform stride — one unit, no promotion, no calendar-boundary overlay.
   * Context (year, day) is folded into each label's format string at
   * `formatDates` time, not split across promoted ticks.
   *
   * @param {number} minX
   * @param {number} maxX
   * @returns {Array<any>} raw ticks (pre-formatting). Pass to recalcDimensionsBasedOnFormat for the final timescaleLabels.
   */
  calculateTimeScaleTicks(minX, maxX) {
    const w = this.w

    if (w.globals.allSeriesCollapsed) {
      w.labelData.labels = []
      w.labelData.timescaleLabels = []
      this.timeScaleArray = []
      return []
    }

    const span = maxX - minX
    const daysDiff = span / DAY

    // Zoom-flag bookkeeping (preserved from v5)
    w.interact.disableZoomIn = false
    w.interact.disableZoomOut = false
    if (daysDiff < MIN_ZOOM_DAYS) {
      w.interact.disableZoomIn = true
    } else if (daysDiff > 50000) {
      w.interact.disableZoomOut = true
    }

    const targetCount = Number.isFinite(w.config.xaxis.tickAmount)
      ? /** @type {number} */ (w.config.xaxis.tickAmount)
      : DEFAULT_TICK_COUNT

    this.tickInterval = pickInterval(span, targetCount)

    const ticks = this.generateBaseTicks(minX, maxX, this.tickInterval)
    this.timeScaleArray = ticks
    return ticks
  }

  /**
   * Walk the interval stride from `minX` to `maxX`. Every tick carries
   * `unit: interval.unit` — no promotion, no snapping. Uniform spacing is
   * guaranteed.
   *
   * @param {number} minX
   * @param {number} maxX
   * @param {{ unit: string, step: number }} interval
   * @returns {Array<any>}
   */
  generateBaseTicks(minX, maxX, interval) {
    const w = this.w
    const dt = new DateTime(w)
    const isUTC = this.utc
    const gridWidth = w.layout.gridWidth
    const span = maxX - minX

    const ticks = []
    let t = dt.ceilToBoundary(
      minX,
      /** @type {any} */ (interval.unit),
      interval.step,
      isUTC,
    )

    let iter = 0
    const MAX_ITER = 5000

    while (t <= maxX && iter < MAX_ITER) {
      const f = dt.getDateFields(t, isUTC)
      const position = span > 0 ? ((t - minX) / span) * gridWidth : 0

      ticks.push({
        timestamp: t,
        position,
        unit: interval.unit,
        year: f.year,
        month: f.month + 1,
        day: f.date,
        hour: f.hour,
        minute: f.minute,
        second: f.second,
        value: t,
      })

      // The local clock steps over the hour a fall-back repeats (02:00 CEST
      // + 1h reads 03:00, two real hours on) and, from inside it, back into
      // its first pass. Below a day, step by elapsed time when that lands on
      // a boundary too, so the repeated hour keeps its ticks.
      const unit = /** @type {any} */ (interval.unit)
      const fixedMs = isUTC ? 0 : FIXED_MS[unit] || 0
      const elapsed = t + interval.step * fixedMs
      t =
        fixedMs &&
        dt.ceilToBoundary(elapsed, unit, interval.step, false) === elapsed
          ? elapsed
          : dt.addInterval(t, unit, interval.step, isUTC)
      iter++
    }

    return ticks
  }

  /**
   * Public entry called from Core.js after calculateTimeScaleTicks. Formats
   * the raw ticks into display labels, removes overlapping entries, writes
   * the result to `w.labelData.timescaleLabels`, and re-runs Dimensions to
   * lay out the grid based on the final label widths.
   *
   * @param {Array<any>} rawTicks
   */
  recalcDimensionsBasedOnFormat(rawTicks) {
    const w = this.w
    /** @type {Set<number>} */
    const excluded = new Set()

    const live = (/** @type {Array<any>} */ list) =>
      list.filter((_, i) => !excluded.has(i))

    const thin = () => {
      const formatted = this.formatDates(rawTicks, excluded)
      const ranks = this.labelRanks
      const filtered = ranks
        ? this.removeOverlappingTS(live(formatted), live(ranks))
        : this.removeOverlappingTS(formatted)
      return { formatted, ranks, filtered }
    }

    // Every round and pass that does not return excludes at least one more
    // tick, and only rawTicks.length ticks can be excluded, so this ends.
    for (let pass = 0; ; pass++) {
      let { formatted, ranks, filtered } = thin()
      // datetimeBoundaries: a first label the thinning dropped for a
      // boundary is not drawn, so the next tick must carry the context.
      while (ranks && this.labelFirst >= 0) {
        if (filtered.includes(formatted[this.labelFirst])) break
        excluded.add(this.labelFirst)
        ;({ formatted, ranks, filtered } = thin())
      }
      w.labelData.timescaleLabels = filtered.slice()

      // Dependency cycle: tick positions depend on gridWidth, which depends on
      // the labels we just computed. Recompute Dimensions once with the final
      // labels so the grid lays out correctly.
      const dimensions = new Dimensions(this.w, this.ctx)
      const layoutState = dimensions.plotCoords()
      this.ctx._writeLayoutCoords(layoutState.layout)

      // datetimeBoundaries: an edge label the layout then blanks (too wide
      // for the space past the grid) must not hold room in the thinning or
      // stand as the one label carrying the date. Drop it and lay out again.
      if (!ranks || filtered.length < 2) return
      const capped = pass >= MAX_EDGE_PASSES
      const before = excluded.size
      if (w.globals.skipFirstTimelinelabel || this._leftOfGrid(filtered[0])) {
        // The first label carries the date, so it is never left undrawn.
        // Past the cap, skip to the first tick far enough in for a label
        // this wide (dimensions/XAxis lets one reach width / 1.75 left of
        // its tick), but never past the next drawn label.
        const first = formatted.indexOf(filtered[0])
        let to = first + 1
        if (capped) {
          const next = formatted.indexOf(filtered[1])
          const reach =
            new Graphics(w).getTextRects(
              filtered[0].value,
              w.config.xaxis.labels.style.fontSize,
            ).width / 1.75
          while (to < next && formatted[to].position < reach) to++
        }
        for (let i = first; i < to; i++) excluded.add(i)
      }
      if (!capped && w.globals.skipLastTimelinelabel) {
        excluded.add(formatted.indexOf(filtered[filtered.length - 1]))
      }
      if (excluded.size === before) return
    }
  }

  /**
   * datetimeBoundaries: true when XAxis will skip this label as lying wholly
   * left of the grid (a tick before the first data point), so it cannot be
   * the tick that carries the date.
   *
   * @param {any} label
   * @returns {boolean}
   */
  _leftOfGrid(label) {
    const w = this.w
    if (w.globals.isBarHorizontal) return false
    const rect = new AxesUtils(w).labelTextRect(
      label.value,
      w.config.xaxis.labels.style.fontSize,
    )
    return AxesUtils.isLeftOfGrid(label.position, rect.width)
  }

  /**
   * Format each raw tick into a display label. All ticks share one
   * effective format computed once from the interval unit and the data
   * range — when the range spans coarser units, the base format from
   * `datetimeFormatter[unit]` is automatically extended with the higher-
   * unit context (e.g. month-scale spanning years → `MMM yyyy`, hour-scale
   * spanning days → `dd MMM HH:mm`). A user-supplied `xaxis.labels.format`
   * overrides everything.
   *
   * @param {Array<any>} rawTicks
   * @param {Set<number> | null} [excluded] datetimeBoundaries: indices the
   *   layout will not draw, so they cannot be the tick that carries the date
   * @returns {Array<any>}
   */
  formatDates(rawTicks, excluded = null) {
    const w = this.w
    const dt = new DateTime(w)
    const userFormat = w.config.xaxis.labels.format
    const dtFmt = w.config.xaxis.labels.datetimeFormatter
    const isUTC = this.utc

    const pad = (/** @type {number} */ n, len = 2) =>
      String(n).padStart(len, '0')

    const effectiveFormat = userFormat
      ? userFormat
      : this._effectiveFormat(rawTicks, dtFmt)

    const boundaries =
      !userFormat && w.config.xaxis.labels.datetimeBoundaries
        ? this._boundaryFormats(rawTicks, dtFmt, excluded)
        : null
    const formats = boundaries && boundaries.formats
    const kinds = boundaries && boundaries.kinds
    const first = boundaries ? boundaries.first : -1
    this.labelRanks = boundaries && boundaries.ranks
    this.labelFirst = first
    // datetimeBoundaries keeps the time scale with a formatter (Core), so it
    // is called here, before the thinning measures the text it returns.
    const userFormatter = kinds && w.config.xaxis.labels.formatter
    const dateFormatter = dt.formatDate.bind(dt)

    return rawTicks.map((tick, i) => {
      const date = dt.getDate(tick.timestamp)
      /** @type {any} */
      let value = dt.formatDate(date, formats ? formats[i] : effectiveFormat)
      if (kinds && typeof userFormatter === 'function') {
        const out = userFormatter(tick.timestamp, tick.timestamp, {
          i,
          dateFormatter,
          w,
          boundary: kinds[i],
          isFirst: i === first,
          defaultLabel: value,
        })
        value = out == null ? '' : Array.isArray(out) ? out : String(out)
      }

      // Build the ISO-like dateString from raw fields rather than via
      // formatDate, because `T` is interpreted as the AM/PM token in
      // formatDate's grammar. UTC mode appends 'Z'; local mode emits no tz
      // suffix (mirrors v5 behavior).
      const ds =
        `${tick.year}-${pad(tick.month)}-${pad(tick.day)}` +
        `T${pad(tick.hour)}:${pad(tick.minute)}:${pad(tick.second)}` +
        `.000${isUTC ? 'Z' : ''}`

      return {
        dateString: ds,
        position: tick.position,
        value,
        unit: tick.unit,
        year: tick.year,
        month: tick.month,
        // Only with datetimeBoundaries, so the default labels keep their shape.
        ...(kinds && { boundary: kinds[i] }),
      }
    })
  }

  /**
   * Pick the format string used for every tick this render. Folds coarser
   * context into the base `datetimeFormatter[unit]` when the data range
   * spans it. Skipped when the base format already references the higher
   * unit's tokens (so user customizations aren't doubled).
   *
   * @param {Array<any>} rawTicks
   * @param {Record<string, string>} dtFmt
   * @param {string} [unitOverride] datetimeBoundaries: fold a boundary
   *   unit's format instead of the stride's
   * @param {string | null} [minSpan] datetimeBoundaries: fold at least this
   *   coarser unit, as if the range spanned it
   * @returns {string}
   */
  _effectiveFormat(rawTicks, dtFmt, unitOverride, minSpan) {
    if (rawTicks.length === 0) return dtFmt.day || 'dd MMM'

    const unit =
      unitOverride ||
      (this.tickInterval && this.tickInterval.unit) ||
      rawTicks[0].unit
    const base = dtFmt[unit === 'week' ? 'day' : unit] || dtFmt.day || 'dd MMM'

    const { spansYears, spansDays } = rangeSpans(rawTicks, minSpan)

    const hasYearToken = /(^|[^\\])y/.test(base)
    const hasMonthToken = /(^|[^\\])M/.test(base)
    const hasDayToken = /(^|[^\\])d/.test(base)

    if (unit === 'month' || unit === 'week') {
      if (spansYears && !hasYearToken) return base + ' yyyy'
      return base
    }
    if (unit === 'day') {
      if (spansYears && !hasYearToken) return base + ' yyyy'
      return base
    }
    if (unit === 'hour' || unit === 'minute' || unit === 'second') {
      if (spansDays && !hasDayToken && !hasMonthToken) {
        const dayFormat = dtFmt.day || 'dd MMM'
        const needsYear =
          spansYears && !hasYearToken && !/(^|[^\\])y/.test(dayFormat)
        // Preserve a trailing literal backslash when joining the formats.
        const prefix = dayFormat.replace(/(^|[^\\])((?:\\\\)*\\)$/, '$1$2\\')
        return needsYear ? prefix + ' yyyy ' + base : prefix + ' ' + base
      }
      return base
    }
    return base
  }

  /**
   * datetimeBoundaries: `_effectiveFormat`, plus the month when the `day`
   * format has none (`dd`), so a label that opens the axis or crosses into
   * a month names it. The plain v8 fold adds only the year. A weekday-only
   * format (`ddd`) names no date, so these labels show the date in its
   * place (`24 Feb`, not `Wed 24 Feb`): it is fixed here, never shortened
   * during layout, and plain ticks keep the weekday. Hour and minute
   * strides put that date before the time (`01 Feb 03:00`), as the v8 fold
   * does with the bare `day` format.
   *
   * @param {Array<any>} ticks
   * @param {Record<string, string>} dtFmt
   * @param {string} [unitOverride]
   * @param {string | null} [minSpan]
   * @returns {string}
   */
  _foldedFormat(ticks, dtFmt, unitOverride, minSpan) {
    const unit =
      unitOverride ||
      (this.tickInterval && this.tickInterval.unit) ||
      ticks[0].unit
    let day = dtFmt.day || 'dd MMM'
    const { spansYears, spansMonths } = rangeSpans(ticks, minSpan)
    if (spansMonths && !/(^|[^\\])M/.test(day)) {
      const userYear = /(^|[^\\])y/.test(day)
      // A weekday-only format (no day of the month; escaped characters are
      // literals, not tokens) names the date instead: `22 Dec 2026`. A year
      // the user's format showed (`dddd yyyy`) stays.
      if (!/(^|[^d])d{1,2}(?!d)/.test(day.replace(/\\./g, ''))) day = 'dd'
      const year =
        (spansYears || userYear) && !/(^|[^\\])y/.test(day) ? ' yyyy' : ''
      if (unit === 'day' || unit === 'week') return day + ' MMM' + year
      const base = dtFmt[unit]
      if (
        (unit === 'hour' || unit === 'minute' || unit === 'second') &&
        base &&
        !/(^|[^\\])[dMy]/.test(base)
      ) {
        // Preserve a trailing literal backslash when joining the formats.
        const prefix = day.replace(/(^|[^\\])((?:\\\\)*\\)$/, '$1$2\\')
        return prefix + ' MMM' + year + ' ' + base
      }
    }
    return this._effectiveFormat(ticks, dtFmt, unitOverride, minSpan)
  }

  /**
   * Per-tick formats for `xaxis.labels.datetimeBoundaries`. Positions stay on
   * the uniform stride; only the text changes. A tick on a boundary of a
   * unit coarser than the stride takes that unit's formatter, the rest take
   * the bare stride formatter.
   *
   * A tick that enters a new coarser period without landing on its start (a
   * 2-day stride over Jan 1, or every day after DST skips midnight and the
   * stride drifts to 01:00) takes the folded format for that crossing, so
   * the year, month or date is not lost. The first drawn tick keeps the
   * folded format of the whole range, so the axis never opens on a bare
   * "06:00" (with nothing crossed, that format equals the bare one); a
   * boundary label there folds its own unit's format the same way. Ticks
   * dropped before it pass on the boundaries they marked.
   *
   * Ranks order the labels for overlap thinning: labels that add context
   * by the unit they mark, then the first drawn tick, plain stride labels
   * last.
   *
   * Ticks keep reporting the stride unit: the label text is all that differs.
   *
   * @param {Array<any>} rawTicks
   * @param {Record<string, string>} dtFmt
   * @param {Set<number> | null} [excluded] ticks the layout will not draw
   * @returns {{ formats: string[], ranks: number[], kinds: Array<string | null>, first: number }}
   */
  _boundaryFormats(rawTicks, dtFmt, excluded = null) {
    if (rawTicks.length === 0) {
      return { formats: [], ranks: [], kinds: [], first: -1 }
    }
    const unit =
      (this.tickInterval && this.tickInterval.unit) || rawTicks[0].unit
    const base = dtFmt[unit === 'week' ? 'day' : unit] || dtFmt.day || 'dd MMM'
    const rank = UNIT_RANK[unit] ?? Infinity
    /** @type {number[]} */
    const ranks = []
    // The boundary each label marks, for the formatter and the CSS hook.
    /** @type {Array<string | null>} */
    const kinds = []
    let firstDrawn = -1

    let firstHit = false

    const formats = rawTicks.map((tick, i) => {
      const isFirst = firstDrawn < 0 && (!excluded || !excluded.has(i))
      if (isFirst) firstDrawn = i
      const b = boundaryUnit(tick)
      const hit = b && UNIT_RANK[b] > rank && dtFmt[b] ? b : null
      const c = i > 0 ? crossedUnit(rawTicks[i - 1], tick) : null
      const crossed = c && UNIT_RANK[c] > rank ? c : null
      if (crossed && (!hit || UNIT_RANK[crossed] > UNIT_RANK[hit])) {
        const fmt = this._foldedFormat([rawTicks[i - 1], tick], dtFmt)
        // A day stride entering a new month inside one year folds to the
        // bare 'dd MMM': no added context, so no priority in the thinning.
        if (fmt !== base) {
          ranks.push(UNIT_RANK[crossed] + 1)
          kinds.push(crossed)
          return fmt
        }
      }
      if (isFirst) firstHit = !!hit
      ranks.push(hit ? UNIT_RANK[hit] + 1 : 0)
      kinds.push(hit)
      return hit ? dtFmt[hit] : base
    })
    if (firstDrawn >= 0) {
      // A boundary on a tick the layout dropped before the first drawn one
      // (a midnight label too wide for the left edge) still names its
      // period, so the first drawn tick keeps that context.
      /** @type {string | null} */
      let lost = null
      for (let i = 0; i < firstDrawn; i++) {
        const k = kinds[i]
        if (k && (!lost || UNIT_RANK[k] > UNIT_RANK[lost])) lost = k
      }
      // The axis opens with its context even when the first boundary is far
      // in (an hourly view from 06:00 shows no date until midnight). A
      // boundary label there still names the coarser periods the range
      // spans ('31 Dec 2026', not '31 Dec', when the axis runs into 2027).
      formats[firstDrawn] = this._foldedFormat(
        rawTicks,
        dtFmt,
        firstHit ? /** @type {string} */ (kinds[firstDrawn]) : undefined,
        lost,
      )
      // Above plain labels, below every boundary, so a wide first label
      // never pushes out the next day or year. When it loses, the layout
      // excludes it and the next drawn tick takes the context.
      if (!kinds[firstDrawn]) ranks[firstDrawn] = FIRST_RANK
    }
    return { formats, ranks, kinds, first: firstDrawn }
  }

  /**
   * Drop labels that would overlap their predecessor (when
   * `xaxis.labels.hideOverlappingLabels` is true). The first label is always
   * kept. Width is measured per-label unless all labels have the same string
   * length, in which case one measurement is reused.
   *
   * @param {Array<any>} arr
   * @param {number[] | null} [ranks] label priorities from datetimeBoundaries
   * @returns {Array<any>}
   */
  removeOverlappingTS(arr, ranks = null) {
    if (arr.length === 0) return []

    const w = this.w
    const graphics = new Graphics(w)

    if (ranks && w.config.xaxis.labels.hideOverlappingLabels) {
      return this._thinByRank(arr, ranks, graphics)
    }

    let equalLabelLengthFlag = false
    /** @type {number | undefined} */
    let constantLabelWidth
    if (
      arr[0].value &&
      arr.every((lb) => lb.value.length === arr[0].value.length)
    ) {
      equalLabelLengthFlag = true
      constantLabelWidth = graphics.getTextRects(
        arr[0].value,
        w.config.xaxis.labels.style.fontSize,
      ).width
    }

    let lastDrawnIndex = 0
    /** @type {Array<any>} */
    const filtered = arr
      .map((item, index) => {
        if (index === 0) return item
        if (!w.config.xaxis.labels.hideOverlappingLabels) return item

        const prevLabelWidth = equalLabelLengthFlag
          ? /** @type {number} */ (constantLabelWidth)
          : graphics.getTextRects(
              arr[lastDrawnIndex].value,
              w.config.xaxis.labels.style.fontSize,
            ).width
        const prevPos = arr[lastDrawnIndex].position
        const pos = item.position

        if (pos > prevPos + prevLabelWidth + 10) {
          lastDrawnIndex = index
          return item
        }
        return null
      })
      .filter((f) => f !== null)

    return filtered
  }

  /**
   * Overlap thinning for mixed label widths (datetimeBoundaries). Labels are
   * placed in rank order, so a day or year label wins over the plain stride
   * labels around it, and each is tested as centred text, the way the axis
   * draws it and AxesUtils.checkForOverflowingLabels later checks it.
   *
   * @param {Array<any>} arr
   * @param {number[]} ranks
   * @param {Graphics} graphics
   * @returns {Array<any>}
   */
  _thinByRank(arr, ranks, graphics) {
    const fontSize = this.w.config.xaxis.labels.style.fontSize
    const widths = arr.map(
      (lb) => graphics.getTextRects(lb.value, fontSize).width,
    )
    const clear = (/** @type {number} */ a, /** @type {number} */ b) =>
      Math.abs(arr[a].position - arr[b].position) >=
      (widths[a] + widths[b]) / 2 + AxesUtils.X_LABEL_GAP
    const order = arr
      .map((_, i) => i)
      .sort((a, b) => ranks[b] - ranks[a] || a - b)

    /** @type {number[]} */
    const kept = []
    for (const i of order) {
      let k = 0
      while (k < kept.length && kept[k] < i) k++
      if (
        (k === 0 || clear(kept[k - 1], i)) &&
        (k === kept.length || clear(kept[k], i))
      ) {
        kept.splice(k, 0, i)
      }
    }
    return kept.map((i) => arr[i])
  }
}

// Layout passes that drop blanked edge labels one tick at a time
// (datetimeBoundaries). Past them, a blanked first label skips ahead.
const MAX_EDGE_PASSES = 3

// Thinning rank of a first drawn tick that is not a boundary label: plain
// labels rank 0 and boundaries at least 2 (one above a unit finer than them).
const FIRST_RANK = 1

// Coarseness order for boundary labels. A week sits between day and month,
// so a Monday tick on midnight is not a boundary but one on the 1st is.
/** @type {Record<string, number>} */
const UNIT_RANK = {
  second: 0,
  minute: 1,
  hour: 2,
  day: 3,
  week: 3.5,
  month: 4,
  year: 5,
}

/**
 * The coarsest calendar unit a raw tick starts, read from the fields
 * generateBaseTicks stored (UTC or local, matching datetimeUTC).
 *
 * @param {{ month: number, day: number, hour: number, minute: number, second: number }} tick
 * @returns {string | null}
 */
function boundaryUnit(tick) {
  if (tick.second) return null
  if (tick.minute) return 'minute'
  if (tick.hour) return 'hour'
  if (tick.day !== 1) return 'day'
  if (tick.month !== 1) return 'month'
  return 'year'
}

/**
 * Which coarser periods a run of raw ticks spans, raised to at least
 * `minSpan` (a boundary on a tick the layout dropped).
 *
 * @param {Array<{ year: number, month: number, day: number }>} ticks
 * @param {string | null} [minSpan]
 * @returns {{ spansYears: boolean, spansMonths: boolean, spansDays: boolean }}
 */
function rangeSpans(ticks, minSpan) {
  const first = ticks[0]
  const last = ticks[ticks.length - 1]
  const min = minSpan ? UNIT_RANK[minSpan] : -1
  const spansYears = first.year !== last.year || min >= UNIT_RANK.year
  const spansMonths =
    spansYears || first.month !== last.month || min >= UNIT_RANK.month
  const spansDays =
    spansMonths || first.day !== last.day || min >= UNIT_RANK.day
  return { spansYears, spansMonths, spansDays }
}

/**
 * The coarsest calendar unit whose period differs between two raw ticks.
 *
 * @param {{ year: number, month: number, day: number, hour: number, minute: number }} a
 * @param {{ year: number, month: number, day: number, hour: number, minute: number }} b
 * @returns {string | null}
 */
function crossedUnit(a, b) {
  if (a.year !== b.year) return 'year'
  if (a.month !== b.month) return 'month'
  if (a.day !== b.day) return 'day'
  if (a.hour !== b.hour) return 'hour'
  if (a.minute !== b.minute) return 'minute'
  return null
}

/**
 * Pick the ladder interval whose duration is closest to span/targetCount in
 * log space. Mirrors d3-time's tick-interval selection (which uses a bisector
 * to choose between the two ladder entries straddling the target). Closest-
 * match in log space gives the same result without needing a sorted bisect.
 *
 * @param {number} span  in milliseconds
 * @param {number} targetCount
 * @returns {{ unit: string, step: number, approxMs: number }}
 */
function pickInterval(span, targetCount) {
  if (!Number.isFinite(targetCount) || targetCount <= 0) {
    targetCount = DEFAULT_TICK_COUNT
  }
  if (span <= 0) return TICK_LADDER[0]
  const targetMs = span / targetCount
  let best = TICK_LADDER[0]
  let bestDist = Infinity
  for (const interval of TICK_LADDER) {
    const dist = Math.abs(Math.log(interval.approxMs / targetMs))
    if (dist < bestDist) {
      bestDist = dist
      best = interval
    }
  }
  return best
}

export default TimeScale
