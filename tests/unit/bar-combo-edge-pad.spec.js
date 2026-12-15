import { describe, it, expect, afterEach, afterAll } from 'vitest'
import './__mocks__/ResizeObserver.js'
import ApexCharts from '../../src/entries/standard.js'
import DimGrid from '../../src/modules/dimensions/Grid.js'

// #5479: in a combo on a datetime or numeric x axis, the edge pad was sized
// on minXDiff, the smallest gap across EVERY series, while the columns are
// drawn on their own series' slot (BarHelpers.barSlotXSpan). A line every
// 15 min beside columns every 2 h shrank the pad from ~36px to ~4px and the
// first column hung over the y axis labels. The pad now uses the bars' slot,
// also in the zoomed-window solve, so a combo lays out as its columns alone.
//
// Bars are read in plot px: the pad sits outside gridWidth, so a column is
// inside the plot when it spans [-pad, gridWidth + pad].

const H = 3600000
const DAY = 86400000
const T0 = Date.UTC(2026, 11, 1)

/** @param {number} n @param {number} step @param {number} [x0] */
const pts = (n, step, x0 = T0) =>
  Array.from({ length: n }, (_, i) => ({ x: x0 + i * step, y: 3 + (i % 5) }))

const columns = (x0 = T0, step = 2 * H) => ({
  name: 'Columns',
  type: 'column',
  data: pts(12, step, x0),
})
// the report's line: 96 points every 15 min, past the last column
const line = (n = 96, step = H / 4, x0 = T0) => ({
  name: 'Line',
  type: 'line',
  data: pts(n, step, x0),
})

let charts = []
afterEach(() => {
  charts.forEach((c) => c.destroy())
  charts = []
})

async function mount({ chart, ...opts }) {
  const el = document.createElement('div')
  document.body.appendChild(el)
  const c = new ApexCharts(el, {
    xaxis: { type: 'datetime' },
    ...opts,
    chart: {
      type: 'line',
      width: 600,
      height: 250,
      animations: { enabled: false },
      zoom: { enabled: true, type: 'x' },
      ...chart,
    },
  })
  await c.render()
  charts.push(c)
  return c
}
const mountWith = (series, xaxis = { type: 'datetime' }, chart = {}) =>
  mount({ series, xaxis, chart: { type: 'line', ...chart } })

// [left, right] of each drawn column, in px from the plot origin
const bars = (c) =>
  [...c.el.querySelectorAll('.apexcharts-bar-area')]
    .map((p) => {
      const xs = [...p.getAttribute('d').matchAll(/[MLCQ]\s*(-?[\d.]+)/g)].map(
        (m) => +m[1],
      )
      return [Math.min(...xs), Math.max(...xs)]
    })
    .filter((b) => b[1] - b[0] > 0.01)

const layout = (c) => ({
  pad: c.w.globals.barPadForNumericAxis,
  gridWidth: c.w.layout.gridWidth,
  translateX: c.w.layout.translateX,
})

function expectBarsInsidePlot(c, n) {
  const { pad, gridWidth } = layout(c)
  const b = bars(c)
  if (n) expect(b).toHaveLength(n)
  else expect(b.length).toBeGreaterThan(1)
  for (const [l, r] of [b[0], b[b.length - 1]]) {
    expect(l).toBeGreaterThanOrEqual(-pad - 1e-6)
    expect(r).toBeLessThanOrEqual(gridWidth + pad + 1e-6)
  }
}

function expectSameLayout(a, b) {
  const la = layout(a)
  const lb = layout(b)
  expect(la.pad).toBeCloseTo(lb.pad, 6)
  expect(la.gridWidth).toBeCloseTo(lb.gridWidth, 6)
  expect(la.translateX).toBeCloseTo(lb.translateX, 6)
  const ba = bars(a)
  const bb = bars(b)
  expect(ba).toHaveLength(bb.length)
  ba.forEach(([l, r], i) => {
    expect(l).toBeCloseTo(bb[i][0], 6)
    expect(r).toBeCloseTo(bb[i][1], 6)
  })
}

describe('a combo sizes the column edge pad on the columns (#5479)', () => {
  it('the report: columns + line lay out as the columns on the same window', async () => {
    const combo = await mountWith([columns(), line()])
    // the line runs to 23:45, so compare with the columns on that window
    const alone = await mountWith([columns()], {
      type: 'datetime',
      min: T0,
      max: T0 + 95 * (H / 4),
    })
    // main: 4.15px, the first column [-13.8, 13.8] over the y axis
    expect(layout(combo).pad).toBeCloseTo(33.19, 1)
    expectSameLayout(combo, alone)
    expectBarsInsidePlot(combo, 12)
  })

  it('a line inside the columns range gives the columns-only layout', async () => {
    const combo = await mountWith([columns(), line(89)])
    const alone = await mountWith([columns()])
    expect(layout(alone).pad).toBeCloseTo(35.83, 1)
    expectSameLayout(combo, alone)
    expectBarsInsidePlot(combo, 12)
  })

  it('numeric x axis', async () => {
    const num = { type: 'numeric' }
    const cols = {
      name: 'Columns',
      type: 'column',
      data: Array.from({ length: 12 }, (_, i) => ({ x: i * 2, y: 3 + i })),
    }
    const ln = {
      name: 'Line',
      type: 'line',
      data: Array.from({ length: 89 }, (_, i) => ({
        x: i / 4,
        y: 3 + (i % 5),
      })),
    }
    const combo = await mountWith([cols, ln], num)
    const alone = await mountWith([cols], num)
    expect(layout(alone).pad).toBeGreaterThan(30)
    expectSameLayout(combo, alone)
    expectBarsInsidePlot(combo, 12)
  })

  it('stacked columns in a combo', async () => {
    const two = [columns(), { ...columns(), name: 'More' }]
    const combo = await mountWith([...two, line(89)], undefined, {
      stacked: true,
    })
    const alone = await mountWith(two, undefined, { stacked: true })
    expectSameLayout(combo, alone)
    expectBarsInsidePlot(combo, 24)
  })

  describe('zoomed', () => {
    it('zoomed to two columns, the combo pad and columns match the columns alone', async () => {
      const combo = await mountWith([columns(), line(89)])
      const alone = await mountWith([columns()])
      await combo.zoomX(T0 + 4 * H, T0 + 8 * H)
      await alone.zoomX(T0 + 4 * H, T0 + 8 * H)
      // main: 15.8px for ~181px columns, which hung 75px past each edge
      expect(layout(alone).pad).toBeCloseTo(76.98, 1)
      expectSameLayout(combo, alone)
      expectBarsInsidePlot(combo, 3)
    })

    it('the report itself, zoomed', async () => {
      const combo = await mountWith([columns(), line()])
      await combo.zoomX(T0 + 4 * H, T0 + 8 * H)
      expect(layout(combo).pad).toBeCloseTo(76.98, 1)
      expectBarsInsidePlot(combo, 3)
    })

    it('every step of a zoom-in follows the columns alone, so nothing jumps', async () => {
      const combo = await mountWith([columns(), line(89)])
      const alone = await mountWith([columns()])
      const pads = []
      for (const half of [10, 8, 6, 5, 4, 3, 2.5, 2]) {
        const lo = T0 + (11 - half) * H
        const hi = T0 + (11 + half) * H
        await combo.zoomX(lo, hi)
        await alone.zoomX(lo, hi)
        expectSameLayout(combo, alone)
        pads.push(layout(combo).pad)
      }
      // the pad only grows as the window narrows
      pads.forEach(
        (p, i) => i && expect(p).toBeGreaterThanOrEqual(pads[i - 1] - 1e-6),
      )
    })

    it('panning a zoomed window keeps the pad', async () => {
      const combo = await mountWith([columns(), line(89)])
      await combo.zoomX(T0 + 2 * H, T0 + 8 * H)
      const before = layout(combo).pad
      await combo.zoomX(T0 + 6 * H, T0 + 12 * H)
      expect(layout(combo).pad).toBeCloseTo(before, 6)
      expectBarsInsidePlot(combo)
    })

    it('numeric axis, zoomed', async () => {
      const num = { type: 'numeric' }
      const cols = {
        name: 'Columns',
        type: 'column',
        data: Array.from({ length: 12 }, (_, i) => ({ x: i * 2, y: 3 + i })),
      }
      const ln = {
        name: 'Line',
        type: 'line',
        data: Array.from({ length: 89 }, (_, i) => ({
          x: i / 4,
          y: 3 + (i % 5),
        })),
      }
      const combo = await mountWith([cols, ln], num)
      const alone = await mountWith([cols], num)
      await combo.zoomX(4, 8)
      await alone.zoomX(4, 8)
      expectSameLayout(combo, alone)
      expectBarsInsidePlot(combo, 3)
    })
  })
})

// Layouts recorded on main (8c728419c) before the fix: none of these size
// their pad on a line's spacing, so none may move. Each is [pad, gridWidth,
// translateX, first bar left, first bar right].
const two = () => [
  { name: 'C', data: pts(12, 2 * H) },
  { name: 'D', data: pts(12, 2 * H) },
]
const numericCols = () => [
  {
    name: 'C',
    data: Array.from({ length: 12 }, (_, i) => ({ x: i * 2, y: 3 + i })),
  },
]
const unchanged = [
  ['line + area', { series: [line(), { ...line(), name: 'A', type: 'area' }] }],
  [
    'line + scatter',
    {
      series: [line(), { name: 'S', type: 'scatter', data: pts(12, 2 * H) }],
    },
  ],
  [
    'a lone datetime column',
    { chart: { type: 'bar' }, series: [{ name: 'C', data: pts(1, H) }] },
  ],
  [
    'a lone numeric column',
    {
      chart: { type: 'bar' },
      xaxis: { type: 'numeric' },
      series: [{ name: 'C', data: [{ x: 5, y: 3 }] }],
    },
  ],
  [
    'a lone column beside a line',
    { series: [{ ...columns(), data: pts(1, H) }, line(1)] },
  ],
  [
    'columns',
    { chart: { type: 'bar' }, series: [{ name: 'C', data: pts(12, 2 * H) }] },
  ],
  ['grouped columns', { chart: { type: 'bar' }, series: two() }],
  ['stacked columns', { chart: { type: 'bar', stacked: true }, series: two() }],
  [
    'numeric columns',
    {
      chart: { type: 'bar' },
      xaxis: { type: 'numeric' },
      series: numericCols(),
    },
  ],
  [
    'a combo whose line is the sparser series',
    { series: [columns(), line(6, 4 * H)] },
  ],
  [
    'columns + candlesticks on the same x',
    {
      series: [
        columns(),
        {
          name: 'K',
          type: 'candlestick',
          data: pts(12, 2 * H).map((p) => ({ x: p.x, y: [5, 8, 3, 6] })),
        },
      ],
    },
  ],
  // Core drops horizontal bars from a combo, so only the line is drawn
  [
    'a horizontal-bar combo',
    {
      plotOptions: { bar: { horizontal: true } },
      series: [columns(), line()],
    },
  ],
]

const RECORDED = {
  'line + area': [0, 563, 27],
  'line + scatter': [0, 563, 27],
  'a lone datetime column': [0, 563, 27, 232.2375, 330.76250000000005],
  'a lone numeric column': [
    49.2625, 464.475, 76.2625, 191.59593750000002, 272.87906250000003,
  ],
  'a lone column beside a line': [0, 563, 27, 234.7375, 328.26250000000005],
  columns: [
    35.82727272727273, 491.3454545454546, 62.82727272727273,
    -15.633719008264464, 15.633719008264464,
  ],
  'grouped columns': [
    35.82727272727273, 491.3454545454546, 62.82727272727273,
    -15.633719008264464, 0,
  ],
  'stacked columns': [
    35.82727272727273, 491.3454545454546, 62.82727272727273,
    -15.633719008264464, 15.633719008264464,
  ],
  'numeric columns': [
    35.82727272727273, 491.3454545454546, 62.82727272727273,
    -15.633719008264464, 15.633719008264464,
  ],
  'a combo whose line is the sparser series': [
    35.82727272727273, 491.3454545454546, 62.82727272727273,
    -13.133719008264464, 13.133719008264464,
  ],
  'columns + candlesticks on the same x': [
    35.82727272727273, 491.3454545454546, 62.82727272727273,
    -13.133719008264464, 13.133719008264464,
  ],
  'a horizontal-bar combo': [
    4.148421052631579, 554.7031578947368, 31.14842105263158,
  ],
}

describe('layouts the fix leaves alone (#5479)', () => {
  const record = []
  afterAll(() => {
    if (process.env.RECORD_5479) {
      process.stderr.write(record.join('\n') + '\n')
    }
  })
  for (const [name, opts] of unchanged) {
    it(name, async () => {
      const c = await mount(opts)
      const l = layout(c)
      const b = bars(c)
      const got = [l.pad || 0, l.gridWidth, l.translateX, ...(b[0] || [])]
      record.push(`  '${name}': ${JSON.stringify(got)},`)
      if (process.env.RECORD_5479) return
      const want = RECORDED[name]
      expect(got).toHaveLength(want.length)
      got.forEach((v, i) => expect(v).toBeCloseTo(want[i], 6))
    })
  }
})

describe('bars on a different slot per renderer (#5479)', () => {
  it('a plain column chart keeps its pad, also on a legend toggle (#4885 shape)', async () => {
    // Outside a combo the pad stays on minXDiff, as on main (8c728419c). The
    // union slot made it follow the legend: hiding B, which borrows A's x,
    // widened the slot from 1 day to 2 and the plot narrowed on every click.
    const c = await mount({
      chart: { type: 'bar' },
      series: [
        { name: 'A', data: pts(6, 2 * DAY) },
        { name: 'B', data: pts(6, 2 * DAY, T0 + DAY) },
      ],
    })
    const main = [70.375, 422.25, 97.375]
    const same = (want) => {
      const l = layout(c)
      expect(l.pad).toBeCloseTo(want[0], 3)
      expect(l.gridWidth).toBeCloseTo(want[1], 3)
      expect(l.translateX).toBeCloseTo(want[2], 3)
    }
    same(main)
    expectBarsInsidePlot(c, 12)
    c.hideSeries('B')
    await new Promise((r) => setTimeout(r, 0))
    same(main)
    c.showSeries('B')
    await new Promise((r) => setTimeout(r, 0))
    same(main)
    await c.zoomX(T0 + 3.3 * DAY, T0 + 6.05 * DAY)
    expect(layout(c).pad).toBeCloseTo(98.964, 2)
    expect(layout(c).gridWidth).toBeCloseTo(365.072, 2)
  })

  it('columns + candlesticks: the pad holds the wider candle slot', async () => {
    // each renderer draws on its own series' slot, so the pad takes the
    // widest: candles every 8 h beside columns every 2 h
    const c = await mount({
      series: [
        columns(),
        {
          name: 'K',
          type: 'candlestick',
          data: [0, 8, 16].map((h) => ({ x: T0 + h * H, y: [5, 8, 3, 6] })),
        },
      ],
    })
    const { pad } = layout(c)
    const candle = c.el.querySelector('.apexcharts-candlestick-area')
    const xs = [
      ...candle.getAttribute('d').matchAll(/[MLCQ]\s*(-?[\d.]+)/g),
    ].map((m) => +m[1])
    // main: the first candle [-62.5, 62.5] on a 35.8px pad
    expect(Math.min(...xs)).toBeGreaterThanOrEqual(-pad)
    expectBarsInsidePlot(c, 12)
  })

  // [left, right] of each mark matching `sel`, in px from the plot origin
  const marks = (c, sel) =>
    [...c.el.querySelectorAll(sel)].map((p) => {
      const xs = [...p.getAttribute('d').matchAll(/[MLCQ]\s*(-?[\d.]+)/g)].map(
        (m) => +m[1],
      )
      return [Math.min(...xs), Math.max(...xs)]
    })
  const ohlc = (n, step) =>
    pts(n, step).map((p) => ({ x: p.x, y: [5, 8, 3, 6] }))
  const box = (n, step) =>
    pts(n, step).map((p) => ({ x: p.x, y: [2, 3, 4, 5, 6] }))

  // One renderer draws both, so both share one slot and the pad holds it.
  // Each on its own slot drew 8 h boxes four times a candle's width, and a
  // window narrower than 8 h left the first box hanging over the y axis.
  // Recorded on main (8c728419c): [window h, pad, box half-width].
  const candleBox = [
    [0, 35.827273, 15.633719],
    [8, 45.927273, 41.2294],
    [7, 50.92, 46.12],
    [6, 57.26, 52.32],
    [4, 76.98, 71.58],
  ]
  for (const order of ['candles first', 'boxes first']) {
    it(`candlesticks + box plots (${order}): one shared slot, also zoomed`, async () => {
      const k = { name: 'K', type: 'candlestick', data: ohlc(12, 2 * H) }
      const b = { name: 'B', type: 'boxPlot', data: box(3, 8 * H) }
      for (const [win, wantPad, half] of candleBox) {
        const c = await mount({
          chart: { type: 'candlestick' },
          series: order === 'candles first' ? [k, b] : [b, k],
        })
        if (win) await c.zoomX(T0, T0 + win * H)
        const { pad, gridWidth } = layout(c)
        expect(pad).toBeCloseTo(wantPad, 1)
        const candles = marks(c, '.apexcharts-candlestick-area')
        const boxes = marks(c, '.apexcharts-boxPlot-area')
        const w = ([l, r]) => r - l
        expect(w(boxes[0])).toBeCloseTo(w(candles[0]), 6)
        expect(w(boxes[0]) / 2).toBeCloseTo(half, 1)
        // the marks whose x is in the window; the cull keeps a few past it
        const inWindow = [...candles, ...boxes].filter(
          ([l, r]) => (l + r) / 2 >= -1e-6 && (l + r) / 2 <= gridWidth + 1e-6,
        )
        expect(inWindow.length).toBeGreaterThan(1)
        for (const [l, r] of inWindow) {
          expect(l).toBeGreaterThanOrEqual(-pad - 1e-6)
          expect(r).toBeLessThanOrEqual(gridWidth + pad + 1e-6)
        }
        charts.forEach((x) => x.destroy())
        charts = []
      }
    })
  }

  it('candlesticks + box plots on the same x keep their layout', async () => {
    const c = await mount({
      chart: { type: 'candlestick' },
      series: [
        { name: 'K', type: 'candlestick', data: ohlc(12, 2 * H) },
        { name: 'B', type: 'boxPlot', data: box(12, 2 * H) },
      ],
    })
    // recorded on main (8c728419c)
    expect(layout(c).pad).toBeCloseTo(35.82727272727273, 6)
    const candle = marks(c, '.apexcharts-candlestick-area')[0]
    const first = marks(c, '.apexcharts-boxPlot-area')[0]
    expect(candle[1] - candle[0]).toBeCloseTo(31.267438016528928, 6)
    expect(first[1] - first[0]).toBeCloseTo(31.267438016528928, 6)
  })

  it('hiding the densest column series widens the bars and the pad together', async () => {
    // a collapsed series carries the active series' x, not its own, so the
    // 1 h gap leaves the merge: the 2 h columns widen and the pad with them
    const c = await mount({
      series: [
        { name: 'C1', type: 'column', data: pts(12, H) },
        { name: 'C2', type: 'column', data: pts(6, 2 * H) },
        line(48),
      ],
    })
    const before = layout(c).pad
    expectBarsInsidePlot(c)
    c.hideSeries('C1')
    await new Promise((r) => setTimeout(r, 0))
    // main: the pad stayed at 8.4px and the first column spanned [-30, 30]
    expect(layout(c).pad).toBeCloseTo(2 * before, 1)
    expectBarsInsidePlot(c, 6)
  })

  it('a plain column chart merges its x values once per render', async () => {
    // the pad only needs the bar slot in a combo; elsewhere it keeps
    // minXDiff, so the O(points x series) merge is not repeated per pad call
    const orig = DimGrid.unionMinXGap
    let n = 0
    DimGrid.unionMinXGap = (...a) => (n++, orig(...a))
    try {
      const c = await mount({
        chart: { type: 'bar' },
        series: [{ name: 'C', data: pts(12, 2 * H) }],
      })
      expect(n).toBe(1)
      n = 0
      await c.updateSeries([{ name: 'C', data: pts(12, 2 * H) }])
      expect(n).toBe(1)
    } finally {
      DimGrid.unionMinXGap = orig
    }
  })

  it('a lone column beside a multi-point line stays inside the plot', async () => {
    // Range pads a 1-point series' x with the longest series' last x (#811),
    // so the column is drawn on the gap to the line's end. The pad now holds
    // that slot; on main it held the line's 15 min and the column at 00:00
    // spanned [-191, 191] on a 4.5px pad, over the y axis.
    for (const at of [0, 6 * H, 10 * H]) {
      const c = await mount({
        series: [
          { name: 'C', type: 'column', data: pts(1, H, T0 + at) },
          line(89),
        ],
      })
      const { pad, gridWidth } = layout(c)
      const [[l, r]] = bars(c)
      expect(l).toBeGreaterThanOrEqual(-pad - 1e-6)
      expect(r).toBeLessThanOrEqual(gridWidth + pad + 1e-6)
      charts.forEach((x) => x.destroy())
      charts = []
    }
  })
})

const tick = () => new Promise((r) => setTimeout(r, 0))
// [pad, gridWidth, translateX, columns drawn, first column l, r]
const state = (c, sel = '.apexcharts-bar-area') => {
  const l = layout(c)
  const b = sel === '.apexcharts-bar-area' ? bars(c) : marksOf(c, sel)
  return [l.pad, l.gridWidth, l.translateX, b.length, ...b[0]]
}
const marksOf = (c, sel) =>
  [...c.el.querySelectorAll(sel)].map((p) => {
    const xs = [...p.getAttribute('d').matchAll(/[MLCQ]\s*(-?[\d.]+)/g)].map(
      (m) => +m[1],
    )
    return [Math.min(...xs), Math.max(...xs)]
  })
const expectState = (got, want) => {
  expect(got).toHaveLength(want.length)
  got.forEach((v, i) => expect(v).toBeCloseTo(want[i], 3))
}

describe('every series a column under chart.type line (#5479)', () => {
  // Core reads this as a combo (each series' type differs from chart.type),
  // but one renderer draws every series, so the pad keeps minXDiff as on
  // main and a legend toggle moves nothing main did not. With the bar slot
  // the #4885 shape lost half its pad and the plot reflowed ~36px a click.
  // Recorded on main (8c728419c): shown, B hidden, B shown again.
  const shapes = [
    [
      '2 days, offset 1 day (#4885 shape)',
      () => [
        { name: 'A', type: 'column', data: pts(6, 2 * DAY) },
        { name: 'B', type: 'column', data: pts(6, 2 * DAY, T0 + DAY) },
      ],
      [
        [70.375, 422.25, 97.375, 12, -10.9352, -2.5],
        [70.375, 422.25, 97.375, 6, -27.0575, 27.0575],
      ],
    ],
    [
      '2 h, offset 1 h',
      () => [
        { name: 'A', type: 'column', data: pts(12, 2 * H) },
        { name: 'B', type: 'column', data: pts(12, 2 * H, T0 + H) },
      ],
      [
        [34.2696, 494.4609, 61.2696, 24, -5.0244, -2.5],
        [35.8273, 491.3455, 62.8273, 12, -13.1337, 13.1337],
      ],
    ],
  ]
  for (const type of [undefined, 'line']) {
    for (const [name, series, [shown, hidden]] of shapes) {
      it(`chart.type ${type || 'omitted'}, ${name}: main's layout, also on a legend toggle`, async () => {
        const c = await mount({ chart: { type }, series: series() })
        expectState(state(c), shown)
        expectBarsInsidePlot(c)
        c.hideSeries('B')
        await tick()
        expectState(state(c), hidden)
        c.showSeries('B')
        await tick()
        expectState(state(c), shown)
      })
    }
  }
})

describe('a hidden column series beside a line listed first (#5479)', () => {
  // A collapsed series carries the first visible series' x (Data borrows it
  // for the exit morph). With the line first that is the line's 15 min: the
  // merge read a 15 min slot and drew column A ~0.9px wide on a 4.15px pad.
  // A collapsed series now stays out of the merge, so the combo lays out as
  // the same two column series alone on the same window.
  const win = { type: 'datetime', min: T0, max: T0 + 95 * (H / 4) }
  const colA = () => ({ name: 'A', type: 'column', data: pts(12, 2 * H) })
  const colB = (hidden) => ({
    name: 'B',
    type: 'column',
    data: pts(12, 2 * H, T0 + H),
    ...(hidden ? { hidden: true } : {}),
  })
  const alone = (hidden) =>
    mount({ xaxis: win, series: [colA(), colB(hidden)] })

  it('hideSeries, then showSeries', async () => {
    const c = await mountWith([line(), colA(), colB()])
    const shown = await alone(false)
    const hidden = await alone(true)
    expectSameLayout(c, shown)
    expectBarsInsidePlot(c, 24)
    c.hideSeries('B')
    await tick()
    expectSameLayout(c, hidden)
    expectBarsInsidePlot(c, 12)
    // main: [-0.46, 0.46] on a 4.15px pad
    expectState(state(c), [33.1874, 496.6253, 60.1874, 12, -12.1374, 12.1374])
    c.showSeries('B')
    await tick()
    expectSameLayout(c, shown)
    expectBarsInsidePlot(c, 24)
  })

  it('B starts hidden', async () => {
    const c = await mountWith([line(), colA(), colB(true)])
    expectSameLayout(c, await alone(true))
    expectBarsInsidePlot(c, 12)
    c.showSeries('B')
    await tick()
    expectSameLayout(c, await alone(false))
    expectBarsInsidePlot(c, 24)
  })
})

describe('candlesticks + box plots off the candle grid (#5479)', () => {
  it('share the merged 1 h slot, so a box no longer overlaps a candle', async () => {
    // One renderer draws both, on the slot merged over both: 1 h here, with
    // boxes an hour off the 2 h candles. On main the box pass reused the
    // candle-only slot, so both were 31.27px wide and the first box
    // [6.70, 37.97] overlapped the first candle [-15.63, 15.63]. The pad
    // keeps minXDiff, as on main.
    const c = await mount({
      chart: { type: 'candlestick' },
      series: [
        {
          name: 'K',
          type: 'candlestick',
          data: pts(12, 2 * H).map((p) => ({ x: p.x, y: [5, 8, 3, 6] })),
        },
        {
          name: 'B',
          type: 'boxPlot',
          data: pts(3, 8 * H, T0 + H).map((p) => ({
            x: p.x,
            y: [2, 3, 4, 5, 6],
          })),
        },
      ],
    })
    const k = state(c, '.apexcharts-candlestick-area')
    const b = state(c, '.apexcharts-boxPlot-area')
    expectState(k, [35.8273, 491.3455, 62.8273, 12, -7.8169, 7.8169])
    // 6 paths: each box draws as two halves
    expectState(b, [35.8273, 491.3455, 62.8273, 6, 14.517, 30.1507])
    expect(b[4]).toBeGreaterThan(k[5])
  })
})
