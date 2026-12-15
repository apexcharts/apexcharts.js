/**
 * Type regression tests for types/apexcharts.d.ts
 *
 * This file exercises common consumer usage patterns with the public ApexCharts types.
 * It must compile with `tsc --noEmit` at 0 errors.
 *
 * Run: npx tsc --noEmit -p tsconfig.types-test.json
 */

import type ApexCharts from '../../types/apexcharts'
declare const ApexChartsClass: typeof ApexCharts

// ---------------------------------------------------------------------------
// 1.  Basic construction
// ---------------------------------------------------------------------------

declare const el: HTMLElement

const chart = new ApexChartsClass(el, {})
const chart2: ApexCharts = new ApexChartsClass(el, { chart: { type: 'line' } })
void chart2

// ---------------------------------------------------------------------------
// 2.  chart.events — consumers vary widely in how they write handlers
// ---------------------------------------------------------------------------

const opts1: ApexCharts.ApexOptions = {
  chart: {
    events: {
      // Most common: all-any, no annotations
      click: (e, chart, options) => { void e; void chart; void options },

      // Explicit MouseEvent annotation (should still work)
      mouseMove: (e: MouseEvent) => { void e.clientX },

      // No args used at all
      mounted: () => {},

      // chartInstance used
      updated: (chart) => { void chart.paper() },

      // beforeZoom — may return boolean or nothing
      beforeZoom: (chart, opts) => {
        void opts?.xaxis.min
        return opts ? opts.xaxis.min > 0 : true
      },

      // beforeZoom returning nothing (void ⊆ boolean | void)
      beforeResetZoom: () => {},

      // selection — xaxis/yaxis bounds
      selection: (chart, opts) => { void opts?.xaxis?.min },

      // zoomed — yaxis is an array
      zoomed: (chart, opts) => { void opts?.xaxis.min; void opts?.yaxis?.[0] },

      // keyboard events already typed
      keyDown: (e: KeyboardEvent) => { void e.key },

      // options.seriesIndex and arbitrary property (index sig)
      dataPointSelection: (e, chart, opts) => {
        void opts?.seriesIndex
        void opts?.dataPointIndex
        void opts?.w
        void opts?.somethingArbitrary   // allowed via [key: string]: any
      },
    },
  },
}
void opts1

// ---------------------------------------------------------------------------
// 3.  redrawOnWindowResize — boolean or function variants
// ---------------------------------------------------------------------------

const r1: ApexCharts.ApexOptions = { chart: { redrawOnWindowResize: true } }
const r2: ApexCharts.ApexOptions = { chart: { redrawOnWindowResize: () => true } }
const r3: ApexCharts.ApexOptions = { chart: { redrawOnWindowResize: () => false } }
// Consumer who had an extra event param — must still compile
const r4: ApexCharts.ApexOptions = { chart: { redrawOnWindowResize: (e) => !!e } }
void r1; void r2; void r3; void r4

// ---------------------------------------------------------------------------
// 4.  Formatters — opts may be accessed by seriesIndex, dataPointIndex, w, or ignored
// ---------------------------------------------------------------------------

const f1: ApexCharts.ApexOptions = {
  dataLabels: {
    formatter: (val) => String(val),
  },
}
const f2: ApexCharts.ApexOptions = {
  dataLabels: {
    formatter: (val, opts) => {
      const si: number = opts?.seriesIndex ?? 0
      const di: number = opts?.dataPointIndex ?? 0
      void opts?.w
      void opts?.arbitrary        // index sig
      return `${String(val)}-${si}-${di}`
    },
  },
}
const f3: ApexCharts.ApexOptions = {
  legend: {
    formatter: (legendName, opts) => {
      const si: number = opts?.seriesIndex ?? 0
      void opts?.w
      return `${legendName} (${si})`
    },
  },
}
const f4: ApexCharts.ApexOptions = {
  tooltip: {
    y: {
      formatter: (val, opts) => {
        void opts?.seriesIndex
        void opts?.w
        return String(val)
      },
    },
  },
}
const f5: ApexCharts.ApexOptions = {
  xaxis: {
    labels: {
      formatter: (value, timestamp, opts) => {
        void timestamp
        void opts?.seriesIndex
        return String(value)   // string | string[] — String() returns string, which satisfies it
      },
    },
  },
}
void f1; void f2; void f3; void f4; void f5

// ---------------------------------------------------------------------------
// 5.  Annotation callbacks — (annotation, e) order
// ---------------------------------------------------------------------------

const a1: ApexCharts.ApexOptions = {
  annotations: {
    xaxis: [{
      label: {
        mouseEnter: (annotation, e) => { void annotation; void e.type },
        mouseLeave: (annotation, e) => { void annotation; void e },
        click: (annotation, e) => { void annotation; void e.clientX },
      },
    }],
    points: [{
      mouseEnter: (annotation, e) => { void annotation; void e },
      click: (annotation, e) => { void annotation; void e.button },
    }],
  },
}
void a1

// ---------------------------------------------------------------------------
// 6.  markers onClick
// ---------------------------------------------------------------------------

const m1: ApexCharts.ApexOptions = {
  markers: {
    onClick: (e) => { void e?.clientX },
    onDblClick: (e) => { void e },
  },
}
void m1

// ---------------------------------------------------------------------------
// 7.  toolbar customIcons
// ---------------------------------------------------------------------------

const t1: ApexCharts.ApexOptions = {
  chart: {
    toolbar: {
      tools: {
        customIcons: [{
          icon: '<svg/>',
          title: 'My tool',
          click: (chart, options, e) => {
            void chart.paper()
            void options?.seriesIndex
            void e?.clientX
          },
        }],
      },
    },
  },
}
void t1

// ---------------------------------------------------------------------------
// 8.  addEventListener / removeEventListener
// ---------------------------------------------------------------------------

chart.addEventListener('click', (e, chartArg, opts) => { void e; void chartArg; void opts })
chart.removeEventListener('click', () => {})
chart.addEventListener('mounted', function() {})

// ---------------------------------------------------------------------------
// 9.  Method return types
// ---------------------------------------------------------------------------

const _render: Promise<ApexCharts>         = chart.render()
const _update: Promise<ApexCharts>         = chart.updateOptions({})
const _dataURI: Promise<{ imgURI: string } | { blob: Blob }> = chart.dataURI()
const _svgUrl: Promise<string>             = chart.exports.svgUrl()
const _toggleSeries: boolean               = chart.toggleSeries('Sales')
const _state: ApexCharts.ChartState        = chart.getState()
const _synced: ApexCharts[]                = chart.getSyncedCharts()
void _render; void _update; void _dataURI; void _svgUrl; void _toggleSeries; void _state; void _synced

// ---------------------------------------------------------------------------
// 10. Sub-type exports — all must be accessible as ApexCharts.* without cast
//     Regression for: https://github.com/apexcharts/apexcharts.js/issues/XXXX
//     "impossible to assign a label to yaxis because type is not exported"
// ---------------------------------------------------------------------------

// The canonical reported pattern must compile without any cast:
const chartOptions: ApexCharts.ApexOptions = {}
const yaxis: ApexCharts.ApexYAxis = { labels: { formatter: (val) => String(val) } }
chartOptions.yaxis = yaxis
// single-yaxis property access with no cast
;(chartOptions.yaxis as ApexCharts.ApexYAxis).labels!.formatter = (val) => String(val)

// All other commonly-needed sub-types must be accessible too:
const _ann: ApexCharts.ApexAnnotations = {}
const _chart: ApexCharts.ApexChart = { type: 'line' }
const _dl: ApexCharts.ApexDataLabels = { enabled: true }
const _fill: ApexCharts.ApexFill = { type: 'solid' }
const _grid: ApexCharts.ApexGrid = {}
const _legend: ApexCharts.ApexLegend = { show: true }
const _markers: ApexCharts.ApexMarkers = {}
const _po: ApexCharts.ApexPlotOptions = {}
const _stroke: ApexCharts.ApexStroke = { curve: 'smooth' }
const _theme: ApexCharts.ApexTheme = { mode: 'dark' }
const _title: ApexCharts.ApexTitleSubtitle = { text: 'hello' }
const _tooltip: ApexCharts.ApexTooltip = { enabled: true, interactive: true }
const _xaxis: ApexCharts.ApexXAxis = { type: 'datetime' }
const _series: ApexCharts.ApexAxisChartSeries = [{ name: 'a', data: [1, 2, 3] }]
void _ann; void _chart; void _dl; void _fill; void _grid; void _legend
void _markers; void _po; void _stroke; void _theme; void _title; void _tooltip
void _xaxis; void _series

// ---------------------------------------------------------------------------
// 11. v6 surface additions must type-check (audit regressions)
// ---------------------------------------------------------------------------

// theme.mode auto/inherit
const _themeAuto: ApexCharts.ApexTheme = { mode: '' }
void _themeAuto

// the design-system switch (plan 36) and a named theme's font token
const _themeDs: ApexCharts.ApexTheme = { designSystem: false, tokens: true }
const _themeDef: Parameters<typeof ApexCharts.registerTheme>[1] = {
  tokens: { font: 'Inter, sans-serif' },
}
void _themeDs; void _themeDef

// xaxis.axisBorder.width
const _xb: ApexCharts.ApexXAxis = { axisBorder: { width: '100%' } }
void _xb

// point annotation customSVG + text annotation appendTo
const _pointSvg: ApexCharts.ApexAnnotations = {
  points: [{ x: 1, y: 2, customSVG: { SVG: '<circle r="3" />', offsetX: 0 } }],
  texts: [{ x: 1, y: 2, text: 'hi', appendTo: '.apexcharts-annotations' }],
}
void _pointSvg

// histogram: raw observations in, bins chosen by rule or count
const _histRule: ApexCharts.ApexOptions = {
  chart: { type: 'histogram' },
  series: [{ name: 'Latency', data: [12, 18, 25, 33, 41] }],
  plotOptions: { histogram: { bins: 'fd', normalize: 'density' } },
}
const _histFixed: ApexCharts.ApexOptions = {
  chart: { type: 'histogram' },
  plotOptions: {
    histogram: { bins: 20, binWidth: 5, range: [0, 100], cumulative: true },
  },
}
void _histRule; void _histFixed

// features/stats: boxPlot and violin from raw observations
const _boxRaw: ApexCharts.ApexOptions = {
  chart: { type: 'boxPlot' },
  series: [{ name: 'Load', data: [{ x: 'Phone', points: [1.2, 1.9, 3.4] }] }],
  plotOptions: { boxPlot: { whiskers: 'tukey', points: { show: true } } },
}
const _violinRaw: ApexCharts.ApexOptions = {
  chart: { type: 'violin' },
  plotOptions: { violin: { kde: { bandwidth: 0.5, resolution: 128 } } },
}
void _boxRaw; void _violinRaw

// raincloud: raw observations in; violin generalizations carry the layout
const _raincloud: ApexCharts.ApexOptions = {
  chart: { type: 'raincloud' },
  series: [{ name: 'Gain', data: [{ x: 'DD', points: [92, 101, 87] }] }],
  plotOptions: {
    violin: {
      side: 'right',
      box: { show: true, whiskers: 'tukey', width: '15%', capWidth: 0.5 },
      points: { position: 'left', laneWidth: '40%' },
    },
  },
}
void _raincloud

// datetime axis: a Date, a timestamp and a date string are all valid x values
const _dateX: ApexCharts.ApexOptions = {
  chart: { type: 'line' },
  xaxis: { type: 'datetime' },
  series: [
    { name: 'Date', data: [{ x: new Date(1748924002500), y: 1 }] },
    { name: 'Timestamp', data: [{ x: 1748924002500, y: 2 }] },
    { name: 'String', data: [{ x: '2025-06-03T04:13:22.500Z', y: 3 }] },
  ],
}
void _dateX

// SSR statics from the apexcharts/ssr entry
async function _ssrUse() {
  const html = await ApexChartsClass.renderToHTML({ chart: { type: 'bar' } }, { width: 500 })
  const svg = await ApexChartsClass.renderToString({ chart: { type: 'bar' } })
  const hydrated: ApexCharts = ApexChartsClass.hydrate(el)
  const all: ApexCharts[] = ApexChartsClass.hydrateAll('.chart')
  const done: boolean = ApexChartsClass.isHydrated(el)
  void html; void svg; void hydrated; void all; void done
}
void _ssrUse

// ---------------------------------------------------------------------------
// Weave: the plugin API a third-party plugin is written against
// ---------------------------------------------------------------------------
//
// Every member here is implemented in src/modules/weave/PluginAPI.js. Four of
// them (info, markDerived, reserve, pointer) shipped undeclared, so a plugin
// written in TypeScript could not call them: markDerived in particular is what
// puts the plugin's name on its own series in `drawn()`, so a plugin could
// declare an overlay and not its series. This exercises them rather than only
// parsing them, which is what would have caught the gap.

ApexChartsClass.registerPlugin({
  name: 'demo',
  apiVersion: 6,
  setup(api) {
    // Chart shape (v2), title since v6.
    const kind: string = api.info.type
    const axis: boolean = api.info.axisChart
    const bars: boolean = api.info.horizontalBars
    const onSeries: number[] | null = api.info.dataLabels.enabledOnSeries
    // The caller's dash as set: a pattern, or per series (#5383).
    const dash: ApexCharts.ApexDashPattern | Array<number | string | number[]> =
      api.info.stroke.dashArray
    const title: string = api.info.title
    void kind; void axis; void bars; void onSeries; void dash; void title

    // Derived series (v2). Chainable, and idempotent with an empty array.
    api.markDerived(['Revenue (trend)']).markDerived([])

    // Reserved space (v3): a box, all-zeros, or null to give it back.
    api.reserve({ right: 260 })
    api.reserve(null)
    api.reserve()

    // The pointer (v4), with modifiers (v6). Returns an unsubscribe.
    const off: () => void = api.pointer((e) => {
      const at: number = e.dataPointIndex
      const label: string | undefined = e.category
      const shift: boolean = e.modifiers.shift
      if (e.type === 'select') void e.selected
      void at; void label; void shift
    })
    off()

    // Capability probing (v6), for a plugin that runs on older hosts too.
    if (api.can('drawn')) {
      api.declare({ id: 'trend', label: 'Trend', visible: true })
      for (const item of api.drawn()) {
        const owner: string = item.owner
        const kindOf: 'series' | 'annotation' | 'overlay' = item.kind
        void owner; void kindOf
      }
    }
  },
})

// The dial of a radialBar or gauge (#5380): a plugin draws on it from the
// published geometry, and page code reads the same object off the chart.
ApexChartsClass.registerPlugin({
  name: 'rim-dot',
  apiVersion: 7,
  setup(api) {
    if (!api.can('radial-scales')) return
    api.on('draw', ({ radialScales }) => {
      const rs = api.radialScales ?? radialScales
      if (!rs) return
      const ring = rs.rings[0]
      const p: { x: number; y: number } = rs.point(80, ring.radius + ring.thickness / 2)
      const deg: number = rs.angle(80) - rs.startAngle
      const band: number | undefined = rs.bands?.thickness
      const pivot: number | undefined = rs.needle?.cy
      api.layer().circle({ cx: p.x, cy: p.y, r: 4 })
      void deg; void band; void pivot; void rs.hollow.radius
    })
  },
})
const dial: ApexCharts.ApexRadialScales | null = chart.getRadialScales()
void dial?.point(50).x

// Gauge band gap units (#5374) and rim targets (#5381, #1280).
const gaugeTargets: ApexCharts.ApexOptions = {
  chart: { type: 'gauge' },
  series: [62],
  plotOptions: {
    radialBar: {
      bands: [{ from: 0, to: 50, color: '#d33' }, { from: 50, to: 100, color: '#2a6' }],
      bandsStyle: { gap: '1%' },
      targets: [
        { value: 80, label: { text: 'Target', style: { fontSize: '11px' } } },
        { value: 'series', shape: 'triangle', position: 'outside', length: 10, width: 12 },
        { value: 40, seriesIndex: 0, shape: 'circle', length: '60%', color: '#c00', strokeColor: '#fff', strokeWidth: 1, id: 'floor', cssClass: 'floor' },
      ],
    },
  },
}
const pxGap: ApexCharts.ApexPlotOptions = { radialBar: { bandsStyle: { gap: 4 } } }
// @ts-expect-error a target's position is 'across' | 'outside' | 'inside'
const badTarget: ApexCharts.ApexRadialTarget = { value: 10, position: 'over' }
void gaugeTargets; void pxGap; void badTarget

// A definition is registered; `plugins` in options activates one by name.
const _activate: ApexCharts.ApexOptions = {plugins: [{name: 'demo', order: 10}]}
void _activate

// ---------------------------------------------------------------------------
// Declarations that used to disagree with the runtime (#5324, #5327, #5328)
// ---------------------------------------------------------------------------

// series[].name takes a number: the chart renders, legends and attributes it.
const numericSeriesName: ApexCharts.ApexAxisChartSeries = [
  { name: 2024, data: [1, 2, 3] },
]
void numericSeriesName

// tooltip.y.formatter is handed null wherever a series has a gap, so the
// guard the runtime demands is one the compiler now insists on too.
const gapTooltip: ApexCharts.ApexOptions = {
  chart: { type: 'line' },
  series: [{ name: 'revenue', data: [1, null, 3] }],
  tooltip: { y: { formatter: (val) => val?.toFixed(2) ?? 'n/a' } },
}
void gapTooltip

// A null/undefined return hides the row in a shared tooltip, so passing
// the gap straight through has to compile (#5344).
const hideGapRow: ApexCharts.ApexOptions = {
  tooltip: {
    shared: true,
    y: { formatter: (val) => (val == null ? val : `${val} ₽`) },
  },
}
const hideGapRowUndefined: ApexCharts.ApexOptions = {
  tooltip: { shared: true, y: { formatter: (val) => (val == null ? undefined : `${val}`) } },
}
void hideGapRow; void hideGapRowUndefined

// getState() reports the merged config, and labels/seriesNames are numeric
// wherever the chart was given numbers.
declare const stateChart: ApexCharts
const strokeWidth = stateChart.getState().config.stroke?.width
const firstLabel: string | number = stateChart.getState().labels[0]
const firstName: string | number = stateChart.getState().seriesNames[0]
void strokeWidth; void firstLabel; void firstName

// A pie's dataLabels / tooltip formatter gets the same opts as every other
// chart type, so reading w and dataPointIndex off it compiles AND works.
const pieFormatters: ApexCharts.ApexOptions = {
  chart: { type: 'pie' },
  labels: ['a', 'b'],
  series: [30, 70],
  dataLabels: {
    formatter: (val, opts) => `${opts!.dataPointIndex.toFixed(0)}: ${val}`,
  },
  tooltip: {
    y: { formatter: (val, opts) => `${opts!.w.config.chart!.type}: ${val}` },
  },
}
void pieFormatters

// Axis bounds in the forms a point's x already accepts.
const datetimeBounds: ApexCharts.ApexOptions = {
  chart: { type: 'line' },
  xaxis: { type: 'datetime', min: '2021-12-28', max: new Date('2022-01-04') },
}
const numericBounds: ApexCharts.ApexOptions = {
  chart: { type: 'line' },
  xaxis: { min: 0, max: 10 },
  yaxis: { min: '50', max: (max) => max + 10 },
}
void datetimeBounds; void numericBounds

// 'column' is a spelling of 'bar'.
const columnChart: ApexCharts.ApexOptions = { chart: { type: 'column' } }
void columnChart

// `trellis: null` turns a trellis back into one chart (#5363).
const trellisOff: ApexCharts.ApexOptions = { trellis: null }
void trellisOff

// "Hide, never move" data labels, the hiding shared across series (#5378).
const hideNeverMove: ApexCharts.ApexOptions = {
  dataLabels: {
    enabled: true,
    avoidOverlap: { maxShift: 0, hide: true, hideOrder: 'balanced' },
  },
}
const laterFirst: ApexCharts.ApexDataLabels = {
  avoidOverlap: { hide: true, hideOrder: 'later' },
}
// @ts-expect-error hideOrder is 'later' | 'balanced'
const badHideOrder: ApexCharts.ApexDataLabels = { avoidOverlap: { hideOrder: 'alternate' } }
void hideNeverMove; void laterFirst; void badHideOrder

// Dash patterns (#5383): a number, a dash list string or an array. A
// top-level array on stroke.dashArray is one value per series, so a pattern
// shared by every series is a string and a per-series array pattern nests.
const dash: ApexCharts.ApexDashPattern = '8 3 2 3'
const dashPatterns: ApexCharts.ApexOptions = {
  chart: { type: 'line' },
  stroke: { dashArray: [0, '8 3 2 3', [8, 3, 2, 3]] },
  grid: { strokeDashArray: '4 2' },
  markers: { strokeDashArray: [0, '2 2'] },
  forecastDataPoints: { count: 2, dashArray: [6, 2] },
  xaxis: { crosshairs: { stroke: { dashArray: '3,3' } } },
  annotations: {
    yaxis: [
      { y: 10, strokeDashArray: '0 6', strokeLineCap: 'round' },
      { y: 20, strokeDashArray: [8, 3, 2, 3, 2, 3] },
    ],
    xaxis: [{ x: 2, strokeDashArray: 6, strokeLineCap: 'square' }],
  },
}
const sharedPattern: ApexCharts.ApexStroke = { dashArray: dash }
// @ts-expect-error the cap is one of 'butt' | 'square' | 'round'
const badCap: ApexCharts.YAxisAnnotations = { y: 1, strokeLineCap: 'flat' }
void dashPatterns; void sharedPattern; void badCap

// Hover without the tooltip box (#5382): the app draws its own hover details
// from the indices the chart events report, and the chart draws no box.
const headlessHover: ApexCharts.ApexOptions = {
  chart: {
    type: 'line',
    events: {
      mouseMove: (_e, _chart, opts) => void opts?.dataPointIndex,
    },
  },
  tooltip: { enabled: true, visible: false, shared: false, intersect: false },
}
// @ts-expect-error visible is a boolean
const badVisible: ApexCharts.ApexTooltip = { visible: 'hidden' }
void headlessHover; void badVisible

// Markers of several series drawn at one spot (apexcharts.js#4778): the
// events name the topmost point and list every one drawn there.
const coincidentClicks: ApexCharts.ApexOptions = {
  chart: {
    type: 'line',
    events: {
      markerClick: (_e, _chart, opts) => {
        const all: ApexCharts.ApexCoincidentPoint[] = opts?.coincident ?? []
        void all.map((p) => p.seriesIndex + p.dataPointIndex)
      },
      dataPointSelection: (_e, _chart, opts) =>
        void opts?.coincident?.[0]?.dataPointIndex,
    },
  },
  tooltip: {
    intersect: true,
    shared: false,
    custom: (opts) => String(opts.coincident?.length ?? 1),
  },
}
// @ts-expect-error a coincident point's indexes are numbers
const badPoint: ApexCharts.ApexCoincidentPoint = { seriesIndex: '0', dataPointIndex: 1 }
void coincidentClicks; void badPoint

// Named type imports (#5077). The d.ts ends with `export = ApexCharts`, a
// class merged with a namespace, so named imports resolve through the
// namespace's exported members. The header comment promises that spelling,
// and the series types are what wrapper props consume, so they must import
// by name — not only as ApexCharts.*.
import type {
  ApexOptions,
  ApexAxisChartSeries,
  ApexNonAxisChartSeries,
} from '../../types/apexcharts'

const namedSeries: ApexAxisChartSeries = [{ name: 'a', data: [1, 2, 3] }]
const namedNonAxis: ApexNonAxisChartSeries = [1, 2, 3]
const namedOptions: ApexOptions = { series: namedSeries }
void namedNonAxis; void namedOptions
