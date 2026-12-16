// TypeScript declarations for ApexCharts.
// The ApexCharts class and a namespace of the same name are merged here so
// that consumers can access sub-types either as named imports
// (`import type { ApexOptions } from 'apexcharts'`) or via the class
// namespace (`ApexCharts.ApexOptions`).
//
// For the full set of supported options, see https://apexcharts.com/docs/options

// ---------------------------------------------------------------------------
// Shared formatter/event opts types
// ---------------------------------------------------------------------------

/**
 * The chart state object passed as `w` to formatters, event opts, and
 * snapshots. Common access patterns:
 *   - `w.config.chart.type` — the merged user options
 *   - `w.globals.seriesNames` — runtime state bag
 *
 * `globals` is intentionally `any` because it is a large, internal surface;
 * prefer the typed `ApexCharts.ChartState` returned by `getState()` for
 * stable access. Other internal slices (`dom`, `formatters`, `interact`,
 * `layout`, etc.) exist on `w` but are not part of the documented API and
 * may change between releases — the index signature documents their
 * presence without committing to a stable shape.
 */
type ApexChartContext = {
  config: ApexCharts.ApexOptions
  globals: any
  [key: string]: any
}

/**
 * Opts object passed to most chart event callbacks (click, mouseMove,
 * keyDown, etc.). For some events (mouseMove, click, keyDown, keyUp)
 * `w` is also spread into the opts object as a convenience, so members
 * of `w` (config, globals, etc.) may be accessed directly on opts. The
 * index signature reflects that.
 */
type ApexChartEventOpts = {
  seriesIndex: number
  dataPointIndex: number
  w: ApexChartContext
  /**
   * `markerClick` and `dataPointSelection` on a point drawn as a marker
   * (line, area, scatter, bubble, radar), and `click` on such a marker with
   * the SVG renderer: every visible series' point whose marker is drawn at
   * the same spot, this one included, in series order. Only the marker
   * drawn last at a spot can be clicked, so `seriesIndex` / `dataPointIndex`
   * name that one and this names the points under it as well. A single
   * entry where no other series shares the spot; absent when the point has
   * no marker. With the canvas renderer `click` does not carry it (the
   * event target is the canvas, not a marker); use `markerClick` there.
   * `dataPointSelection` fires on the SVG renderer only.
   */
  coincident?: ApexCoincidentPoint[]
  [key: string]: any
}

/**
 * A data point, as `coincident` on the marker events and in
 * `tooltip.custom` names the points drawn at one spot.
 */
type ApexCoincidentPoint = {
  seriesIndex: number
  dataPointIndex: number
}

/**
 * Opts of `xaxis.labels.formatter`. On a `datetime` axis with
 * `xaxis.labels.datetimeBoundaries` on, each tick's call also carries the
 * boundary fields below; elsewhere (and in tooltip calls) they are absent.
 */
type ApexXAxisLabelFormatterOpts = ApexFormatterOpts & {
  /** Index of the tick or label. */
  i?: number
  /** Formats a Date with a `datetimeFormatter` style pattern. */
  dateFormatter?: (date: Date, format: string) => string
  /**
   * The coarser calendar unit this tick starts or enters (`'day'` on
   * midnight on an hourly axis, `'year'` on Jan 1), the coarsest one when
   * it starts several, or `null` on a plain tick.
   */
  boundary?: 'year' | 'month' | 'day' | 'hour' | 'minute' | null
  /** True on the first tick the axis draws, which carries the date context. */
  isFirst?: boolean
  /** The label `datetimeBoundaries` would draw for this tick. */
  defaultLabel?: string
}

/**
 * Opts object passed to most value formatters (dataLabels, tooltip y,
 * etc.). `series` is included for tooltip formatters; ignore it elsewhere.
 */
type ApexFormatterOpts = {
  seriesIndex: number
  dataPointIndex: number
  series?: any[][]
  w: ApexChartContext
  /**
   * Highlight filter, on a pie, donut or polarArea slice's label, a treemap
   * tile's label and a slice's tooltip row: the part, its whole and the
   * share (see ApexHighlightInfo).
   */
  highlight?: ApexHighlightInfo
  // Some formatter call sites spread extra state into the opts object (e.g.
  // the bar total-label formatter spreads `w`), so allow arbitrary reads.
  [key: string]: any
}

/**
 * Opts object passed to `dataLabels.formatter`. The labels drawn at a point
 * (line, area, rangeArea, scatter, bubble, radar) also get `ctx`, the chart
 * instance.
 */
type ApexDataLabelsFormatterOpts = ApexFormatterOpts & {
  /** The chart instance, on the labels drawn at a point. */
  ctx?: ApexCharts
}

/**
 * Opts object passed to legend.formatter and legend.tooltipHoverFormatter.
 */
type ApexLegendFormatterOpts = {
  seriesIndex: number
  w: ApexChartContext
}

/**
 * Opts object passed to `colors[]` when a color is provided as a function.
 */
type ApexColorFormatterOpts = {
  value: number
  seriesIndex: number
  dataPointIndex: number
  w: ApexChartContext
}

/**
 * Opts object passed to `tooltip.custom`. `series` is the parsed series
 * matrix; `y1`/`y2` are populated for range-bar / range-area tooltips.
 *
 * The `sunburst` and `icicle` charts call it once per hovered node with
 * `seriesIndex: 0`, `dataPointIndex: -1` and the `node`/`percentOf*` fields
 * below; the array form uses its first entry. A nested `treemap` calls it
 * the same way for a hovered branch (parent container), with `seriesIndex`
 * the branch's series (the array form uses that entry) and `value` its
 * total, unless `plotOptions.treemap.parents.tooltip.formatter` is set, which
 * then owns branch tooltips; treemap leaves are called like any other data
 * point. Return markup or an Element to replace the tooltip content, or
 * `null`/`undefined` to keep the built-in row. A custom written for data
 * points should return `null` when `node` is set (`dataPointIndex` is -1).
 */
type ApexTooltipCustomOpts = {
  /** The chart instance the tooltip belongs to (axis and pie charts). */
  ctx?: ApexCharts
  series: number[][]
  seriesIndex: number
  dataPointIndex: number
  y1?: number
  y2?: number
  w: ApexChartContext
  /**
   * An intersect tooltip (`tooltip.intersect`, `shared: false`) on a marker
   * other series' markers are drawn under: the points of the series it
   * lists, in the order it lists them (`seriesIndex` / `dataPointIndex` stay
   * the hovered one). Absent when the hovered point is alone at its spot.
   */
  coincident?: ApexCoincidentPoint[]
  /**
   * `sunburst` / `icicle` / treemap branch only: the hovered tree node
   * (`name`, `value`, and `children` for a branch; a sunburst or icicle
   * branch's value is its rolled-up total, a treemap branch's total is the
   * `value` field below).
   */
  node?: ApexTreemapNode
  /** Treemap branch only: the branch total, as its header and built-in tooltip show it. */
  value?: number
  /** `sunburst` / `icicle` / treemap branch only: the node's share of its parent, 0 to 100, one decimal. */
  percentOfParent?: number
  /** `sunburst` / `icicle` / treemap branch only: the node's share of the chart total, 0 to 100, one decimal; zooming into a branch does not change it. */
  percentOfTotal?: number
}

declare class ApexCharts {
  constructor(el: HTMLElement, options: ApexCharts.ApexOptions)

  /** Renders the chart. Must be called once after construction. */
  render(): Promise<ApexCharts>

  /**
   * Merges new options into the existing config and re-renders the chart.
   * @param redraw When true, redraws from scratch instead of animating from previous paths.
   * @param animate Whether to animate the update.
   * @param updateSyncedCharts Whether to propagate the update to charts in the same group.
   * @param overwriteInitialConfig When true, replaces the stored initial config used by resetSeries().
   */
  updateOptions(
    options: ApexCharts.ApexOptions,
    redraw?: boolean,
    animate?: boolean,
    updateSyncedCharts?: boolean,
    overwriteInitialConfig?: boolean
  ): Promise<ApexCharts>

  /**
   * Replaces the chart's series data and re-renders.
   * @param overwriteInitialSeries When true, replaces the stored initial series used by resetSeries().
   */
  updateSeries(
    newSeries: ApexAxisChartSeries | ApexNonAxisChartSeries,
    animate?: boolean,
    overwriteInitialSeries?: boolean
  ): Promise<ApexCharts>

  /**
   * Appends a new series to the existing series array and re-renders.
   * @param overwriteInitialSeries When true, replaces the stored initial series used by resetSeries().
   */
  appendSeries(
    newSerie: ApexAxisChartSeries[0] | number,
    animate?: boolean,
    overwriteInitialSeries?: boolean
  ): Promise<ApexCharts>

  /**
   * Appends data points to existing series without replacing them.
   * Each element corresponds to the series at the same index.
   */
  appendData(data: Array<{ data: any[] }>, overwriteInitialSeries?: boolean): Promise<ApexCharts>

  /** Toggles (show/hide) the series by name. Mirrors a click on the legend item. */
  toggleSeries(seriesName: string): object | undefined

  /**
   * Linked Views (#4): clears crossfilter dimming across this chart and every
   * chart in its `chart.group`. No-op unless the `link` feature is bundled.
   */
  clearCrossfilter(): void

  /**
   * Measure ruler (#18): arm a sticky measure-ruler mode. Drag A->B on the
   * plot to read dx/dy/%change/slope. Requires the `measure` feature and
   * `chart.measure.enabled`.
   */
  startMeasure(): void

  /** Measure ruler (#18): leave measure mode. */
  stopMeasure(): void

  /** Measure ruler (#18): remove all pinned measure rulers. */
  clearMeasures(): void

  /** Highlights or un-highlights a series when a legend marker is hovered. */
  highlightSeriesOnLegendHover(e: MouseEvent, targetElement: HTMLElement): void

  /** Makes a previously hidden series visible and re-renders. */
  showSeries(seriesName: string): void

  /** Hides a visible series and re-renders. */
  hideSeries(seriesName: string): void

  /** Highlights (dims all other series) the series identified by name. */
  highlightSeries(seriesName: string): void

  /** Returns whether the series identified by name is currently hidden. */
  isSeriesHidden(seriesName: string): boolean

  /**
   * Resets the chart to its initial series and optionally its initial zoom level.
   * @param shouldUpdateChart When true, triggers a re-render. Default true.
   * @param shouldResetZoom When true, restores the initial zoom level. Default true.
   */
  resetSeries(shouldUpdateChart?: boolean, shouldResetZoom?: boolean): void

  /** Programmatically zooms the x-axis to [min, max]. Requires zoom to be enabled. */
  zoomX(min: number, max: number): void

  /**
   * Programmatically selects or deselects a data point.
   * @returns Updated selectedDataPoints array, or null.
   */
  toggleDataPointSelection(seriesIndex: number, dataPointIndex?: number): number[][] | null

  /**
   * The rows behind this chart's marks, as a unit-chart series.
   *
   * A histogram bar stands for the observations it counted, a box for the
   * sample it summarises. This returns them as one cluster per mark, so a mark
   * can come apart into its own rows:
   *
   * ```js
   * chart.updateOptions({ chart: { type: 'unit' }, series: chart.rowSeries() })
   * ```
   *
   * The unit type is not in the default bundle since 8.0, so the page needs
   * `import 'apexcharts/unit'` (or `dist/unit.js`, or the full bundle) first.
   *
   * With the `morph` feature loaded, each dot then leaves from the part of the
   * mark that was standing for it, and collapsing back is the inverse.
   *
   * Returns null when the chart's type cannot name its rows, or when
   * `apexcharts/features/stats` is not loaded.
   *
   * @param opts `maxRows` caps the dots produced (default 3000, matching the
   *   jitter overlay); past it every cluster is thinned by one shared stride so
   *   their relative sizes survive.
   */
  rowSeries(opts?: { maxRows?: number }): ApexUnitRowSeries[] | null

  /** Destroys the chart instance, removing all DOM elements and event listeners. */
  destroy(): void

  /**
   * Switches the active locale, updating all locale-dependent labels.
   * @param localeName Must match a name defined in chart.locales.
   */
  setLocale(localeName: string): Promise<any>

  /**
   * Subscribes to a chart event by name.
   * Event names mirror the chart.events option keys (e.g. 'mounted', 'updated', 'dataPointMouseEnter').
   */
  addEventListener(name: string, handler: (...args: any[]) => void): void

  /** Removes a previously registered event listener. */
  removeEventListener(name: string, handler: (...args: any[]) => void): void

  /** Adds an x-axis annotation dynamically after render. */
  addXaxisAnnotation(options: XAxisAnnotations, pushToMemory?: boolean, context?: ApexCharts): void

  /** Adds a y-axis annotation dynamically after render. */
  addYaxisAnnotation(options: YAxisAnnotations, pushToMemory?: boolean, context?: ApexCharts): void

  /** Adds a point annotation dynamically after render. */
  addPointAnnotation(options: PointAnnotations, pushToMemory?: boolean, context?: ApexCharts): void

  /** Removes a specific annotation by its id. */
  removeAnnotation(id: string, context?: ApexCharts): void

  /** Removes all annotations from the chart. */
  clearAnnotations(context?: ApexCharts): void

  /**
   * Exports the chart to a data URI.
   * Requires the Exports feature: import 'apexcharts/features/exports'.
   */
  dataURI(options?: { scale?: number; width?: number }): Promise<{ imgURI: string } | { blob: Blob }>

  /**
   * Returns the chart's SVG markup as a string.
   * Requires the Exports feature: import 'apexcharts/features/exports'.
   */
  getSvgString(scale?: number): Promise<string>

  /**
   * Triggers a CSV download of the chart's data.
   * Requires the Exports feature: import 'apexcharts/features/exports'.
   */
  exportToCSV(options?: { series?: ApexAxisChartSeries | ApexNonAxisChartSeries; fileName?: string; columnDelimiter?: string; lineDelimiter?: string }): void

  /** Returns the SVG.js root element (SVG Paper) for the chart. */
  paper(): any

  /**
   * Returns the active series renderer for the last render (Strata #2):
   * `'svg'` (default) or `'canvas'`. Resolves to `'svg'` unless the canvas
   * renderer feature is bundled and no canvas-unsupported feature is in use.
   */
  getActiveRenderer(): 'svg' | 'canvas' | 'gpu'

  /**
   * Facet (#13): re-resolves the `--apx-*` design tokens from the CSS cascade
   * and re-renders. Use after a runtime token change that is not an OS
   * color-scheme flip (e.g. the host app swaps its design-system theme), since
   * tokens are otherwise only re-read when something else triggers a render.
   */
  refreshTokens(): Promise<any>

  /**
   * Drills into the child level referenced by `id` (a `drilldown.series` entry).
   * Requires the Drilldown feature, not in the default bundle since 8.0:
   * import 'apexcharts/features/drilldown' (or the full bundle).
   */
  drillDown(id: string | number): Promise<ApexCharts>

  /**
   * Navigates back one drilldown level.
   * Requires the Drilldown feature, not in the default bundle since 8.0:
   * import 'apexcharts/features/drilldown' (or the full bundle).
   */
  drillUp(): Promise<ApexCharts>

  /**
   * Navigates back to the root drilldown level.
   * Requires the Drilldown feature, not in the default bundle since 8.0:
   * import 'apexcharts/features/drilldown' (or the full bundle).
   */
  drillToRoot(): Promise<ApexCharts>

  /**
   * Drops levels cached from `drilldown.onDrillDown`, so the next drill re-runs
   * the resolver. Call it when the data behind an already-drilled chart
   * changes. Omit `id` to clear every level.
   * Requires the Drilldown feature, not in the default bundle since 8.0.
   */
  clearDrilldownCache(id?: string | number): ApexCharts

  /** Returns the inner SVG group element containing all chart graphics. */
  getChartArea(): Element | null

  /** Returns the sum of all data points whose x value falls within [minX, maxX]. */
  getSeriesTotalXRange(minX: number, maxX: number): number[]

  /** Returns the highest y value in the specified series, or undefined for an index with no series. */
  getHighestValueInSeries(seriesIndex?: number): number | undefined

  /** Returns the lowest y value in the specified series, or undefined for an index with no series. */
  getLowestValueInSeries(seriesIndex?: number): number | undefined

  /** Returns the sum of each series (totals used for percentage calculations). */
  getSeriesTotal(): number[]

  /**
   * Where a radialBar or gauge drew its dial on the last render (centre, ring
   * and band radii, angles, value to angle), in the px of `getChartArea()`.
   * Null on other chart types and before the first render.
   */
  getRadialScales(): ApexCharts.ApexRadialScales | null

  /** Returns all charts in the same chart.group, including this instance. */
  getSyncedCharts(): ApexCharts[]

  /** Returns all charts in the same chart.group, excluding this instance. */
  getGroupedCharts(): ApexCharts[]

  /**
   * Returns a stable snapshot of chart state for use in formatters, events,
   * and external integrations. Prefer this over accessing chart.w directly.
   */
  getState(): ApexCharts.ChartState

  /**
   * Trellis: the panels of a trellis host in grid order (empty for a chart
   * that is not a trellis). Requires `import 'apexcharts/features/trellis'`.
   */
  getPanels(): ApexCharts.ApexTrellisPanel[]

  /**
   * Trellis: one panel's own ApexCharts instance by facet key — the escape
   * hatch to every per-chart API the trellis does not re-expose.
   */
  getPanel(key: string): ApexCharts | null

  /**
   * Trellis: expand one panel to the grid's full width (what clicking its
   * header does). No-op on a chart that is not a trellis host.
   */
  promotePanel(key: string): Promise<void>

  /**
   * Trellis: restore the grid from a panel promotion.
   */
  restorePanels(): Promise<void>

  /**
   * Calls a public method on a chart instance identified by chartID.
   * Useful when you don't have a direct reference to the instance.
   */
  static exec(chartID: string, fn: string, ...args: any[]): any

  /** Retrieves a rendered chart instance by its chart.id config value. */
  static getChartByID(chartID: string): ApexCharts | undefined

  /**
   * Trellis: imperative entry point — creates a trellis host (options must
   * carry `trellis.by`) and starts rendering it. `render()` on the returned
   * instance settles with the same in-flight mount. Returns null when the
   * trellis feature is not bundled.
   */
  static trellis(
    el: HTMLElement,
    options: ApexCharts.ApexOptions
  ): ApexCharts | null

  /**
   * Scans the document for elements with data-apexcharts and data-options
   * attributes and renders a chart in each one automatically.
   */
  static initOnLoad(): void

  /** Deep-merges source into target and returns the result. */
  static merge(target: object, source: object): object

  /**
   * Registers chart type constructors for tree-shaking support.
   * Used by sub-entry points (e.g. apexcharts/charts/bar).
   */
  static use(typeMap: Record<string, new (...args: any[]) => any>): void

  /**
   * Registers optional feature modules (Exports, Legend, Toolbar,
   * ZoomPanSelection, KeyboardNavigation, Annotations).
   * Call before rendering any chart.
   */
  static registerFeatures(featureMap: Record<string, new (...args: any[]) => any>): void

  /**
   * Sets the license key that unlocks the gated premium features (storyboard,
   * link / crossfilter, ink, measure, contextMenu, perspectives, history).
   * Without a valid key those features keep working but show an "APEXCHARTS"
   * trial watermark; a valid key removes it. Keys are shared across the
   * ApexCharts family (apexgantt, apextree, apexsankey, apex-grid-enterprise,
   * apexstock). Call before render(); the watermark is re-evaluated on every
   * render/update.
   */
  static setLicense(key: string): typeof ApexCharts

  /**
   * Registers a Weave plugin definition. Available in every bundle; the plugin
   * activates only when the Weave host is bundled and listed in a chart's
   * `plugins` config. Re-registering a name replaces the definition.
   */
  static registerPlugin(def: ApexPlugin): typeof ApexCharts

  /**
   * Removes a registered Weave plugin definition. Charts holding an active
   * instance keep it until their plugins config changes or they are destroyed.
   * Intended for tests and hot-reload flows.
   */
  static unregisterPlugin(name: string): typeof ApexCharts

  /**
   * Registers a non-SVG series renderer (Strata #2). The canvas backend
   * registers itself via `import 'apexcharts/features/renderer-canvas'`.
   */
  static registerRenderer(kind: string, factory: (w: any, ctx: any) => any): void

  /**
   * Removes a registered renderer backend; charts fall back to SVG on their
   * next render. Intended for tests and hot-reload flows.
   */
  static unregisterRenderer(kind: string): void

  /**
   * Registers a custom series type (Marks #11): a `{ renderItem }` definition
   * that draws primitives per datum. Requires the Marks feature to be bundled
   * (`import 'apexcharts/features/marks'`, included in the default bundle).
   * Once registered, reference it via `series[].type` or `chart.type`.
   * Re-registering a custom name replaces it; a built-in chart type name is
   * rejected with a console warning (the registry is global, so shadowing a
   * built-in would affect every chart on the page).
   */
  static registerSeriesType(name: string, def: ApexSeriesTypeDef): typeof ApexCharts

  /**
   * Removes a custom series type registered via registerSeriesType. Built-in
   * chart types cannot be unregistered. Intended for tests and hot-reload.
   */
  static unregisterSeriesType(name: string): typeof ApexCharts

  /**
   * Registers a named theme (Facet #13): a palette + design-token + mode bundle
   * referenceable via `theme: { name }`. Sits below explicit config and CSS
   * `--apx-*` tokens, above the built-in palette/mode defaults.
   */
  static registerTheme(name: string, def: ApexThemeDef): typeof ApexCharts

  /**
   * Removes a registered theme. Charts referencing it via `theme.name` fall
   * back to the built-in defaults on their next render. Intended for tests and
   * hot-reload flows.
   */
  static unregisterTheme(name: string): typeof ApexCharts

  /**
   * Registers a named easing (Cadence #6) referenceable via
   * `chart.animations.easing: '<name>'`, alongside the built-in curves listed
   * on `ApexEasing`. `fn` maps linear progress t in [0,1]
   * to eased progress (back/elastic curves may overshoot 1).
   */
  static registerEasing(name: string, fn: (t: number) => number): typeof ApexCharts

  /**
   * Registers a named unit-chart layout, referenceable via
   * `plotOptions.unit.positions: '<name>'` with `plotOptions.unit.layout:
   * 'custom'`.
   *
   * A layout is objects in, positions out, and knows nothing about animation:
   * the engine already tweens position, radius and colour, and already keeps
   * each mark's identity across a relayout. That is what lets an arrangement
   * the built-in layouts cannot express - a country silhouette, a hex grid, a
   * timeline, a projection supplied by ApexMaps - be a plugin rather than a
   * core change.
   */
  static registerUnitLayout(name: string, fn: ApexUnitLayout): typeof ApexCharts

  /**
   * Removes a layout registered via `registerUnitLayout`. Charts referencing it
   * by name fall back to the grouped layout on their next render.
   */
  static unregisterUnitLayout(name: string): typeof ApexCharts

  /**
   * Registers a named unit-chart MARK (pictogram), referenceable via
   * `plotOptions.unit.pictogram.mark: '<name>'`.
   *
   * The twin of `registerUnitLayout`, and the split between them is the one the
   * unit chart is built on: a LAYOUT is where the marks go, a MARK is what one
   * of them looks like. They compose freely, so neither has to know about the
   * other.
   */
  static registerUnitMark(
    name: string,
    def: string | ApexUnitMarkDef,
  ): typeof ApexCharts

  /**
   * Removes a mark registered via `registerUnitMark`. Charts referencing it by
   * name fall back to `plotOptions.unit.pictogram.fallback`.
   */
  static unregisterUnitMark(name: string): typeof ApexCharts

  /**
   * Registers a row source: given a chart's state, what rows is each of its
   * marks standing for?
   *
   * Most marks cannot answer, because an ordinary bar aggregates rows the
   * library never saw. The types that can are the ones whose series carries raw
   * observations (histogram, boxPlot, violin); their sources ship with
   * `apexcharts/features/stats`.
   *
   * The function returns a unit-chart series - one cluster per mark, one datum
   * per row - in the marks' own draw order (ascending series index, then
   * ascending category), including marks with no rows. That order is a
   * contract: the morph engine maps clusters onto the outgoing marks
   * positionally, so a compacted array sends dots out of the wrong mark.
   */
  static registerRowSource(name: string, fn: ApexRowSource): typeof ApexCharts

  /** Removes a row source registered via `registerRowSource`. */
  static unregisterRowSource(name: string): typeof ApexCharts

  /**
   * Linked Views (#4) Phase 2: get-or-create a crossfilter coordinator by id.
   * Register one shared record set; each participating chart declares a
   * dimension + reduction under `chart.link`, and selecting in one chart
   * re-aggregates the others over the filtered subset. Requires the `link`
   * feature (`import 'apexcharts/features/link'`); returns null without it.
   */
  static crossfilter(opts: { id: string; records?: any[] }): ApexCrossfilter | null

  /** Look up an existing crossfilter coordinator by id (null if none). */
  static getCrossfilter(id: string): ApexCrossfilter | null

  /**
   * Static, pure Perspectives helpers. Available once the feature is imported:
   * `import 'apexcharts/features/perspectives'`.
   */
  static readonly perspectives: {
    decode(str: string): ApexPerspective | null
    fromURL(href?: string): ApexPerspective | null
  }

  /**
   * SSR: render a chart to an SVG string on the server. Available from the
   * `apexcharts/ssr` entry (`import ApexCharts from 'apexcharts/ssr'`).
   * The legend is HTML beside the SVG, so this standalone SVG has none and
   * its plot fills the chart; use `renderToHTML` for a chart with its legend.
   */
  static renderToString(
    options: ApexCharts.ApexOptions,
    ssrOptions?: { width?: number; height?: number; scale?: number },
  ): Promise<string>

  /**
   * SSR: render a chart to hydration-ready HTML (SVG wrapped in the chart
   * container), with the legend and its stylesheet beside the SVG. Available
   * from the `apexcharts/ssr` entry.
   */
  static renderToHTML(
    options: ApexCharts.ApexOptions,
    ssrOptions?: {
      width?: number
      height?: number
      scale?: number
      className?: string
    },
  ): Promise<string>

  /**
   * SSR: hydrate a server-rendered chart container into a live, interactive
   * chart. Available from the `apexcharts/client` (or `apexcharts/ssr`) entry.
   */
  static hydrate(el: HTMLElement, clientOptions?: ApexCharts.ApexOptions): ApexCharts

  /**
   * SSR: hydrate every server-rendered chart container matching `selector`
   * (defaults to all ApexCharts containers on the page).
   */
  static hydrateAll(
    selector?: string,
    clientOptions?: ApexCharts.ApexOptions,
  ): ApexCharts[]

  /** SSR: whether a container has already been hydrated. */
  static isHydrated(el: HTMLElement): boolean

  exports: {
    cleanup(): string
    svgUrl(): string
    dataURI(options?: { scale?: number; width?: number }): Promise<{ imgURI: string } | { blob: Blob }>
    exportToSVG(): void
    exportToPng(): void
    exportToCSV(options?: { series?: ApexAxisChartSeries | ApexNonAxisChartSeries; fileName?: string; columnDelimiter?: string; lineDelimiter?: string }): void
    getSvgString(scale?: number): Promise<string>
    triggerDownload(href: string, filename?: string, ext?: string): void
  }

  /**
   * Perspectives (#10): serializable, shareable view state.
   * Requires the Perspectives feature: `import 'apexcharts/features/perspectives'`.
   */
  perspectives: {
    capture(): ApexPerspective
    encode(token?: ApexPerspective): string
    decode(str: string): ApexPerspective | null
    toURL(): string
    apply(token: ApexPerspective | string, opts?: { animate?: boolean; mergeOptions?: ApexCharts.ApexOptions }): void
    save(name: string): string
    list(): { id: string; name: string; token: ApexPerspective }[]
    delete(id: string): void
  }

  /**
   * Highlight filter: each value drawn faded with a part of it solid in
   * front. Requires the highlight-filter feature, which is NOT in the default
   * bundle: `import 'apexcharts/features/highlight-filter'`, or add
   * `dist/features/highlight-filter.js` after apexcharts.js on a script-tag
   * page. Without it `chart.highlightFilter` is null.
   */
  highlightFilter: {
    /** True when this chart is drawing parts. */
    isActive(): boolean
    /** The part at a datum, or null. On a pie, donut or polarArea the slice is the series and `dataPointIndex` is ignored. */
    valueAt(seriesIndex: number, dataPointIndex?: number): number | null
    /**
     * Set the parts and redraw: one row per series (null where a datum has no
     * part), one value per slice (or ring) on a pie, donut, polarArea,
     * radialBar or gauge, or a function of the datum. On those a row of one
     * value reads as that value; a longer row is ignored with a warning.
     * Resolves when the update is drawn.
     */
    set(
      parts: ApexHighlightParts,
      opts?: { animate?: boolean; series?: ApexAxisChartSeries },
    ): Promise<ApexCharts>
    /** Remove every part and redraw the plain chart. */
    clear(opts?: { animate?: boolean }): Promise<ApexCharts>
  } | null

  /**
   * Storyboard: scroll-driven chart choreography (scrollytelling). Beats are
   * prose elements paired with Perspective views; scrolling a beat across the
   * trigger line applies its view, and scrolling back reverses it.
   * Requires the Storyboard feature, which is NOT in the default bundle:
   * `import 'apexcharts/features/storyboard'` (which includes Perspectives),
   * or add `dist/features/storyboard.js` after apexcharts.js on a script-tag
   * page. Without it `chart.storyboard` is null and `.bind()` throws.
   */
  storyboard: {
    bind(opts?: ApexStoryboardBindOptions): number
    unbind(): void
    goTo(beat: number | string, opts?: { animate?: boolean }): void
    current(): { index: number; key: string | null } | null
  }

  /**
   * Rewind (#3): undo/redo history.
   * Requires the History feature (`import 'apexcharts/features/history'`) and
   * chart.history.enabled: true.
   */
  history: {
    undo(animate?: boolean): void
    redo(animate?: boolean): void
    canUndo(): boolean
    canRedo(): boolean
    jump(id: string, animate?: boolean): void
    clear(): void
    transaction(fn: () => void | Promise<any>, opts?: { label?: string }): Promise<void>
    entries(): ApexHistoryEntry[]
  }
}

interface ApexHistoryEntry {
  id: string
  label: string
  at: number
}

interface ApexViewState {
  v: number
  window: {
    xaxis: { min: number | null; max: number | null } | null
    yaxis: ({ min: number | null; max: number | null } | null)[] | null
  }
  zoomed: boolean
  collapsed: number[]
  ancillaryCollapsed: number[]
  selectedDataPoints: number[][]
  theme: {
    mode: string | null
    palette: string | null
    /**
     * Whether the page named `palette` (in its options, window.Apex or an
     * updateOptions payload). When false the palette is only the mode's
     * default, and once the view is applied it keeps following the mode.
     * Absent from views captured before this field existed: such a palette
     * counts as named unless it is the default of the chart's mode.
     */
    paletteExplicit?: boolean
  } | null
  locale: string | null
  annotations: {
    static: any
    dynamic: { kind: string; params: any }[]
  }
  drill: { path: (string | number)[] } | null
}

interface ApexPerspective {
  v: number
  view: ApexViewState
  options?: Record<string, any>
}

// ── Storyboard: scroll-driven chart choreography ──
interface ApexStoryboardBeatInfo {
  index: number
  key: string | null
  el: Element
  direction: 'up' | 'down'
}

interface ApexStoryboardBeat {
  /** The prose element that triggers the beat (or use `selector`). */
  el?: Element
  selector?: string
  /** Author key for goTo() and events; defaults to data-apex-beat or the index. */
  key?: string
  /**
   * The view to apply: a bare ViewState object (partial is fine; a beat
   * describes the WHOLE target state, e.g. omitting `window` clears the
   * zoom), a full Perspective token, or an encoded token string.
   */
  view?: Partial<ApexViewState> | ApexPerspective | string
  /**
   * updateOptions payload merged into the SAME render as the view, so a beat
   * can restyle or swap chart.type in one animated transition (cross-type
   * morphs play out inside it). updateOptions merges, so each beat should
   * carry every option it depends on, like the view.
   */
  options?: ApexCharts.ApexOptions
  /** Text pushed to the chart's aria-live region when the beat activates. */
  announce?: string
  /** Escape hatch for arbitrary per-beat work. */
  onEnter?(chart: ApexCharts, info: ApexStoryboardBeatInfo): void
}

interface ApexStoryboardBindOptions {
  /**
   * Beats in story order. Omit to auto-discover [data-apex-beat] elements in
   * document order (data-apex-view holds an encoded token, data-apex-announce
   * an announcement).
   */
  beats?: ApexStoryboardBeat[]
  /** Custom scroll container (element or selector); default: the viewport. */
  scroller?: Element | string
  /** 0..1 fraction of the viewport height for the trigger line (default 0.5). */
  offset?: number
  /** Animate beat transitions (default true; prefers-reduced-motion wins). */
  animate?: boolean
}

// ── Weave (#1): public plugin platform ──
type ApexPluginHook =
  | 'afterParse'
  | 'afterScales'
  | 'draw'
  | 'afterUpdate'
  | 'destroy'

interface ApexPluginScales {
  /**
   * Pixel for a datum's x, as `data[].points[j].x` hands it out (a row index,
   * a rangeBar row label, a date or a number). Runs down the grid height
   * when `transposed`.
   */
  x(v: any): number
  /** Pixel for a value. Runs across the grid width when `transposed`. */
  y(v: number, axis?: number): number
  domainX: [number, number]
  domainY(axis?: number): [number, number]
  /**
   * True on a horizontal bar, where x is laid out vertically and the value
   * horizontally. Detect with `api.can('scale-orientation')`.
   */
  transposed: boolean
  /** A datum's position on screen, whichever way the chart is turned. */
  point(x: any, y: number, axis?: number): { x: number; y: number }
  gridWidth: number
  gridHeight: number
  ratios: any
}

/**
 * The dial a radialBar or gauge drew: `chart.getRadialScales()`, and Weave's
 * `api.radialScales` / `payload.radialScales` (detect with
 * `api.can('radial-scales')`). Null on every other chart type.
 *
 * Px are plot-local: the space of `chart.getChartArea()` and of a Weave
 * `api.layer()`. Angles are degrees, 0 at 12 o'clock, running clockwise.
 * Frozen; each render publishes a new object, so read it again after an
 * update or resize rather than keeping one.
 */
interface ApexRadialScales {
  /** The dial's centre. */
  readonly cx: number
  readonly cy: number
  /** Where `min` sits on the dial. */
  readonly startAngle: number
  /**
   * Where `max` sits: `startAngle` plus the sweep. The dial always runs
   * clockwise; a full circle stops just short of closing (359.99).
   */
  readonly endAngle: number
  /** The value domain, `plotOptions.radialBar.min` / `max`. */
  readonly min: number
  readonly max: number
  /** The circle the dial is sized in, before any ring is laid out. */
  readonly outerRadius: number
  /**
   * The first (outermost) ring's centre line, where the bands, the ticks,
   * the needle and the targets are measured from.
   */
  readonly radius: number
  /** A value arc's stroke width. */
  readonly thickness: number
  /**
   * One ring per series, indexed by series. With `inverseOrder` the last
   * series takes the outermost ring.
   */
  readonly rings: ReadonlyArray<{
    readonly seriesIndex: number
    /** The ring's centre line. */
    readonly radius: number
    /** Its value arc's stroke width. */
    readonly thickness: number
    /** Its track's stroke width (`track.strokeWidth` of `thickness`). */
    readonly trackThickness: number
  }>
  /** The gauge bands' centre line and stroke width; null without bands. */
  readonly bands: { readonly radius: number; readonly thickness: number } | null
  /** The hollow circle's radius. */
  readonly hollow: { readonly radius: number }
  /**
   * The needle's pivot and length on `shape: 'needle'`, null otherwise. The
   * pivot is the centre shifted by `needle.offsetY`.
   */
  readonly needle: {
    readonly cx: number
    readonly cy: number
    readonly length: number
  } | null
  /** The angle of a value, clamped to `min..max` as the chart draws it. */
  angle(value: number): number
  /** A value's point at `radius` (default: the first ring's `radius`). */
  point(value: number, radius?: number): { x: number; y: number }
}

/** One entry of `plotOptions.radialBar.targets`. */
interface ApexRadialTarget {
  /**
   * Where the mark sits, in the `min..max` domain (clamped to it), or
   * `'series'` to follow the ring's own value, as a pointer on the rim.
   * A missing or non-numeric value draws nothing.
   */
  value: number | 'series'
  /** The ring it marks, by series index. @default 0 */
  seriesIndex?: number
  /** @default 'line' */
  shape?: 'line' | 'triangle' | 'circle'
  /**
   * Across the ring's centre line, or off its outer or inner edge (the
   * bands' edge on a needle gauge with no value arc). A triangle points at
   * the ring. @default 'across' ('outside' for a triangle)
   */
  position?: 'across' | 'outside' | 'inside'
  /**
   * Extent along the radius: px, or `'130%'` of the ring's thickness. A
   * line's length, a triangle's height, a circle's diameter.
   * @default '130%' for a line, 10 otherwise
   */
  length?: number | string
  /**
   * Extent across the radius in px: a line's stroke width, a triangle's
   * base. Not used by a circle. @default 3 for a line, 12 for a triangle
   */
  width?: number
  /** @default chart.foreColor (follows the theme) */
  color?: string
  /** Outline of a triangle or circle, e.g. to read over a band of its own colour. */
  strokeColor?: string
  /** @default 0 */
  strokeWidth?: number
  /** Text off the mark's outer end (inner end when `position: 'inside'`); stays upright. */
  label?: {
    text?: string
    /** px between the mark and the text. @default 4 */
    offset?: number
    style?: {
      fontSize?: string
      fontFamily?: string
      fontWeight?: string | number
      /** @default the target's color */
      color?: string
    }
  }
  /** Added to the target's `apexcharts-radial-target` group. */
  cssClass?: string
  /**
   * Keeps a target's identity across updates, so it moves from where it was
   * when the list is reordered. Without it targets match by position.
   */
  id?: string | number
}

interface ApexPluginSeries {
  name?: string
  hidden: boolean
  color?: string
  points: { x: any; y: any }[]
  /**
   * The raw sample the drawn values were computed from, where a series
   * transform summarised observations: a histogram's sample (`points` are the
   * bin counts), or the `points` a boxPlot summary or violin density was
   * derived from. `values` is the whole series' sample; `byPoint[j]` the
   * observations behind `points[j]` (null where that datum was precomputed).
   * null when `points` are the caller's own values.
   * Detect with `api.can('observations')`.
   */
  observations: {
    values: number[]
    byPoint: (number[] | null)[]
  } | null
}

interface ApexPluginLayer {
  readonly node: SVGGElement
  path(opts: {
    d: string
    stroke?: string
    width?: number
    fill?: string
    opacity?: number
    /** A number, a dash list string ('8 3 2 3') or an array of lengths. */
    dash?: ApexDashPattern
    className?: string
  }): any
  line(opts: {
    x1: number
    y1: number
    x2: number
    y2: number
    stroke?: string
    width?: number
    /** A number, a dash list string ('8 3 2 3') or an array of lengths. */
    dash?: ApexDashPattern
  }): any
  rect(opts: {
    x?: number
    y?: number
    w?: number
    h?: number
    r?: number
    fill?: string
    stroke?: string
    opacity?: number
  }): any
  circle(opts: {
    cx?: number
    cy?: number
    r?: number
    fill?: string
    stroke?: string
  }): any
  text(opts: {
    x?: number
    y?: number
    text?: string
    color?: string
    size?: string
    anchor?: string
    weight?: string
  }): any
  clear(): ApexPluginLayer
}

interface ApexPluginPayload {
  api: ApexPluginAPI
  scales: ApexPluginScales | null
  /** The dial on a radialBar or gauge, null otherwise. @since Weave v7 */
  radialScales: ApexRadialScales | null
  data: ApexPluginSeries[]
  pass: 'full' | 'fast' | 'update'
  hook: ApexPluginHook
}

interface ApexPluginAPI {
  readonly name: string
  readonly version: number
  /**
   * Live: refreshed when the chart's `plugins` config changes, so
   * `updateOptions({ plugins: [{ name, options }] })` reconfigures an active
   * plugin in place. The returned object is frozen.
   */
  readonly options: Record<string, any>
  on(hook: ApexPluginHook, fn: (payload: ApexPluginPayload) => void): ApexPluginAPI
  off(hook: ApexPluginHook, fn: (payload: ApexPluginPayload) => void): ApexPluginAPI
  store: Record<string, any>
  /**
   * Call INSIDE each draw handler: plugin layers are wiped at the start of
   * every draw pass, so a handle cached across draws points at a detached node
   * and its writes vanish silently.
   */
  layer(opts?: { z?: 'front' | 'behind'; className?: string }): ApexPluginLayer
  readonly scales: ApexPluginScales | null
  /**
   * The dial on a radialBar or gauge (centre, ring and band radii, angles,
   * value to angle), null on other types, where `scales` applies instead.
   * Detect with `api.can('radial-scales')`. @since Weave v7
   */
  readonly radialScales: ApexRadialScales | null
  readonly data: ApexPluginSeries[]
  /**
   * What kind of chart this is, for a plugin deciding whether it applies here
   * at all. The alternative to asking is adding a series and letting the core
   * warn at the user.
   *
   * @since Weave v2 (`title` since v6)
   */
  readonly info: ApexPluginChartInfo
  /**
   * Declare which series on this chart are the plugin's rather than the
   * caller's.
   *
   * The core cannot tell them apart, and several behaviours depend on the
   * distinction: today the host keeps them out of the initial-series snapshot,
   * so `resetSeries()` and the toolbar's reset give the caller their own data
   * back rather than the plugin's output. It is also what puts the plugin's
   * name on those series in `drawn()`, so a reader can be told whose they are.
   *
   * Idempotent. Pass an empty array when the plugin's series are gone.
   *
   * @since Weave v2
   */
  markDerived(names: string[]): ApexPluginAPI
  /**
   * Reserve space inside the chart's container for the plugin's own UI.
   *
   * A plugin that renders beside the chart cannot make room for itself: the
   * chart sizes from the element the caller handed it, so a sibling inserted
   * there does not narrow it. The host does the arithmetic instead. The
   * container keeps its size and the chart draws inside what is left.
   *
   * Reservations are per plugin and summed, so two plugins each asking for a
   * right-hand gutter get one each. Call again to change the amount, and pass
   * `null` (or all zeros) to give the space back; an unchanged box does
   * nothing, so calling this on every render is free. The total is clamped so
   * the chart keeps at least half the container on each axis.
   *
   * @since Weave v3
   */
  reserve(box?: { left?: number; right?: number; top?: number; bottom?: number } | null): ApexPluginAPI
  /**
   * Subscribe to the data point a viewer is pointing at.
   *
   * The chart has already resolved this for its own tooltip, so this forwards
   * the host's answer rather than leaving a plugin to hit-test the SVG and
   * disagree with it. Nothing here can intercept or cancel: the tooltip,
   * selection state and the caller's own events are unaffected. A handler that
   * throws counts toward the plugin's three failures like a hook does, and a
   * disabled or removed plugin stops being called.
   *
   * `category` is the resolved display label rather than an index, because a
   * plugin coordinating two charts keys on the label; an index means something
   * different on each chart.
   *
   * @returns unsubscribe
   * @since Weave v4 (`modifiers` since v6)
   */
  pointer(fn: (e: ApexPluginPointerEvent) => void): () => void
  theme: {
    readonly mode: string
    readonly foreColor: string
    seriesColor(i: number): string
    token(name: string): any
  }
  chart: Record<string, (...args: any[]) => any>
  /**
   * Fires on the chart's event bus as `plugin:<pluginName>:<name>` (namespaced
   * so a plugin can never trigger internal lifecycle subscribers). Listen with
   * `chart.addEventListener('plugin:myplugin:myevent', fn)`.
   */
  emit(name: string, detail?: any): void
  readonly el: Element
  /**
   * What this host supports, for a plugin that has to run against older ones
   * too. A plugin targeting several hosts declares the lowest `apiVersion` it
   * can run on (a newer one is skipped outright) and asks this for the rest.
   *
   * @since Weave v6
   */
  can(name: string): boolean
  /** The same list, for logging and support. Frozen. @since Weave v6 */
  readonly capabilities: readonly string[]
  /**
   * Set a positional option for your own series without writing the caller's
   * config.
   *
   * Options like `stroke.dashArray` are indexed by series position with no
   * per-series alternative, so setting one for a single series has meant
   * writing the whole array and restoring the caller's afterwards. A claim is
   * resolved where the option is READ instead: nothing is written, releasing is
   * a deletion rather than a restore, and a caller's own `updateOptions`
   * composes with the claim instead of being reverted by it.
   *
   * Name the series rather than its position where you can: the name is
   * resolved each time the option is read, so the claim follows that series
   * when others are added, removed or reordered.
   *
   * Returns null for an option that is not claimable, so a plugin written
   * against a newer host degrades instead of throwing. Every claim is released
   * on teardown, on destroy, when the plugin is removed from `plugins`, and if
   * the host disables the plugin.
   *
   * @since Weave v6
   */
  claim(
    option: 'stroke.dashArray' | 'dataLabels.enabledOnSeries' | (string & {}),
    entries: Array<{ series: string | number; value: any }>
  ): ApexPluginClaim | null
  /**
   * Draw a PART of each value, inside the slot that value already occupies.
   *
   * The whole is drawn faded and the part solid in front of it, from the same
   * baseline. The alternative for a plugin with a second number per datum is
   * `markDerived()`, which adds a series, and a series costs the caller a
   * legend entry, a tooltip row, an export column, a rescaled value axis and,
   * on a bar chart, half the width of every bar they had.
   *
   * Null means the parts were not taken, and a plugin that gets null needs
   * something else to do. The host says null when the highlight-filter feature
   * is not loaded on the page, when the chart is not an axis chart, when the
   * type draws no parts (a nested treemap included: its parts sit on its
   * leaves, never in a row per series), and when the caller is already
   * showing parts of their own. Check it per call: three of the four can
   * change on the caller's next update.
   *
   * Registering, updating and releasing each re-render the chart, coalesced to
   * one render per turn. Released on teardown, on destroy, and if the host
   * disables the plugin.
   *
   * @since Weave v7
   */
  highlight(entries: ApexPluginHighlightEntry[]): ApexPluginHighlight | null
  /**
   * Everything drawn on this chart, including other features' output: the
   * series, the caller's annotations (ink strokes among them), and whatever
   * plugins have declared.
   *
   * Read only. Every entry names its `owner`, because the list is only as
   * complete as the features that opted in, and a reader should be able to say
   * what it covers rather than assume it is exhaustive.
   *
   * @since Weave v6
   */
  drawn(): ReadonlyArray<ApexDrawnItem>
  /**
   * Say what this plugin has drawn, so it appears in `drawn()`. Declare from
   * your draw handler: declarations are cleared with the layers at the start of
   * every draw, so an inventory cannot outlive what it describes.
   *
   * @since Weave v6
   */
  declare(item: { id: string; label?: string; visible?: boolean }): ApexPluginAPI
}

/** The shape of the chart a plugin is attached to. @since Weave v2 */
interface ApexPluginChartInfo {
  /**
   * The type the caller ASKED for, which survives the aliasing that rewrites
   * e.g. raincloud to violin.
   */
  readonly type: string
  /** False for pie, donut and radialBar, where `data` is one value per slice. */
  readonly axisChart: boolean
  readonly datetimeX: boolean
  /**
   * The core refuses to draw a horizontal bar in a combo, so a plugin must not
   * add a derived series to one.
   */
  readonly horizontalBars: boolean
  /**
   * Whether the chart prints a value on each point, and which series it prints
   * them for. A plugin that ADDS a series needs both: there is no per-series
   * `dataLabels` flag, so `enabledOnSeries` is the only way to keep labels off
   * a computed series, and narrowing it without knowing the caller's own value
   * would silently discard it.
   */
  readonly dataLabels: {
    readonly enabled: boolean
    /** Null when the caller set no list. */
    readonly enabledOnSeries: number[] | null
  }
  readonly stroke: {
    /**
     * The caller's own dashing. A scalar or pattern string applies to every
     * series, a top-level array is per series (each entry may itself be a
     * pattern), and 0 means none, so there is no "unset" to report.
     */
    readonly dashArray: ApexDashPattern | Array<number | string | number[]>
  }
  /**
   * What the chart calls itself, where the caller titled it. For a plugin that
   * has to NAME this chart to somebody: a page-level readout otherwise has only
   * the container's id, which is a string written for a stylesheet.
   *
   * Empty string rather than undefined for an untitled chart, so it can be used
   * directly in a template.
   *
   * @since Weave v6
   */
  readonly title: string
}

/** A viewer pointing at a data point. @since Weave v4 */
interface ApexPluginPointerEvent {
  readonly type: 'enter' | 'leave' | 'select'
  readonly seriesIndex: number
  readonly dataPointIndex: number
  /** The resolved display label, the same string `api.categories` carries. */
  readonly category: string | undefined
  readonly seriesName: string | undefined
  readonly selected: boolean | undefined
  /**
   * The keys held during the interaction, for the gestures that need them.
   * All four are false when the interaction came from somewhere with no DOM
   * event, such as the keyboard.
   *
   * @since Weave v6
   */
  readonly modifiers: {
    readonly shift: boolean
    readonly ctrl: boolean
    readonly alt: boolean
    readonly meta: boolean
  }
}

/** One thing drawn on a chart. @since Weave v6 */
interface ApexDrawnItem {
  /** Stable within this chart, opaque to readers. */
  readonly id: string
  readonly kind: 'series' | 'annotation' | 'overlay'
  /** A human name where one exists. */
  readonly label: string
  /** 'core', or the plugin that put it there. */
  readonly owner: string
  readonly visible: boolean
}

/** A live claim over one positional option. @since Weave v6 */
interface ApexPluginClaim {
  /** Drop the claim. Idempotent. */
  release(): void
  /** Replace this claim's entries, keeping its place in the resolution order. */
  update(entries: Array<{ series: string | number; value: any }>): void
}

/** One series' parts, parallel to its data. @since Weave v7 */
interface ApexPluginHighlightEntry {
  /** A series NAME (resolved on every parse) or a position. */
  series: string | number
  /** Parallel to that series' data; null where a datum has no part. */
  values: Array<number | null>
}

/** Live highlight parts a plugin registered. @since Weave v7 */
interface ApexPluginHighlight {
  /** Stop drawing these parts and re-render. Idempotent. */
  release(): void
  /** Replace the parts, keeping this plugin's place in the resolution order. */
  update(entries: ApexPluginHighlightEntry[]): void
}

interface ApexPlugin {
  name: string
  apiVersion?: number
  setup(api: ApexPluginAPI): void
  destroy?(api: ApexPluginAPI): void
}

interface ApexPluginActivation {
  name: string
  options?: Record<string, any>
  order?: number
}

/**
 * Marks (#11): the per-datum primitive API passed to `renderItem`. Each call
 * emits a mark (renderer-agnostic: SVG today, canvas above `rendererThreshold`),
 * tags it with the datum identity so tooltip/selection/keyboard work, and adds
 * it to the series group. Coordinates are pixels in series space.
 */
interface ApexMarksAPI {
  path(opts: { d: string; stroke?: string; width?: number; fill?: string; opacity?: number; fillOpacity?: number; strokeOpacity?: number; dash?: ApexDashPattern; lineCap?: string }): any
  line(opts: { x1: number; y1: number; x2: number; y2: number; stroke?: string; width?: number; dash?: ApexDashPattern }): any
  rect(opts: { x?: number; y?: number; w?: number; h?: number; r?: number; fill?: string; stroke?: string; strokeWidth?: number; opacity?: number }): any
  circle(opts: { cx?: number; cy?: number; r?: number; fill?: string; stroke?: string; strokeWidth?: number }): any
  text(opts: { x?: number; y?: number; text?: string | string[]; anchor?: 'start' | 'middle' | 'end'; size?: number; color?: string; weight?: number | string }): any
}

/** Marks (#11): series-space scales (elGraphical-local pixels). */
interface ApexMarksScales {
  /** data x value -> pixel (numeric axes) */
  x(value: number): number
  /**
   * Resolve a datum's x pixel by index and value: numeric axes map by value,
   * categorical band axes (e.g. xaxis.tickPlacement:'between') map by index to
   * the band center. `ctx.x` is `xAt(dataPointIndex, datum.x)`.
   */
  xAt(index: number, value: any): number
  /** data y value -> pixel (optionally a specific y-axis index) */
  y(value: number, axis?: number): number
  gridWidth: number
  gridHeight: number
  /** pixel width of one x step (numeric) or one band (categorical) */
  band: number
}

/** Marks (#11): context passed to `renderItem` for one datum. */
interface ApexMarksItemContext {
  /** the raw datum from `series[].data` */
  datum: any
  /** resolved x pixel of this datum */
  x: number
  /** resolved y pixel of this datum's primary value */
  y: number
  scales: ApexMarksScales
  api: ApexMarksAPI
  seriesIndex: number
  dataPointIndex: number
  /** the series palette colour */
  color: string
}

/** Marks (#11): a custom series type definition for `registerSeriesType`. */
interface ApexSeriesTypeDef {
  /** Draw one datum by returning/emitting primitives via `ctx.api`. */
  renderItem(ctx: ApexMarksItemContext): any
  /**
   * Data shape hint. Default 'xy' (scalar y). Set 'rangeXY' when a datum's `y`
   * is a `[lo, hi]` pair (dumbbell/range mark): both bounds fold into the
   * y-axis scale and the tooltip renders "lo - hi".
   */
  dataType?: 'xy' | 'rangeXY' | 'custom'
  /**
   * Per-datum y-extent override for auto-scaling, when the drawn span is not
   * simply `y` (e.g. a bullet whose target/bands extend past the value).
   * Return the value(s) the datum occupies; the min and max fold into the
   * y-axis scale. Takes precedence over `dataType`.
   */
  yExtent?: (datum: any, dataPointIndex: number) => number | number[]
  /** Tooltip value(s) for a datum. */
  tooltip?: (datum: any) => number | number[] | string
}

declare namespace ApexCharts {
  export interface ChartState {
    /**
     * The merged options: library defaults, then `window.Apex`, then what was
     * passed in, with the chart-type defaults and any alias rewrite applied.
     * Every branch is still optional here, as it is on the way in, so read it
     * with `?.`: this reports what the chart was configured with, not a
     * promise that a given leaf was resolved to a value.
     */
    config: ApexOptions
    // Series data — computed/parsed form used for rendering
    series: number[][] | any[]
    /** Numeric where the series were named with numbers. */
    seriesNames: (string | number)[]
    colors: string[]
    /** Numeric on a numeric or datetime axis, where labels are tick values. */
    labels: (string | number)[]
    seriesTotals: number[]
    seriesPercent: number[][]
    seriesXvalues: number[][]
    seriesYvalues: number[][]

    // Axis bounds — updated after each render
    minX: number
    maxX: number
    minY: number
    maxY: number
    minYArr: number[]
    maxYArr: number[]
    minXDiff: number
    dataPoints: number

    // Axis scale objects — computed tick/scale results
    xAxisScale: { result: number[]; niceMin: number; niceMax: number } | null
    yAxisScale: { result: number[]; niceMin: number; niceMax: number }[]
    xTickAmount: number

    // Axis type flags
    isXNumeric: boolean

    // Multi-axis series mapping
    seriesYAxisMap: number[][]
    seriesYAxisReverseMap: number[]

    // Chart dimensions — updated after each render/resize
    svgWidth: number
    svgHeight: number
    gridWidth: number
    gridHeight: number

    // Interactive state
    selectedDataPoints: number[][]
    collapsedSeriesIndices: number[]
    zoomed: boolean

    // Chart-type-specific series data (empty arrays when not applicable)
    seriesX: any[][]
    seriesZ: number[][]
    seriesCandleO: number[][]
    seriesCandleH: number[][]
    seriesCandleM: number[][]
    seriesCandleL: number[][]
    seriesCandleC: number[][]
    seriesRangeStart: number[][]
    seriesRangeEnd: number[][]
    seriesGoals: any[][]
  }

  /** A single drilldown level, referenced by a data point's `drilldown` id. */
  export interface ApexDrilldownSeries {
    /** Unique id referenced by a data point's `drilldown` field. */
    id: string | number
    /** Display name used by the breadcrumb and as the (single-series) child series name. */
    name?: string
    /** Child data points for a single-series level. Use this OR `series`. */
    data?: any[]
    /** Full multi-series array for a grouped/stacked drilldown level. Use this OR `data`. */
    series?: ApexAxisChartSeries
    /** Optional chart-type override applied when this level is shown. */
    chart?: Pick<ApexChart, 'type' | 'stacked' | 'stackType'>
    plotOptions?: ApexPlotOptions
    xaxis?: ApexXAxis
    yaxis?: ApexYAxis | ApexYAxis[]
    colors?: Array<string | ((opts: ApexColorFormatterOpts) => string)>
    /** Optional fill override (e.g. a pattern fill to visually distinguish drilled levels). */
    fill?: ApexFill
    /** Optional legend override (e.g. show a legend when a level is a pie/donut). */
    legend?: ApexLegend
  }

  /** Payload passed to drill events (`drillDownStart`, `drillDownEnd`, `drillUp`). */
  export interface ApexDrilldownEvent {
    /** The level id navigated away from. */
    from: string | number
    /** The level id navigated to (`'root'` at the top). */
    to: string | number
    /** The clicked data point (drill-down only). */
    point?: any
    seriesIndex?: number
    dataPointIndex?: number
  }

  /** Context passed to the async `onDrillDown` resolver. */
  export interface ApexDrilldownContext {
    /** The requested level id, i.e. the clicked point's `drilldown` value. */
    id: string | number | null
    point: any
    seriesIndex?: number
    dataPointIndex?: number
  }

  export interface ApexDrilldown {
    /** Master switch. When false the feature stays inert even if imported. */
    enabled?: boolean
    /** Inline child levels referenced by data-point `drilldown` ids. */
    series?: ApexDrilldownSeries[]
    breadcrumb?:
      | false
      | {
          show?: boolean
          position?: 'top-left' | 'top-right'
          separator?: string
          rootLabel?: string
          offsetX?: number
          offsetY?: number
          formatter?(label: string, opts: { index: number; depth: number }): string
        }
    animation?: {
      enabled?: boolean
      /**
       * Anchor the drill transition at the clicked point: the child unfolds
       * outward from it (and settles back on drill-up) instead of the chart
       * simply re-rendering. A gentle scale layered on the SVG. Opt-in.
       * Defaults to false.
       */
      zoomFromPoint?: boolean
      /** Base transition duration in ms when `zoomFromPoint` is true. Default 260. */
      speed?: number
    }
    /**
     * The dot marking a drillable point on a line/area chart drawn without
     * markers. A bar, slice, tile or cell is already a visible, clickable mark;
     * a line point is not, so without this nothing would show that a point can
     * be opened. Only drillable points get one. Set `show: false` to supply your
     * own affordance. Omitted colours inherit the series marker defaults.
     */
    marker?: {
      /** Default true. */
      show?: boolean
      /** Radius in px. Default 6. */
      size?: number
      /** Defaults to the series marker shape. */
      shape?: 'circle' | 'square' | 'rect'
      /** Defaults to the series colour. */
      fillColor?: string
      /** Default '#fff'. */
      strokeColor?: string
    }
    /**
     * Async resolver called when a drillable point has no inline `series` match.
     * Resolve with a level carrying `data` (one series) or `series` (several);
     * an omitted `id` defaults to the requested one. Overrides the level
     * carries (`colors`, `plotOptions`, `xaxis` and the rest) are undone on the
     * way back up.
     *
     * Failure never changes state: a throw, a rejection, or a resolved value
     * with neither a `data` nor a `series` array leaves the chart where it was
     * and fires `drillDownError`. A second click while one is in flight is
     * ignored rather than starting a second request, and a level that settles
     * after the chart navigated elsewhere is cached but not drilled into.
     */
    onDrillDown?(
      ctx: ApexDrilldownContext
    ):
      | (Omit<ApexDrilldownSeries, 'id'> & { id?: string | number })
      | Promise<Omit<ApexDrilldownSeries, 'id'> & { id?: string | number }>
    /**
     * Overlay shown while an async level resolves. `text` is optional; with
     * none, the spinner shows alone and carries "Loading" as its accessible
     * name, so the default ships no user-visible English.
     */
    loading?:
      | false
      | {
          show?: boolean
          text?: string
        }
    /**
     * Cache levels resolved by `onDrillDown`, keyed by id, so drilling back down
     * a branch does not re-fetch. Default true. Clear it with the drilldown
     * module's `clearCache()` when the underlying data changes.
     */
    cache?: boolean
  }

  export interface ApexOptions {
    annotations?: ApexAnnotations
    chart?: ApexChart
    /**
     * Series colors. Each entry is either a CSS color string (hex, rgb, hsl,
     * named) or a function returning one per-datapoint. The list cycles when
     * there are more series than colors.
     */
    colors?: Array<string | ((opts: ApexColorFormatterOpts) => string)>
    dataLabels?: ApexDataLabels
    /**
     * Opt-in drilldown navigation. Not in the default bundle since 8.0: `import 'apexcharts/features/drilldown'`, or load `dist/features/drilldown.js` after the ApexCharts script, or use the full bundle.
     */
    drilldown?: ApexDrilldown
    fill?: ApexFill
    forecastDataPoints?: ApexForecastDataPoints
    grid?: ApexGrid
    /**
     * Draw each value faded and a part of it solid in front, from the same
     * baseline. The part comes with the data: `highlight` on a point or
     * `highlightData` on a series. Requires
     * `import 'apexcharts/features/highlight-filter'`.
     */
    highlightFilter?: ApexHighlightFilter
    labels?: string[]
    legend?: ApexLegend
    markers?: ApexMarkers
    noData?: ApexNoData
    /** Weave (#1) plugin activation list. Requires `import 'apexcharts/features/weave'`. */
    plugins?: ApexPluginActivation[]
    /**
     * Trellis (small multiples / faceting): split the series into a grid of
     * pixel-aligned panels by a facet key. Requires
     * `import 'apexcharts/features/trellis'`. NOT in the default bundle; a
     * script-tag page adds `dist/features/trellis.js` after apexcharts.js.
     * Pass `null` to updateOptions to turn a trellis off (back to one chart).
     */
    trellis?: ApexTrellis | null
    plotOptions?: ApexPlotOptions
    responsive?: ApexResponsive[]
    parsing?: ApexParsing;
    series?: ApexAxisChartSeries | ApexNonAxisChartSeries
    states?: ApexStates
    stroke?: ApexStroke
    subtitle?: ApexTitleSubtitle
    theme?: ApexTheme
    title?: ApexTitleSubtitle
    tooltip?: ApexTooltip
    xaxis?: ApexXAxis
    yaxis?: ApexYAxis | ApexYAxis[]
  }

  // Re-exported sub-types — consumers can use these as:
  //   import type ApexCharts from 'apexcharts'
  //   const yaxis: ApexCharts.ApexYAxis = { ... }
  export type { ApexAnnotations }
  export type { ApexChart }
  export type { ApexEasing }
  export type { ApexDataLabels }
  export type { ApexFill }
  export type { ApexForecastDataPoints }
  export type { ApexHighlightFilter }
  export type { ApexHighlightParts }
  export type { ApexHighlightInfo }
  export type { ApexGrid }
  export type { ApexLegend }
  export type { ApexMarkers }
  export type { ApexNoData }
  export type { ApexPlotOptions }
  export type { ApexResponsive }
  export type { ApexParsing }
  export type { ApexStates }
  export type { ApexStroke }
  export type { ApexDashPattern }
  export type { ApexRadialScales }
  export type { ApexRadialTarget }
  export type { ApexTitleSubtitle }
  export type { ApexTheme }
  export type { ApexTooltip }
  export type { ApexXAxis }
  export type { ApexYAxis }
  export type { ApexAxisChartSeries }
  export type { ApexNonAxisChartSeries }
  export type { ApexLocale }
  export type { ApexDropShadow }
  export type { ApexChartContext }
  export type { ApexChartEventOpts }
  export type { ApexCoincidentPoint }
  export type { ApexFormatterOpts }
  export type { ApexDataLabelsFormatterOpts }
  export type { ApexLegendFormatterOpts }
  export type { ApexColorFormatterOpts }
  export type { ApexTooltipCustomOpts }
  export type { XAxisAnnotations }
  export type { YAxisAnnotations }
  export type { PointAnnotations }
  export type { TextAnnotations }
  export type { ImageAnnotations }
  export type { ApexStoryboardBeat }
  export type { ApexStoryboardBeatInfo }
  export type { ApexStoryboardBindOptions }
  export type { ApexTrellis }
  export type { ApexTrellisPanel }
}

/**
 * Trellis (small multiples / faceting). Requires
 * `import 'apexcharts/features/trellis'`. NOT in the default bundle; a
 * script-tag page adds `dist/features/trellis.js` after apexcharts.js.
 *
 * Setting `by` makes the chart a trellis HOST: the series array is split into
 * one panel per facet-key value, every panel is a real chart of the host's
 * chart.type, and the trellis owns everything shared: the scale domains, the
 * pixel-aligned plot rectangles, the color-by-series-name map, the headers,
 * one legend, one toolbar and the responsive column count. Series WITHOUT the
 * facet key repeat in every panel (reference series).
 *
 * To turn a trellis back into a single chart, pass `trellis: null` (or
 * `trellis: { by: null }`) to updateOptions. Leaving the key OUT of the options
 * keeps the grid: updateOptions merges, so an absent key never resets its
 * option, here or anywhere else.
 */
type ApexTrellis = {
  /**
   * Facet accessor: the name of a key on each series object (the blessed
   * typed field is `facet`, but any key works), or a function returning the
   * key per series.
   */
  by?: string | ((series: any, index: number) => string | number | undefined)
  /**
   * 2-D faceting: the row facet accessor. With `row`/`column` set, the grid
   * is every (row, column) combination in row-major order with a FIXED
   * column count; column labels draw once across the top, row labels once
   * down the left. Mutually exclusive with `by`. A series carrying only the
   * row key repeats across that row (a row-scoped reference series).
   */
  row?: string | ((series: any, index: number) => string | number | undefined)
  /** 2-D faceting: the column facet accessor (see `row`). */
  column?:
    | string
    | ((series: any, index: number) => string | number | undefined)
  /**
   * Missing (row, column) combinations: 'placeholder' (default) mounts a
   * real empty panel at the shared geometry with a quiet "no data" label
   * (`noData.text`); 'skip' keeps the slot with a tinted blank; 'hide'
   * keeps the slot with nothing at all.
   */
  emptyPanels?: 'placeholder' | 'skip' | 'hide'
  /**
   * Tidy-row input, an alternative to `series`: a row table pivoted by the
   * `by` / `x` / `y` / `seriesBy` COLUMN NAMES (all strings in this form).
   * Rows win over `series` when both are given. Duplicate (panel, series, x)
   * rows keep the last and warn; aggregate the rows first for sums or means.
   */
  data?: Record<string, any>[]
  /** x-value column name (tidy form only). */
  x?: string
  /** y-value column name (tidy form only). */
  y?: string
  /** Optional series-name column (tidy form only); absent means one series per panel named after `y`. */
  seriesBy?: string
  /** 'auto' (default) fits `minPanelWidth` columns into the container. */
  columns?: number | 'auto'
  /** Drives 'auto' columns and the responsive collapse. Default 220. */
  minPanelWidth?: number
  /** Gap between cells, px. Default 12. */
  gap?: number
  /** Panel width : height when no explicit height governs. Default 1.6. */
  aspectRatio?: number
  /** Explicit panel height in px; wins over aspectRatio and chart.height. */
  panelHeight?: number
  /**
   * Floor for a height-derived panel, px. Default 80. Below this a panel
   * stops being readable, so a grid that cannot fit its container overflows
   * (and warns) rather than shrink past it. Lower it when fitting a short
   * container matters more than panel legibility.
   */
  minPanelHeight?: number
  /** Panel order. Default 'first-seen'. */
  order?:
    | 'first-seen'
    | 'asc'
    | 'desc'
    | string[]
    | ((a: string, b: string) => number)
  /** Render only the first N panels (warns about the rest). */
  limit?: number
  /**
   * 'auto' (default) mounts only the panels intersecting the viewport (plus
   * one row) once the grid exceeds 64 panels; true always virtualizes; false
   * always renders eagerly. Unmounted cells keep their header and a
   * fixed-height skeleton, so page height and scroll position never shift; a
   * panel that scrolls out is destroyed with its view state stashed, and a
   * remount restores its zoom window. getPanel(key) returns null for
   * unmounted panels.
   */
  virtualize?: 'auto' | boolean
  /**
   * Scale resolution per channel. y also takes 'independent-row' /
   * 'independent-column' in a 2-D grid: one shared domain per row or column
   * (comparable along the group, free across groups). Non-shared y still
   * renders pixel-aligned panels (the gutter pass equalizes axis widths);
   * 'independent' and 'independent-column' force their own y labels on
   * every panel, 'independent-row' keeps them on the first column.
   */
  scales?: {
    x?: 'shared' | 'independent'
    y?: 'shared' | 'independent' | 'independent-row' | 'independent-column'
    color?: 'shared'
    size?: 'shared'
  }
  /** Per-cell facet headers. */
  header?: {
    show?: boolean
    formatter?: (
      key: string,
      opts: { dimension?: string; index: number; count: number }
    ) => string
    style?: { fontSize?: string; fontWeight?: string | number; color?: string }
  }
  /**
   * Axis-label policy. 'edges' (default) shows y labels on the first column
   * and x labels on each column's bottom panel; label SPACE is always
   * reserved everywhere so panels stay aligned. 'all' | 'none'.
   */
  axes?: { labels?: 'edges' | 'all' | 'none' }
  /** One legend for the grid (toggles a series name in every panel). */
  legend?: 'shared' | 'none'
  /** One zoom / pan / reset toolbar for the grid. */
  toolbar?: 'shared' | 'none'
  /**
   * 'panel' (default): tooltip card only in the hovered panel while the
   * crosshair sweeps all panels. 'sync': every panel shows its own card.
   * 'grid': ONE card near the cursor with one row per panel at the hovered x
   * (composed from the panels' own tooltips, so every formatter is honored).
   */
  tooltip?: 'panel' | 'sync' | 'grid'
  /** 'sync' (default): a zoom in any panel moves every panel. */
  zoom?: 'sync' | 'none'
  /**
   * Clicking a cell's header expands that panel to the grid's full width,
   * with an "All panels" breadcrumb back. Default false: an embedded trellis
   * is usually read rather than driven, so headers are inert unless you ask
   * for the interaction. `chart.promotePanel(key)` / `chart.restorePanels()`
   * work either way.
   */
  promote?: boolean
  /**
   * Pie/donut/polarArea only: scale each panel's radius so its AREA is
   * proportional to the panel's total (default false). Equal-size pies
   * cannot encode magnitude; this is what makes a pie trellis honest.
   */
  radiusByTotal?: boolean
  /**
   * Tick-interval target for the shared nice y scale (default 3, so at most
   * ~4 labels: a small panel wears few labels well).
   */
  targetTicks?: number
  /** Per-panel option override, applied last. */
  panel?: (
    key: string,
    opts: { index: number; seriesNames: string[] }
  ) => ApexCharts.ApexOptions
}

/** One trellis panel, as returned by chart.getPanels(). */
type ApexTrellisPanel = {
  /** 'North' in 1-D; 'Sales / Q1' in a 2-D grid. */
  key: string
  index: number
  /** The panel's own ApexCharts instance (null before it mounts, and for
   *  virtualized panels currently offscreen). */
  chart: ApexCharts | null
  /** The panel's cell element (header + chart mount). */
  el: HTMLElement | null
}

type ApexDropShadow = {
  enabled?: boolean
  top?: number
  left?: number
  blur?: number
  opacity?: number
  /**
   * Shadow color. A single string applies to all series; an array applies
   * per-series (only respected by `chart.dropShadow`).
   */
  color?: string | string[]
}

/**
 * Easing for the generic tween runner (Cadence #6): data-update value
 * transitions, path morphs, marker animate. Accepts a built-in curve name
 * (the union below is the complete built-in registry), any custom name
 * registered via `ApexCharts.registerEasing` (hence the widened string), a
 * CSS-style cubic-bezier control array `[x1, y1, x2, y2]`, or a function
 * mapping linear progress t in [0,1] to eased progress (back-style curves
 * may overshoot [0,1]).
 */
type ApexEasing =
  | 'linear'
  | 'easeInSine'
  | 'easeOutSine'
  | 'easeInOutSine'
  | 'easeInQuad'
  | 'easeOutQuad'
  | 'easeInOutQuad'
  | 'easeInCubic'
  | 'easeOutCubic'
  | 'easeInOutCubic'
  | 'easeOutBack'
  | 'easeInOutBack'
  | (string & {})
  | [number, number, number, number]
  | ((t: number) => number)

/**
 * Main Chart options
 * See https://apexcharts.com/docs/options/chart/
 */
type ApexChart = {
  width?: string | number
  height?: string | number
  type?:
  | 'line'
  | 'area'
  | 'bar'
  /** A synonym for `'bar'`; rewritten to it on the way in. */
  | 'column'
  | 'pie'
  | 'donut'
  | 'radialBar'
  | 'scatter'
  | 'bubble'
  | 'heatmap'
  | 'candlestick'
  | 'boxPlot'
  /** Not in the default bundle since 8.0: `import 'apexcharts/violin'`, or load `dist/violin.js` after the ApexCharts script, or use the full bundle. */
  | 'violin'
  | 'histogram'
  | 'radar'
  | 'polarArea'
  | 'rangeBar'
  | 'rangeArea'
  /** Not in the default bundle since 8.0: `import 'apexcharts/features/waterfall'`, or load `dist/features/waterfall.js` after the ApexCharts script, or use the full bundle. */
  | 'waterfall'
  /** Not in the default bundle since 8.0: `import 'apexcharts/features/dumbbell'`, or load `dist/features/dumbbell.js` after the ApexCharts script, or use the full bundle. */
  | 'dumbbell'
  /** Not in the default bundle since 8.0: `import 'apexcharts/features/streamgraph'`, or load `dist/features/streamgraph.js` after the ApexCharts script, or use the full bundle. */
  | 'streamgraph'
  | 'raincloud'
  | 'treemap'
  /** Not in the default bundle since 8.0: `import 'apexcharts/unit'`, or load `dist/unit.js` after the ApexCharts script, or use the full bundle. */
  | 'unit'
  /** An alias of `'unit'`, so also not in the default bundle since 8.0: `import 'apexcharts/unit'`, or load `dist/unit.js` after the ApexCharts script, or use the full bundle. */
  | 'waffle'
  /** Not in the default bundle since 8.0: `import 'apexcharts/sunburst'`, or load `dist/sunburst.js` after the ApexCharts script, or use the full bundle. */
  | 'sunburst'
  | 'icicle'
  | 'funnel'
  | 'pyramid'
  | 'gauge'
  /**
   * Internal — populated when `type` is a first-class alias (`'funnel'`,
   * `'pyramid'`, `'gauge'`, `'waffle'`, `'histogram'`, `'waterfall'`,
   * `'dumbbell'`, `'streamgraph'`, `'raincloud'`). The
   * original requested type is preserved here while `type` is normalized to the
   * underlying renderer (`'bar'`, `'rangeBar'`, `'rangeArea'`, `'radialBar'`,
   * `'violin'` or `'unit'`).
   * Read-only for consumers.
   */
  requestedType?:
    | 'funnel'
    | 'pyramid'
    | 'gauge'
    | 'waffle'
    | 'histogram'
    | 'waterfall'
    | 'dumbbell'
    | 'streamgraph'
    | 'raincloud'
  foreColor?: string
  fontFamily?: string
  background?: string
  offsetX?: number
  offsetY?: number
  dropShadow?: ApexDropShadow & {
    enabledOnSeries?: undefined | number[]
  }
  nonce?: string
  events?: {
    animationEnd?(chart: ApexCharts, options?: ApexChartEventOpts): void
    beforeMount?(chart: ApexCharts, options?: ApexChartEventOpts): void
    mounted?(chart: ApexCharts, options?: ApexChartEventOpts): void
    updated?(chart: ApexCharts, options?: ApexChartEventOpts): void
    mouseMove?(e: MouseEvent, chart?: ApexCharts, options?: ApexChartEventOpts): void
    mouseLeave?(e: MouseEvent, chart?: ApexCharts, options?: ApexChartEventOpts): void
    click?(e: MouseEvent, chart?: ApexCharts, options?: ApexChartEventOpts): void
    xAxisLabelClick?(e: MouseEvent, chart?: ApexCharts, options?: ApexChartEventOpts): void
    legendClick?(chart: ApexCharts, seriesIndex?: number, options?: ApexChartEventOpts): void
    markerClick?(e: MouseEvent, chart?: ApexCharts, options?: ApexChartEventOpts): void
    selection?(chart: ApexCharts, options?: { xaxis?: { min: number; max: number }; yaxis?: { min: number; max: number } }): void
    dataPointSelection?(e: MouseEvent, chart?: ApexCharts, options?: ApexChartEventOpts): void
    dataPointMouseEnter?(e: MouseEvent, chart?: ApexCharts, options?: ApexChartEventOpts): void
    dataPointMouseLeave?(e: MouseEvent, chart?: ApexCharts, options?: ApexChartEventOpts): void
    beforeZoom?(chart: ApexCharts, options?: { xaxis: { min: number; max: number } }): boolean | void
    beforeResetZoom?(chart: ApexCharts, options?: ApexChartEventOpts): boolean | void
    zoomed?(chart: ApexCharts, options?: { xaxis: { min: number; max: number }; yaxis?: { min: number; max: number }[] }): void
    scrolled?(chart: ApexCharts, options?: { xaxis: { min: number; max: number } }): void
    brushScrolled?(chart: ApexCharts, options?: { xaxis: { min: number; max: number }; yaxis?: { min: number; max: number }[] }): void
    /**
     * Linked Views (#4): fired on the source chart when a brush range drives a
     * crossfilter across the group.
     */
    crossFilter?(chart: ApexCharts, options?: { xaxis: { min: number; max: number }; sourceChartID?: string }): void
    /**
     * Linked Views (#4) FILTER mode: fired on the source chart when a click
     * toggles a crossfilter bucket. `options` carries the coordinator state
     * (active filters, filtered/total counts), the source chartID, and the key.
     */
    filterChange?(chart: ApexCharts, options?: { filters: Record<string, any>; filteredCount: number; total: number; sourceChartID?: string; key?: any }): void
    /** The highlight filter's parts arrived ('enter'), changed ('update') or were removed ('clear'); fires once that render is drawn. */
    highlightFilterChanged?(chart: ApexCharts, options: { active: boolean; phase: 'enter' | 'update' | 'clear' }): void
    /**
     * Ink Layer (#7): fired after an annotation is dragged or resized. `options`
     * carries the annotation type ('point' | 'xaxis' | 'yaxis'), id/index, and
     * the new data coordinates (x/y, plus x2/y2 for range annotations).
     */
    annotationDragged?(chart: ApexCharts, options?: { type?: 'point' | 'xaxis' | 'yaxis'; id?: string; index: number; x: any; y: any; x2?: any; y2?: any }): void
    /**
     * Ink Layer (#7): fired after a point annotation's label is edited inline.
     * `options` carries the annotation id/index and the new label text.
     */
    annotationEdited?(chart: ApexCharts, options?: { type?: 'point' | 'xaxis' | 'yaxis'; id?: string; index: number; text: string }): void
    /**
     * Ink Layer (#7): fired after an annotation is created by clicking the
     * plot in create mode or from the context menu (note or dashed line).
     * `options` carries the new annotation type/id/index and its x and/or y.
     */
    annotationCreated?(chart: ApexCharts, options?: { type?: 'point' | 'xaxis' | 'yaxis'; id?: string; index: number; x?: any; y?: any }): void
    /**
     * Ink Layer (#7): fired after an annotation is restyled from the floating
     * note editor (accent color, bold, font size, marker size/shape). `options`
     * carries the annotation type/id/index and its current label + marker config.
     */
    annotationStyled?(chart: ApexCharts, options?: { type?: 'point' | 'xaxis' | 'yaxis'; id?: string; index: number; label?: any; marker?: any }): void
    /**
     * Ink Layer (#7): fired after an annotation is deleted from the floating
     * note editor. `options` carries the annotation type/id and the index it
     * occupied before removal.
     */
    annotationDeleted?(chart: ApexCharts, options?: { type?: 'point' | 'xaxis' | 'yaxis'; id?: string; index: number }): void
    /**
     * Measure ruler (#18): fired when a measure ruler is drawn. Requires the
     * `measure` feature. `options` carries the endpoints and the deltas.
     */
    measured?(chart: ApexCharts, options?: { from: { x: any; y: any }; to: { x: any; y: any }; dx: number; dy: number; percentChange: number; slope: number }): void
    /**
     * Storyboard: fired when scrolling (or goTo) activates a beat. Requires
     * the `storyboard` feature and an active chart.storyboard.bind().
     */
    beatChange?(chart: ApexCharts, options?: ApexStoryboardBeatInfo): void
    keyDown?(e: KeyboardEvent, chart?: ApexCharts, options?: ApexChartEventOpts): void
    keyUp?(e: KeyboardEvent, chart?: ApexCharts, options?: ApexChartEventOpts): void
    /** Fired before a drill-down transition begins. Requires the Drilldown feature. */
    drillDownStart?(info: ApexCharts.ApexDrilldownEvent, chart?: ApexCharts, options?: ApexChartEventOpts): void
    /** Fired after a drill-down transition completes. Requires the Drilldown feature. */
    drillDownEnd?(info: ApexCharts.ApexDrilldownEvent, chart?: ApexCharts, options?: ApexChartEventOpts): void
    /** Fired after navigating back up a drilldown level. Requires the Drilldown feature. */
    drillUp?(info: ApexCharts.ApexDrilldownEvent, chart?: ApexCharts, options?: ApexChartEventOpts): void
    /** Fired when an async onDrillDown resolver throws or rejects. Requires the Drilldown feature. */
    drillDownError?(info: { id: string | number | null; error: any }, chart?: ApexCharts, options?: ApexChartEventOpts): void
  }
  brush?: {
    enabled?: boolean
    autoScaleYaxis?: boolean
    target?: string
    targets?: string[]
  }
  /**
   * Linked Views (#4): crossfilter / linked highlighting. Requires the `link`
   * feature (`import 'apexcharts/features/link'`). Two modes:
   *
   * HIGHLIGHT (P1): `enabled` with no `dimension`. Charts sharing a
   * `chart.group` form a set; brushing a range (needs `chart.selection.enabled`)
   * on any member dims every member's marks whose x is outside the range, in
   * place (no re-render).
   *
   * FILTER (P2): set `dimension` (its presence selects this path). Each chart
   * declares a dimension + reduction over a shared record set registered with
   * `ApexCharts.crossfilter({ id, records })`; clicking a bucket re-aggregates
   * every other participating chart over the filtered subset.
   */
  link?: {
    /** @default false */
    enabled?: boolean
    /** Highlight mode (P1) label; filter mode is selected by `dimension`. @default 'highlight' */
    mode?: 'highlight' | 'filter'
    /** Opacity applied to dimmed (unselected / out-of-range) marks. @default 0.2 */
    dimOpacity?: number
    /** FILTER mode: crossfilter coordinator id (defaults to `chart.group`). */
    id?: string
    /**
     * FILTER mode: `(row) => key`. Its presence selects filter mode. For a
     * heatmap (matrix) dimension it returns `[xKey, yKey]`.
     */
    dimension?: (row: any) => any
    /** FILTER mode: reduction over a bucket's rows. @default 'count' */
    reduce?: 'count' | { sum?: string; avg?: string; min?: string; max?: string } | ((rows: any[]) => number)
    /**
     * FILTER mode: bucket kind. Else inferred: `bins` present => 'range', a
     * heatmap chart => 'matrix' (2D), otherwise 'category'.
     */
    type?: 'category' | 'range' | 'matrix'
    /** FILTER mode (range dims): binning spec. */
    bins?: { width?: number; count?: number; thresholds?: number[] }
    /** FILTER mode (category dims): key ordering. @default 'first-seen' */
    order?: 'first-seen' | 'asc' | 'desc' | ((a: any, b: any) => number)
    /** FILTER mode (axis charts): the derived series name. @default 'Count' */
    seriesName?: string
  }
  /**
   * Ink Layer (#7): direct-manipulation annotations. When enabled, every point
   * annotation is draggable (unless it sets `draggable:false`); or opt in per
   * annotation with `annotations.points[].draggable`. Clicking an ink-managed
   * annotation opens a floating editor card anchored to it: rename inline,
   * recolor via accent swatches, toggle bold, step the font size, size/reshape
   * the marker, or delete the note. Axis-line annotations get separate Label
   * and Line color rows, so restyling the label chip never touches the stroke.
   * Requires the `ink` feature (`import 'apexcharts/features/ink'`). Fires the
   * `annotationDragged`, `annotationEdited`, `annotationStyled` and
   * `annotationDeleted` events.
   */
  ink?: {
    /** @default false */
    enabled?: boolean
    /**
     * Show a minimal "add note" tool palette; clicking it arms create mode (the
     * next plot click drops an editable, draggable annotation). @default false
     */
    palette?: boolean
    /**
     * Snap a dragged point / axis-line annotation to the nearest gridline
     * (numeric x + linear y). @default false
     */
    snap?: boolean
    /**
     * Accent swatches offered by the floating note editor. Defaults to a
     * built-in 6-color palette when omitted.
     */
    noteColors?: string[]
  }
  /**
   * Measure ruler (#18): a measure/delta ruler. Requires the `measure`
   * feature, which is NOT in the default bundle:
   * `import 'apexcharts/features/measure'`, or for a script-tag page add
   * `dist/features/measure.js` after apexcharts.js. Hold `key` and drag
   * A->B on the plot, or call `chart.startMeasure()`, to read
   * dx/dy/%change/slope in data space; on release the ruler pins as a
   * data-anchored overlay that re-projects on zoom/resize. Fires `measured`.
   */
  measure?: {
    /** @default false */
    enabled?: boolean
    /**
     * 'span': finance-style vertical band between two x-positions with a
     * change/%/range readout, endpoints snapped to the first series. 'free':
     * a diagonal ruler between two arbitrary points. @default 'span'
     */
    mode?: 'span' | 'free'
    /** Key held to arm a drag when not in sticky mode. @default 'm' */
    key?: string
    /** Pin the ruler as a data-anchored overlay on release. @default true */
    pinOnRelease?: boolean
    /**
     * Semantic colors. Every element also has a stable CSS class and a
     * direction class (apexcharts-measure-up|down|flat) for stylesheet theming.
     */
    colors?: { up?: string; down?: string; neutral?: string; guide?: string }
    /** Span mode: draw the shaded band between the two x-positions. @default true */
    band?: boolean
    /** Span mode: draw the vertical dashed reference lines. @default true */
    guides?: boolean
    /** Draw the endpoint dots on the series line. @default true */
    markers?: boolean
    /** Value formatters for the readout. */
    format?: {
      x?: (x: number) => string
      y?: (y: number) => string
      percent?: (pct: number) => string
    }
    /**
     * Full readout override. Receives the measure info and returns a string or
     * an array of lines. Overrides the default readout text.
     */
    label?: (info: {
      from: { x: any; y: any }
      to: { x: any; y: any }
      dx: number
      dy: number
      percentChange: number
      slope: number
      mode: 'span' | 'free'
    }) => string | string[]
  }
  /**
   * Radial Actions (#chrome): right-click / long-press context menu. Requires
   * the `contextMenu` feature (`import 'apexcharts/features/context-menu'`).
   * Each action receives the clicked data coordinates, so verbs act at that
   * point rather than chart-wide. 'measure' is shown only when the measure tool
   * is enabled. When the ink feature is bundled, 'annotate' drops an
   * ink-managed note that opens its floating editor (rename, restyle, delete),
   * and 'xline' / 'yline' drop ink-managed dashed lines the same way ('xline'
   * vertical at the clicked x, 'yline' horizontal at the clicked y).
   */
  contextMenu?: {
    /** @default false */
    enabled?: boolean
    /**
     * Ordered menu items: built-in ids and/or custom entries. @default
     * ['annotate','xline','yline','measure']
     */
    items?: Array<
      | 'annotate'
      | 'xline'
      | 'yline'
      | 'measure'
      | {
          id?: string
          label?: string
          icon?: string
          onClick?: (
            chart: ApexCharts,
            context: {
              x: any
              y: any
              seriesIndex: number | null
              dataPointIndex: number | null
              clientX: number
              clientY: number
            },
          ) => void
        }
    >
    /** Override the built-in item labels. */
    labels?: { annotate?: string; xline?: string; yline?: string; measure?: string }
    /** Text of the annotation dropped by the built-in 'annotate' item. @default 'Note' */
    noteText?: string
    /**
     * Shared styling for the built-in 'xline' ("Annotate here", vertical at
     * the clicked x) and 'yline' ("Mark this level", horizontal at the
     * clicked y) items. Lines only, never a range rectangle. With the ink
     * feature bundled the line opens the floating editor, whose Label and
     * Line color rows restyle the chip and the stroke independently, and is
     * draggable and undoable, like the note.
     */
    line?: {
      /** Label drawn on the line. @default '' (no label) */
      text?: string
      /** A number, a dash list string ('8 3 2 3') or an array. @default 4 */
      strokeDashArray?: ApexDashPattern
      /** Line color; omit to keep the annotation default. */
      color?: string
    }
  }
  id?: string
  injectStyleSheet?: boolean
  group?: string
  /**
   * Per-chart license key for the gated premium features (storyboard, link /
   * crossfilter, ink, measure, contextMenu, perspectives, history). Overrides
   * ApexCharts.setLicense() and window.Apex.license for this chart. Without a
   * valid key those features still work but show an "APEXCHARTS" trial
   * watermark. Shared across the ApexCharts family.
   */
  license?: string
  locales?: ApexLocale[]
  defaultLocale?: string
  perspectives?: {
    /**
     * Top-level option paths a perspective token records, and the only paths
     * apply() accepts from a token. A token can come from a URL, so chart,
     * series, tooltip and responsive are never carried by one; pass those
     * through apply(token, { mergeOptions }) instead.
     */
    serializeOptions?: string[]
  }
  history?: {
    enabled?: boolean
    maxDepth?: number
    coalesceMs?: number
    keyboard?: boolean
  }
  /** Strata (#2) series renderer. Requires `import 'apexcharts/features/renderer-canvas'` for non-SVG. */
  renderer?: 'svg' | 'canvas' | 'auto'
  rendererThreshold?: number
  /** @deprecated Has no effect; removed in 9.0. Use `renderer` instead. */
  layers?: {
    series?: 'svg' | 'canvas' | 'auto'
    grid?: 'svg'
    annotations?: 'svg'
    dataLabels?: 'svg'
  }
  parentHeightOffset?: number
  redrawOnParentResize?: boolean
  redrawOnWindowResize?: boolean | ((...args: any[]) => boolean)
  /**
   * Printing. A chart sized from the screen would be cut off at the edge of the
   * paper, so it is laid out again for the printable page and put back
   * afterwards.
   */
  print?: {
    /** Hook `beforeprint`/`afterprint` at all. Defaults to true. */
    enabled?: boolean
    /**
     * Width, in CSS pixels, to lay the chart out at while printing. A chart
     * already narrower than this is left as it is. Defaults to 700, which suits
     * A4 and Letter portrait; anything left over is shrunk to fit.
     */
    width?: number
  }
  sparkline?: {
    enabled?: boolean
  }
  stacked?: boolean
  /**
   * '100%' draws each stack as shares of its total on a 0 to 100 axis, for
   * bar, column, area and line series. In a combo, a line or area joins the
   * percent stack only with `chart.stackOnlyBar: false`, and each
   * renderer (columns, areas) normalises to its own total. Tooltips keep the
   * raw value.
   */
  stackType?: 'normal' | '100%'
  stackOnlyBar?: boolean;
  /**
   * Real-time streaming mode. When enabled, appendData() bounds memory
   * automatically: each series is trimmed to `maxPoints` (when set) or to the
   * visible `xaxis.range` window plus a small off-screen runway. The
   * constant-velocity scroll animation for windowed updates needs no opt-in.
   */
  streaming?: {
    enabled?: boolean
    /** Maximum points kept per series by appendData(). Unset: derived from
     *  `xaxis.range` when that is set; otherwise no trimming occurs. */
    maxPoints?: number
  }
  toolbar?: {
    show?: boolean
    offsetX?: number
    offsetY?: number
    tools?: {
      download?: boolean | string
      selection?: boolean | string
      zoom?: boolean | string
      zoomin?: boolean | string
      zoomout?: boolean | string
      pan?: boolean | string
      reset?: boolean | string
      /**
       * Measure ruler toggle. Shown only when `chart.measure.enabled` is true
       * and the `measure` feature is bundled. `false` keeps the ruler
       * key-driven only; a string supplies a custom SVG icon.
       */
      measure?: boolean | string
      customIcons?: {
        icon?: string
        title?: string
        index?: number
        class?: string
        click?(chart: ApexCharts, options?: ApexChartEventOpts, e?: MouseEvent): void
      }[]
    }
    export?: {
      csv?: {
        filename?: undefined | string
        columnDelimiter?: string
        headerCategory?: string
        headerValue?: string
        /**
         * For a number (or numeric string) the result is written as is; for
         * text data a result starting with = + - @ or a tab gets a leading
         * apostrophe so spreadsheets do not run it as a formula. A lone - or
         * + is left alone.
         */
        categoryFormatter?(value?: string | number): string
        /**
         * For a number (or numeric string) the result is written as is; for
         * text data a result starting with = + - @ or a tab gets a leading
         * apostrophe so spreadsheets do not run it as a formula. A lone - or
         * + is left alone.
         */
        valueFormatter?(value?: string | number): string
      },
      svg?: {
        filename?: undefined | string
      }
      png?: {
        filename?: undefined | string
      }
      width?: number
      scale?: number
      /**
       * Inline the `@font-face` rules for the fonts the chart actually uses
       * into the exported SVG/PNG as base64 data URIs.
       *
       * An exported SVG is a standalone document and cannot reach the page's
       * `@font-face` rules, so without this a custom font is replaced by a
       * generic fallback in the export. Cross-origin font files that deny CORS
       * are skipped and fall back as before.
       *
       * @default true
       */
      embedFonts?: boolean
    }
    autoSelected?: 'zoom' | 'selection' | 'pan' | 'measure'
  }
  zoom?: {
    enabled?: boolean
    type?: 'x' | 'y' | 'xy'
    autoScaleYaxis?: boolean
    /**
     * Cursor-anchored zoom on mouse wheel / trackpad. `'auto'` is cooperative:
     * a bare wheel scrolls the page, and Ctrl/Cmd + wheel (or a trackpad
     * pinch) zooms. It is offered only when the toolbar's reset button is
     * present, so a zoom is always undoable. `true` zooms on every wheel, even
     * with the toolbar hidden. Requires `enabled: true`.
     * @default 'auto'
     */
    allowMouseWheelZoom?: boolean | 'auto'
    /**
     * With the cooperative `'auto'` wheel, a bare scroll over the chart
     * briefly shows how to zoom it. The text is the locale's
     * `toolbar.wheelZoomHint`, where `{key}` becomes Ctrl or ⌘.
     * @default true
     */
    wheelHint?: boolean
    /**
     * Momentum: enable two-finger pinch-zoom on touch devices. Zooms the x-axis
     * around the pinch centroid, frame-by-frame. `'auto'` enables it only when
     * the toolbar's reset button is present; `true` forces it on even with the
     * toolbar hidden. Requires `enabled: true`.
     * @default 'auto'
     */
    pinch?: boolean | 'auto'
    /**
     * The way back out of a zoom on a chart whose toolbar is hidden. While the
     * chart is zoomed and nothing else on screen can reset it, one reset
     * control is drawn where the toolbar would have been, and it goes when the
     * range does; `Escape` resets the zoom as well. `'auto'` supplies both only
     * where there is no reset button already, `true` also forces the control on
     * where `toolbar.tools.reset` is off, and `false` turns both off for a page
     * that supplies its own reset. Requires `enabled: true`.
     * @default 'auto'
     */
    resetControl?: boolean | 'auto'
    zoomedArea?: {
      fill?: {
        color?: string
        opacity?: number
      }
      stroke?: {
        color?: string
        opacity?: number
        width?: number
      }
    }
  }
  /**
   * Momentum: kinetic panning on touch. A one-finger pan released with velocity
   * keeps gliding and decelerates, clamping at the data edges.
   */
  pan?: {
    /** @default true */
    inertia?: boolean
    /** Velocity decay applied each animation frame (0-1). @default 0.92 */
    friction?: number
  }
  selection?: {
    enabled?: boolean
    type?: string
    fill?: {
      color?: string
      opacity?: number
    }
    stroke?: {
      width?: number
      color?: string
      opacity?: number
      dashArray?: ApexDashPattern
    }
    xaxis?: {
      min?: number
      max?: number
    }
    yaxis?: {
      min?: number
      max?: number
    }
  }
  animations?: {
    /**
     * Master switch. Each chart type gets a tailored initial-mount animation
     * by default (line/area pen-stroke draw, bar grow, scatter pop, heatmap
     * diagonal wave, treemap largest-first cascade, pie/donut/gauge sweep).
     * Set false to render charts without any animation.
     */
    enabled?: boolean
    /** Animation duration in ms (default 800). */
    speed?: number
    /**
     * Cadence (#6): easing for the generic tweens. See `ApexEasing` for the
     * complete built-in curve list and the accepted forms; register custom
     * names with `ApexCharts.registerEasing`.
     * @default 'easeInOutSine'
     */
    easing?: ApexEasing
    /**
     * Drives per-element stagger across all chart types. When enabled, bars,
     * heatmap cells, scatter points, and treemap tiles reveal in sequence;
     * line/area markers fade in progressively as the line draws.
     */
    animateGradually?: {
      enabled?: boolean
      /** Requested stagger step in ms; auto-capped per chart so total
       *  stagger ≤ ~half the animation speed. */
      delay?: number
    }
    /** Data-change (updateSeries) animation. Independent from initial mount. */
    dynamicAnimation?: {
      enabled?: boolean
      speed?: number
      /**
       * Easing for data-change morphs only (same accepted forms as
       * `animations.easing`; see `ApexEasing`). Unset: inherits the
       * chart-wide easing, except detected streaming scrolls (appendData or
       * a shifted fixed-length window under `xaxis.range`) which default to
       * 'linear' so the window slides at constant velocity.
       */
      easing?: ApexEasing
    }
    /**
     * Cross-type morph (updateOptions changing chart.type). Requires the
     * optional `apexcharts/features/morph` feature to be registered; without
     * that import these settings have no effect. Supported pairs include
     * bar ↔ pie/donut/radialBar/polarArea (and the trivial pie↔donut↔polarArea
     * cases). Falls back to instant snap when types or data shape are
     * incompatible.
     */
    chartTypeMorph?: {
      enabled?: boolean
      speed?: number
    }
    /**
     * When true (default), honors the OS-level prefers-reduced-motion media
     * query: BOTH `animations.enabled` and `animations.dynamicAnimation.enabled`
     * are forced off while it matches, so neither the initial mount nor a data
     * update animates and the chart renders instantly.
     *
     * Set to false to animate regardless (a kiosk display, a screen-recording
     * rig, a QA harness). Since 7.5.2 that also opts the chart out of the
     * stylesheet's reduced-motion rules, via an `apexcharts-ignore-reduced-motion`
     * class on the canvas; before then the flag reached only the JS tweens and
     * CSS-driven motion stayed flattened.
     */
    respectReducedMotion?: boolean
    /**
     * Above this many data points (default 1000), the per-element morph +
     * stagger — which spins up one JS-driven animation timeline per path — is
     * replaced by a single GPU-composited opacity fade of the whole series.
     * Keeps initial render and zoom transitions smooth on large datasets
     * (e.g. thousands of candlesticks/bars). Set to 0 to always animate
     * per-element regardless of dataset size.
     */
    largeDatasetThreshold?: number
  }
  accessibility?: {
    enabled?: boolean
    description?: string
    announcements?: {
      enabled?: boolean
    }
    keyboard?: {
      enabled?: boolean
      navigation?: {
        enabled?: boolean
        wrapAround?: boolean
      }
    }
  }
  dataReducer?: {
    enabled?: boolean
    /** @deprecated Has no effect; removed in 9.0. */
    algorithm?: 'lttb'
    targetPoints?: number
    threshold?: number
  }
}

type ApexStates = {
  hover?: {
    filter?: {
      type?: 'none' | 'lighten' | 'darken'
      /**
       * Blend strength toward white (lighten) or black (darken), from 0 to 1.
       * Higher means a stronger effect. The shift is proportional to the base
       * color's head-room, so already-light colors are lightened only slightly
       * (and already-dark colors darkened only slightly) and never wash out.
       * @default 0.15
       */
      value?: number
    }
  }
  active?: {
    allowMultipleDataPointsSelection?: boolean
    filter?: {
      type?: 'none' | 'lighten' | 'darken'
      /**
       * Blend strength toward white (lighten) or black (darken), from 0 to 1.
       * Higher means a stronger effect.
       * @default 0.35
       */
      value?: number
    }
  }
}

/**
 * Chart Title options
 * See https://apexcharts.com/docs/options/title/
 */
type ApexTitleSubtitle = {
  text?: string
  align?: 'left' | 'center' | 'right'
  margin?: number
  offsetX?: number
  offsetY?: number
  floating?: boolean
  style?: {
    fontSize?: string
    fontFamily?: string
    fontWeight?: string | number
    color?: string
  }
}

/**
 * Chart Series options.
 * See https://apexcharts.com/docs/options/series/
 */
/**
 * One node of a `children` hierarchy, as read by the partition charts
 * (`treemap`, `sunburst`). A branch may omit its own value and take the sum of
 * its children; a leaf supplies one.
 */
/**
 * One row of a `waterfall`.
 *
 * A step bar carries `y`, the signed amount it moves the running total by. A
 * running-total bar carries `isSubtotal` (the sum of the steps since the last
 * cut) or `isTotal` (the sum from zero) instead, and the library supplies the
 * value. Every field is optional so a series can mix the two freely.
 */
type ApexWaterfallPoint = {
  /** A category label, a timestamp, or a `Date`. */
  x?: string | number | Date
  /** The step. Omitted on a subtotal / total bar, which is measured for you. */
  y?: number | null
  /** Sum of the steps since the previous subtotal / total bar. */
  isSubtotal?: boolean
  /** Sum of every step from zero. */
  isTotal?: boolean
  /** Overrides the semantic fill from `plotOptions.waterfall.colors`. */
  fillColor?: string
  meta?: unknown
}

type ApexHierarchyNode = {
  /** The node's label. `name` is accepted as an alias. */
  x?: string | number
  name?: string
  /** The node's value. `value` is accepted as an alias. */
  y?: number | null
  value?: number | null
  color?: string
  fillColor?: string
  /** A second metric driving colour rather than size (`treemap`). */
  colorValue?: number
  meta?: unknown
  children?: ApexHierarchyNode[]
  /**
   * The `id` of a `drilldown.series` entry, read as another level by the
   * sunburst (and by the treemap with
   * `plotOptions.treemap.nested.drilldownAsLevels`).
   */
  drilldown?: string | number
  /**
   * Highlight filter (`treemap`): the part of this leaf's value to draw
   * solid over its faded tile. On a branch it is ignored, with a warning: a
   * branch adds up its leaves' parts (`node.highlight` in the header and
   * parent tooltip formatters).
   */
  highlight?: number | null
}

/**
 * A branch of a nested treemap as the header and parent tooltip formatters
 * are handed it. With a highlight, `highlight` adds up its leaves' parts
 * against the branch's total.
 */
type ApexTreemapNode = {
  name: string
  value: number
  depth?: number
  children?: ApexTreemapNode[]
  highlight?: ApexHighlightInfo
  [key: string]: any
}

type ApexAxisChartSeries = {
 /**
  * The series' display name. A number is accepted (and kept as one): it
  * renders, legends, and reaches the `seriesName` attribute like any other
  * name, so a year or an id needs no `String()` on the way in.
  */
 name?: string | number
 type?: string
 color?: string
 group?: string
 hidden?: boolean
 zIndex?: number
 parsing?: ApexParsing;
 /**
  * Highlight filter: the part of each value to draw solid over the faded
  * whole, parallel to `data` (null where a datum has none). A point's own
  * `highlight` wins. Requires the highlight-filter feature. A nested
  * treemap ignores it (with a warning): put `highlight` on each leaf.
  */
 highlightData?: (number | null)[]
 /**
  * Trellis facet key: which panel this series belongs to. The blessed typed
  * field for `trellis.by: 'facet'`; any other key name works from plain JS,
  * and the `trellis.by` function form works from either.
  */
 facet?: string | number
 data:
 | (number | null)[]
 | {
   /**
    * A category label, a timestamp, or a `Date`. On a `datetime` axis all
    * three keep millisecond resolution.
    */
   x: string | number | Date;
   /**
    * A plain value for most charts. For `candlestick`/`boxPlot`, the
    * summary array (`[O,H,L,C]` / `[min,Q1,median,Q3,max]`). For `violin`, an
    * object carrying the precomputed density profile (`[value, weight]` pairs)
    * plus the raw observations rendered as jitter. For a `scatter` strip plot
    * (`plotOptions.scatter.jitter`), the array of observations in this category.
    */
   y:
     | number
     | null
     | number[]
     | { density: [number, number][]; points?: number[] };
   /**
    * Optional raw observations for a `boxPlot` data point, rendered as jitter
    * dots when `plotOptions.boxPlot.points.show` is enabled.
    */
   points?: number[];
   fill?: ApexFill;
   fillColor?: string;
   strokeColor?: string;
   meta?: unknown;
   /**
    * A second metric that drives this point's COLOUR, independent of `y`
    * which drives its size (`treemap`). See
    * `plotOptions.treemap.colorScale.colorValue` to read a different key.
    */
   colorValue?: number;
   /**
    * Nested hierarchy: this point is a branch containing these children,
    * to any depth (`treemap`, `sunburst`). A branch normally omits `y` and
    * takes the sum of its children instead.
    */
   children?: ApexHierarchyNode[];
   /**
    * Drilldown target: the `id` of a `drilldown.series` entry. Clicking this
    * point drills into that level. Requires the Drilldown feature.
    */
   drilldown?: string | number;
   goals?: {
     name?: string,
     value: number,
     strokeHeight?: number;
     strokeWidth?: number;
     strokeColor?: string;
     strokeDashArray?: ApexDashPattern;
     strokeLineCap?: 'butt' | 'square' | 'round'
   }[];
   barHeightOffset?: number;
   columnWidthOffset?: number;
   /**
    * Highlight filter: the part of `y` to draw solid over the faded whole.
    * May be larger than `y` (an average) or of the other sign.
    */
   highlight?: number | null;
 }[]
 | [number, number | null][]
 | [number, (number | null)[]][]
 | number[][]
 // A `children` hierarchy for the partition charts, where a branch carries no
 // value of its own. Listed before the catch-all so authors get completion on
 // the node shape instead of falling through to `Record<string, any>`.
 | ApexHierarchyNode[]
 // A waterfall, where a running-total row carries no `y` of its own. Same
 // reason as the line above: completion on the row shape rather than `any`.
 | ApexWaterfallPoint[]
 | Record<string, any>[];
}[]

type ApexNonAxisChartSeries =
  | number[]
  | ApexAxisChartSeries

/**
 * Options for the line drawn on line and area charts.
 * See https://apexcharts.com/docs/options/stroke/
 */
/**
 * One dash value: a number (dash and gap of that length), a dash list
 * string, or an array of lengths. `6`, `'8 3 2 3'` (or `'8,3,2,3'`) and
 * `[8, 3, 2, 3]` are all accepted; `0` draws solid. A list with an odd
 * number of entries repeats to an even length, as SVG `stroke-dasharray`
 * does, so `'8 3 2'` reads as `'8 3 2 8 3 2'`.
 *
 * Dotted lines: a zero-length dash with a round cap draws round dots, e.g.
 * `'0 6'` with `strokeLineCap: 'round'` (or `stroke.lineCap: 'round'`).
 */
type ApexDashPattern = number | string | number[]

type ApexStroke = {
  show?: boolean
  curve?: 'smooth' | 'straight' | 'stepline' | 'linestep' | 'monotoneCubic' | ('smooth' | 'straight' | 'stepline' | 'linestep' | 'monotoneCubic')[]
  lineCap?: 'butt' | 'square' | 'round'
  colors?: string[]
  width?: number | number[]
  /**
   * The series' dash. A single value (a number or a pattern string) applies
   * to every series; a top-level ARRAY is one value per series, in series
   * order, each of which may itself be a pattern.
   *
   * So a pattern shared by all series is written as a string, `'8 3 2 3'`.
   * `[8, 3, 2, 3]` at the top level means four series dashed 8, 3, 2 and 3;
   * to give one series an array pattern, nest it:
   * `[0, [8, 3, 2, 3]]` (first solid, second dash-dot).
   * @default 0
   */
  dashArray?: ApexDashPattern | Array<number | string | number[]>
  fill?: ApexFill
}

type ApexAnnotations = {
  yaxis?: YAxisAnnotations[]
  xaxis?: XAxisAnnotations[]
  points?: PointAnnotations[]
  texts?: TextAnnotations[]
  images?: ImageAnnotations[]
}

type AnnotationLabel = {
  borderColor?: string
  borderWidth?: number
  borderRadius?: number
  text?: string | string[]
  textAnchor?: string
  offsetX?: number
  offsetY?: number
  style?: AnnotationStyle
  position?: string
  orientation?: string
  mouseEnter?: (annotation: AnnotationLabel, e: MouseEvent) => void
  mouseLeave?: (annotation: AnnotationLabel, e: MouseEvent) => void
  click?: (annotation: AnnotationLabel, e: MouseEvent) => void
}

type AnnotationStyle = {
  background?: string
  color?: string
  fontFamily?: string
  fontWeight?: string | number
  fontSize?: string
  cssClass?: string
  padding?: {
    left?: number
    right?: number
    top?: number
    bottom?: number
  }
}

type XAxisAnnotations = {
  /**
   * Trellis (#22): which panels this annotation draws in. Absent or
   * 'trellis' means every panel (projected through each panel's own scale);
   * a panel key or list of keys limits it to those panels. Ignored outside a
   * trellis host.
   */
  scope?: 'trellis' | string | string[]
  id?: number | string
  x?: null | number | string
  x2?: null | number | string
  /**
   * The line's (or the range's border) dash: a number (dash = gap), a dash
   * list string such as `'8 3 2 3'` (dash-dot), or an array of lengths.
   * @default 1
   */
  strokeDashArray?: ApexDashPattern
  /**
   * The cap on each dash of the line or the range's border. `'round'` with
   * a zero-length dash (`strokeDashArray: '0 6'`) draws round dots.
   * @default 'butt'
   */
  strokeLineCap?: 'butt' | 'square' | 'round'
  fillColor?: string
  borderColor?: string
  borderWidth?: number
  opacity?: number
  offsetX?: number
  offsetY?: number
  label?: AnnotationLabel
  /**
   * Ink Layer (#7): make this annotation draggable (a line moves along x; a
   * range moves as a whole or resizes from an edge). Requires the `ink` feature.
   */
  draggable?: boolean
}

type YAxisAnnotations = {
  /**
   * Trellis (#22): which panels this annotation draws in. Absent or
   * 'trellis' means every panel (projected through each panel's own scale);
   * a panel key or list of keys limits it to those panels. Ignored outside a
   * trellis host.
   */
  scope?: 'trellis' | string | string[]
  id?: number | string
  y?: null | number | string
  y2?: null | number | string
  /**
   * The line's (or the range's border) dash: a number (dash = gap), a dash
   * list string such as `'8 3 2 3'` (dash-dot), or an array of lengths.
   * @default 1
   */
  strokeDashArray?: ApexDashPattern
  /**
   * The cap on each dash of the line or the range's border. `'round'` with
   * a zero-length dash (`strokeDashArray: '0 6'`) draws round dots.
   * @default 'butt'
   */
  strokeLineCap?: 'butt' | 'square' | 'round'
  fillColor?: string
  borderColor?: string
  borderWidth?: number
  opacity?: number
  offsetX?: number
  offsetY?: number
  width?: number | string
  yAxisIndex?: number
  label?: AnnotationLabel
  /**
   * Ink Layer (#7): make this annotation draggable (a line moves along y; a
   * range moves as a whole). Requires the `ink` feature.
   */
  draggable?: boolean
}

type PointAnnotations = {
  /**
   * Trellis (#22): which panels this annotation draws in. Absent or
   * 'trellis' means every panel (projected through each panel's own scale);
   * a panel key or list of keys limits it to those panels. Ignored outside a
   * trellis host.
   */
  scope?: 'trellis' | string | string[]
  id?: number | string
  x?: number | string
  y?: null | number
  yAxisIndex?: number
  seriesIndex?: number
  /**
   * Ink Layer (#7): make this point annotation draggable. Overrides
   * `chart.ink.enabled`. Requires the `ink` feature.
   */
  draggable?: boolean
  mouseEnter?: (annotation: PointAnnotations, e: MouseEvent) => void
  mouseLeave?: (annotation: PointAnnotations, e: MouseEvent) => void
  click?: (annotation: PointAnnotations, e: MouseEvent) => void
  marker?: {
    size?: number
    fillColor?: string
    strokeColor?: string
    strokeWidth?: number
    shape?: string
    offsetX?: number
    offsetY?: number
    cssClass?: string
  }
  label?: AnnotationLabel
  image?: {
    path?: string
    width?: number
    height?: number
    offsetX?: number
    offsetY?: number
  }
  /**
   * Show a hover tooltip over the annotation marker, like a regular data
   * point. Useful for surfacing more detail than fits in the label.
   */
  tooltip?: {
    enabled?: boolean
    /**
     * Static tooltip content (HTML allowed; an array is joined with line
     * breaks). Falls back to `label.text` when omitted.
     */
    text?: string | string[]
    /**
     * Returns the tooltip markup (HTML). Takes precedence over `text`.
     */
    formatter?: (opts: {
      annotation: PointAnnotations
      seriesIndex?: number
      id?: number | string
      w: any
    }) => string
    /**
     * Tooltip theme. Falls back to the global `tooltip.theme`.
     */
    theme?: 'light' | 'dark'
    offsetX?: number
    offsetY?: number
  }
  /**
   * Render arbitrary SVG markup at the annotation's position. Deprecated in
   * favor of `image`/`marker`, but still supported.
   */
  customSVG?: {
    SVG?: string
    cssClass?: string
    offsetX?: number
    offsetY?: number
  }
}


type TextAnnotations = {
  x?: number
  y?: number
  text?: string
  textAnchor?: string
  foreColor?: string
  fontSize?: string | number
  fontFamily?: undefined | string
  fontWeight?: string | number
  /** CSS selector for the parent element the text is appended to. */
  appendTo?: string
  backgroundColor?: string
  borderColor?: string
  borderRadius?: number
  borderWidth?: number
  paddingLeft?: number
  paddingRight?: number
  paddingTop?: number
  paddingBottom?: number
}

type ImageAnnotations = {
  path?: string
  x?: number,
  y?: number,
  width?: number,
  height?: number,
}

/**
 * Options for localization.
 * See https://apexcharts.com/docs/options/chart/locales
 */
type ApexLocale = {
  name?: string
  options?: {
    months?: string[]
    shortMonths?: string[]
    days?: string[]
    shortDays?: string[]
    toolbar?: {
      download?: string
      selection?: string
      selectionZoom?: string
      zoomIn?: string
      zoomOut?: string
      pan?: string
      reset?: string
      measure?: string
      menu?: string
      exportToSVG?: string
      exportToPNG?: string
      exportToCSV?: string
      /** The cooperative wheel's hint; `{key}` becomes Ctrl or ⌘. Default 'Use {key} + scroll to zoom'. */
      wheelZoomHint?: string
    }
    /** Screen-reader text: legend item labels and keyboard zoom/pan announcements. */
    a11y?: {
      /** A legend item's aria-label; `{name}` is the series name, `{state}` the visible/hidden word. Default '{name}, {state}. Press Enter or Space to toggle.'. */
      legendItem?: string
      /** Default 'visible'. */
      visible?: string
      /** Default 'hidden'. */
      hidden?: string
      /** Default 'Zoomed in'. */
      zoomedIn?: string
      /** Default 'Zoomed out'. */
      zoomedOut?: string
      /** Default 'Zoom reset'. */
      zoomReset?: string
      /** Default 'Panned left'. */
      pannedLeft?: string
      /** Default 'Panned right'. */
      pannedRight?: string
    }
    /** The highlight filter add-on's words. */
    highlightFilter?: {
      /** Names the part beside the whole on a ring's whole lane (tooltip.formatter). Default 'part'. */
      part?: string
    }
  }
}

/**
 * PlotOptions for specifying chart-type-specific configuration.
 * See https://apexcharts.com/docs/options/plotoptions/bar/
 */
/**
 * Continuous colour legend: a gradient strip with end labels and a hover
 * indicator arrow, in place of the categorical legend. Available on the chart
 * types that encode a value as colour through a `colorScale` (heatmap,
 * treemap). The strip is drawn from whichever scale the chart itself uses, so
 * the legend always matches the marks.
 */
type ApexGradientLegend = {
  enabled?: boolean
  /**
   * Strip length for horizontal placements (top/bottom). Accepts a number
   * (pixels) or percentage string (e.g. `'70%'`, resolved against the chart's
   * SVG width). Default `'70%'`.
   */
  width?: number | string
  /**
   * Strip length for vertical placements (left/right). Accepts a number
   * (pixels) or percentage string (e.g. `'70%'`, resolved against the chart's
   * SVG height). Default `'70%'`.
   */
  height?: number | string
  /** Strip thickness (short axis) in pixels. Default 12. */
  thickness?: number
  /**
   * Strip alignment within the legend area.
   * - top/bottom: 'start' = left, 'center', 'end' = right
   * - left/right: 'start' = top,  'center', 'end' = bottom
   * Default `'center'`.
   */
  align?: 'start' | 'center' | 'end'
  /**
   * Number of color stops sampled from the shade function when no explicit
   * `ranges` (or continuous scale) supply their own. Default 16.
   */
  stops?: number
  /** Show min/max labels at the ends of the strip. Default true. */
  showLabels?: boolean
  /** Show a value tooltip next to the arrow on mark hover. Default true. */
  showHoverValue?: boolean
  labelStyle?: {
    fontSize?: string
    fontFamily?: string
    colors?: string
  }
  arrow?: {
    size?: number
    color?: string
  }
  /** Formatter for min/max labels and the hover value tooltip. */
  formatter?(value: number): string
}

/**
 * Navigation breadcrumb chrome, shared by every chart that lets the reader move
 * into a hierarchy: the drilldown feature, and the treemap's click-to-zoom.
 * `drilldown.breadcrumb` is the shared block; a chart may override it locally
 * (see `plotOptions.treemap.zoom.breadcrumb`).
 */
type ApexBreadcrumb = {
  show?: boolean
  position?: 'top-left' | 'top-right'
  separator?: string
  /** Label of the leftmost crumb, the "everything" level. Default 'All'. */
  rootLabel?: string
  offsetX?: number
  offsetY?: number
  formatter?(
    label: string,
    opts: { index: number; depth: number; data?: any },
  ): string
}

/**
 * Styling for one level of a nested treemap. `plotOptions.treemap.parents` is
 * the base for every level; `plotOptions.treemap.levels[depth]` overrides it
 * for one depth.
 */
type ApexTreemapLevel = {
  /** Inset between a parent's edge and the children inside it. Default 4. */
  padding?: number
  /** Container fill. Defaults to a neutral tint that deepens with each level. */
  fill?: string
  fillOpacity?: number
  borderColor?: string
  borderWidth?: number
  /** Falls back to `plotOptions.treemap.borderRadius`. */
  borderRadius?: number
  hover?: {
    /** Outline the container on hover. Default true. */
    show?: boolean
    color?: string
    width?: number
  }
  header?: {
    show?: boolean
    /** Height of the strip reserved at the top of the container. Default 22. */
    height?: number
    /**
     * Skip the strip on tiles narrower than this, where no name could be read
     * anyway. Default 40.
     */
    minWidth?: number
    align?: 'left' | 'center' | 'right'
    offsetX?: number
    offsetY?: number
    /** Append the branch's aggregate to its name. Default false. */
    showValue?: boolean
    formatter?(
      name: string,
      opts: {
        value: number
        depth: number
        seriesIndex: number
        node: ApexTreemapNode
        w: any
      },
    ): string
    style?: {
      fontSize?: string
      fontFamily?: string
      fontWeight?: number | string
      color?: string
      background?: string
      cssClass?: string
    }
  }
}

/**
 * `plotOptions.bar.dumbbell`: `chart.type: 'dumbbell'`, and any range bar
 * drawn `isDumbbell`.
 *
 * The connector's thickness is `plotOptions.bar.barHeight` (rows) or
 * `columnWidth` (columns), and the size of the marked ends is `markers.size`:
 * they are the bar and its markers, so they are configured as such.
 */
type ApexPlotOptionsDumbbell = {
  connector?: {
    /**
     * A solid colour for the join. Left undefined, the connector is a gradient
     * between the two endpoint colours, resolved per row so that a row where
     * the measures cross still runs the right way.
     */
    color?: string
    /** Default `0.55`. The join is context for the marked ends, not a third mark. */
    opacity?: number
  }
  /**
   * A value written at each end of the connector, in that end's own colour.
   * Default on for `chart.type: 'dumbbell'`, off for the bare `isDumbbell`
   * flag. With three or more measures only the two extremes are labelled:
   * anything between them sits on the connector, where a label has nowhere to
   * go that is not over the line or over its neighbour.
   */
  dataLabels?: {
    enabled?: boolean
    /** px clear of the marked end, outward from the connector. Default `6`. */
    offset?: number
    /** Default `true`: each label takes its own end's colour. */
    colorFromMarker?: boolean
    /**
     * Formats one endpoint value. Defaults to the value axis' own label
     * formatter, NOT `dataLabels.formatter` (on a range bar that one reads out
     * `end - start`, which is the gap, not the endpoint).
     */
    formatter?(
      value: number,
      opts: {
        seriesIndex: number
        dataPointIndex: number
        /** Which measure this end belongs to (its series index). */
        endpointIndex: number
        w: any
      },
    ): string
    style?: {
      fontSize?: string
      fontFamily?: string
      fontWeight?: string | number
      /** Used when `colorFromMarker` is false; indexed by endpoint. */
      colors?: string[]
    }
  }
  tooltip?: {
    /** Names the gap between two endpoints. Default `'Difference'`. */
    differenceLabel?: string
  }
}

type ApexPlotOptions = {
  line?: {
    isSlopeChart?: boolean
    colors?: {
      threshold?: number,
      colorAboveThreshold?: string,
      colorBelowThreshold?: string,
    },
  }
  area?: {
    fillTo?: 'origin' | 'end'
  }
  bar?: {
    horizontal?: boolean
    columnWidth?: string | number;
    barHeight?: string | number;
    distributed?: boolean
    borderRadius?: number;
    borderRadiusApplication?: 'around' | 'end';
    /**
     * Which segments of a stack round. 'all' (default) caps both ends of the
     * stack, the baseline and the far end; 'last' caps only the far end so
     * the stack sits square on the baseline. Stacked bar/column only.
     */
    borderRadiusWhenStacked?: 'all' | 'last';
    hideZeroBarsWhenGrouped?: boolean
    rangeBarOverlap?: boolean
    rangeBarGroupRows?: boolean
    isDumbbell?: boolean;
    /**
     * Endpoint colours for the `y: [lo, hi]` form, per series:
     * `[[startColor, endColor]]`. `chart.type: 'dumbbell'` with one series per
     * measure takes its colours from `colors` instead, so that each dot is
     * coloured after the series it belongs to.
     */
    dumbbellColors?: string[][];
    dumbbell?: ApexPlotOptionsDumbbell;
    isFunnel?: boolean;
    isFunnel3d?: boolean;
    colors?: {
      ranges?: {
        from?: number
        to?: number
        color?: string
      }[]
      backgroundBarColors?: string[]
      backgroundBarOpacity?: number
      backgroundBarRadius?: number
    }
    dataLabels?: {
      maxItems?: number
      hideOverflowingLabels?: boolean
      position?: string
      orientation?: 'horizontal' | 'vertical',
      total?: {
        enabled?: boolean,
        formatter?(val?: string, opts?: ApexFormatterOpts): string,
        offsetX?: number,
        offsetY?: number,
        style?: {
          color?: string,
          fontSize?: string,
          fontFamily?: string,
          fontWeight?: number | string
        }
      }
    }
  }
  bubble?: {
    zScaling?: boolean
    minBubbleRadius?: number
    maxBubbleRadius?: number
    /**
     * Explicit z window for the size scale. Expands the data's own z extent,
     * never clamps it, so several bubble charts can share one size scale
     * (a trellis pushes the union extent through these).
     */
    minZ?: number
    maxZ?: number
  }
  scatter?: {
    /**
     * Spread overlapping points apart ("jitter"). Two uses, one engine:
     *  - Strip plot: supply data as `{ x: 'Category', y: [v1, v2, ...] }`. Each
     *    category becomes a band and the values scatter horizontally within it.
     *  - Overplotting: ordinary `{ x, y }` points get a small random offset so
     *    dense clusters fan out. The underlying data (and tooltip values) stay
     *    exact; only the drawn position moves.
     * Offsets are in axis units and deterministic (stable across re-renders).
     */
    jitter?: {
      enabled?: boolean
      /** Max ± horizontal offset, in x-axis units (1 = one category step). */
      x?: number
      /** Max ± vertical offset, in y-axis units. */
      y?: number
      /** Single series: colour each band differently (by its position). */
      distributed?: boolean
      /** Per-band cap; values beyond this are stride-thinned. */
      maxPoints?: number
    }
  }
  candlestick?: {
    type?: string,
    colors?: {
      upward?: string | string[]
      downward?: string | string[]
    }
    wick?: {
      useFillColor?: boolean
    }
  }
  boxPlot?: {
    colors?: {
      upper?: string | string[]
      lower?: string | string[]
    }
    /**
     * Where the whiskers reach when the summary is DERIVED from raw
     * observations: a datum supplying `points` instead of a five-number `y`,
     * which requires `import 'apexcharts/features/stats'`. A precomputed
     * summary is drawn exactly as given and ignores this.
     *
     * `'minmax'` (default) reaches the extremes, so nothing is hidden.
     * `'tukey'` stops at the last observation within 1.5 * IQR of each
     * quartile; points beyond the fence then fall outside the whisker, so pair
     * it with `points.show` or they become invisible.
     */
    whiskers?: 'minmax' | 'tukey'
    /**
     * Individual observations ("jitter") overlaid on each box. Inert unless a
     * data point supplies a `points: number[]` array; `show` is false by
     * default so existing boxPlot charts are unchanged.
     *
     * `points` is also the sample the five-number summary is derived from when
     * a datum has no `y` (see `whiskers`), so the observations live in one
     * place whether the library summarises them or you do.
     */
    points?: {
      show?: boolean
      shape?: 'circle' | 'square'
      /** Marker radius in pixels. */
      size?: number
      /** 0..1 fraction of the box half-width to scatter within. */
      jitter?: number
      /** Cap per box; observations beyond this are stride-thinned. */
      maxPoints?: number
      opacity?: number
      /**
       * Dot fill colour. Defaults to 'series-dark' (a darker shade of the
       * series colour). Use 'series' for the series colour, or any literal
       * colour string.
       */
      fillColor?: string
      /** Colour of the outline around each dot. Defaults to '#fff'. */
      strokeColor?: string
      /** Width of the dot's outline in pixels. Defaults to 1; 0 disables it. */
      strokeWidth?: number
      /**
       * Colour each dot by its value along a colour ramp (overrides fillColor).
       * Points are bucketed into `steps` shades to keep rendering performant.
       */
      colorScale?: {
        colors: string[]
        min?: number
        max?: number
        steps?: number
      }
    }
  }
  /** The violin chart. Not in the default bundle since 8.0: `import 'apexcharts/violin'`, or load `dist/violin.js` after the ApexCharts script, or use the full bundle. */
  violin?: {
    /**
     * Multiplies the density-derived half-width. 1 maps the density's own
     * maxWeight to half the category slot.
     */
    bandwidthScale?: number
    /**
     * Kernel density estimation, used only when the density is DERIVED from raw
     * observations: a datum supplying `points`, or a flat number array as `y`,
     * which requires `import 'apexcharts/features/stats'`. A precomputed
     * density profile is drawn exactly as given.
     */
    kde?: {
      /**
       * Kernel width in value units. Unset uses Silverman's rule of thumb.
       * This is the statistical parameter; `bandwidthScale` above only scales
       * the drawn width.
       */
      bandwidth?: number
      /** Density samples per violin (default 64). */
      resolution?: number
    }
    /**
     * 'individual' (default): each violin is scaled to its own peak density, so
     * all violins reach the full slot width. 'group': all violins share the
     * densest violin's scale, keeping widths proportional to density across
     * categories.
     */
    normalize?: 'individual' | 'group'
    /**
     * Which side(s) of the category centerline the density is drawn on.
     * 'both' (default) is the classic symmetric violin; 'left'/'right'
     * (vertical charts) and 'top'/'bottom' (horizontal charts) draw a
     * half-violin — the curve on that side, a flat baseline on the other.
     * The raincloud chart type presets this ('right', or 'top' when
     * horizontal).
     */
    side?: 'both' | 'left' | 'right' | 'top' | 'bottom'
    /**
     * A five-number-summary box beside the density (the raincloud
     * "umbrella"; also available on a plain violin). Drawn only when a datum
     * carries `y.summary` — supplied directly as
     * `[whiskerLow, q1, median, q3, whiskerHigh]`, or derived from the raw
     * sample by the raincloud feature. The rain/jitter layer is the outlier
     * display, so the box draws no outlier dots of its own.
     */
    box?: {
      /** Defaults to false; the raincloud preset turns it on. */
      show?: boolean
      /** Fraction of the category slot reserved for the box lane ('15%'). */
      width?: string | number
      /**
       * How the deriving transform places the whiskers: at the data extremes
       * ('minmax', default) or at 1.5*IQR fences clamped to the data
       * ('tukey', the raincloud preset). A hand-supplied summary is drawn as
       * given.
       */
      whiskers?: 'minmax' | 'tukey'
      strokeWidth?: number
      /** Box fill. Defaults to the series colour. */
      fillColor?: string
      /** Whisker cap length, 0..1 of the box lane width. Defaults to 0.5. */
      capWidth?: number
    }
    /** Individual observations ("jitter") overlaid on the violin shape. */
    points?: {
      show?: boolean
      shape?: 'circle' | 'square'
      /** Marker radius in pixels. */
      size?: number
      /** 0..1 fraction of the half-width to scatter within. */
      jitter?: number
      /** Clamp jitter to the density width at each value so points stay inside. */
      constrainToViolin?: boolean
      /**
       * 'center' (default) scatters across the slot centerline, under the
       * density. 'left'/'right'/'top'/'bottom' move the dots into their own
       * lane on that side — the raincloud "rain" (preset 'left', or 'bottom'
       * when horizontal). Off-center dots ignore `constrainToViolin`.
       */
      position?: 'center' | 'left' | 'right' | 'top' | 'bottom'
      /** Fraction of the category slot for the off-center lane ('40%'). */
      laneWidth?: string | number
      /** Cap per violin; observations beyond this are stride-thinned. */
      maxPoints?: number
      opacity?: number
      /**
       * Dot fill colour. Defaults to 'series-dark' (a darker shade of each
       * violin's own colour). Use 'series' for the violin's colour as-is, or
       * any literal colour string (e.g. '#fff').
       */
      fillColor?: string
      /** Colour of the ring/outline around each dot. Defaults to '#fff'. */
      strokeColor?: string
      /** Width of the dot's outline in pixels. Defaults to 1; 0 disables it. */
      strokeWidth?: number
      /**
       * Colour each dot by its value along a colour ramp (overrides fillColor).
       * Points are bucketed into `steps` shades to keep rendering performant.
       */
      colorScale?: {
        /** Hex colour stops, low → high (a sequential colour ramp). */
        colors: string[]
        /** Value mapped to the first stop. Defaults to the data minimum. */
        min?: number
        /** Value mapped to the last stop. Defaults to the data maximum. */
        max?: number
        /** Number of shade buckets. Defaults to 24. */
        steps?: number
      }
    }
  }
  /**
   * `chart.type: 'histogram'`. The series carry raw observations (a flat
   * number array, or `{ y }` objects) and are binned into one column per bin;
   * all series share one set of edges so overlaid distributions stay
   * comparable.
   *
   * Requires the optional stats feature. Import from `apexcharts/histogram`,
   * or add `import 'apexcharts/features/stats'` alongside `apexcharts/bar`.
   * The default `apexcharts` bundle already includes it. Without it the chart
   * warns and draws nothing, rather than rendering one bar per observation.
   */
  histogram?: {
    /**
     * How the bin width is chosen: a rule name, or a fixed bin count.
     * `'auto'` takes the narrower of Freedman-Diaconis and Sturges, falling
     * back to Sturges when the IQR is 0.
     */
    bins?: 'auto' | 'fd' | 'sturges' | 'scott' | 'rice' | 'sqrt' | number
    /**
     * Explicit bin width in value units. Wins over `bins`, for when the
     * boundaries carry meaning (decades, 5-minute buckets) rather than being
     * a statistical choice.
     */
    binWidth?: number
    /** `[min, max]` to bin over instead of the data's own extent. */
    range?: number[]
    /**
     * y units: observations per bin, percent of the series total, or
     * `count / (n * binWidth)` so the total area is 1.
     */
    normalize?: 'count' | 'relative' | 'density'
    /** Running total across bins, i.e. a cumulative distribution. */
    cumulative?: boolean
    /**
     * With more than one series, draw every distribution across the full bin
     * so they overlay, instead of dividing the bin between them. Defaults to
     * `true`: all series already share one set of edges, and comparing two
     * shapes is the reason to put them on one axis. Set `false` for
     * side-by-side bars.
     *
     * An overlay also softens the fill and drops the bin separator stroke, so
     * the overlapping region reads. Both remain overridable.
     */
    overlap?: boolean
  }
  heatmap?: {
    /**
     * Cell shape. `'circle'` and `'diamond'` are inscribed in the cell box.
     * `'hexagon'` renders a honeycomb tilemap: alternate rows are offset by
     * half a cell so the hexagons tessellate, each column's tick sits between
     * its two row positions, and the lattice's overhang is reserved as extra
     * grid padding automatically so offset rows never cover the axis labels.
     * Hexagon applies to the categorical layout only (a numeric/datetime
     * x axis falls back to `'rect'`). Non-rect shapes ignore `radius` and
     * always render as SVG. Default `'rect'`.
     */
    shape?: 'rect' | 'hexagon' | 'circle' | 'diamond'
    /** Cell corner radius; applies to the `'rect'` shape only. */
    radius?: number
    enableShades?: boolean
    shadeIntensity?: number
    reverseNegativeShade?: boolean
    distributed?: boolean
    useFillColorAsStroke?: boolean
    colorScale?: {
      ranges?: {
        from?: number
        to?: number
        color?: string
        foreColor?: string
        name?: string
      }[]
      inverse?: boolean
      min?: number
      max?: number
      /**
       * When enabled, replaces the default categorical legend with a
       * continuous color gradient strip and a hover indicator arrow that
       * tracks the currently hovered mark's value along the spectrum.
       * Follows `legend.position` (top / right / bottom / left); the arrow
       * orientation flips to point at the strip from the chart-facing side.
       */
      gradientLegend?: ApexGradientLegend
    }
  }
  /** `chart.type: 'waterfall'`. Not in the default bundle since 8.0: `import 'apexcharts/features/waterfall'`, or load `dist/features/waterfall.js` after the ApexCharts script, or use the full bundle. */
  waterfall?: {
    /**
     * Semantic fills for the three kinds of bar. A datum's own `fillColor`
     * always wins over these.
     */
    colors?: {
      /** A step that raises the running total. Default `'#00A86F'`. */
      positive?: string
      /** A step that lowers it. Default `'#FF4560'`. */
      negative?: string
      /**
       * An `isSubtotal` bar. Defaults to the series colour from the active
       * palette, so the running totals stay distinct from the steps and still
       * follow the theme.
       */
      subtotal?: string
      /** An `isTotal` bar. Same default as `subtotal`. */
      total?: string
    }
    /**
     * The segments joining each bar's finish to the next one's start. Without
     * them the floating columns read as unrelated bars rather than one walk.
     */
    connectors?: {
      /** Default `true`. */
      show?: boolean
      /** Defaults to `grid.borderColor`, so it is theme-aware. */
      color?: string
      /** Default `1`. */
      strokeWidth?: number
      /** Default `3`. A number, a dash list string or an array. */
      strokeDashArray?: ApexDashPattern
    }
  }
  /** `chart.type: 'streamgraph'`. Not in the default bundle since 8.0: `import 'apexcharts/features/streamgraph'`, or load `dist/features/streamgraph.js` after the ApexCharts script, or use the full bundle. */
  streamgraph?: {
    /**
     * Where the baseline goes.
     *
     * - `'wiggle'` (default) minimizes the total weighted slope of the bands,
     *   so the thick ones stay level. This is the classic streamgraph.
     * - `'silhouette'` centres the stack on one horizontal line.
     * - `'zero'` is an ordinary stacked area, on the zero line.
     * - `'expand'` normalizes each column to its own total, so the chart reads
     *   as composition rather than volume.
     */
    offset?: 'wiggle' | 'silhouette' | 'zero' | 'expand'
    /**
     * The order the bands stack in, bottom first.
     *
     * - `'inside-out'` (default) puts the series that peak earliest in the
     *   middle and fans later peaks outward, each band going to whichever side
     *   is currently thinner. The middle of the stack moves least under a
     *   wiggle baseline, so this is what keeps a streamgraph readable.
     * - `'inverse'` is the series order, reversed.
     * - `'none'` is the series order as given.
     */
    order?: 'inside-out' | 'inverse' | 'none'
    /**
     * Hovering a band fades the others — the surface's only acknowledgement
     * that it can be used.
     *
     * It fades the others rather than marking the hovered band because the
     * bands touch edge to edge and leave no room to mark anything: a drop
     * shadow falls onto both neighbours, and an edge stroke is centred on a
     * boundary the band shares. Fading needs no room, and it leaves the hovered
     * band's colour exactly as it was.
     *
     * A faded band's name is recoloured to `chart.foreColor` rather than faded
     * with it: the name takes black or white by the contrast of the band at
     * full strength, so fading the band alone would leave white text on a band
     * that has gone pale.
     */
    hover?: {
      /** Default `true`. */
      show?: boolean
      /**
       * What the other bands drop to. Default `0.35`; much above ~0.5 the
       * hovered band stops reading as picked out.
       */
      opacity?: number
    }
    /**
     * The series name written on the band itself, where that band is thickest.
     * On by default: a drifting band is far easier to find by its own name than
     * by matching a colour to a key, which leaves the legend free to be the
     * thing you click rather than the only place the names appear.
     */
    labels?: {
      /** Default `true`. */
      show?: boolean
      /**
       * A band narrower than this many pixels is left unlabelled rather than
       * given a name truncated past the point of being a name. Default `24`.
       */
      minWidth?: number
      /** Lower bound for `fontSize: 'auto'`, in px. Default `9`. */
      minFontSize?: number
      /** Upper bound for `fontSize: 'auto'`, in px. Default `30`. */
      maxFontSize?: number
      style?: {
        /**
         * `'auto'` (default) sizes each name to the band it sits on, bounded by
         * `minFontSize` / `maxFontSize`. That is the convention of the form: a
         * streamgraph's claim is that thickness is quantity, and one fixed size
         * states it in the same voice for a band carrying half the total and
         * one carrying a rounding error. Give a literal (`'12px'`) to draw
         * every name at the same size.
         */
        fontSize?: string
        fontFamily?: string
        /** Default `600`. */
        fontWeight?: string | number
        /**
         * Per-series override. By default each label takes black or white,
         * whichever reads on its own band.
         */
        colors?: string[]
      }
    }
  }
  funnel?: {
    /**
     * 'rectangle' (default) preserves the existing centered-rectangle funnel
     * geometry. 'trapezoid' produces continuous sloped sides between
     * consecutive stages (each stage's bottom width matches the next stage's
     * top width).
     */
    shape?: 'rectangle' | 'trapezoid'
    /**
     * For `shape: 'trapezoid'` only — last stage's bottom edge:
     * 'flat' (default, parallel sides) or 'taper' (taper to a point).
     */
    lastShape?: 'flat' | 'taper'
  }
  treemap?: {
    enableShades?: boolean
    shadeIntensity?: number
    distributed?: boolean
    reverseNegativeShade?: boolean
    useFillColorAsStroke?: boolean
    dataLabels?: {
      format?: 'scale' | 'truncate'
      /**
       * Skip a tile's label when it would render below this size in px.
       *
       * With `format: 'scale'` the font size follows the tile's area, so a
       * dense treemap asks for a lot of text only a few pixels tall. Each such
       * label still has to be built and measured against the DOM, which on a
       * large chart dominates the render. Default 4, below the smallest label
       * any bundled sample draws. Set 0 to label every tile regardless.
       */
      minFontSize?: number
    }
    borderRadius?: number
    colorScale?: {
      inverse?: boolean
      ranges?: {
        from?: number
        to?: number
        color?: string
        foreColor?: string
        name?: string
      }[];
      min?: number
      max?: number
      /**
       * Colour a tile by a SECOND metric, independent of the value that sizes
       * it: area is how big something is, colour is how it did. Reads
       * `datum.colorValue` by default; pass a key name to read a different
       * property, or an accessor to compute one.
       */
      colorValue?:
        | string
        | ((
            datum: any,
            opts: { seriesIndex: number; dataPointIndex: number; w: any },
          ) => number)
      /**
       * Continuous interpolation between colour stops, for the metric above.
       * Active as soon as any datum carries a colour metric; `enabled: false`
       * opts out and `true` forces it on. `ranges` is unaffected and still
       * applies wherever it is set.
       */
      gradient?: {
        enabled?: boolean
        /**
         * Domain low. Defaults to the extent of the colour metric, widened to
         * cover `stops` when given.
         */
        min?: number
        /**
         * Domain high. Defaults to the extent of the colour metric, widened to
         * cover `stops` when given.
         */
        max?: number
        /**
         * The value the middle colour is pinned to. Defaults to 0 when the
         * domain straddles zero (a diverging metric), otherwise none. Pass
         * `null` to force a plain sequential ramp.
         */
        midpoint?: number | null
        /**
         * With a midpoint, balance the domain around it so equal moves in
         * either direction read as equally saturated. Default true.
         */
        symmetric?: boolean
        /** Low -> mid -> high. Two colours make a sequential ramp. */
        colors?: string[]
        /** Explicit stops; overrides `colors` and `midpoint`. */
        stops?: { value: number; color: string }[]
      }
      /**
       * Continuous colour legend for the metric above: a gradient strip with
       * end labels and a hover indicator, in place of the categorical legend.
       */
      gradientLegend?: ApexGradientLegend
    };
    /**
     * Arbitrary-depth treemap. A datum may carry `children` to any depth;
     * every branch is drawn as a real container with a header strip and its
     * children inset below it.
     */
    nested?: {
      /**
       * Parent containers appear on their own as soon as the data is nested.
       * `false` forces the flat two-level layout.
       */
      enabled?: boolean
      /**
       * Read `drilldown: '<id>'` ids as extra levels instead of as a click
       * target for the drilldown feature. Default false, because on a treemap
       * that id has always meant "descend on click".
       */
      drilldownAsLevels?: boolean
    }
    /**
     * How a branch is drawn once the data is nested. Per-level overrides go in
     * `levels`.
     */
    parents?: ApexTreemapLevel & {
      /** `'auto'` (default): on when the data carries `children`. */
      show?: boolean | 'auto'
      tooltip?: {
        /**
         * The whole branch tooltip, as markup or an Element. When set it wins
         * over `tooltip.custom` for branches (custom still serves the leaves);
         * a `null`/`undefined`/`false` return keeps the built-in rows. Also
         * handed the `tooltip.custom` fields (`series`, `seriesIndex`,
         * `dataPointIndex: -1`, `ctx`). `name` arrives as given. If a name that
         * can write markup (a '<' opening a tag, or a quote and then an event
         * handler, style or URL attribute) changes the markup returned, the
         * formatter runs again on the escaped name and that result is shown, so
         * it can be called twice.
         */
        formatter?(opts: {
          name: string
          value: number
          depth: number
          leafCount: number
          percentOfParent: number
          percentOfTotal: number
          node: ApexTreemapNode
          w: any
          series: number[][]
          seriesIndex: number
          dataPointIndex: number
          ctx: ApexCharts
        }): string | Element | null | undefined | false
      }
    }
    /**
     * Per-depth overrides of `parents`, indexed from the outermost group
     * actually drawn (0 = the series, or the first authored level when a
     * single series is unwrapped).
     */
    levels?: ApexTreemapLevel[]
    /**
     * Click a group to fill the canvas with it; a breadcrumb goes back.
     *
     * Ignored when the drilldown feature is active on the same chart: both
     * navigate the hierarchy, and drilldown owns the click there.
     */
    zoom?: {
      enabled?: boolean
      /**
       * Overrides `drilldown.breadcrumb` for this chart only, so a zoomed
       * treemap and a drilled-in chart present the same affordance without
       * importing the drilldown feature.
       */
      breadcrumb?: ApexBreadcrumb
    }
    seriesTitle?: {
      show?: boolean,
      offsetY?: number,
      offsetX?: number,
      borderColor?: string,
      borderWidth?: number,
      borderRadius?: number,
      style?: {
        background?: string,
        color?: string,
        fontSize?: string,
        fontFamily?: string,
        fontWeight?: number | string,
        cssClass?: string,
        padding?: {
          left?: number,
          right?: number,
          top?: number,
          bottom?: number,
        },
      },
    }
  }
  /** The unit chart. Not in the default bundle since 8.0: `import 'apexcharts/unit'`, or load `dist/unit.js` after the ApexCharts script, or use the full bundle. */
  unit?: {
    /**
     * 'grouped' (default): each category is its own cluster, laid out in a row.
     * 'packed': one blob; categories are coloured and (with sortByGroup) ordered
     * smallest-first so the minority group nests in the centre.
     * 'columns': each category is a vertical bar built from stacked dots (a unit
     * / waffle column) whose height encodes the count.
     * 'grid': one lattice of cells filled in category order - a waffle /
     * part-to-whole square "pie" (`chart.type: 'waffle'` presets this layout).
     * 'scatter': beeswarm - each unit placed on a real numeric X value axis by
     * its per-unit value, laned by category on Y (draws its own axis + lanes).
     * 'arc': parliament / hemicycle - seats in concentric arced rows, filled in
     * category order so each category is a contiguous wedge (see `arc`).
     * 'custom': positions come from `positions`.
     */
    layout?:
      | 'grouped'
      | 'packed'
      | 'columns'
      | 'grid'
      | 'scatter'
      | 'arc'
      | 'custom'
    /**
     * `layout: 'custom'` only. The layout provider: either a function returning
     * plot-pixel positions, or the name of one registered with
     * `ApexCharts.registerUnitLayout`.
     *
     * A layout is objects in, positions out. It knows nothing about animation,
     * because the engine already tweens position, radius and colour and already
     * keeps each mark's identity across a relayout, so an arrangement the
     * built-in layouts cannot express needs no new transition code.
     *
     * A mark whose id the provider omits animates out; ids matching no mark are
     * ignored.
     */
    positions?: string | ApexUnitLayout
    /**
     * How dots are matched between renders on an update (which previous dot a
     * new dot tweens from).
     * 'group' (default): keyed per category, so a dot stays in its group and
     * category-level enters/exits fade in and out.
     * 'flow': keyed by global draw order, so the anonymous crowd migrates (and
     * recolours) across a regroup - the circles-to-bars transition.
     * 'identity': keyed by each datum's `id`/`name`, so a SPECIFIC unit migrates
     * across any regroup or relayout keeping its colour and size. Requires the
     * per-unit object form with unique ids/names (a repeated one is tracked by
     * its order of appearance).
     */
    transition?: 'group' | 'flow' | 'identity'
    /**
     * What ONE unit looks like. Independent of `layout`, which is where the
     * units go, so `positions: heart` with `shape: 'pictogram'` arranges glyphs
     * into a heart and every other pairing is equally valid.
     *
     * `'image'` fetches a raster / multi-colour icon; `'pictogram'` draws a
     * vector glyph (see `pictogram`) and is the one that scales to thousands
     * of units.
     */
    shape?: 'circle' | 'square' | 'image' | 'pictogram'
    /**
     * `shape: 'pictogram'`. A glyph is drawn as one `<path>` per unit, filled
     * in that unit's own colour - no request, no decode, and no recolour
     * filter.
     *
     * There is deliberately no size: a glyph is fitted to the box the dot
     * itself would have occupied, so `size` and `spacing` size a pictogram
     * exactly as they size a dot.
     */
    pictogram?: {
      /**
       * The glyph: a registered name, a `{path, viewBox?, fillRule?}` object,
       * raw path data, or an array (one per series). A datum's own `mark`
       * overrides all of it, so one crowd can mix glyphs.
       */
      mark?: ApexUnitMarkRef | ApexUnitMarkRef[]
      /** Which side of the glyph binds to the dot's box. */
      fit?: 'contain' | 'width' | 'height'
      /** Nudge for glyphs that read light. */
      scale?: number
      /** 0..0.9 of the pitch, opening the lattice up. */
      padding?: number
      /** Drawn when a mark cannot be resolved. */
      fallback?: 'circle' | 'square'
    }
    /** Icon used when `shape: 'image'`. */
    image?: {
      /** Icon URL or data URI. */
      src?: string
      width?: number
      height?: number
      /**
       * Recolour a monochrome icon to the category colour (or a per-unit
       * `fillColor`) so the pictogram matches the legend. Leave off (default)
       * for multi-colour icons that should keep their own colours.
       */
      tint?: boolean
    }
    /** Dot radius in px, or 'auto' to size dots so the largest cluster fits. */
    size?: number | 'auto'
    /**
     * The 'columns' layout can size its dots independently of `size` (which the
     * circle layouts / storyboard beats often pin to a constant so dots do not
     * resize while migrating).
     */
    columns?: {
      /**
       * 'inherit' (default) uses `size`; 'auto' sizes dots to fill the plot
       * height; a number pins a columns-only size. Circle / square only (image
       * icons keep their intrinsic size).
       */
      size?: 'inherit' | 'auto' | number
    }
    /**
     * The 'grid' (waffle) layout: one lattice of cells filled in category order.
     */
    grid?: {
      /** Cells per row. Defaults to 10. */
      columns?: number
      /**
       * Fixed cell budget (e.g. 100 for a percentage waffle); largest-remainder
       * allocates the cells to categories. Leave undefined for one cell per unit
       * (respects unitValue / maxUnits).
       */
      total?: number
      /** First row of the fill: 'bottom' (default) or 'top'. */
      fillFrom?: 'bottom' | 'top'
      /**
       * Small multiples: render ONE mini-waffle per category in a trellis
       * instead of a single shared lattice. Each tile has `total` cells
       * (default 100) and fills value/`max` of them; the rest show as a faint
       * `trackColor` backdrop, and each tile carries its own label.
       */
      split?: boolean
      /** Small-multiple tiles per row; undefined = auto (near-square). */
      tileColumns?: number
      /**
       * Small-multiple value -> filled-cell denominator; undefined = the largest
       * count (leader fills its tile). Set to 100 for true "of 100" percentage tiles.
       */
      max?: number
      /** Small-multiple empty ("track") cell colour; undefined = neutral grey. */
      trackColor?: string
    }
    /**
     * The 'scatter' layout places units on real value axes (needs the object-form
     * data). `y:'lanes'` (default) is a beeswarm (X value axis, Y category lane);
     * `y:'value'` is a 2D value-value scatter (each datum's `x`/`y` on two numeric
     * axes, category = colour). `sizeRange` turns dots into bubbles.
     */
    scatter?: {
      /** 'lanes' (beeswarm, default) or 'value' (2D value-value scatter). */
      y?: 'lanes' | 'value'
      /** 'swarm' (anti-overlap pack, default) or 'jitter' (random lane spread). */
      spread?: 'swarm' | 'jitter'
      /**
       * Beeswarm orientation (1D `y:'lanes'` mode only). 'horizontal' (default):
       * value on X, category lanes stacked on Y. 'vertical': value on Y,
       * category lanes as columns across X. The value-axis config keys
       * (`xMin`/`xMax`/`xTitle`/`xFormatter`/`tickAmount`) describe the value
       * axis in both orientations.
       */
      orientation?: 'horizontal' | 'vertical'
      /** Approximate number of value-axis ticks. Defaults to 5. */
      tickAmount?: number
      /** Fixed X-axis min / max; undefined = derived (nice-numbered) from data. */
      xMin?: number
      xMax?: number
      /** X-axis title drawn under the tick labels. */
      xTitle?: string
      /** X tick-label formatter, `(value) => string`. */
      xFormatter?: (value: number) => string
      /** Approximate number of Y-axis ticks (2D mode). Defaults to 5. */
      yTickAmount?: number
      /** Fixed Y-axis min / max (2D mode); undefined = nice-numbered from data. */
      yMin?: number
      yMax?: number
      /** Y-axis title (2D mode), drawn rotated at the left. */
      yTitle?: string
      /** Y tick-label formatter, `(value) => string`. */
      yFormatter?: (value: number) => string
      /** Datum key holding the bubble size value. Defaults to 'z'. */
      sizeField?: string
      /** `[minRadius, maxRadius]` in px: turns dots into area-scaled bubbles. */
      sizeRange?: [number, number]
      /**
       * Left-gutter width reserved for lane (category) labels (lanes mode).
       * Defaults to the widest label, up to a third of the plot.
       */
      laneLabelWidth?: number
      /** Draw the faint gridlines. Defaults to true. */
      gridlines?: boolean
    }
    /**
     * Opt-in bubble sizing: scale each dot's radius by its per-unit value
     * (requires the object-form data, `series: [{ data: [{ value }] }]`).
     * Circle shape only; the lattice is spaced for the largest bubble so dots
     * never overlap. Ignored when there are no per-unit values.
     */
    sizeByValue?: {
      enabled?: boolean
      /** Radius (px) for the largest value, or 'auto' to fit it to the plot. */
      maxRadius?: number | 'auto'
      /** Radius (px) for the smallest value; defaults to ~35% of maxRadius. */
      minRadius?: number
      /** 'area' (bubble area proportional to value) or 'linear'. */
      scale?: 'area' | 'linear'
    }
    /** Packing gap factor between spiral shells (1 = dots touch). */
    spacing?: number
    /**
     * How marks move between layouts on an update, and where entering marks
     * come from.
     */
    gather?: {
      /**
       * 'spring' settles each mark on a damped spring, so a gather interrupted
       * by the next update carries the marks' velocity into it instead of
       * restarting them from a standstill. 'tween' runs the fixed-duration
       * `easing` below. 'auto' (the default) is spring, unless `easing` was set
       * to something other than the default.
       */
      motion?: 'auto' | 'spring' | 'tween'
      /**
       * Spring character (`motion: 'spring'` only): 'crisp' (default),
       * 'gentle' (softer, for large reflows) or 'snappy' (faster, a hint of
       * settle). Scaled by `chart.animations.speed`.
       */
      spring?: 'crisp' | 'gentle' | 'snappy'
      /** Tween curve: 'outCubic' (default: decelerate and stop), 'inOutCubic' (weighted start), or 'outBack' (overshoot + settle). Setting this implies `motion: 'tween'`. */
      easing?: 'outCubic' | 'inOutCubic' | 'outBack'
      /** Overshoot strength for `easing: 'outBack'`. Defaults to 1.70158 (~10% overshoot). */
      overshoot?: number
      /**
       * Where an ENTERING mark animates from (fresh mount, or a category
       * appearing): 'burst' (default) flies out from the cluster centre,
       * 'fade' materialises in place, 'rise' fades in while drifting gently
       * up into its slot.
       */
      enter?: 'burst' | 'fade' | 'rise'
    }
    /**
     * Options for `layout: 'arc'` (parliament / hemicycle). Angles use the
     * radialBar convention: 0 = top, clockwise. The default sweep is a top
     * semicircle; a full circle is `startAngle: 0, endAngle: 360`.
     */
    arc?: {
      /** Sweep start angle in degrees (0 = top, clockwise). Default -90. */
      startAngle?: number
      /** Sweep end angle in degrees. Default 90 (a top semicircle). */
      endAngle?: number
      /** Donut hole: inner radius as a fraction of the outer radius. Default 0.4. */
      innerRadiusRatio?: number
      /** Number of concentric seat rows, or 'auto' to size dots as large as fit. */
      rows?: number | 'auto'
    }
    /** Corner radius for shape:'square'. */
    borderRadius?: number
    /** 1 dot represents this many units of value (waffle scaling). */
    unitValue?: number
    /**
     * Safety cap on total dots; counts scale down proportionally above it (a
     * scatter keeps an even sample of each category). A split grid draws a
     * fixed number of cells per tile and is not capped.
     */
    maxUnits?: number
    /** Packed layout: order categories smallest-first (minority centred). */
    sortByGroup?: boolean
    clusterLabels?: {
      show?: boolean
      /** Label placement relative to the cluster/bar. Defaults to 'top'. A 'bottom' label is always straight (the curved arc rides the top crown only). */
      position?: 'top' | 'bottom'
      curved?: boolean
      fontSize?: string
      fontFamily?: string
      fontWeight?: number | string
      /** Defaults to the cluster's own colour when undefined. */
      color?: string
      offsetY?: number
      /**
       * Return "\n"-separated text to split the label over several lines, for
       * an outer label and for a straight cluster label alike. A split
       * cluster label is always straight (an arc carries one line); a top
       * label grows upward and a bottom one downward, so the line nearest the
       * cluster stays where a one-line label sits.
       */
      formatter?(
        name: string,
        opts: { seriesIndex: number; value: number; percent: number; w: any }
      ): string
      /**
       * Outer (name) labels, as pie/donut draw them: the label sits in the margin
       * beside the shape and a leader line joins it to the colour band it names,
       * so the crowd can be read without a legend.
       *
       * `layout: 'custom'` only, and best on a silhouette whose categories stack
       * vertically (the default row ordering): those alternate down the left and
       * right gutters. A column-ordered shape sends each label to the side its own
       * band sits on. The margin is taken off both sides so the shape stays
       * centred, so turning this on makes the silhouette a little smaller.
       */
      external?: {
        show?: boolean
        connector?: {
          show?: boolean
          width?: number
          /** Defaults to the band's own colour when undefined. */
          color?: string
          /** Air between the band's outermost dot and the leader line's bend. */
          gap?: number
          /** Length of the run out to the label. */
          length?: number
        }
        offsetX?: number
        offsetY?: number
      }
    }
    /** Per-unit (per-dot) tooltip. */
    tooltip?: {
      /**
       * Return the tooltip body for a single hovered dot. The dot's category is
       * `seriesIndex` and its index within that category is `dataPointIndex`,
       * so the formatter can index into per-unit data. Return a string or HTML.
       * Defaults to `"#<dataPointIndex+1> of <count>"`. `seriesName` and the
       * datum's text fields (`name`, `label`, `x` and the rest) arrive as
       * given. If one that can write markup (a '<' opening a tag, or a quote
       * and then an event handler, style or URL attribute) changes the markup
       * returned (a cut or recased label opening a tag or closing an
       * attribute), the formatter runs again with those labels escaped and that
       * result is shown, so it can be called twice.
       */
      formatter?(opts: {
        seriesName: string
        seriesIndex: number
        dataPointIndex: number
        /** Number of dots drawn for this category (after unitValue + maxUnits). */
        count: number
        /** Raw category value (before unitValue scaling). */
        value: number
        unitValue: number
        /**
         * This dot's own datum when the per-unit object form was supplied
         * (`series: [{ name, data: [...] }]`); otherwise undefined. Its
         * `value` and `y` (or the datum itself when it is a primitive) arrive
         * HTML-escaped when they are a string that is not a number, or an
         * array; a number arrives as is. Its text fields follow the label
         * rule above.
         */
        datum: any
        color: string
        w: any
      }): string
    }
  }
  pie?: {
    startAngle?: number
    endAngle?: number
    customScale?: number
    offsetX?: number
    offsetY?: number
    expandOnClick?: boolean
    /**
     * How far a clicked slice slides out of the pie (px), measured along its
     * own mid-angle. The slice is translated, not redrawn at a bigger radius,
     * so its shape is unchanged and a gap opens between it and the rest of the
     * pie. Defaults to 10. Ignored for polarArea, and in a drilldown pie/donut
     * where a slice click navigates instead. Set 0 to keep the slice in place
     * on click.
     */
    expandOffset?: number
    /**
     * Hover outline: a translucent band traced just outside the rim of the
     * hovered slice, so the slice keeps its own colour instead of being
     * lightened. Takes the place of the `states.hover` filter for pie, donut
     * and polarArea, and is skipped when `states.hover.filter.type` is
     * `'none'`.
     */
    hoverOutline?: {
      show?: boolean
      /** Band thickness in px. Defaults to 8. */
      size?: number
      /**
       * Extra clearance between the slice rim and the band, in px, on top of
       * the slice stroke (the band always starts at the outer edge of the
       * stroke, never under it). Defaults to 0, since a stroke is normally
       * present and already reads as the separation.
       */
      gap?: number
      /** Band opacity over the slice colour. Defaults to 0.3. */
      opacity?: number
      /** Band colour. Defaults to the hovered slice's colour. */
      color?: string
    }
    /**
     * Rounds the corners of each slice (in px). Applies to pie, donut and
     * polarArea. Defaults to 0 (sharp corners). The value is clamped per
     * slice so corner fillets never cross on thin or narrow slices.
     */
    borderRadius?: number
    /**
     * Gap between adjacent slices (in px). Applies to pie, donut and
     * polarArea. Defaults to 0 (slices touch). Each slice is inset
     * symmetrically, so its mid-angle (data label and hit region) is kept.
     */
    spacing?: number
    dataLabels?: {
      offset?: number
      minAngleToShowLabel?: number
      /**
       * External (outer) labels: render the category/series name outside the
       * slice, joined by a leader (connector) line, so the chart is readable
       * without the legend. The percentage keeps rendering inside the slice.
       * Applies to pie and donut only (ignored for polarArea, where the radial
       * length already encodes the value).
       */
      external?: {
        show?: boolean
        offsetX?: number
        offsetY?: number
        fontSize?: string
        fontFamily?: string
        fontWeight?: string | number
        color?: string
        /**
         * Return a string for a single-line label, or an array of strings to
         * stack multiple lines (e.g. `[name, percent + '%']`).
         */
        formatter?(
          name: string,
          opts: {
            seriesIndex: number
            percent: number
            value: number
            w: ApexChartContext
          }
        ): string | string[]
        /** Leader line from the slice edge to the label. */
        connector?: {
          show?: boolean
          width?: number
          color?: string
          length?: number
          gap?: number
        }
      }
    }
    donut?: {
      size?: string
      background?: string
      labels?: {
        show?: boolean
        name?: {
          show?: boolean
          fontSize?: string
          fontFamily?: string
          fontWeight?: string | number
          color?: string
          offsetY?: number,
          formatter?(val: string): string
        }
        value?: {
          show?: boolean
          fontSize?: string
          fontFamily?: string
          fontWeight?: string | number
          color?: string
          offsetY?: number
          /**
           * `opts.highlight` is the highlight filter's part, whole and share
           * of the slice shown (undefined without a highlight).
           */
          formatter?(
            val: number | string,
            w?: ApexChartContext,
            opts?: { highlight?: ApexHighlightInfo },
          ): string
        }
        total?: {
          show?: boolean
          showAlways?: boolean
          fontFamily?: string
          fontWeight?: string | number
          fontSize?: string
          label?: string
          color?: string
          /**
           * With a highlight, `w.globals.seriesTotals` reads the parts while
           * this runs (unless `highlightFilter.dataLabels.total` is 'whole'),
           * and `opts.highlight` sums the parts against the wholes.
           */
          formatter?(
            w: ApexChartContext,
            opts?: { highlight?: ApexHighlightInfo },
          ): string
        }
      }
    }
  }
  polarArea?: {
    rings?: {
      strokeWidth?: number
      strokeColor?: string
    }
    spokes?: {
      strokeWidth?: number;
      connectorColors?: string | string[];
    };
  }
  /**
   * Icicle (cartesian partition). One band per hierarchy level, each child cell
   * nested inside its parent's extent along the value axis: the sunburst's
   * layout in cartesian coordinates. Accepts a native `children` hierarchy or an
   * existing `drilldown` config (adapter).
   *
   * Opt-in: `import ApexCharts from 'apexcharts/icicle'`, or load
   * `dist/icicle.js` after the core script.
   */
  icicle?: {
    /**
     * Which way the tree grows from the root. 'down' (default) puts the root
     * band on top; 'up' puts it at the bottom, the flame-graph orientation;
     * 'right'/'left' grow sideways.
     */
    direction?: 'down' | 'up' | 'right' | 'left'
    /**
     * Thickness of one depth band: 'equal' divides the depth axis by the
     * deepest visible level, a number is px, a '%' string is a share of the
     * depth axis.
     */
    levelSize?: 'equal' | number | string
    /**
     * How many levels to draw, counting the focused one. 'auto' (default) draws
     * the whole tree. A number keeps the top levels readable on a very deep
     * tree; branches cut that way are marked and zoom in to reveal.
     */
    maxDepth?: 'auto' | number
    /** Gap between adjacent cells (px), same semantics as pie spacing. */
    spacing?: number
    /** Corner rounding of each cell (px), same semantics as pie borderRadius. */
    borderRadius?: number
    /**
     * A branch that bottoms out early ends at its own band ('stop', default,
     * leaving the white space that shows how deep each branch goes) or
     * stretches to the far edge ('extend').
     */
    leaf?: 'extend' | 'stop'
    /** Partition of a parent's extent among its children. */
    partition?: 'normalize' | 'strict'
    /**
     * Sibling order within a parent. 'name' is the flame-graph convention: it
     * holds a frame in the same place across profiles, so two runs of the same
     * program can be compared by eye.
     */
    sort?: 'none' | 'value' | 'name'
    /** Per-depth lightening of the parent colour (0 = same, 1 = white). */
    tint?: number
    /** Click a cell to zoom into its branch (breadcrumb to go back). Default true. */
    zoomOnClick?: boolean
    /**
     * What a zoom changes, the partition equivalent of `chart.zoom.type`.
     * 'value' (default) rescales the value axis only, so the branch stretches
     * to fill the width and every level stays where it was. 'both' also
     * re-bands the depth axis, promoting the branch to the top level.
     */
    zoomType?: 'value' | 'both'
    dataLabels?: {
      show?: boolean
      /** Hide the label on any cell shorter than this (px) along the reading direction. */
      minSizeToShow?: number
      /** Along the reading direction. Default 'center'; a flame graph wants 'left'. */
      align?: 'left' | 'center' | 'right'
      /**
       * 'auto' (default) turns the label a quarter turn on a cell taller than
       * it is wide; 'always' turns every label (a turned label reads across the
       * band thickness, so it suits short names); 'never' keeps them flat.
       */
      rotate?: 'auto' | 'always' | 'never'
      showValue?: boolean
      style?: {
        fontSize?: string
        fontFamily?: string
        fontWeight?: string | number
        colors?: string[]
      }
    }
  }
  /**
   * Sunburst / nested pie-donut (hierarchical radial). Rings go from the centre
   * hole outward, one per hierarchy level; each child arc is nested inside its
   * parent's angular wedge. Accepts a native `children` hierarchy or an existing
   * `drilldown` config (adapter).
   *
   * Not in the default bundle since 8.0: `import 'apexcharts/sunburst'`, or load `dist/sunburst.js` after the ApexCharts script, or use the full bundle.
   */
  sunburst?: {
    offsetX?: number
    offsetY?: number
    startAngle?: number
    endAngle?: number
    /** Centre hole radius as a % of the max radius (e.g. '15%'). */
    innerSize?: string
    /** Corner rounding of each arc (px), same semantics as pie borderRadius. */
    borderRadius?: number
    /** Gap between adjacent arcs (px), same semantics as pie spacing. */
    spacing?: number
    /** Draw a shallow branch's leaf to the rim ('extend') or stop it ('stop'). */
    leaf?: 'extend' | 'stop'
    /** Angular partition of a parent's wedge among its children. */
    partition?: 'normalize' | 'strict'
    /** Per-depth lightening of the parent colour (0 = same, 1 = white). */
    tint?: number
    /** Click a wedge to zoom into its branch (breadcrumb to go back). Default true. */
    zoomOnClick?: boolean
    dataLabels?: {
      show?: boolean
      /** Hide the label on any arc narrower than this (degrees). */
      minAngleToShow?: number
      style?: {
        fontSize?: string
        fontFamily?: string
        fontWeight?: string | number
        colors?: string[]
      }
    }
  }
  radar?: {
    size?: number
    offsetX?: number
    offsetY?: number
    polygons?: {
      strokeColors?: string | string[]
      strokeWidth?: number | number[] | string | string[]
      connectorColors?: string | string[]
      fill?: {
        colors?: string[]
      }
    }
  }
  radialBar?: {
    inverseOrder?: boolean
    startAngle?: number
    endAngle?: number
    offsetX?: number
    offsetY?: number
    /**
     * Gauge sub-shape. 'arc' (default) renders the existing filled value-arc
     * gauge; 'needle' replaces the value-arc with a rotating pointer/needle.
     * Bands and ticks are independent and work for both shapes.
     */
    shape?: 'arc' | 'needle'
    /**
     * Value-to-angle mapping (gauge). Defaults: min: 0, max: 100. Override
     * for gauges with a custom domain (e.g. min: 0, max: 240 speedometer).
     */
    min?: number
    max?: number
    /**
     * Threshold bands rendered as colored arc segments along the gauge arc.
     * Each band spans [`from`, `to`] in the gauge's `min..max` domain and is
     * filled with `color`.
     */
    bands?: Array<{
      from: number
      to: number
      color: string
      label?: string
    }>
    bandsStyle?: {
      strokeWidth?: string
      /**
       * Gap between consecutive bands. A number or `'4px'` is px along the
       * band (so it takes a smaller angle on a larger gauge), `'1%'` a share
       * of the `min..max` scale and `'1.5deg'` an angle; both of those look
       * the same at every size. A band narrower than the gap is not drawn,
       * and the chart warns once in the console naming it. @default 0
       */
      gap?: number | string
      hideTrackWhenPresent?: boolean
      linecap?: 'butt' | 'round' | 'square'
    }
    /**
     * Marks at a value on a ring: a target, a limit, last period's reading.
     * Drawn over the rings and bands, turned to their value around the dial's
     * centre, and moved with the chart (in with the ring on mount, from the
     * old value on a data update). Works on every ring of a radialBar and on
     * both gauge shapes. Changed with `updateOptions`. Read the dial they sit
     * on with `chart.getRadialScales()`.
     *
     * Requires the radial-targets feature (free), which is NOT in the default
     * bundle: `import 'apexcharts/features/radial-targets'`, or add
     * `dist/features/radial-targets.js` after apexcharts.js on a script-tag
     * page (`apexcharts.full.min.js` includes it). Without it the dial draws
     * without targets and warns once. @default []
     */
    targets?: ApexRadialTarget[]
    ticks?: {
      show?: boolean
      major?: {
        count?: number
        length?: number
        width?: number
        color?: string
        placement?: 'inside' | 'outside'
      }
      minor?: {
        count?: number
        length?: number
        width?: number
        color?: string
        placement?: 'inside' | 'outside'
      }
      labels?: {
        show?: boolean
        offset?: number
        fontSize?: string
        fontFamily?: string
        fontWeight?: string | number
        color?: string
        formatter?: (value: number) => string
      }
    }
    needle?: {
      color?: string
      length?: string | number
      baseWidth?: number
      tipWidth?: number
      /**
       * When true, also render the filled value-arc alongside the needle.
       * Default false preserves needle-only behavior.
       */
      showValueArc?: boolean
      /**
       * px offset from the geometric arc center on Y. Positive values push
       * the needle base down (toward the chord midpoint of a ∩-shape
       * gauge); negative pushes up. The needle rotates around this shifted
       * point.
       */
      offsetY?: number
      animation?: {
        enabled?: boolean
        duration?: number
        easing?: string
      }
    }
    hollow?: {
      margin?: number
      size?: string
      background?: string
      image?: string
      imageWidth?: number
      imageHeight?: number
      imageOffsetX?: number
      imageOffsetY?: number
      imageClipped?: boolean
      position?: 'front' | 'back'
      /**
       * Optional stroke color around the hollow ring. Combined with
       * `strokeDasharray` this produces a dashed indicator circle around
       * the value text.
       */
      stroke?: string
      strokeWidth?: number
      strokeDasharray?: ApexDashPattern
      dropShadow?: ApexDropShadow
    }
    track?: {
      show?: boolean
      startAngle?: number
      endAngle?: number
      background?: string | string[]
      strokeWidth?: string
      opacity?: number
      margin?: number
      dropShadow?: ApexDropShadow
    }
    dataLabels?: {
      show?: boolean
      name?: {
        show?: boolean
        fontFamily?: string
        fontWeight?: string | number
        fontSize?: string
        color?: string
        offsetY?: number
        formatter?(seriesName: string): string
      }
      value?: {
        show?: boolean
        fontFamily?: string
        fontSize?: string
        fontWeight?: string | number
        color?: string
        offsetY?: number
        /**
         * `opts.highlight` is the highlight filter's part, whole and share
         * of the ring shown (undefined without a highlight). With
         * `highlightFilter.radialBar.indicator` 'lanes' it is also called
         * for the muted line under the value, with the whole and
         * `opts.lane: 'whole'`; what it returns there is that line, or,
         * when it returns the same as without the lane, "/ " before it.
         */
        formatter?(
          val: number,
          w?: ApexChartContext,
          opts?: { highlight?: ApexHighlightInfo; lane?: 'whole' },
        ): string
      }
      total?: {
        show?: boolean
        label?: string
        color?: string
        fontFamily?: string
        fontWeight?: string | number
        fontSize?: string
        /**
         * With a highlight, `w.globals.seriesTotals` reads the parts while
         * this runs (unless `highlightFilter.dataLabels.total` is 'whole'),
         * and `opts.highlight` sums the parts against the wholes. In lanes
         * it is also called for the line under it, with the wholes in
         * `seriesTotals` and `opts.lane: 'whole'` (see the value's).
         */
        formatter?(
          w: ApexChartContext,
          opts?: { highlight?: ApexHighlightInfo; lane?: 'whole' },
        ): string
      }
    }
    barLabels?: {
      enabled?: boolean
      offsetX?: number
      offsetY?: number
      useSeriesColors?: boolean
      fontFamily?: string
      fontWeight?: string | number
      fontSize?: string
      formatter?: (barName: string, opts?: ApexFormatterOpts) => string
      onClick?: (barName: string, opts?: ApexFormatterOpts) => void
    }
  }
}

type ApexColorStop = {
  offset: number
  color: string
  opacity: number
}

type ApexFill = {
  colors?: string[]
  opacity?: number | number[]
  type?: string | string[]
  gradient?: {
    shade?: string
    type?: string
    shadeIntensity?: number
    gradientToColors?: string[]
    inverseColors?: boolean
    opacityFrom?: number | number[]
    opacityTo?: number | number[]
    stops?: number[],
    colorStops?: ApexColorStop[][] | ApexColorStop[]
  }
  image?: {
    src?: string | string[]
    width?: number
    height?: number
  }
  pattern?: {
    style?: string | string[]
    width?: number
    height?: number
    strokeWidth?: number
  }
}

/**
 * Chart Legend configuration options.
 * See https://apexcharts.com/docs/options/legend/
 */
type ApexLegend = {
  show?: boolean
  showForSingleSeries?: boolean
  showForNullSeries?: boolean
  showForZeroSeries?: boolean
  floating?: boolean
  inverseOrder?: boolean
  position?: 'top' | 'right' | 'bottom' | 'left'
  horizontalAlign?: 'left' | 'center' | 'right'
  fontSize?: string
  fontFamily?: string
  fontWeight?: string | number
  width?: number
  height?: number
  offsetX?: number
  offsetY?: number
  /**
   * Returns the item's HTML. `legendName` arrives as given. If a name that can
   * write markup (a '<' opening a tag, or a quote and then an event handler,
   * style or URL attribute) changes the markup returned (a cut or recased name
   * opening a tag or closing an attribute), the formatter runs again on the
   * escaped name and that result is shown, so it can be called twice. Returned
   * unchanged, the name is shown as text.
   */
  formatter?(legendName: string, opts?: ApexLegendFormatterOpts): string
  /**
   * As `formatter`, applied on hover, with the same rule for a name that can
   * write markup.
   */
  tooltipHoverFormatter?(legendName: string, opts?: ApexLegendFormatterOpts): string
  /** Item labels, shown as text. */
  customLegendItems?: string[]
  clusterGroupedSeries?: boolean;
  clusterGroupedSeriesOrientation?: 'vertical' | 'horizontal';
  labels?: {
    colors?: string | string[]
    useSeriesColors?: boolean
  }
  markers?: {
    size?: number
    strokeWidth?: number
    fillColors?: string[]
    shape?: ApexMarkerShape
    offsetX?: number
    offsetY?: number
    customHTML?(): string
    onClick?(e: MouseEvent): void
  }
  itemMargin?: {
    horizontal?: number
    vertical?: number
  }
  onItemClick?: {
    toggleDataSeries?: boolean
  }
  onItemHover?: {
    highlightDataSeries?: boolean
  }
}

type MarkerShapeOptions = "circle" | "square" | "rect" | "line" | 'cross' | 'plus' | 'star' | 'sparkle' | 'diamond' | 'triangle'

type ApexMarkerShape = MarkerShapeOptions | MarkerShapeOptions[]

type ApexDiscretePoint = {
  seriesIndex?: number
  dataPointIndex?: number
  fillColor?: string
  strokeColor?: string
  size?: number
  shape?: ApexMarkerShape
}

type ApexMarkers = {
  size?: number | number[]
  colors?: string | string[]
  strokeColors?: string | string[]
  strokeWidth?: number | number[]
  strokeOpacity?: number | number[]
  /**
   * The marker outline's dash. As with `stroke.dashArray`, a top-level array
   * is one value per series, so a pattern shared by all series is a string.
   */
  strokeDashArray?: ApexDashPattern | Array<number | string | number[]>
  fillOpacity?: number | number[]
  discrete?: ApexDiscretePoint[]
  shape?: ApexMarkerShape
  offsetX?: number
  offsetY?: number
  showNullDataPoints?: boolean
  onClick?(e?: MouseEvent): void
  onDblClick?(e?: MouseEvent): void
  hover?: {
    size?: number
    sizeOffset?: number
  }
  /**
   * Opt-in (default 0 = off). Above this many points in a series, that series'
   * markers are drawn as one path element per marker size (a subpath per point)
   * instead of one element per point, which cuts the cost of a marker-heavy
   * render several-fold. Also covers the markers `showNullDataPoints` adds to
   * isolated points, which is what makes a null-heavy series slow even at
   * `size: 0`. Not pixel-identical: overlapping markers are rasterized as one
   * region and lose their individual outlines, so dense clusters read flatter.
   * Only applies where markers are already non-interactive and uniform, and
   * such a series has no `.apexcharts-marker` nodes.
   */
  largeDatasetThreshold?: number
}

type ApexNoData = {
  text?: string
  align?: 'left' | 'right' | 'center'
  verticalAlign?: 'top' | 'middle' | 'bottom'
  offsetX?: number
  offsetY?: number
  style?: {
    color?: string
    fontSize?: string
    fontFamily?: string
  }
}

type ApexParsing = {
  x?: string;
  y?: string | string[];
  z?: string;
}

/**
 * Chart Datalabels options
 * See https://apexcharts.com/docs/options/datalabels/
 */
type ApexDataLabels = {
  enabled?: boolean
  enabledOnSeries?: undefined | number[]
  textAnchor?: 'start' | 'middle' | 'end'
  distributed?: boolean
  /**
   * Nudge data labels apart when they land on each other, across series as
   * well as within one. On by default; set `false` to place every label
   * strictly at its own mark, overlapping or not.
   *
   * Labels separate along the value axis, so a horizontal bar's labels move
   * left/right and everything else moves up/down. A pair that cannot be
   * separated within `maxShift` is left overlapping unless `hide` is set.
   *
   * This matters most on multi-axis charts, where the two axes are scaled
   * independently and so two labels can share a pixel row no matter how far
   * apart their values are, and on dense bar/waterfall charts whose labels are
   * wider than their bars.
   *
   * Rotated labels (`plotOptions.bar.dataLabels.orientation: 'vertical'`) are
   * avoided but never moved, and radial types (pie, donut, polarArea,
   * radialBar, radar) are left to their own label placement.
   *
   * "Hide, never move": on a line or area chart a label moved up or down
   * sits beside a different value on the axis, so keep every label on its
   * mark and drop the ones that collide, shared out across the series:
   *
   * ```js
   * avoidOverlap: { maxShift: 0, hide: true, hideOrder: 'balanced' }
   * ```
   */
  avoidOverlap?:
    | boolean
    | {
        /** Clear space left between two separated labels, in px. Default 2. */
        gap?: number
        /**
         * How far a label may travel from its own mark. Defaults to roughly
         * the label's own size along the axis it is separated on. `0` means
         * never move a label: overlaps are left alone, or dropped with `hide`.
         */
        maxShift?: number
        /**
         * Drop a label that still collides once both it and its neighbour have
         * spent their budget, later-drawn first. Default `false`: an
         * unseparated overlap is left alone rather than a value removed.
         */
        hide?: boolean
        /**
         * Which label of a colliding pair `hide` drops.
         * - `'later'` (default): the later-drawn one. Two series whose labels
         *   collide at every point therefore leave the second series with
         *   none.
         * - `'balanced'`: the one whose series would have lost the smaller
         *   share of its labels, so the hiding is spread across the series
         *   (two equal series each keep about half) and none is emptied while
         *   another keeps everything. A tie, or a pair from one series, falls
         *   back to later-drawn.
         *
         * Both are deterministic: the same data hides the same labels on
         * every render and update.
         */
        hideOrder?: 'later' | 'balanced'
      }
  /**
   * Horizontal offset of the label. Pass a function to vary the offset per
   * data point, e.g. to separate labels that would otherwise overlap.
   * The function must be pure, as it may be called more than once per label.
   */
  offsetX?: number | ((opts: ApexFormatterOpts) => number)
  /**
   * Vertical offset of the label. Pass a function to vary the offset per
   * data point, e.g. to separate labels that would otherwise overlap.
   * The function must be pure, as it may be called more than once per label.
   */
  offsetY?: number | ((opts: ApexFormatterOpts) => number)
  style?: {
    fontSize?: string
    fontFamily?: string
    fontWeight?: string | number
    /**
     * One colour per series (per data point when `distributed` is set). An
     * entry may be a function, resolved per label, which is how a colour can
     * follow the theme or the value it is printing.
     */
    colors?: (string | ((opts: ApexFormatterOpts) => string))[]
  }
  background?: {
    enabled?: boolean
    foreColor?: string
    backgroundColor?: string
    borderRadius?: number
    padding?: number
    opacity?: number
    borderWidth?: number
    borderColor?: string
    dropShadow?: ApexDropShadow
  }
  dropShadow?: ApexDropShadow
  /**
   * Ride data labels to their new position on a data-change update instead of
   * snapping. On by default, so labels reflow on the same clock as the bars,
   * markers and axis ticks. Bar/column only; speed and easing follow
   * chart.animations.dynamicAnimation.
   */
  animate?: {
    enabled?: boolean
  }
  /**
   * Count the numeric value up/down from its previous value on update, like
   * countUp.js. Off by default. The formatter runs each frame so number
   * formatting is preserved. Bar/column only.
   */
  countUp?: {
    enabled?: boolean
  }
  formatter?(val: string | number | number[], opts?: ApexDataLabelsFormatterOpts): string | number | (string | number)[]
}

type ApexResponsive = {
  breakpoint?: number
  options?: ApexCharts.ApexOptions
}

type ApexTooltipY = {
  title?: {
    /**
     * `seriesName` arrives as given. If a name that can write markup (a '<'
     * opening a tag, or a quote and then an event handler, style or URL
     * attribute) changes the markup returned (a cut or recased name opening a
     * tag or closing an attribute), the formatter runs again on the escaped
     * name and that result is shown, so it can be called twice.
     */
    formatter?(seriesName: string, opts?: ApexFormatterOpts): string
  }
  /**
   * `val` is `null` wherever the series has a gap, so guard before reaching
   * for a number method: `(val) => val?.toFixed(2) ?? 'n/a'`. In a shared
   * tooltip, returning `null` or `undefined` hides that series' row.
   */
  formatter?(val: number | null, opts?: ApexFormatterOpts): string | null | undefined
}

/**
 * Chart Tooltip options
 * See https://apexcharts.com/docs/options/tooltip/
 */
type ApexTooltip = {
  /**
   * `false` turns hover handling off entirely: no tooltip, and `mouseMove` /
   * `click` report `dataPointIndex: null` on a swept line or area. To keep the
   * hover and only hide the box, use `visible: false`.
   * @default true
   */
  enabled?: boolean
  /**
   * `false` keeps everything a hover resolves and draws no tooltip box: the
   * point under the pointer is still found, `chart.events.mouseMove` and
   * `click` report its `seriesIndex` / `dataPointIndex`, the data point events
   * fire as usual, keyboard navigation still announces the focused point, and
   * crosshairs and hover markers follow their own options. The x-axis and
   * y-axis tooltips are not drawn either. For apps that show hover details in
   * their own UI. Ignored while `enabled` is `false`.
   * @default true
   */
  visible?: boolean
  enabledOnSeries?: undefined | number[]
  shared?: boolean
  /**
   * Ignored while `interactive` is enabled. On horizontal bar and timeline
   * charts the tooltip arrow pins the box to the hovered bar, so set
   * `arrow: false` there to have the box follow the pointer.
   */
  followCursor?: boolean
  intersect?: boolean
  inverseOrder?: boolean
  /**
   * Keep the tooltip visible while it is hovered, allowing users to interact
   * with links, buttons, and other controls returned by `custom`. When
   * enabled, `followCursor` is ignored so the pointer can reach that content.
   * @default false
   */
  interactive?: boolean
  arrow?: boolean
  /**
   * One tight line instead of a card: the x label sits inline before the
   * value, the marker goes, the padding and font shrink. Meant for panels a
   * normal card would cover (small multiples, sparklines, dashboard tiles).
   * A single-series chart also drops the series-name label; with several
   * series the names stay, since they are what tells the rows apart.
   * @default false
   */
  compact?: boolean
  custom?:
    | ((opts: ApexTooltipCustomOpts) => string | number | Element | { nodeName: string } | null | undefined)
    | Array<(opts: ApexTooltipCustomOpts) => string | number | Element | { nodeName: string } | null | undefined>
  fillSeriesColor?: boolean
  theme?: 'light' | 'dark'
  cssClass?: string
  hideEmptySeries?: boolean
  style?: {
    fontSize?: string
    fontFamily?: string
    background?: string
  }
  onDatasetHover?: {
    highlightDataSeries?: boolean
  }
  x?: {
    show?: boolean
    format?: string
    /**
     * A category arrives as given. If one that can write markup (a '<' opening
     * a tag, or a quote and then an event handler, style or URL attribute)
     * changes the markup returned (a cut or recased category opening a tag or
     * closing an attribute), the formatter runs again on the escaped category
     * and that result is shown, so it can be called twice.
     */
    formatter?(val: string | number, opts?: ApexFormatterOpts): string
  }
  y?: ApexTooltipY | ApexTooltipY[]
  z?: {
    title?: string
    formatter?(val: number): string
  }
  marker?: {
    show?: boolean
    fillColors?: string[]
  }
  items?: {
    display?: string
  }
  fixed?: {
    enabled?: boolean
    position?: string // topRight; topLeft; bottomRight; bottomLeft
    offsetX?: number
    offsetY?: number
  }
}

/**
 * X Axis options
 * See https://apexcharts.com/docs/options/xaxis/
 */
type ApexXAxis = {
  type?: 'category' | 'datetime' | 'numeric'
  /**
   * X-axis category labels. Pass a flat array for a single row of labels,
   * or a 2-D array (`[group, label][]`) to render grouped category axes.
   */
  categories?: Array<string | number> | Array<Array<string | number>>;
  overwriteCategories?: number[] | string[] | undefined;
  offsetX?: number;
  offsetY?: number;
  sorted?: boolean;
  labels?: {
    show?: boolean
    rotate?: number
    rotateAlways?: boolean
    /**
     * Hide category labels that would overlap, keeping the drawn ones
     * evenly spaced. On a horizontal bar chart this thins the category names
     * down the side to the rows tall enough to hold them (the top name always
     * stays); a `yaxis.labels.formatter` also turns that thinning off.
     * @default true
     */
    hideOverlappingLabels?: boolean
    showDuplicates?: boolean
    trim?: boolean
    minHeight?: number
    maxHeight?: number
    style?: {
      colors?: string | string[]
      fontSize?: string
      fontFamily?: string
      fontWeight?: string | number
      cssClass?: string
    }
    offsetX?: number
    offsetY?: number
    format?: string
    /**
     * Text for each x axis label. On a `datetime` axis a formatter turns the
     * time scale off, unless `datetimeBoundaries` is on: then the time scale
     * stays and the formatter is called once per tick with the tick's
     * timestamp as `value` and `timestamp`, and `opts.boundary`,
     * `opts.isFirst` and `opts.defaultLabel` (see
     * ApexXAxisLabelFormatterOpts). It runs before overlapping labels are
     * thinned and edge labels that do not fit are dropped, so it can be
     * called for ticks that end up hidden, and more than once per render.
     */
    formatter?(value: string | number, timestamp?: number, opts?: ApexXAxisLabelFormatterOpts): string | string[]
    datetimeUTC?: boolean
    datetimeFormatter?: {
      year?: string
      month?: string
      day?: string
      hour?: string
      minute?: string
      second?: string
    }
    /**
     * Label a datetime tick that lands on a coarser calendar boundary with
     * that unit's `datetimeFormatter`, the coarsest one it lands on: Jan 1
     * takes `year`, the 1st takes `month`, midnight takes `day` (and on
     * minute or second ticks, the top of the hour takes `hour`). The first
     * drawn tick carries the context: it uses the full date the option-off
     * axis would draw, and when the range spans months the date also gains
     * the month if the `day` format has none (`18 Jan` with `day: 'dd'`,
     * `30 Jan 06:00` on an hourly axis). A `day` format that shows only a
     * weekday (`ddd`, `dddd`) names no date, so these labels show the date
     * in its place (`18 Jan`, `31 Dec 2026 19:00`), while the plain day
     * labels keep the weekday.
     * Every other tick uses the plain formatter for the tick unit, with no
     * day or year prefix, so a 6-hour axis reads
     * `14 Dec 06:00, 12:00, 18:00, 15 Dec, 06:00`. Tick positions do not
     * change. The coarsest boundary wins, so on an hourly axis Jan 1 00:00
     * reads `2027` (the `year` format) rather than a date. A tick that
     * enters a new day, month or year without landing on its start (a
     * 2-day stride over Jan 1, a day that DST starts at 01:00) keeps the
     * date in its label, completed the same way (`12 Apr` with
     * `day: 'dd'`). A boundary label that is drawn first adds the coarser
     * periods the range spans (`31 Dec 2026` on an axis running into 2027).
     * When the axis has to drop overlapping labels, boundary labels win,
     * then the first drawn tick, then plain labels. If the first label is
     * dropped, is too wide to fit at the edge, or lies wholly left of the
     * plot (a tick before the first data point), the next drawn tick
     * carries the context instead, with the full date and the period a
     * dropped boundary label named (`31 Dec 03:00` when `31 Dec` does not
     * fit, `Feb 2027` when `2027` lies left of the plot).
     *
     * Boundary labels get the class `apexcharts-xaxis-label-boundary` and a
     * `data-boundary` attribute (`year`, `month`, `day`, `hour` or
     * `minute`) for styling; nothing changes their look by default.
     * With a `formatter`, the time scale stays and the formatter receives
     * the boundary (see `formatter`). Ignored when `format` is set.
     * @default false
     */
    datetimeBoundaries?: boolean
  }
  group?: {
    groups?: { title: string, cols: number }[],
    style?: {
      colors?: string | string[]
      fontSize?: string
      fontFamily?: string
      fontWeight?: string | number
      cssClass?: string
    }
  }
  axisBorder?: {
    show?: boolean
    color?: string
    width?: string | number
    height?: number
    offsetX?: number
    offsetY?: number
  }
  axisTicks?: {
    show?: boolean
    borderType?: 'solid' | 'dotted' | 'dashed'
    color?: string
    height?: number
    offsetX?: number
    offsetY?: number
  }
  tickPlacement?: string
  tickAmount?: number | 'dataPoints'
  stepSize?: number
  /**
   * The window's lower bound. A `datetime` axis takes a timestamp, a date
   * string or a `Date`: the same forms a point's `x` takes, parsed the same
   * way. Any other axis takes a number (a numeric string converts). A value
   * that cannot be read as a number is reported on the console and ignored,
   * leaving the axis to scale to the data.
   */
  min?: number | string | Date
  /** The window's upper bound; see `min` for the forms it accepts. */
  max?: number | string | Date
  range?: number
  floating?: boolean
  decimalsInFloat?: number
  position?: string
  title?: {
    text?: string
    offsetX?: number
    offsetY?: number
    style?: {
      color?: string
      fontFamily?: string
      fontWeight?: string | number
      fontSize?: string
      cssClass?: string
    }
  }
  crosshairs?: {
    show?: boolean
    width?: number | string
    position?: string
    opacity?: number
    stroke?: {
      color?: string
      width?: number
      dashArray?: ApexDashPattern
    }
    fill?: {
      type?: string
      color?: string
      gradient?: {
        colorFrom?: string
        colorTo?: string
        stops?: number[]
        opacityFrom?: number
        opacityTo?: number
      }
    }
    dropShadow?: ApexDropShadow
  }
  tooltip?: {
    enabled?: boolean
    offsetY?: number
    /**
     * A category arrives as given. If one that can write markup (a '<' opening
     * a tag, or a quote and then an event handler, style or URL attribute)
     * changes the markup returned (a cut or recased category opening a tag or
     * closing an attribute), the formatter runs again on the escaped category
     * and that result is shown, so it can be called twice.
     */
    formatter?(value: string | number, opts?: ApexFormatterOpts): string
    style?: {
      fontSize?: string
      fontFamily?: string
    }
  }
}

/**
 * Y Axis options
 * See https://apexcharts.com/docs/options/yaxis/
 */

type ApexYAxis = {
  show?: boolean
  showAlways?: boolean
  showForNullSeries?: boolean
  seriesName?: string | string[]
  opposite?: boolean
  reversed?: boolean
  logarithmic?: boolean,
  logBase?: number,
  tickAmount?: number
  stepSize?: number
  forceNiceScale?: boolean
  alignZero?: boolean
  /**
   * The axis floor. A numeric string converts; a function is called with the
   * extent computed from the data. A value that cannot be read as a number is
   * reported on the console and ignored, leaving the axis automatic.
   */
  min?: number | string | ((min: number) => number)
  /** The axis ceiling; see `min` for the forms it accepts. */
  max?: number | string | ((max: number) => number)
  floating?: boolean
  decimalsInFloat?: number
  labels?: {
    show?: boolean
    showDuplicates?: boolean
    minWidth?: number
    maxWidth?: number
    offsetX?: number
    offsetY?: number
    rotate?: number
    align?: 'left' | 'center' | 'right'
    padding?: number
    style?: {
      colors?: string | string[]
      fontSize?: string
      fontWeight?: string | number
      fontFamily?: string
      cssClass?: string
    }
    formatter?(val: number, opts?: ApexFormatterOpts): string | string[]
  }
  axisBorder?: {
    show?: boolean
    color?: string
    width?: number
    offsetX?: number
    offsetY?: number
  }
  axisTicks?: {
    show?: boolean
    color?: string
    width?: number
    offsetX?: number
    offsetY?: number
  }
  title?: {
    text?: string
    rotate?: number
    offsetX?: number
    offsetY?: number
    style?: {
      color?: string
      fontSize?: string
      fontWeight?: string | number
      fontFamily?: string
      cssClass?: string
    }
  }
  crosshairs?: {
    show?: boolean
    position?: string
    stroke?: {
      color?: string
      width?: number
      dashArray?: ApexDashPattern
    }
  }
  tooltip?: {
    enabled?: boolean
    offsetX?: number
  }
}

type ApexForecastDataPoints = {
  count?: number
  fillOpacity?: number
  strokeWidth?: undefined | number
  /** A number, a dash list string ('8 3 2 3') or an array of lengths. */
  dashArray?: ApexDashPattern
}

/**
 * Highlight filter options. The parts themselves travel with the data.
 */
type ApexHighlightFilter = {
  /** false keeps the parts in the data but draws the chart as usual. */
  enabled?: boolean
  /** Opacity of the faded whole. */
  fadeOpacity?: number
  /** The thin outline that keeps a faded whole readable; width 0 for none. */
  outline?: { width?: number; opacity?: number }
  /**
   * How a first pick draws its parts: 'whole' starts each part as its whole
   * and drains (or grows) to the part, 'baseline' rises from the baseline.
   */
  enter?: 'whole' | 'baseline'
  /**
   * A part outside the value axis: 'extend' stretches the axis to it,
   * 'clamp' leaves the axis as the wholes set it.
   */
  axis?: 'extend' | 'clamp'
  /**
   * Pie, donut, polarArea, radialBar and gauge: one part per slice (or
   * ring), parallel to the slices (null where a slice has none). A
   * `highlight` on a slice's own point (`{ x, y, highlight }`) wins.
   * Ignored, with a warning, while its length differs from the slice count.
   * A row of one value (`[[40], [null]]`) reads as that value; a row of
   * several is ignored, with a warning.
   */
  data?: (number | null)[] | [number | null][] | null
  /**
   * Data labels state the part ('part') or the whole ('whole'). `total` is
   * the stacked total (the sum of the parts at the part stack's edge, or
   * the whole stack's total) and the donut's centre total.
   */
  dataLabels?: { value?: 'part' | 'whole'; total?: 'part' | 'whole' }
  /**
   * Each tooltip row reads "part / whole" (the part bold, the whole muted),
   * with a marker drawn half solid, half faded. `share` appends the part's
   * share of the whole ("50 / 66 · 76%"). `formatter` returns the row's whole
   * value text instead, as plain text or HTML. For a tooltip of your own, read
   * the part in `tooltip.custom` with
   * `opts.ctx.highlightFilter.valueAt(opts.seriesIndex, opts.dataPointIndex)`.
   */
  tooltip?: {
    show?: boolean
    share?: boolean
    /**
     * On a ring split in lanes, `opts.lane` says which lane is hovered:
     * 'part' (the inner lane, whose default row reads "part / whole") or
     * 'whole' (the outer lane, whose default row reads "whole (part p)";
     * the word comes from the locale's `highlightFilter.part`, 'part' when
     * the locale has none).
     */
    formatter?(
      part: number | null,
      whole: number | null,
      opts: {
        seriesIndex: number
        dataPointIndex: number
        w: any
        lane?: 'part' | 'whole'
      },
    ): string
  }
  /**
   * Line, spline and step line: the whole is drawn dashed (this dash, in
   * px) at full strength instead of faded, with the part solid over it.
   */
  line?: { dashArray?: ApexDashPattern }
  /**
   * A combo series that carries no parts: a trend line over columns, bars
   * or an area, or those series under a line that has parts, stacked or
   * not. 'plain' (default) draws it as it is drawn with no pick. 'fade'
   * gives it the highlighted look of a whole.
   */
  others?: 'plain' | 'fade'
  /**
   * Pie and donut: how a part's share sets its radius, from the centre or
   * the hole. 'radius' is linear in the radius; 'area' makes the part's area
   * its share of the slice's. polarArea always follows its own value scale.
   */
  pie?: { encoding?: 'radius' | 'area' }
  /**
   * radialBar and gauge: 'arc' (the default) draws the part as a solid arc
   * in front of its whole on the same track, from the same start, the
   * whole faded; where the part runs past its whole, a short tick
   * (`apexcharts-highlight-edge`) marks where the whole ends. 'lanes'
   * (opt-in, made for a part that can exceed its whole, such as an average)
   * splits each ring's band in two lanes with a small gap, each on a track
   * of its own and on the dial's own angles: the outer lane is the whole,
   * light (`lanes.opacity`, 0.45 of its own strength), the inner lane the
   * part, solid. Each lane is its own hover target (see
   * `tooltip.formatter`'s `opts.lane`), and the centre adds a smaller muted
   * line under the value, which states the part: the whole, "/ 78" through
   * the value formatter (the total's with several rings), which is told
   * `opts.lane: 'whole'` and may write that line itself. 'needle' points a
   * second needle at the part (on any gauge shape, the first ring only)
   * and leaves the ring as it is. Unset, every radialBar and gauge, single
   * or several rings, gets the arc, except a gauge that draws its own
   * needle (`plotOptions.radialBar.shape: 'needle'`), which gets the needle
   * and fades its own needle while a pick is active; rings after the first
   * always show arcs. A needle gauge without
   * `plotOptions.radialBar.needle.showValueArc` has no arc to split, so its
   * first ring shows the part with the needle even when `indicator` is set
   * to 'arc' or 'lanes' (a console warning says so once). A part past
   * `max` is pinned to the end and carries `apexcharts-highlight-overflow`
   * (in lanes, so does a part past its whole, which gets no tick). The
   * needle's keys each fall back to `plotOptions.radialBar.needle` (a length
   * or both widths the page set to 0 fall back to the needle's defaults
   * instead); its colour to the series'. While a pick
   * is active the tooltip is on (one "part / whole" row per ring) unless
   * the page set `tooltip.enabled` itself.
   */
  radialBar?: {
    indicator?: 'needle' | 'arc' | 'lanes'
    /** The whole lane's strength, against its own (default 0.45). */
    lanes?: { opacity?: number }
    needle?: {
      color?: string
      length?: string | number
      baseWidth?: number
      tipWidth?: number
      offsetY?: number
    }
  }
}

/**
 * What a formatter is told about a highlight part. `share` is part / whole,
 * never clamped; `overflow` is true past the whole and 'sign' when the part
 * and its whole disagree in sign.
 */
type ApexHighlightInfo = {
  value: number | null
  total: number | null
  share: number | null
  overflow: boolean | 'sign'
}

type ApexHighlightParts =
  | (number | null)[][]
  | (number | null)[]
  | ((ctx: {
      seriesIndex: number
      dataPointIndex: number
      seriesName: string
      x: any
      value: number | null
      /** The data point as you passed it, not a copy: read it, never change it. */
      datum: any
      w: any
    }) => number | null)

/**
 * Plot X and Y grid options
 * See https://apexcharts.com/docs/options/grid/
 */
type ApexGrid = {
  show?: boolean
  borderColor?: string
  /** A number, a dash list string ('8 3 2 3') or an array of lengths. */
  strokeDashArray?: ApexDashPattern
  position?: 'front' | 'back'
  xaxis?: {
    lines?: {
      show?: boolean
      offsetX?: number
      offsetY?: number
    }
  }
  yaxis?: {
    lines?: {
      show?: boolean
      offsetX?: number
      offsetY?: number
    }
  }
  row?: {
    colors?: string[]
    opacity?: number
  }
  column?: {
    colors?: string[]
    opacity?: number
  }
  /**
   * Extra space around the plot, in px, added to what the chart reserves
   * itself; negative values take reserved space back.
   *
   * Above the plot, an axis chart keeps a 20 px band even with no title or
   * subtitle: 10 px, plus 5 px for each of them that is unset (a set one
   * adds its `margin` instead, 5 px by default). On column, line and area
   * charts it holds
   * the top y label's overhang and any marker or data label above the top
   * value, so `top: -12` is about as far as is safe there. On horizontal bar
   * charts it is empty when there is no title, and `top: -20` removes it.
   */
  padding?: {
    top?: number
    right?: number
    bottom?: number
    left?: number
  }
}

type ApexTheme = {
  /** '' (the default) inherits / auto-resolves; 'light' | 'dark' force a mode. */
  mode?: 'light' | 'dark' | ''
  /**
   * A built-in palette, 'palette1' to 'palette10'. Once set (here, in
   * window.Apex or through updateOptions) it is kept whatever the mode. Left
   * unset, the palette follows the mode: 'palette4' in dark mode, 'palette1'
   * otherwise, switching with it when the mode changes.
   */
  palette?: string
  /**
   * Facet (#13): read `--apx-*` CSS design tokens from the cascade
   * (`--apx-accent`, `--apx-fore`, `--apx-grid`, `--apx-surface`,
   * `--apx-series-1..N`, `--apx-font-family`, `--apx-radius-factor`). They top
   * the resolution chain, below explicit config.
   * true (default) reads any present (absence is a no-op); false disables
   * them and the design-system layer (`designSystem`).
   * Tokens are re-read on each render; use `chart.refreshTokens()` after a
   * runtime CSS change that does not itself trigger a render. A font that
   * came from a token and is still loading is read again once it has loaded.
   */
  tokens?: boolean
  /**
   * Follow a design system's stylesheet on the page. Has an effect only while
   * the Ignite UI add-on is loaded (`import 'apexcharts/features/ignite-ui'`,
   * or `dist/features/ignite-ui.js` after apexcharts.js); without it the
   * `--ig-*` tokens are ignored and this option does nothing. With the add-on
   * and an Ignite UI theme on the page, its `--ig-*` tokens supply the series
   * colours, the text, grid and overlay colours, the font, and an unset
   * `mode` (from `--ig-theme-variant`). It ranks below everything else:
   * explicit options, the chart's own CSS variables, `--apx-*` tokens, a
   * named theme and an explicit `palette` all win. `colorBlindMode` and
   * `monochrome` keep their own colours. Default true; false turns this layer
   * off for this chart and keeps the `--apx-*` tokens.
   */
  designSystem?: boolean
  /**
   * Facet (#13): 'os' follows the operating system's `prefers-color-scheme`
   * (light/dark) and `prefers-contrast` reactively, with no JS. SSR-safe.
   */
  follow?: 'os' | false
  /** Facet (#13): a theme registered via `ApexCharts.registerTheme(name, def)`. */
  name?: string
  monochrome?: {
    enabled?: boolean
    color?: string
    shadeTo?: 'light' | 'dark'
    shadeIntensity?: number
  }
  accessibility?: {
    colorBlindMode?: 'deuteranopia' | 'protanopia' | 'tritanopia' | 'highContrast' | ''
  }
}

/** Facet (#13): a named theme definition for `ApexCharts.registerTheme`. */
interface ApexThemeDef {
  mode?: 'light' | 'dark'
  /** Series palette (overrides the built-in palette). */
  palette?: string[]
  /**
   * Design-token values applied as chrome + palette seed. `font` sets
   * `chart.fontFamily` unless the page passed one.
   */
  tokens?: {
    accent?: string
    fore?: string
    grid?: string
    surface?: string
    series?: string[]
    font?: string
  }
  monochrome?: ApexTheme['monochrome']
  accessibility?: ApexTheme['accessibility']
}

/** A `reduce` spec: 'count' (default), a field aggregation, or a custom fn. */
/** One mark handed to a unit-chart layout provider. */
interface ApexUnitObject {
  /**
   * Stable identity. The datum's own `id`/`name` when the per-unit object form
   * supplies one, so a provider can address a specific unit ("Texas",
   * "employee 41") rather than a positional slot; otherwise
   * `"<seriesIndex>:<dataPointIndex>"`. A repeated one is suffixed by its
   * order of appearance (`"Alex#2"`).
   */
  id: string
  /** Global draw order across every category. */
  index: number
  /** Category this mark belongs to. */
  seriesIndex: number
  /** Index within its category. */
  dataPointIndex: number
  /** Category label. */
  label: string
  /** The datum's value, when the per-unit object form supplies one. */
  value?: number
  /** The raw per-unit datum, when supplied. */
  datum?: any
  /** The radius the engine would use, so a size-aware provider need not redo it. */
  r: number
}

/** A position returned by a unit-chart layout provider, in plot pixels. */
interface ApexUnitPosition {
  /** Must match an `ApexUnitObject.id`; unknown ids are ignored. */
  id: string
  x: number
  y: number
  /** Overrides the engine's radius for this mark. */
  r?: number
}

/**
 * A unit-chart layout: objects in, positions out.
 *
 * `rect` is the plot area, in the same pixel space as the returned
 * coordinates. Omitting a mark's id removes it, and it animates out through the
 * normal exit path.
 */
/**
 * One glyph a unit can be drawn as. Fill-only: the chart positions a mark with
 * a uniform `scale()` fitted to the radius the layout chose, so any stroke
 * width would scale with it.
 */
interface ApexUnitMarkDef {
  name?: string
  /** Outline path data, in `viewBox` units. */
  path: string
  /**
   * `[minX, minY, width, height]`, or the string form an SVG's own `viewBox`
   * attribute uses (`'0 0 24 24'`, space or comma separated), so an icon's
   * attribute can be pasted as it is. Defaults to `[0, 0, 100, 100]`, the
   * catalog's convention. A viewBox that is not 4 numbers with a positive
   * width and height warns once and draws `pictogram.fallback` instead.
   */
  viewBox?: [number, number, number, number] | string
  fillRule?: 'nonzero' | 'evenodd'
}

/** A registered mark name, raw path data, or the mark itself. */
type ApexUnitMarkRef = string | ApexUnitMarkDef

type ApexUnitLayout = (
  objects: ApexUnitObject[],
  rect: { x: number; y: number; width: number; height: number },
) => ApexUnitPosition[]

/** One datum of a `rowSeries()` cluster: a single row a mark stood for. */
interface ApexUnitRowDatum {
  /** Stable across relayouts, so `transition: 'identity'` can follow one row. */
  id: string
  /** The cluster's label, repeated per row. */
  x: string
  /** The observation itself, so bubble sizing and colour scales can read it. */
  y: number
  /** The colour of the mark this row came out of. */
  fillColor?: string
}

/** One cluster of `rowSeries()`: the rows behind exactly one mark. */
interface ApexUnitRowSeries {
  name: string
  data: ApexUnitRowDatum[]
}

/**
 * A row source: given a chart's state, the rows each of its marks stands for.
 *
 * Returns one cluster per mark in draw order (ascending series index, then
 * ascending category), including marks with no rows, or null when the chart
 * cannot answer.
 */
type ApexRowSource = (w: any, opts?: { maxRows?: number }) => ApexUnitRowSeries[] | null

type ApexCrossfilterReduce =
  | 'count'
  | { sum?: string; avg?: string; min?: string; max?: string }
  | ((rows: any[]) => number)

/** One chart's aggregation returned by `aggregateFor`. */
interface ApexCrossfilterAggregation {
  type: 'category' | 'range' | 'matrix'
  /** Category/range: bucket labels in stable order (category keys, or bin-start numbers). */
  labels?: any[]
  /** Category/range: reduced value per bucket. */
  values?: number[]
  /** Category/range: category key, or `[lo, hi]` bin range, per bucket. */
  keys?: any[]
  /** Range dimensions only: bin edges (length labels.length + 1). */
  edges?: number[]
  /** Matrix (2D) only: x-axis keys (columns). */
  xLabels?: any[]
  /** Matrix (2D) only: y-axis keys (rows / series). */
  yLabels?: any[]
  /** Matrix (2D) only: reduced value per cell, `matrix[yIndex][xIndex]`. */
  matrix?: number[][]
}

/**
 * Linked Views (#4) Phase 2: the crossfilter coordinator returned by
 * `ApexCharts.crossfilter(...)`. Holds one shared record set and per-chart
 * dimensions; selecting in one chart re-aggregates the others over the
 * filtered subset (a chart never filters itself).
 */
interface ApexCrossfilter {
  id: string
  records: any[]
  /** Swap the dataset and recompute every dimension's domain. */
  setRecords(records: any[]): this
  /** Register (or replace) a chart's dimension + reduction. */
  registerDimension(
    chartId: string,
    spec: {
      dimension: (row: any) => any
      reduce?: ApexCrossfilterReduce
      type?: 'category' | 'range'
      bins?: { width?: number; count?: number; thresholds?: number[] }
      order?: 'first-seen' | 'asc' | 'desc' | ((a: any, b: any) => number)
      filter?: any
    },
  ): this
  removeDimension(chartId: string): this
  /** Whether a chart's dimension is registered. */
  hasDimension(chartId: string): boolean
  /** Replace a chart's filter (keys for category, `[min,max]` for range, null clears). */
  filter(chartId: string, filter: any[] | Set<any> | [number, number] | null): this
  /** Toggle one categorical key (multi-select, OR). */
  toggleKey(chartId: string, key: any): this
  /** Clear one chart's filter. */
  clear(chartId: string): this
  /** Clear all filters. */
  reset(): this
  /** The current filter for a chart (Set/range copy, or null). */
  filterOf(chartId: string): any
  /** Rows passing all OTHER charts' filters (all filters when null/omitted). */
  filteredRecords(exceptChartId?: string | null): any[]
  /** Rows passing every active filter. */
  filteredRows(): any[]
  /** The crossfilter aggregation for one chart. */
  aggregateFor(chartId: string): ApexCrossfilterAggregation
  /** Aggregate every registered chart, keyed by chartId. */
  aggregateAll(): Record<string, ApexCrossfilterAggregation>
  /** Active filters + filtered/total record counts. */
  state(): { filters: Record<string, any[] | [number, number]>; filteredCount: number; total: number }
  /**
   * Bind an HTML table of the filtered rows to `el`; re-renders on every filter
   * change. `columns` may be field-name strings or `{field, label, format}`;
   * omit to derive from the record keys. Returns a refresh()/destroy() handle.
   */
  dataTable(
    el: HTMLElement,
    opts?: {
      columns?: Array<string | { field: string; label?: string; format?: (v: any, row: any) => any }>
      page?: number
      pageSize?: number
    },
  ): { refresh(): void; destroy(): void }
  /** Subscribe to 'change' | 'records'; returns an unsubscribe fn. */
  on(
    event: 'change' | 'records',
    cb: (state: { filters: Record<string, any>; filteredCount: number; total: number }) => void,
  ): () => void
  off(event: string, cb: Function): this
  /** Remove this coordinator from the registry and drop all state. */
  destroy(): void
}

export = ApexCharts;
export as namespace ApexCharts;
