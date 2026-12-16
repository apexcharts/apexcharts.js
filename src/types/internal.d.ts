/**
 * internal.d.ts — Phase 2 typed interfaces for ApexCharts internal contracts
 *
 * These types describe the *internal* data model only. They are NOT part of the
 * public API. The public API surface lives in types/apexcharts.d.ts.
 *
 * Key design decisions:
 *  - ChartGlobals types the canonical flat `w.globals` object.
 *  - Each slice (SeriesData, LayoutCoords, etc.) types the sub-objects that live
 *    on `w.*` and are shimmed bidirectionally onto `w.globals.*` in Base.js.
 *  - ChartContext types the chart instance (ctx / `this` in ApexCharts) including
 *    all module properties assigned in InitCtxVariables.initModules().
 *  - ChartStateW types the full `w` object (config + globals + slices + dom).
 *
 * Shim contract: w.globals.<prop> and w.<slice>.<prop> are always the same value.
 * When typing internal code, prefer w.<slice>.<prop> for new code.
 * Legacy w.globals.<prop> access is shimmed and still valid.
 */

// ---------------------------------------------------------------------------
// Forward references (avoid circular imports — all in one file)
// ---------------------------------------------------------------------------

import type { ApexOptions } from '../../types/apexcharts'

// ---------------------------------------------------------------------------
// ResolvedApexOptions — config after Config.init() merges Options.js defaults
//
// All top-level properties are required (Options.init() provides defaults).
// Sub-interfaces use Required<> so first-level nested access doesn't need
// null checks. Deeper nesting (user callbacks, formatters) stays optional.
// ---------------------------------------------------------------------------

export type ResolvedApexOptions = {
  annotations: Required<ApexAnnotations>
  chart: Required<ApexChart>
  colors: any[]
  dataLabels: Required<ApexDataLabels>
  fill: Required<ApexFill>
  forecastDataPoints: Required<ApexForecastDataPoints>
  grid: Required<ApexGrid>
  labels: string[]
  legend: Required<ApexLegend>
  markers: Required<ApexMarkers>
  noData: Required<ApexNoData>
  plotOptions: Required<ApexPlotOptions>
  responsive: ApexResponsive[]
  parsing: Required<ApexParsing>
  series: ApexAxisChartSeries | ApexNonAxisChartSeries
  states: Required<ApexStates>
  stroke: Required<ApexStroke>
  subtitle: Required<ApexTitleSubtitle>
  theme: Required<ApexTheme>
  title: Required<ApexTitleSubtitle>
  tooltip: Required<ApexTooltip>
  xaxis: Required<ApexXAxis>
  yaxis: Required<ApexYAxis>[]
  [key: string]: any  // internal runtime properties (convertedCatToNumeric, pan, etc.)
}

// ---------------------------------------------------------------------------
// Slice interfaces — canonical homes for each property group
// ---------------------------------------------------------------------------

/** Tool / pointer interaction state — lives on `w.interact` */
/** A radialBar or gauge dial as drawn; see Radial.radialGeometry. */
export interface RadialGeometry {
  readonly cx: number
  readonly cy: number
  readonly startAngle: number
  readonly endAngle: number
  readonly min: number
  readonly max: number
  readonly outerRadius: number
  readonly radius: number
  readonly thickness: number
  readonly rings: ReadonlyArray<{
    readonly seriesIndex: number
    readonly radius: number
    readonly thickness: number
    readonly trackThickness: number
  }>
  readonly bands: { readonly radius: number; readonly thickness: number } | null
  readonly hollow: { readonly radius: number }
  readonly needle: {
    readonly cx: number
    readonly cy: number
    readonly length: number
  } | null
  angle(value: any): number
  point(value: any, radius?: number): { x: number; y: number }
}

export interface InteractState {
  // Tool mode
  zoomEnabled: boolean
  panEnabled: boolean
  selectionEnabled: boolean
  measureEnabled: boolean
  // Shift latches a temporary zoom<->pan tool flip. Persisted here (not on the
  // ZoomPanSelection instance) so the Shift-release that restores the tool
  // survives the destroy+recreate every _updateOptions (a pan frame) performs.
  shiftWasPressed?: boolean
  // Zoom / pan state
  zoomed: boolean
  selection: { x: number; y: number; width: number; height: number } | null | undefined
  visibleXRange: number | undefined
  selectedDataPoints: number[][]
  // Mouse / pointer state
  mousedown: boolean
  // A zoom/selection drag past the selection threshold just ended on this
  // mouseup. Lives on interact (not the ZoomPanSelection instance) so the chart
  // click listener, which shares that bubbling mouseup, can tell a drag from a
  // click even if applying the zoom recreates the selection handler first.
  wasDragged?: boolean
  clientX: number | null
  clientY: number | null
  lastClientPosition: { x?: number; y?: number }
  // Tooltip capture
  capturedSeriesIndex: number
  capturedDataPointIndex: number
  // Timescale zoom bounds
  disableZoomIn: boolean
  disableZoomOut: boolean
  // Device
  isTouchDevice: boolean
  // Momentum (touch gestures): pinch/pan/inertia runtime state. Lives here (not
  // on the ZoomPanSelection instance) so it survives the destroy+recreate every
  // _updateOptions performs, letting a gesture outlast the re-renders it triggers.
  momentum?: {
    busy: boolean
    pinch: any
    panState: any
    samples: { x: number; t: number }[]
    inertiaRAF: number | null
  }
  // Wheel zoom: rAF-coalesced gesture state (pending zoom factor, cursor x,
  // frame handle, end-of-gesture timer). Lives here for the same reason as
  // momentum: applying a frame re-creates the ZoomPanSelection instance.
  wheel?: {
    factor: number
    clientX: number
    rafId: number | null
    endTimer: any
  }
  // Cooperative wheel: fade-out timer for the "Ctrl + scroll to zoom" hint.
  wheelHintTimer?: any
  // Keyboard nav handing focus across an update that replaces the SVG:
  // [seriesIndex, dataPointIndex, active, tooltipDismissed], set on destroy,
  // taken on init.
  keyNav?: [number, number, boolean, boolean] | null
}

/** Label formatter functions — lives on `w.formatters` */
export interface FormatterState {
  xLabelFormatter: Function | undefined
  yLabelFormatters: Function[]
  xaxisTooltipFormatter: Function | undefined
  ttKeyFormatter: Function | undefined
  ttVal: any  // ApexTooltipY | ApexTooltipY[] — stores the whole tooltip.y config
  ttZFormatter: Function | undefined
  legendFormatter: Function
}

/** Candlestick / boxplot OHLC arrays — lives on `w.candleData` */
export interface CandleData {
  seriesCandleO: number[][]
  seriesCandleH: number[][]
  seriesCandleM: number[][]
  seriesCandleL: number[][]
  seriesCandleC: number[][]
  /** Raw observations per boxPlot data point ([i][j]) for optional jitter. */
  seriesBoxPoints: number[][][]
}

/** Range chart arrays — lives on `w.rangeData` */
export interface RangeData {
  seriesRangeStart: number[][]
  seriesRangeEnd: number[][]
  seriesRange: Array<Array<{ y: number; y2: number }>>
}

/** Violin distribution arrays — lives on `w.violinData` */
export interface ViolinData {
  seriesViolinDensity: Array<
    Array<{ values: number[]; weights: number[]; maxWeight: number }>
  >
  seriesViolinPoints: number[][][]
  /** Five-number summary [whiskerLow, q1, median, q3, whiskerHigh] per (series, category); null where the datum carries none */
  seriesViolinSummary: Array<Array<number[] | null>>
  seriesViolinMin: number[][]
  seriesViolinMax: number[][]
}

/** Histogram binning — lives on `w.histogramData` */
export interface HistogramData {
  /** Bin boundaries, length = binCount + 1. Empty for non-histogram charts. */
  edges: number[]
  binWidth: number
  /** counts[seriesIndex][binIndex] — raw counts, before normalize/cumulative */
  counts: number[][]
  /** The rule that chose the width: 'fd' | 'sturges' | 'count' | ... */
  rule: string
  /** True when the bin count hit the safety cap */
  capped: boolean
}

/**
 * Waterfall accumulation — lives on `w.waterfallData`, written by the waterfall
 * series transform (`features/waterfall`) each parse.
 */
export interface WaterfallData {
  /**
   * values[seriesIndex][j] — the bar's signed height (`end - start`): the delta
   * for a step bar, the sum for a subtotal / total bar. What a label and a
   * tooltip print, in place of the "start - end" a range bar would read out.
   */
  values: Array<Array<number | null>>
  /**
   * geometry[seriesIndex][j] — the px box the bar was drawn in, recorded by
   * RangeBar and joined up by the connector layer. A non-null sink here is what
   * asks RangeBar to record at all, so it is null for every other chart type.
   */
  geometry: Array<
    Array<{
      /** Bounds along the CATEGORY axis (x when vertical, y when horizontal). */
      slotStart: number
      slotEnd: number
      /** px of the bar's two value bounds. */
      levelStart: number
      levelEnd: number
      horizontal: boolean
    }>
  > | null
}

/**
 * Dumbbell endpoints, living on `w.dumbbellData`, written by the dumbbell
 * series transform (`features/dumbbell`) each parse. Null for every chart that
 * is not a dumbbell.
 */
export interface DumbbellData {
  /**
   * 'series': N scalar measures were merged and the endpoints are identified.
   * 'pairs':  a `y: [lo, hi]` series was passed through; there are no endpoint
   * names, and the legacy `dumbbellColors` pathway draws it.
   */
  form: 'series' | 'pairs'
  /** names[k] is endpoint k's series name. */
  names: string[]
  /** values[j][k] is endpoint k's value on row j, or null where it has none. */
  values: Array<Array<number | null>>
  /**
   * order[j] is `[kLow, kHigh]`: which endpoint sits at each end of row j's
   * connector. Null when the row has no visible endpoint. The rows are emitted
   * low-to-high, so this is what ties an end back to the measure it belongs to.
   */
  order: Array<[number, number] | null>
  /** The series index the merged rows were written to (the first visible one). */
  carrier: number
  /** Endpoint indices collapsed from the legend. */
  hidden: number[]
}

/**
 * Streamgraph bands, living on `w.streamgraphData`, written by the streamgraph
 * series transform (`features/streamgraph`) each parse. Null for every chart
 * that is not a streamgraph, and for a streamgraph handed bands that were
 * already stacked.
 */
export interface StreamgraphData {
  /** names[k] is band k's series name. */
  names: string[]
  /** xs[j] is column j's x value, in drawing order. */
  xs: any[]
  /**
   * values[k][j] is the number the reader gave for band k at column j. For a
   * combo series of another type it is that series' own value at the column
   * its x names, or null where it has no point.
   */
  values: Array<Array<number | null>>
  /**
   * Per-band stacking offsets, or null for a band the legend has collapsed.
   * `highs[k][j]` IS `lows[next][j]` — the same accumulator value, not a copy —
   * which is what makes adjacent bands meet with no hairline gap.
   */
  lows: Array<number[] | null>
  highs: Array<number[] | null>
  /** Series indices, bottom band first. */
  order: number[]
  /** Visible combo series of another type (a line over the stream). */
  lines: number[]
  /** The baseline mode the bands were solved with. */
  offset: 'wiggle' | 'silhouette' | 'zero' | 'expand'
  /** Band indices collapsed from the legend. */
  hidden: number[]
}

/** Label / category data — lives on `w.labelData` */
export interface LabelData {
  labels: string[]
  categoryLabels: string[]
  timescaleLabels: Array<{
    value: string
    position: number
    unit: string
    // datetimeBoundaries only: the boundary the label marks.
    boundary?: string | null
  }>
  hasXaxisGroups: boolean
  groups: Array<{ title: string; cols: number }>
  seriesGroups: string[][]
  /** Index into `seriesGroups` of each series, parallel to `config.series` */
  seriesGroupIndex: number[]
}

/** Axis / parsing behaviour flags — lives on `w.axisFlags` */
export interface AxisFlags {
  isXNumeric: boolean
  dataFormatXNumeric: boolean
  isDataXYZ: boolean
  isRangeData: boolean
  isRangeBar: boolean
  isMultiLineX: boolean
  noLabelsProvided: boolean
  dataWasParsed: boolean
}

/** Parsed series data — lives on `w.seriesData` */
export interface SeriesData {
  series: number[][]
  seriesNames: string[]
  seriesX: number[][]
  seriesZ: number[][]
  seriesColors: string[]
  seriesGoals: Array<Array<Array<{ name: string; value: number; strokeColor?: string }>>>
  stackedSeriesTotals: number[]
  stackedSeriesTotalsByGroups: number[][]
  /** Per-unit data for the `unit` chart: `unitData[categoryIndex][unitIndex]`
   * is one unit's datum (a primitive, or an object that may carry `name`/
   * `label`, `value`/`y`, `fillColor`, and arbitrary metadata). Empty for
   * flat-count input. Feeds per-dot colour and per-unit tooltips. */
  unitData?: any[][]
  /** Per-parse fused x/y-extrema recorded by Data._fast2DArrayParse, consumed
   * by Range (getMinYMaxY, getInitialMinXMaxX, _getMinXDiff) when the
   * ref+length guard matches (sparse). */
  _parsedExtrema?: Array<
    | {
        ref: Array<number | null>
        len: number
        maxY: number
        lowestY: number
        negMinY: number
        hasNulls: boolean
        yDec: number
        xref: any[]
        xNumeric: boolean
        minX: number
        maxX: number
        xSorted: boolean
        minXDiff: number
      }
    | undefined
  >
}

/** Grid / axis layout — lives on `w.layout` */
export interface LayoutCoords {
  gridHeight: number
  gridWidth: number
  translateX: number
  translateY: number
  translateXAxisX: number
  translateXAxisY: number
  rotateXLabels: boolean
  xAxisHeight: number
  xAxisLabelsHeight: number
  xAxisGroupLabelsHeight: number
  xAxisLabelsWidth: number
  yLabelsCoords: Array<{ width: number; index: number }>
  yTitleCoords: Array<{ width: number; height: number }>
  /**
   * Grid padding actually applied this render: `grid.padding` after Dimensions
   * has folded in whatever the chart type needs on top of it (sparkline marker
   * and stroke insets). Read this, never `config.grid.padding`, when you need
   * the padding the layout was built from.
   */
  gridPad: { top: number; right: number; bottom: number; left: number }
}

/** Return type of CoreUtils.getCalculatedRatios() */
export interface XYRatios {
  yRatio: number[]
  invertedYRatio: number
  zRatio: number
  xRatio: number
  invertedXRatio: number
  baseLineInvertedY: number
  baseLineY: number[]
  baseLineX: number
}

/** Which grid and axis colours the page named (`axisBorder` and `axisTicks` per axis). */
export interface GridColorsExplicit {
  grid: boolean
  xaxis: { border: boolean; ticks: boolean }
  /** One entry per y axis, in the order the page listed them. */
  yaxis: { border: boolean; ticks: boolean }[]
}

// ---------------------------------------------------------------------------
// ChartGlobals — the full `w.globals` flat object
//
// Properties that live in slices are listed here WITH their types — the shims
// in Base.js make them readable/writable from w.globals too, so internal code
// that still accesses w.globals.series (etc.) gets a type.
//
// Prefer accessing through the slice (w.seriesData.series) in new code.
// ---------------------------------------------------------------------------

export interface ChartGlobals
  extends SeriesData,
    LabelData,
    AxisFlags,
    LayoutCoords {
  // ── Identity ─────────────────────────────────────────────────────────────
  chartID: string | null
  cuid: string | null
  chartClass: string
  /** rAF handles cancelled across re-renders so a stale animation loop doesn't
   * keep running on detached nodes (audit follow-up). */
  radialNeedleRAF: number | null
  /** The radialBar targets' tween (Radial.drawTargets), cancelled likewise. */
  radialTargetRAF: number | null
  unitGatherRAF: number | null
  unitExitRAF: number | null
  /** The unit mark whose outline, hole included, is under a client point,
   * for the tooltip to hover where a glyph's hole lets the pointer through to
   * the background. Set by each unit render; null when no glyph has two or more contours. */
  unitHoleHit: ((clientX: number, clientY: number) => Element | null) | null
  /** The gauge needle's last angle, where the next needle tween starts. */
  radialNeedleAngle: number | undefined
  /** The gauge tick fade-in timer; Destroy.clear() clears it. */
  radialTickTimer: ReturnType<typeof setTimeout> | null
  /** Debounce handles for the container resize and the selection-rect
   * resize emit. Persistent, so a later render can still cancel a pending
   * one; Destroy.clear() clears them. */
  resizeTimer: number | null
  selectionResizeTimer: number | null

  // ── Event registry ────────────────────────────────────────────────────────
  events: {
    beforeMount: Function[]
    mounted: Function[]
    updated: Function[]
    clicked: Function[]
    selection: Function[]
    dataPointSelection: Function[]
    zoomed: Function[]
    scrolled: Function[]
  }

  // ── Theme colors ──────────────────────────────────────────────────────────
  colors: string[]
  fill: { colors: string[] }
  stroke: { colors: string[] }
  dataLabels: { style: { colors: string[] } }
  radarPolygons: { fill: { colors: string[] } }
  markers: {
    colors: string[]
    size: number[]
    largestSize: number
    /** one path element per series instead of one per point: no marker nodes */
    batched: boolean
  }

  // ── Chart-type flags ──────────────────────────────────────────────────────
  axisCharts: boolean
  xyCharts: boolean
  isSlopeChart: boolean
  comboCharts: boolean
  comboBarCount: number
  isBarHorizontal: boolean

  // ── Config snapshots ──────────────────────────────────────────────────────
  initialConfig: ResolvedApexOptions | null
  initialSeries: ApexOptions['series']
  /** Non-materializing view of the lazy initialSeries snapshot (read-only). */
  _initialSeriesPeek: ApexOptions['series']
  lastXAxis: object[]
  lastYAxis: object[]
  /**
   * The `--apx-surface` token value Theme wrote into `chart.background`, so a
   * later token read can distinguish its own value from an explicit user
   * background and update it. See Theme.applyTokenChrome.
   */
  tokenSurface: string | undefined
  /**
   * The fore, grid and font values the last render applied from a token
   * layer (`--apx-*`, a named theme, the design system), so a changed or
   * removed token can replace the value Theme itself wrote.
   */
  tokenChrome: { fore?: string; grid?: string; font?: string } | undefined
  /**
   * `--apx-radius-factor` as a number (1 when unset, never below 0), read
   * with the tokens on every render. The radii drawn in JS are scaled by it
   * through Theme.radius, as the stylesheet scales its own.
   */
  radiusFactor: number
  /**
   * What the named theme wrote into `config.theme` (its mode, colorBlindMode,
   * and the monochrome object it replaced), so switching to another named
   * theme can revert it. See Theme._applyNamedThemeMode.
   */
  namedThemeApplied:
    | { mode?: string; accessibility?: string; monochrome?: any }
    | undefined
  /**
   * Present while the dark mode came from the design system's variant
   * (`--ig-theme-variant`) rather than the page. `state` is the tooltip
   * theme the chart had before the variant darkened it. A light or removed
   * sheet takes the mode back; a mode the page passes drops the record. See
   * Theme._takeBackVariantMode.
   */
  variantModeApplied: { state?: string } | undefined
  /**
   * Whether the page named `theme.palette` (in the chart's options, in
   * window.Apex or in an updateOptions payload). An explicit palette is kept
   * whatever the mode; otherwise the palette follows the mode. See
   * Theme.applyModePalette.
   */
  themePaletteExplicit: boolean
  /**
   * Whether the page named `chart.foreColor` (in the chart's options, in
   * window.Apex or in an updateOptions payload). An explicit foreColor is not
   * swapped for the mode default at render time, '#373d3f' and '#f6f7f8'
   * included. A mode-only updateOptions fills the new mode's default and
   * clears it. See Theme._applyModeDefaults.
   */
  themeForeColorExplicit: boolean
  /**
   * The same for `tooltip.theme`: one the page did not name follows the mode,
   * however the mode arrived (a named theme, `theme.follow: 'os'`).
   */
  tooltipThemeExplicit: boolean
  /**
   * Whether the page named `chart.fontFamily`. A named font beats
   * `--apx-font-family` and the design system's font, the default included.
   */
  themeFontFamilyExplicit: boolean
  /**
   * Which grid and axis colours the page named, y axes by index. A named
   * colour beats every token layer, its default included.
   */
  themeGridColorsExplicit: GridColorsExplicit
  /**
   * Whether a responsive breakpoint that matches the current render names
   * `tooltip.theme`. Set by Responsive.checkResponsiveConfig; counts as
   * explicit only while that breakpoint applies.
   */
  responsiveTooltipTheme: boolean

  // ── Zoom-aware downsampling (chart.dataReducer) ───────────────────────────
  // Raw series stash captured on first parse so zoom/pan can re-downsample
  // against full-resolution data. Cleared by _updateSeries when user pushes
  // new data. dataReducerRawMinX/MaxX hold the true x-bounds of the raw data
  // for zoom-out/pan clamps (initialMinX/MaxX track the downsampled window).
  dataReducerRawSeries: Array<{ data: any }> | null
  dataReducerRawMinX: number | undefined
  dataReducerRawMaxX: number | undefined

  // ── Histogram (chart.type: 'histogram') ───────────────────────────────────
  // The raw observations, stashed on first parse. parseData writes the binned
  // rows back to config.series, so this is the only surviving copy of the
  // sample and every re-render bins from it. Cleared by _updateSeries and
  // appendData when the user pushes new data.
  histogramRawSeries: Array<{ data: any }> | null

  // ── Waterfall (chart.type: 'waterfall') ───────────────────────────────────
  // The raw deltas, stashed on first parse. parseData writes the accumulated
  // [start, end] pairs back to config.series, so this is the only surviving
  // copy of the input and every re-render accumulates from it. Cleared by
  // _updateSeries and appended to by appendData when the user pushes new data.
  waterfallRawSeries: Array<{ data: any }> | null

  // ── Dumbbell (chart.type: 'dumbbell') ─────────────────────────────────────
  // The raw endpoint series, stashed on first parse. parseData writes the
  // merged rows back to config.series, so this is the only surviving copy of
  // the input and every re-render merges from it. Cleared by _updateSeries and
  // appended to by appendData when the user pushes new data.
  dumbbellRawSeries: Array<{ data: any }> | null

  // ── Streamgraph (chart.type: 'streamgraph') ───────────────────────────────
  // The raw band series, stashed on first parse. parseData writes the stacked
  // [lo, hi] bands back to config.series, so this is the only surviving copy of
  // the input and every re-render stacks from it. Cleared by _updateSeries and
  // appended to by appendData when the user pushes new data.
  streamgraphRawSeries: Array<{ data: any }> | null
  // Set once per chart after negative values have been floored to zero, so a
  // resize does not re-warn on every render.
  streamgraphWarnedNegative?: boolean

  // ── Nested treemap (a datum carrying `children`) ──────────────────────────
  // The nested input, stashed on first parse. parseData writes the flattened
  // leaves back to config.series, so this is the only surviving copy of the
  // hierarchy and every re-render resolves from it. Cleared by _updateSeries
  // when the user pushes new data.
  treemapRawSeries: Array<{ data: any }> | null
  // The resolved tree the renderer lays out (null for a flat treemap, which
  // builds its own two-level tree at draw time), and its deepest level.
  treemapRoots: any[] | null
  treemapMaxDepth: number
  // `_key` of the branch a click-to-zoom is focused on (null = whole tree).
  // Keys rebuild identically from the same data, so the focus survives the
  // re-render a zoom triggers.
  treemapFocusKey: string | null
  // The same click-to-zoom focus for icicle and sunburst. Their chart
  // instances are rebuilt every render, so the key lives here to survive a
  // resize, legend toggle or live update; cleared when the key disappears.
  icicleFocusKey?: string | null
  sunburstFocusKey?: string | null

  // ── Collapse state ────────────────────────────────────────────────────────
  allSeriesCollapsed: boolean
  collapsedSeries: Array<{ index: number; data: any; type: string; name?: string }>
  collapsedSeriesIndices: number[]
  ancillaryCollapsedSeries: Array<{ index: number; data: any; type: string; name?: string }>
  ancillaryCollapsedSeriesIndices: number[]
  /** Series collapsing on this render only; cleared once that render is done. */
  collapsingSeriesIndices: number[]
  risingSeries: number[]
  ignoreYAxisIndexes: number[]

  // ── Lifecycle / update flags ───────────────────────────────────────────────
  isDirty: boolean
  isExecCalled: boolean
  dataChanged: boolean
  resized: boolean

  // ── Axis bounds & scales (ephemeral) ──────────────────────────────────────
  minX: number
  maxX: number
  initialMinX: number
  initialMaxX: number
  minY: number
  maxY: number
  minYArr: number[]
  maxYArr: number[]
  minZ: number
  maxZ: number
  minDate: number
  maxDate: number
  minXDiff: number
  xRange: number
  yRange: number[]
  zRange: number
  dataPoints: number
  xTickAmount: number
  multiAxisTickAmount: number
  yAxisScale: Array<{ niceMin: number; niceMax: number; result: number[]; tickAmount: number }>
  xAxisScale: { result: number[]; niceMin: number; niceMax: number } | null
  xAxisTicksPositions: number[]
  maxValsInArrayIndex: number
  yValueDecimal: number
  allSeriesHasEqualX: boolean
  isMultipleYAxis: boolean
  skipFirstTimelinelabel: boolean
  skipLastTimelinelabel: boolean
  invalidLogScale: boolean
  hasNullValues: boolean
  /** Per-point range ids for timeline rangeBar overlap offsets, keyed
   * [seriesIndex][pointIndex]. Set by Data.handleRangeDataFormat, read by
   * RangeBar; reset each render (audit D1). */
  seriesRangeName: Record<number, Record<number, string>>

  // ── Series helpers (ephemeral) ────────────────────────────────────────────
  seriesPercent: number[][]
  seriesTotals: number[]
  seriesLog: number[][]
  seriesXvalues: number[][]
  seriesYvalues: number[][]
  seriesYAxisMap: number[][]
  seriesYAxisReverseMap: number[]
  barGroups: number[]
  lineGroups: number[]
  areaGroups: number[]
  hasSeriesGroups: boolean

  // ── Layout extras (ephemeral) ─────────────────────────────────────────────
  svgWidth: number
  svgHeight: number
  /** Container inputs the last render was sized from; see Core.getResizeSignature. */
  lastResizeSignature: { w: number; h: number; iw?: number; ph?: number } | null
  yAxisLabelsWidth: number
  yAxisWidths: number[]
  translateYAxisX: number[]
  scaleX: number
  scaleY: number
  barPadForNumericAxis: number
  padHorizontal: number
  radialSize: number
  /**
   * Where a circle chart (pie, donut, polarArea, radialBar, radar) drew its
   * circle this render: its root group, the visual centre in plot-local
   * coordinates and the visual radius (after customScale and offsets). Set by
   * the renderer, reset every render, read by CircleTransition.
   */
  circleGeometry: {
    node: Element
    cx: number
    cy: number
    r: number
    /** pie/donut only: [top, bottom] of the swept arc, plot-local */
    y?: number[] | false
  } | null
  /**
   * The dial a radialBar or gauge drew this render (Radial.radialGeometry):
   * the public `chart.getRadialScales()` / Weave `api.radialScales`. Reset
   * every render, so null on every other chart type.
   */
  radialScales: RadialGeometry | null
  /** vertical band (px) reserved above/below a pie for outer name labels */
  pieExternalLabelMarginY: number
  barHeight: number
  barWidth: number
  defaultLabels: boolean
  overlappingXLabels: boolean

  // ── Animation ─────────────────────────────────────────────────────────────
  animationEnded: boolean
  // Set true by Destroy.clear() on a real destroy(); deferred rAF animation
  // callbacks check this and bail so they can't touch a torn-down chart's DOM.
  isDestroyed: boolean
  shouldAnimate: boolean
  // Pre-policy chart.animations values held while prefers-reduced-motion is
  // forcing animations off, so Animations.applyAnimationPolicy can restore them
  // if the OS preference is lifted. Null whenever the policy is not engaged.
  reducedMotionLatch: {
    enabled: boolean
    dynamicEnabled: boolean | undefined
  } | null
  previousPaths: any[]
  // polarArea's last-drawn sector angles: count-based, so a data-change
  // animation cannot reconstruct them from previousPaths (previous VALUES)
  // the way pie does. Stashed by Pie.draw each polarArea render.
  prevPolarAngles: number[] | null
  // ...and its last-drawn slice radii, for the same reason: their scale
  // depends on draw order (see Pie.draw), so they are stashed, not rebuilt.
  // As fractions of radialSize, so a circle the chrome resized starts its
  // slices at the new radius (CircleTransition scales the rest).
  prevPolarSizes: number[] | null
  // Streaming scroll (StreamScroll) + variable-length transitions
  // (LengthTransition/PathReconcile): previous frame's parsed rows, pixel
  // positions, and datum-key sources, captured by Series.getPreviousPaths()
  // before parseData().
  prevStreamFrame: {
    seriesX: (number | null)[][]
    seriesY: (number | null)[][]
    xPixels: (number | null)[][]
    yPixels: (number | null)[][]
    rPixels?: number[][]
    labels: any[]
    isXNumeric: boolean
  } | null
  /**
   * True when a streaming scroll is driving the render in progress. Cleared by
   * captureStreamFrame once per update, set by detectStreamScroll. Lets
   * post-render polish (the axis tween) stand aside for a scroll that is
   * already animating continuously.
   */
  streamScrolled: boolean
  // Axis-chrome snapshot (tick label texts/positions + gridline positions),
  // captured alongside prevStreamFrame and consumed once by AxisTransition
  // after a variable-length re-render mounts.
  prevChromeFrame: {
    xLabels: {
      text: string
      display: string
      pos: number
      transform: string | null
    }[]
    yLabels: {
      text: string
      display: string
      pos: number
      transform: string | null
    }[]
    vGrid: number[]
    hGrid: number[]
    xScale: { min: number; max: number; width: number } | null
    yAnchors: { min: number; max: number; pLo: number; pHi: number } | null
    layout?: {
      rect: { x: number; y: number; w: number; h: number }
      shifts: Record<string, [number, number]>
      ends: Record<string, number[]>
    }
    // Until the next frame is painted (LayoutTransition.pendingUntilPaint).
    pending: boolean
  } | null
  // The plot-layout tween in flight (LayoutTransition), if any. Its in-flight
  // rect is where the next update's layout change starts from.
  layoutTween: {
    graphical: Element
    rect: { x: number; y: number; w: number; h: number }
    done: boolean
    finish(): void
  } | null
  // The chrome tweens AxisTransition has running; each entry lands its tween.
  chromeTweens: Set<() => void> | null
  // The rafTweens of the render on screen still running, a set per render.
  liveTweens: Set<object> | null
  // A circle chart's outgoing circle, captured before an update's teardown
  // (CircleTransition.captureCircle) and consumed once after it mounts.
  // `circle` is what was on screen (in flight, mid-tween), `rendered` where
  // that render drew it; `layout` the plot rect of a chart without axes.
  prevCircleFrame: {
    type: string
    circle: { cx: number; cy: number; r: number }
    rendered: { cx: number; cy: number; r: number }
    // What the circle drew, in its svg's space, and that svg's size.
    drawn: { l: number; t: number; r: number; b: number; W: number; H: number } | null
    layout: {
      rect: { x: number; y: number; w: number; h: number }
      shifts: Record<string, [number, number]>
      ends: Record<string, number[]>
    } | null
    // Each text inside the circle by `${class}#${ordinal}`: its middle in
    // plot space and its scale there.
    texts: Map<string, { x: number; y: number; k: number; o: number }>
    // Until the next frame is painted (LayoutTransition.pendingUntilPaint).
    pending: boolean
  } | null
  // The circle tween in flight (CircleTransition), if any. Its in-flight
  // circle is where the next update's move starts from.
  circleTween: {
    node: Element
    circle: { cx: number; cy: number; r: number }
    // Where it is going: the render's own circle.
    target: { cx: number; cy: number; r: number }
    done: boolean
    finish(): void
  } | null
  // Highlight-filter fades in flight (features/highlight-filter); an export
  // lands them first so it never serialises a half frame.
  highlightTween?: { finish(): void } | null
  // Bar/column data-label snapshot (per-datum pixel position + raw value),
  // captured alongside prevStreamFrame and consumed once by
  // DataLabelTransition after a data-change re-render mounts. Keyed by
  // `${realIndex}::${datumKey}`. Powers the opt-in label ride + count-up.
  prevDataLabels: Map<
    string,
    { cx: number; cy: number; val: number }
  > | null
  // Clones of the labels of a series the legend is hiding, with the old pixel
  // positions of their points; consumed once by playExitLabels.
  exitLabels: Array<{
    realIndex: number
    node: Element
    key: string | null
    oldX: Array<number | null>
    oldY: Array<number | null>
  }> | null
  // A series the legend is showing: its points' pixels while it lay hidden,
  // where its labels rise from (playExitLabels).
  riseLabels: Map<
    number,
    { oldX: Array<number | null>; oldY: Array<number | null> }
  > | null
  // A nested treemap's parent container boxes by `${realIndex}|${branch key}`, captured with
  // previousPaths, so the containers ease with their tiles on an update.
  prevTreemapParents: Map<
    string,
    {
      x: number
      y: number
      width: number
      height: number
      fill?: string | null
      header?: {
        x: number
        y: number
        width: number
        height: number
        fill: string | null
        look: string
      } | null
    }
  > | null
  // The last capture of what is on screen (Series.getPreviousPaths), until
  // the next frame is painted: a second update in the same tick reuses it.
  pendingCapture: (Record<string, any> & { pending: boolean }) | null
  // A treemap click-to-zoom on its way to the next render: the branch keys
  // focused before and after (null = the whole tree). Consumed by the draw.
  treemapZoom: { from: string | null; to: string | null } | null
  // The outgoing treemap picture, captured for a zoom: what the new view
  // leaves out rides off the plot from it.
  prevTreemapView: Element | null
  // Guards the single rAF that reveals a large-dataset bulk render
  // (see Animations.revealBulk). Re-armed each render so updates fade in too.
  bulkRevealScheduled: boolean
  // This render's faded paths (Animations.revealBulk), and the morphs it
  // started: a fade sharing the render with morphs reveals only its own paths
  // and completes the animation when the last morph lands. `series` counts
  // the same per series (morphs and marker exits), so a legend-hidden series
  // is cleared the moment its own exit lands.
  fadeRevealEls: Element[]
  morphBatch: {
    pending: number
    onDone: (() => void) | null
    series: Map<number, { pending: number; onDone: (() => void) | null }>
  }

  // ── Data format flags ─────────────────────────────────────────────────────
  columnSeries: object | null
  yaxis: object[] | null
  total: number
  noData: boolean

  // ── Caches ────────────────────────────────────────────────────────────────
  textRectsCache: Map<string, { width: number; height: number }>
  domCache: Map<string, Element>
  dimensionCache: Record<string, { value: any; lastUpdate: number }>
  cachedSelectors: Record<string, NodeList>
  pointsArray: number[][][]
  // Strata (#2): per-render bar/candle center cache (canvas tooltip position).
  barCanvasCoords: Record<number, Record<number, any>> | null
  // Strata (#2): the active series renderer, mirrored from ctx.renderer by
  // RendererController so w-only modules can reach it. Not per-render: it
  // holds across data-only updates until the next resolve() or teardown().
  activeRenderer: any
  dataLabelsRects: DOMRect[]
  lastDrawnDataLabelsIndexes: number[][]
  // holdUntilComplete: stay hidden through the data-change morph even when an
  // early reveal fires (see Animations.showDelayedElements).
  delayedElements: Array<{
    el: Element
    index?: number
    holdUntilComplete?: boolean
  }>
  resizeObserver: ResizeObserver | null

  // ── Locale ────────────────────────────────────────────────────────────────
  locale: Record<string, any>
  memory: { methodsToExec: Array<{ context: object; id: string; method: Function; label: string; params: unknown }> }

  // ── Scale constants ───────────────────────────────────────────────────────
  LINE_HEIGHT_RATIO: number
  niceScaleAllowedMagMsd: number[][]
  niceScaleDefaultTicks: number[]

  // ── DOM instance refs ─────────────────────────────────────────────────────
  tooltip: TooltipModule | null
  dom: ChartDom

  // ── Interact / formatters shimmed onto globals ────────────────────────────
  // (bidirectional shims in Base.js — same value as w.interact.* / w.formatters.*)
  zoomEnabled: boolean
  panEnabled: boolean
  selectionEnabled: boolean
  zoomed: boolean
  selection: { x: number; y: number; width: number; height: number } | null | undefined
  visibleXRange: number | undefined
  selectedDataPoints: number[][]
  mousedown: boolean
  clientX: number | null
  clientY: number | null
  lastClientPosition: { x?: number; y?: number }
  capturedSeriesIndex: number
  capturedDataPointIndex: number
  disableZoomIn: boolean
  disableZoomOut: boolean
  isTouchDevice: boolean
  xLabelFormatter: Function | undefined
  yLabelFormatters: Function[]
  xaxisTooltipFormatter: Function | undefined
  ttKeyFormatter: Function | undefined
  ttVal: any  // ApexTooltipY | ApexTooltipY[]
  ttZFormatter: Function | undefined
  legendFormatter: Function | undefined

  // ── Candle / range data shimmed onto globals ───────────────────────────────
  seriesCandleO: number[][]
  seriesCandleH: number[][]
  seriesCandleM: number[][]
  seriesCandleL: number[][]
  seriesCandleC: number[][]
  seriesRangeStart: number[][]
  seriesRangeEnd: number[][]
  seriesRange: Array<Array<{ y: number; y2: number }>>
}

// ---------------------------------------------------------------------------
// ChartDom — DOM node cache (lives on w.dom, shimmed to w.globals.dom)
// ---------------------------------------------------------------------------

export interface ChartDom {
  Paper: any               // SVGContainer — the root SVG element wrapper
  elWrap: HTMLElement      // outermost chart wrapper div
  elInner: HTMLElement     // inner div (contains SVG + axis labels)
  baseEl: Element          // the user-provided mount element
  elGraphical: any         // SVGContainer holding the main chart drawing area
  elLegend: HTMLElement | null
  elLegendWrap: HTMLElement | null
  elLegendForeign: HTMLElement | null
  elGraphSeries: Element
  elXAxisAnnotations: Element | null
  elYAxisAnnotations: Element | null
  elPointAnnotations: Element | null
  elDefs: any              // SVG <defs> element wrapper
  elGrid: Element | null
  elGridBorders: Element | null
  // Clip-path rect wrappers (SVG elements)
  elGridRect: any | null
  elGridRectMask: any | null
  elGridRectBar: any | null
  elGridRectBarMask: any | null
  elGridRectMarker: any | null
  elGridRectMarkerMask: any | null
  elForecastMask: any | null
  elNonForecastMask: any | null
  [key: string]: any       // allow runtime-added dom refs without exhaustive typing
}

// ---------------------------------------------------------------------------
// ChartStateW — the full `w` object returned by Base.init()
// ---------------------------------------------------------------------------

export interface ChartStateW {
  config: ResolvedApexOptions
  globals: ChartGlobals
  dom: ChartDom
  interact: InteractState
  formatters: FormatterState
  candleData: CandleData
  rangeData: RangeData
  violinData: ViolinData
  histogramData: HistogramData
  /** Samples a series transform summarised, per series (null where none). */
  seriesObservations: Array<{
    values: number[]
    byPoint: Array<number[] | null>
  } | null> | null
  waterfallData: WaterfallData
  dumbbellData: DumbbellData | null
  streamgraphData: StreamgraphData | null
  /** Highlight filter parts (features/highlight-filter); null without it. */
  highlightData: {
    active: boolean
    parts: (number | null)[][]
    ext: (number | null)[][] | null
    capture(): void
  } | null
  labelData: LabelData
  axisFlags: AxisFlags
  seriesData: SeriesData
  layout: LayoutCoords
}

// ---------------------------------------------------------------------------
// Internal config extensions — runtime properties added to ApexOptions sub-objects
// ---------------------------------------------------------------------------

// Extend the public ApexXAxis type with the internal runtime property.
// This is set by Defaults.convertCatToNumericXaxis() and Options.js — it is
// intentionally NOT part of the documented public API (users must not set it).
// Note: ApexXAxis.convertedCatToNumeric, ApexChart.pan, and yaxis array
// normalisation cannot be declaration-merged because the public types use
// `declare namespace ApexCharts` (not ES module exports). Internal code that
// accesses these uses /** @type {any} */ casts or @ts-ignore at the call site.

// ---------------------------------------------------------------------------
// Tooltip module interface — public methods callable on ctx.tooltip
// ---------------------------------------------------------------------------

export interface TooltipModule {
  drawTooltip(xyRatios: object): void
  [key: string]: any
}

// ---------------------------------------------------------------------------
// ChartContext — the ApexCharts instance (ctx / `this` in apexcharts.js)
// All module properties assigned in InitCtxVariables.initModules()
// ---------------------------------------------------------------------------

export interface ChartContext {
  // Core identity
  el: Element
  w: ChartStateW
  ctx: ChartContext   // self-reference: this.ctx = this
  opts: any           // original user-supplied options
  // Set by the trellis on its panels: rewrites the band above the plot
  // through Dimensions' grid pad (trellis/TrellisTopClearance).
  panelTopBand?: (dims: any) => void

  // Public method list (populated by initModules)
  publicMethods: string[]
  eventList: string[]

  // Public methods on the ApexCharts instance
  update(options?: any, overwriteInitialSeries?: boolean): Promise<any>
  getSyncedCharts(): any[]
  getGroupedCharts(): any[]
  fastUpdate(animate?: boolean, prevAxisScaleSig?: string): Promise<any>

  // Core modules — always present (typed as `any` until individual module
  // class types are created; matches `/** @type {any} */` in apexcharts.js)
  animations: any
  axes: any
  core: any
  config: any
  data: any
  grid: any
  graphics: any
  coreUtils: any
  crosshairs: any
  events: any
  localization: any
  options: any
  responsive: any
  series: any
  theme: any
  formatters: any
  titleSubtitle: any
  dimensions: any
  updateHelpers: any
  tooltip: any

  // Optional feature modules (null when not registered / after destroy)
  exports: any
  legend: any
  toolbar: any
  zoomPanSelection: any
  keyboardNavigation: any
  perspectives: any
  storyboard: any
  history: any
  linkedViews: any
  ink: any
  measure: any
  contextMenu: any
  weave: any
  highlightFilter: any
  renderer: any
  rendererController: any

  // Internal sub-modules instantiated during render
  annotations?: any
  markers?: any
  pie?: any
  theme2?: any
  timeScale?: any

  // Catch-all for dynamic runtime properties (chart type instances,
  // private fields like _zoomPanSelection, _toolbar, etc.)
  [key: string]: any
}
