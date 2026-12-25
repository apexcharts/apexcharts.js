/**
 * Variable-length data transitions (enter / update / exit).
 *
 * When the number of data points changes on update, marks must reflow as one
 * coordinated motion instead of falling apart:
 *   - an appended column GROWS from the baseline of its final slot (no
 *     full-height pop) while survivors slide to their narrower slots on one
 *     shared clock;
 *   - a removed column leaves a ghost that shrinks/fades out, then removes
 *     itself;
 *   - an insert in the middle keeps datum identity (keyed join): survivors
 *     keep their values and slide, they do not morph into their neighbor;
 *   - an area fill NEVER tears mid-morph (no backward x jumps above the
 *     baseline: the union-anchor reconciliation regression);
 *   - line markers ride the morphing path (transform tween) and data labels
 *     hold hidden until the morph settles;
 *   - surviving axis tick labels slide to their new positions and new ones
 *     fade in, on the same clock as the marks.
 */

import { test, expect } from '../fixtures/base.js'
import { mountChart } from '../helpers/frames.js'
import { recordFrames } from '../helpers/virtual-time.js'

/** Trigger an update and sample the DOM every ~40ms, all inside the page. */
function sampleDuringUpdate(page, updateArg, sampler, durationMs = 700) {
  return page.evaluate(
    async ({ updateArg, samplerSrc, durationMs }) => {
      const sample = new Function('return (' + samplerSrc + ')')()
      const samples = []
      const t0 = performance.now()
      const timer = setInterval(() => {
        try {
          samples.push({ t: Math.round(performance.now() - t0), ...sample() })
        } catch (e) {
          samples.push({
            t: Math.round(performance.now() - t0),
            error: String(e),
          })
        }
      }, 40)
      window.chart.updateOptions(updateArg, false, true)
      await new Promise((r) => setTimeout(r, durationMs))
      clearInterval(timer)
      // Let animations fully settle before the caller asserts final state.
      await new Promise((r) =>
        setTimeout(r, 900 - durationMs > 0 ? 900 - durationMs : 200),
      )
      return samples
    },
    { updateArg, samplerSrc: sampler.toString(), durationMs },
  )
}

test.describe('Dynamic updates with changing data length', () => {
  // The per-frame pixel scans below are slow on curved paths (about 8 s
  // locally for smooth), past the 15 s limit on CI runners: the smooth and
  // monotoneCubic cases get the slow timeout. The chart itself is not slower.
  test.beforeEach(async ({ page: _page }, testInfo) => {
    if (/\((smooth|monotoneCubic)\b/.test(testInfo.title)) test.slow()
  })
  test('appended columns grow from the baseline while survivors reflow together', async ({
    page,
    loadChart,
  }) => {
    await loadChart('column', 'basic-column')

    const samples = await sampleDuringUpdate(
      page,
      {
        series: [
          { data: [44, 55, 57, 56, 61, 58, 63, 60, 66, 70] },
          { data: [76, 85, 101, 98, 87, 105, 91, 114, 94, 99] },
          { data: [35, 41, 36, 26, 45, 48, 52, 53, 41, 44] },
        ],
        xaxis: {
          categories: [
            'Feb',
            'Mar',
            'Apr',
            'May',
            'Jun',
            'Jul',
            'Aug',
            'Sep',
            'Oct',
            'Nov',
          ],
        },
      },
      () => {
        const series = document.querySelector(
          '.apexcharts-bar-series .apexcharts-series',
        )
        const bars = series.querySelectorAll('.apexcharts-bar-area')
        const last = bars[bars.length - 1]
        const first = bars[0]
        return {
          count: bars.length,
          lastH: last ? last.getBBox().height : 0,
          firstX: first ? first.getBBox().x : 0,
        }
      },
    )

    const mid = samples.filter((s) => s.t > 20 && s.t < 200 && !s.error)
    expect(mid.length).toBeGreaterThan(0)
    // The new 10th bar exists right away but starts near the baseline.
    mid.forEach((s) => expect(s.count).toBe(10))
    const finalH = samples[samples.length - 1].lastH
    expect(mid[0].lastH).toBeLessThan(finalH * 0.5)
    // Survivors reflow: the first bar's x moves left over the transition.
    const firstXs = samples.filter((s) => !s.error).map((s) => s.firstX)
    expect(Math.max(...firstXs) - Math.min(...firstXs)).toBeGreaterThan(1)
    // It ends at full height.
    expect(finalH).toBeGreaterThan(0)
  })

  test('removed columns exit via a shrinking ghost', async ({
    page,
    loadChart,
  }) => {
    await loadChart('column', 'basic-column')

    const samples = await sampleDuringUpdate(
      page,
      {
        series: [
          { data: [44, 55, 57, 56, 61, 58, 63, 60] },
          { data: [76, 85, 101, 98, 87, 105, 91, 114] },
          { data: [35, 41, 36, 26, 45, 48, 52, 53] },
        ],
        xaxis: {
          categories: ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
        },
      },
      () => ({
        ghosts: document.querySelectorAll('.apexcharts-bar-ghost').length,
        bars: document.querySelectorAll(
          '.apexcharts-bar-series .apexcharts-series:first-child .apexcharts-bar-area',
        ).length,
      }),
    )

    // One ghost per series appears during the transition (the exiting Oct
    // column of each of the 3 series) and every ghost removes itself.
    const during = samples.filter((s) => s.t > 20 && s.t < 200 && !s.error)
    expect(Math.max(...during.map((s) => s.ghosts))).toBe(3)
    const settled = await page.evaluate(() => ({
      ghosts: document.querySelectorAll('.apexcharts-bar-ghost').length,
      bars: document.querySelectorAll(
        '.apexcharts-bar-series .apexcharts-series:first-child .apexcharts-bar-area',
      ).length,
    }))
    expect(settled.ghosts).toBe(0)
    expect(settled.bars).toBe(8)
  })

  test('insert in the middle keeps datum identity (keyed join)', async ({
    page,
    loadChart,
  }) => {
    await loadChart('column', 'basic-column')

    // Insert a new category between Mar and Apr. Apr keeps its value (57 in
    // the first series): with index pairing it would have morphed into 57's
    // neighbor instead.
    await page.evaluate(async () => {
      window.chart.updateOptions(
        {
          series: [
            { data: [44, 55, 30, 57, 56, 61, 58, 63, 60, 66] },
            { data: [76, 85, 60, 101, 98, 87, 105, 91, 114, 94] },
            { data: [35, 41, 20, 36, 26, 45, 48, 52, 53, 41] },
          ],
          xaxis: {
            categories: [
              'Feb',
              'Mar',
              'New',
              'Apr',
              'May',
              'Jun',
              'Jul',
              'Aug',
              'Sep',
              'Oct',
            ],
          },
        },
        false,
        true,
      )
      await new Promise((r) => setTimeout(r, 900))
    })

    const state = await page.evaluate(() => {
      const bars = [
        ...document.querySelectorAll(
          '.apexcharts-bar-series .apexcharts-series:first-child .apexcharts-bar-area',
        ),
      ]
      const byKey = {}
      bars.forEach((b) => {
        byKey[b.getAttribute('data:pathKey')] = parseFloat(
          b.getAttribute('val'),
        )
      })
      return byKey
    })
    expect(state['c:New']).toBe(30)
    expect(state['c:Apr']).toBe(57)
    expect(state['c:Oct']).toBe(66)
  })

  test('area fills never tear during a length change (smooth curve, datetime axis)', async ({
    page,
    loadChart,
  }) => {
    await loadChart('area', 'area-spline')

    const samples = await sampleDuringUpdate(
      page,
      {
        series: [
          { data: [31, 40, 28, 51, 42, 109, 100, 65] },
          { data: [11, 32, 45, 32, 34, 52, 41, 60] },
        ],
        xaxis: {
          categories: [
            '2018-09-19T00:00:00.000Z',
            '2018-09-19T01:30:00.000Z',
            '2018-09-19T02:30:00.000Z',
            '2018-09-19T03:30:00.000Z',
            '2018-09-19T04:30:00.000Z',
            '2018-09-19T05:30:00.000Z',
            '2018-09-19T06:30:00.000Z',
            '2018-09-19T07:30:00.000Z',
          ],
        },
      },
      () => {
        const fill = document.querySelector(
          '.apexcharts-area-series .apexcharts-series path.apexcharts-area[fill]:not([fill="none"])',
        )
        return {
          d: fill ? fill.getAttribute('d') : null,
          bottom: window.chart.w.layout.gridHeight,
        }
      },
      600,
    )

    // Parse each sampled fill path: the boundary must never jump backwards in
    // x while above the baseline (the fill-tear signature).
    const worst = samples
      .filter((s) => s.d)
      .reduce((acc, s) => {
        const pts = []
        const re = /([MLCZz])([^MLCZz]*)/g
        let m
        while ((m = re.exec(s.d)) !== null) {
          if (m[1].toUpperCase() === 'Z') continue
          const nums = (
            m[2].match(/[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/gi) || []
          ).map(parseFloat)
          if (m[1] === 'C') {
            for (let i = 0; i + 5 < nums.length; i += 6)
              pts.push([nums[i + 4], nums[i + 5]])
          } else {
            for (let i = 0; i + 1 < nums.length; i += 2)
              pts.push([nums[i], nums[i + 1]])
          }
        }
        for (let i = 1; i < pts.length; i++) {
          const [x0, y0] = pts[i - 1]
          const [x1, y1] = pts[i]
          if (y0 >= s.bottom - 3 && y1 >= s.bottom - 3) continue
          acc = Math.max(acc, x0 - x1)
        }
        return acc
      }, 0)
    expect(worst).toBeLessThan(1.5)
  })

  for (const curve of ['straight', 'smooth'])
    for (const [label, count] of [
      ['cut', 16],
      ['added', 24],
    ]) {
      test(`stacked area bands stay joined while points are ${label} (${curve})`, async ({
        page,
        loadChart,
      }) => {
        await loadChart('area', 'stacked-area')
        // The length-change morph reconciles straight and smooth paths.
        await page.evaluate(
          (curve) =>
            window.chart.updateOptions({ stroke: { curve } }, false, false),
          curve,
        )

        const day = 86400000
        const t0 = Date.UTC(2025, 5, 1)
        const row = (base, phase) =>
          Array.from({ length: count }, (_, i) => [
            t0 + i * day,
            Math.round(base + 6 * Math.sin(i / 2 + phase)),
          ])
        const samples = await sampleDuringUpdate(
          page,
          {
            series: [
              { data: row(40, 0) },
              { data: row(25, 1) },
              { data: row(15, 2) },
            ],
          },
          () => {
            const out = []
            for (const g of document.querySelectorAll(
              '.apexcharts-area-series .apexcharts-series',
            )) {
              const paths = [...g.querySelectorAll('path.apexcharts-area')]
              out[Number(g.getAttribute('data:realIndex'))] = {
                line: paths
                  .find((p) => p.getAttribute('fill') === 'none')
                  ?.getAttribute('d'),
                fill: paths
                  .find((p) => p.getAttribute('fill') !== 'none')
                  ?.getAttribute('d'),
              }
            }
            return { series: out }
          },
          600,
        )

        // On-curve points of a path: the end point of every segment.
        const onCurve = (d) => {
          const pts = []
          const re = /([MLHVCSZmlhvcsz])([^MLHVCSZmlhvcsz]*)/g
          const size = { M: 2, L: 2, C: 6, S: 4, H: 1, V: 1 }
          let m
          let last = [0, 0]
          while ((m = re.exec(d)) !== null) {
            const c = m[1].toUpperCase()
            if (c === 'Z') continue
            const n = (
              m[2].match(/[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/gi) || []
            ).map(parseFloat)
            for (let i = 0; i + size[c] <= n.length; i += size[c]) {
              const seg = n.slice(i, i + size[c])
              if (c === 'H') last = [seg[0], last[1]]
              else if (c === 'V') last = [last[0], seg[0]]
              else last = seg.slice(-2)
              pts.push(last)
            }
          }
          return pts
        }
        // Each band's fill must pass through every point of the line below it,
        // in every frame: a gap or an overlap moves its lower edge off that line.
        let worst = 0
        let frames = 0
        for (const s of samples.filter(
          (x) => !x.error && x.series?.length === 3,
        )) {
          frames++
          for (let k = 1; k < 3; k++) {
            const fill = onCurve(s.series[k].fill || '')
            for (const [x, y] of onCurve(s.series[k - 1].line || '')) {
              const near = Math.min(
                ...fill.map(([fx, fy]) => Math.hypot(fx - x, fy - y)),
              )
              worst = Math.max(worst, near)
            }
          }
        }
        expect(frames).toBeGreaterThan(5)
        expect(worst).toBeLessThan(1.5)
      })
    }

  // A series whose fill closes on the line below in one render and on the
  // baseline in the next (its span or its null split changed) must morph
  // between the two closings without opening a hole in the stack. Each frame,
  // every point under the top line and above the baseline has to sit in some
  // fill: the tallest uncovered run in any column is the gap.
  const bandSwitch = (count, nulls) => {
    const T0 = Date.UTC(2025, 5, 1)
    const row = (n, base, phase, holes = []) =>
      Array.from({ length: n }, (_, i) => [
        T0 + i * 864e5,
        holes.includes(i)
          ? null
          : Math.round(base + 6 * Math.sin(i / 2 + phase)),
      ])
    return [
      { name: 'A', data: row(10, 40, 0) },
      { name: 'B', data: row(10, 25, 1, nulls ? [4, 5] : []) },
      { name: 'C', data: row(count, 15, 2) },
    ]
  }
  //
  // Each stacked band is its own area plus the area below it (AreaBand),
  // and its own area morphs exactly as an unbanded fill does: `plain` is the
  // same measure over those own areas alone, closed on the baseline, which
  // is the stack as it was drawn before bands. A band must open no gap that
  // its plain fills do not.
  const stackGap = () => {
    const ns = 'http://www.w3.org/2000/svg'
    const fills = []
    let top = null
    let topIndex = -1
    for (const g of document.querySelectorAll(
      '.apexcharts-area-series .apexcharts-series',
    )) {
      const paths = [...g.querySelectorAll('path.apexcharts-area')]
      fills.push(...paths.filter((p) => p.getAttribute('fill') !== 'none'))
      const index = Number(g.getAttribute('data:realIndex'))
      if (index > topIndex) {
        topIndex = index
        top = paths.find((p) => p.getAttribute('fill') === 'none')
      }
    }
    const d = top?.getAttribute('d')
    if (!d) return null
    const nums = d.match(/[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/gi).map(Number)
    const x0 = nums[0]
    const x1 = nums[nums.length - 2]
    const base = window.chart.w.layout.gridHeight
    const temp = []
    const add = (dd) => {
      const el = document.createElementNS(ns, 'path')
      el.setAttribute('d', dd)
      top.parentNode.appendChild(el)
      temp.push(el)
      return el
    }
    const envelope = add(`${d} L ${x1} ${base} L ${x0} ${base} z`)
    // A band's own area: its subpaths before the area below (AreaBand.ownArea).
    const plain = fills.map((f) => {
      const mark = f.getAttribute('data:band')
      const fd = f.getAttribute('d') || ''
      if (!mark) return f
      const [morph, rest, all] = mark.split(' ').map(Number)
      const n = (fd.match(/M/g) || []).length === all ? rest : morph
      let k = -1
      for (let c = 0; c <= n && k + 1 <= fd.length; c++) {
        const at = fd.indexOf('M', k + 1)
        if (at < 0) return add(fd)
        k = at
      }
      return add(fd.slice(0, k))
    })
    const pt = top.ownerSVGElement.createSVGPoint()
    const inside = (el, x, y) => {
      pt.x = x
      pt.y = y
      return el.isPointInFill(pt)
    }
    const measure = (set) => {
      let worst = 0
      for (let x = Math.min(x0, x1) + 3; x < Math.max(x0, x1) - 3; x += 6) {
        let run = 0
        for (let y = 0; y < base - 2; y++) {
          // Two pixels inside the envelope, clear of the antialiased edge.
          const open =
            inside(envelope, x, y) &&
            inside(envelope, x, y - 2) &&
            !set.some((f) => inside(f, x, y))
          run = open ? run + 1 : 0
          worst = Math.max(worst, run)
        }
      }
      return worst
    }
    const out = { gap: measure(fills), plain: measure(plain) }
    temp.forEach((el) => el.remove())
    return out
  }
  for (const curve of ['straight', 'smooth'])
    for (const [label, from, to] of [
      ['the top series gains points', [10, false], [12, false]],
      ['the top series loses points', [12, false], [10, false]],
      ['nulls appear in the middle series', [10, false], [10, true]],
      ['nulls leave the middle series', [10, true], [10, false]],
    ]) {
      test(`stacked area keeps no gap when ${label} (${curve})`, async ({
        page,
      }) => {
        await mountChart(page, {
          chart: {
            type: 'area',
            stacked: true,
            height: 320,
            toolbar: { show: false },
          },
          dataLabels: { enabled: false },
          stroke: { curve, width: 2 },
          fill: { type: 'solid', opacity: 0.5 },
          xaxis: { type: 'datetime' },
          series: bandSwitch(...from),
        })
        await page.evaluate(
          (src) => (window.__gap = (0, eval)(`(${src})`)),
          stackGap.toString(),
        )
        // The mounted stack has no gap to begin with.
        expect((await page.evaluate(() => window.__gap())).gap).toBeLessThan(3)
        await page.evaluate(
          (series) => window.chart.updateSeries(series),
          bandSwitch(...to),
        )
        const during = await recordFrames(page, 600, () => window.__gap())
        const sampled = during.filter((g) => g !== null)
        expect(sampled.length).toBeGreaterThan(10)
        expect(Math.max(...sampled.map((g) => g.gap - g.plain))).toBeLessThan(3)
      })
    }

  // Every curve: the middle series grows into a band while its line below
  // morphs by padding (no reconciled pair for a monotone or step curve), and
  // a percent stack, whose top line sits on the axis max as float noise in
  // exponent form, updates its values.
  const stackRows = (counts, shift = 0) => {
    const T0 = Date.UTC(2025, 5, 1)
    return counts.map((n, k) => ({
      name: 'ABC'[k],
      data: Array.from({ length: n }, (_, i) => [
        T0 + i * 864e5,
        Math.round(40 - 12 * k + 6 * Math.sin(i / 2 + k + shift)),
      ]),
    }))
  }
  for (const curve of [
    'straight',
    'smooth',
    'monotoneCubic',
    'stepline',
    'linestep',
  ])
    for (const [label, stackType, from, to] of [
      [
        'the middle series gains points',
        'normal',
        stackRows([10, 8, 10]),
        stackRows([10, 10, 10]),
      ],
      [
        'a percent stack updates its values',
        '100%',
        stackRows([10, 10, 10]),
        stackRows([10, 10, 10], 1.3),
      ],
      // The bottom fill closes on the baseline and morphs by padding: it
      // must pad its line before that closing, or it folds open under the
      // band above, which rides the padded line.
      [
        'the bottom series gains points',
        'normal',
        stackRows([8, 10, 10]),
        stackRows([10, 10, 10]),
      ],
      [
        'every series gains points',
        'normal',
        stackRows([10, 10, 10]),
        stackRows([12, 12, 12]),
      ],
    ]) {
      test(`stacked area keeps no gap when ${label} (${curve})`, async ({
        page,
      }) => {
        await mountChart(page, {
          chart: {
            type: 'area',
            stacked: true,
            stackType,
            height: 320,
            toolbar: { show: false },
          },
          dataLabels: { enabled: false },
          stroke: { curve, width: 2 },
          fill: { type: 'solid', opacity: 0.5 },
          xaxis: { type: 'datetime' },
          series: from,
        })
        await page.evaluate(
          (src) => (window.__gap = (0, eval)(`(${src})`)),
          stackGap.toString(),
        )
        await page.evaluate((series) => window.chart.updateSeries(series), to)
        const during = await recordFrames(page, 600, () => window.__gap())
        const sampled = during.filter((g) => g !== null)
        expect(sampled.length).toBeGreaterThan(10)
        expect(Math.max(...sampled.map((g) => g.gap - g.plain))).toBeLessThan(3)
        // At rest the two upper layers are bands, step curves included.
        const bands = await page.evaluate(
          () =>
            document.querySelectorAll('path.apexcharts-area[data\\:band]')
              .length,
        )
        expect(bands).toBe(2)
      })
    }

  // Each fill against its own line, per frame: `spill` is the longest run of
  // fill above the line, `hole` the longest run between the line and the
  // baseline that no fill covers (a band lowering onto the baseline leaves
  // the rest to the fills below it).
  const ownFill = (baseline) => {
    const base = window.chart.w.layout.gridHeight
    const groups = document.querySelectorAll(
      '.apexcharts-area-series .apexcharts-series',
    )
    const fills = [...groups].map((g) =>
      [...g.querySelectorAll('path.apexcharts-area')].find(
        (p) => p.getAttribute('fill') !== 'none',
      ),
    )
    let spill = 0
    let hole = 0
    for (const g of groups) {
      const paths = [...g.querySelectorAll('path.apexcharts-area')]
      const fill = paths.find((p) => p.getAttribute('fill') !== 'none')
      const line = paths.find((p) => p.getAttribute('fill') === 'none')
      if (!fill || !line?.getAttribute('d')) continue
      const pt = line.ownerSVGElement.createSVGPoint()
      const inside = (x, y, f = fill) => {
        pt.x = x
        pt.y = y
        return f.isPointInFill(pt)
      }
      const ys = new Map()
      const length = line.getTotalLength()
      for (let s = 0; s <= length; s += 0.5) {
        const p = line.getPointAtLength(s)
        const x = Math.round(p.x)
        if (x % 3) continue
        const [top, bottom] = ys.get(x) ?? [p.y, p.y]
        ys.set(x, [Math.min(top, p.y), Math.max(bottom, p.y)])
      }
      // The end columns sit on the fill's own edge.
      const lo = Math.min(...ys.keys()) + 3
      const hi = Math.max(...ys.keys()) - 3
      for (const [x, [top, bottom]] of ys) {
        if (x < lo || x > hi) continue
        let run = 0
        for (let y = top - 3; y > 0; y--) {
          run = inside(x, y) ? run + 1 : 0
          spill = Math.max(spill, run)
        }
        if (!baseline) continue
        run = 0
        for (let y = bottom + 3; y < base - 2; y++) {
          run = fills.some((f) => f && inside(x, y, f)) ? 0 : run + 1
          hole = Math.max(hole, run)
        }
      }
    }
    return { spill, hole }
  }
  for (const curve of [
    'straight',
    'smooth',
    'monotoneCubic',
    'stepline',
    'linestep',
  ])
    for (const stacked of [false, true]) {
      test(`area fills stay on their lines when stacking turns ${
        stacked ? 'on' : 'off'
      } (${curve})`, async ({ page }) => {
        await mountChart(page, {
          chart: {
            type: 'area',
            stacked: !stacked,
            height: 320,
            toolbar: { show: false },
          },
          dataLabels: { enabled: false },
          stroke: { curve, width: 2 },
          fill: { type: 'solid', opacity: 0.5 },
          xaxis: { type: 'datetime' },
          series: stackRows([10, 10, 10]),
        })
        await page.evaluate(
          (src) => (window.__own = (0, eval)(`(${src})`)),
          ownFill.toString(),
        )
        await page.evaluate(
          (on) => window.chart.updateOptions({ chart: { stacked: on } }),
          stacked,
        )
        // Off: a band lowers onto the baseline under the line below it,
        // never above its own line and never leaving a hole. On: a band
        // must not start from a line below that sat above its own.
        const during = await recordFrames(
          page,
          600,
          (b) => window.__own(b),
          !stacked,
        )
        expect(during.length).toBeGreaterThan(10)
        expect(Math.max(...during.map((f) => f.spill))).toBeLessThan(3)
        expect(Math.max(...during.map((f) => f.hole))).toBeLessThan(3)
      })
    }

  // The whole stack, per frame, from the fills alone (a fill drawn without a
  // stroke has no line to measure against): `hole` is the longest run in any
  // column, below the first filled pixel and above the baseline, that no
  // fill covers, and `overlap` the longest run two fills both cover. The
  // `plain` pair measures the bands' own areas alone, closed on the baseline
  // (see stackGap): the stack as drawn before bands.
  const stackCover = () => {
    const ns = 'http://www.w3.org/2000/svg'
    const fills = [
      ...document.querySelectorAll(
        '.apexcharts-area-series .apexcharts-series path.apexcharts-area',
      ),
    ].filter((p) => p.getAttribute('fill') !== 'none' && p.getAttribute('d'))
    if (!fills.length) return null
    const temp = []
    const plain = fills.map((f) => {
      const mark = f.getAttribute('data:band')
      const fd = f.getAttribute('d')
      if (!mark) return f
      const [morph, rest, all] = mark.split(' ').map(Number)
      const n = (fd.match(/M/g) || []).length === all ? rest : morph
      let k = -1
      for (let c = 0; c <= n; c++) {
        const at = fd.indexOf('M', k + 1)
        if (at < 0) {
          k = fd.length
          break
        }
        k = at
      }
      const el = document.createElementNS(ns, 'path')
      el.setAttribute('d', fd.slice(0, k))
      f.parentNode.appendChild(el)
      temp.push(el)
      return el
    })
    const { gridWidth, gridHeight } = window.chart.w.layout
    const pt = fills[0].ownerSVGElement.createSVGPoint()
    const measure = (set) => {
      let hole = 0
      let overlap = 0
      for (let x = 4; x < gridWidth - 4; x += 8) {
        let top = false
        let run = 0
        let both = 0
        for (let y = 0; y < gridHeight - 2; y++) {
          pt.x = x
          pt.y = y
          let n = 0
          for (const f of set) if (n < 2 && f.isPointInFill(pt)) n++
          top ||= n > 0
          run = top && !n ? run + 1 : 0
          both = n > 1 ? both + 1 : 0
          hole = Math.max(hole, run)
          overlap = Math.max(overlap, both)
        }
      }
      return { hole, overlap }
    }
    const out = measure(fills)
    const was = measure(plain)
    temp.forEach((el) => el.remove())
    return { ...out, plainHole: was.hole, plainOverlap: was.overlap }
  }
  const stackCurves = [
    'straight',
    'smooth',
    'monotoneCubic',
    'stepline',
    'linestep',
  ]

  // With no stroke the next render captures no line, so the fill keeps its
  // own: without it each band morphed from a pathFrom built off the baseline
  // while the bands beside it morphed from their own, and the stack opened
  // up to 150px holes for half the morph.
  for (const curve of stackCurves)
    for (const [label, to] of [
      ['gains points', [12, 12, 12]],
      ['loses points', [8, 8, 8]],
    ]) {
      test(`stacked area without a stroke keeps no hole when every series ${label} (${curve})`, async ({
        page,
      }) => {
        await mountChart(page, {
          chart: {
            type: 'area',
            stacked: true,
            height: 320,
            toolbar: { show: false },
          },
          dataLabels: { enabled: false },
          stroke: { show: false, curve },
          fill: { type: 'solid', opacity: 0.5 },
          xaxis: { type: 'datetime' },
          series: stackRows([10, 10, 10]),
        })
        await page.evaluate(
          (src) => (window.__cover = (0, eval)(`(${src})`)),
          stackCover.toString(),
        )
        await page.evaluate(
          (series) => window.chart.updateSeries(series),
          stackRows(to, 0.7),
        )
        const during = (
          await recordFrames(page, 600, () => window.__cover())
        ).filter(Boolean)
        expect(during.length).toBeGreaterThan(10)
        // No hole and no double cover that the plain fills do not have. A
        // step curve's padded morph can fold its own fill over itself for a
        // few frames: twice-wound, the fold is filled under nonzero and empty
        // under evenodd, so a band shows that fold as a short hole.
        const fold = curve === 'stepline' || curve === 'linestep' ? 16 : 3
        expect(
          Math.max(...during.map((f) => f.hole - f.plainHole)),
        ).toBeLessThan(fold)
        expect(
          Math.max(...during.map((f) => f.overlap - f.plainOverlap)),
        ).toBeLessThan(3)
        // A reconciled morph keeps the bands apart every frame.
        if (curve === 'straight' || curve === 'smooth') {
          expect(Math.max(...during.map((f) => f.overlap))).toBeLessThan(3)
        }
      })
    }

  // A band whose new fill closes on the baseline (stacking turns off, or
  // the series below no longer spans it) starts as the band it was and
  // lowers onto the baseline. Starting closed on the baseline covered the
  // fills below on the first frame, a jump from clean bands to full overlap.
  for (const curve of stackCurves)
    for (const [label, update, lands] of [
      ['stacking turns off', { chart: { stacked: false } }, true],
      // The band stays one: past the series below it fills to the baseline.
      [
        'the series below loses points',
        { series: stackRows([8, 10, 10]) },
        false,
      ],
    ]) {
      test(`stacked area band lowers onto the baseline without a jump when ${label} (${curve})`, async ({
        page,
      }) => {
        await mountChart(page, {
          chart: {
            type: 'area',
            stacked: true,
            height: 320,
            toolbar: { show: false },
          },
          dataLabels: { enabled: false },
          stroke: { curve, width: 2 },
          fill: { type: 'solid', opacity: 0.5 },
          xaxis: { type: 'datetime' },
          series: stackRows([10, 10, 10]),
        })
        await page.evaluate(
          (src) => (window.__cover = (0, eval)(`(${src})`)),
          stackCover.toString(),
        )
        const rest = await page.evaluate(() => window.__cover())
        await page.evaluate((o) => window.chart.updateOptions(o), update)
        const first = await page.evaluate(() => window.__cover())
        const during = (
          await recordFrames(page, 600, () => window.__cover())
        ).filter(Boolean)
        expect(during.length).toBeGreaterThan(10)
        expect(first.overlap - rest.overlap).toBeLessThan(4)
        expect(
          Math.max(...during.map((f) => f.hole - f.plainHole)),
        ).toBeLessThan(3)
        expect(
          Math.max(...during.map((f) => f.overlap - f.plainOverlap)),
        ).toBeLessThan(3)
        // Unstacked, the fills overlap once it lands; still a band, they don't.
        if (lands) expect(during.at(-1).overlap).toBeGreaterThan(20)
        else expect(during.at(-1).overlap).toBeLessThan(3)
      })
    }

  // A fill that stops being a band while the chart stays stacked (the
  // series below now reaches past it, or its own null splits it) lowers its
  // old floor along the area drawn below it, so its overlap eases in. It
  // used to land plain at once, a jump to full overlap on the first frame.
  // Where the area below grows by padding (no reconciled pair: a monotone or
  // step curve), its baseline corners rise to new data mid-morph and a
  // lowered floor would leave it, opening holes; that fill lands plain at
  // once, as an unstacked one does.
  const nulled = (rows, k, holes) =>
    rows.map((s, j) =>
      j === k
        ? {
            ...s,
            data: s.data.map((p, i) => (holes.includes(i) ? [p[0], null] : p)),
          }
        : s,
    )
  for (const curve of stackCurves)
    for (const [label, series] of [
      ['the series below outgrows it', stackRows([10, 12, 10])],
      ['its own nulls split it', nulled(stackRows([10, 10, 10]), 1, [4, 5])],
    ]) {
      test(`stacked area eases in the overlap of a fill that stops being a band when ${label} (${curve})`, async ({
        page,
      }) => {
        await mountChart(page, {
          chart: {
            type: 'area',
            stacked: true,
            height: 320,
            toolbar: { show: false },
          },
          dataLabels: { enabled: false },
          stroke: { curve, width: 2 },
          fill: { type: 'solid', opacity: 0.5 },
          xaxis: { type: 'datetime' },
          series: stackRows([10, 10, 10]),
        })
        await page.evaluate(
          (src) => (window.__cover = (0, eval)(`(${src})`)),
          stackCover.toString(),
        )
        const rest = await page.evaluate(() => window.__cover())
        await page.evaluate((s) => window.chart.updateSeries(s), series)
        const first = await page.evaluate(() => window.__cover())
        const during = (
          await recordFrames(page, 600, () => window.__cover())
        ).filter(Boolean)
        expect(during.length).toBeGreaterThan(10)
        const pads =
          label.includes('outgrows') &&
          curve !== 'straight' &&
          curve !== 'smooth'
        if (!pads) expect(first.overlap - rest.overlap).toBeLessThan(4)
        const fold = curve === 'stepline' || curve === 'linestep' ? 16 : 3
        expect(
          Math.max(...during.map((f) => f.hole - f.plainHole)),
        ).toBeLessThan(fold)
        // It lands plain, over the fill below.
        expect(during.at(-1).overlap).toBeGreaterThan(20)
      })
    }

  // A type change that leaves the stack: the series below turns line or
  // column (the areas left unstack), or the whole chart turns from line to
  // area; or the series below hides, past the end of the one under it. A
  // band must open no hole its plain fills do not: lowering the old
  // floor of a series that no longer has a fill left that region bare, and
  // a band over an area that grows in must cut out that area as it grows.
  const negative = (rows) =>
    rows.map((r) => ({ ...r, data: r.data.map(([x, y]) => [x, -y]) }))
  const typed = (k, type) =>
    stackRows([10, 10, 10]).map((s, i) => ({
      ...s,
      type: i === k ? type : 'area',
    }))
  for (const curve of stackCurves)
    for (const [
      label,
      type,
      update,
      rows = stackRows([10, 10, 10]),
      stackType,
    ] of [
      ['the bottom series turns line', 'area', { series: typed(0, 'line') }],
      [
        'the middle series turns column',
        'area',
        { series: typed(1, 'column') },
      ],
      [
        'the chart turns from line to area',
        'line',
        { chart: { type: 'area' } },
      ],
      [
        'the middle series hides over a shorter bottom one',
        'area',
        { hide: 'B' },
        stackRows([7, 10, 10]),
      ],
      // The area below grows by padding: its baseline corners rise to new
      // data mid-morph, so lowering the band's floor along it left holes.
      [
        'the bottom series outgrows a 100% stack',
        'area',
        { series: stackRows([12, 10, 10]) },
        stackRows([10, 10, 10]),
        '100%',
      ],
      [
        'the bottom series outgrows a negative stack',
        'area',
        { series: negative(stackRows([12, 10, 10])) },
        negative(stackRows([10, 10, 10])),
      ],
    ]) {
      test(`stacked area opens no hole when ${label} (${curve})`, async ({
        page,
      }) => {
        await mountChart(page, {
          chart: {
            type,
            stacked: true,
            stackType: stackType || 'normal',
            height: 320,
            toolbar: { show: false },
          },
          dataLabels: { enabled: false },
          stroke: { curve, width: 2 },
          fill: { type: 'solid', opacity: 0.5 },
          xaxis: { type: 'datetime' },
          series: rows,
        })
        await page.evaluate(
          (src) => (window.__cover = (0, eval)(`(${src})`)),
          stackCover.toString(),
        )
        await page.evaluate(
          (o) =>
            o.hide
              ? window.chart.hideSeries(o.hide)
              : window.chart.updateOptions(o),
          update,
        )
        const during = (
          await recordFrames(page, 600, () => window.__cover())
        ).filter(Boolean)
        expect(during.length).toBeGreaterThan(10)
        const fold = curve === 'stepline' || curve === 'linestep' ? 16 : 3
        expect(
          Math.max(...during.map((f) => f.hole - f.plainHole)),
        ).toBeLessThan(fold)
      })
    }

  // A second update that lands while a fill is part way between band and
  // plain goes on from the lower half drawn on that frame. Starting it again
  // from the area below (or from the baseline) changed how many fills cover
  // the stack in one frame: the overlap eased in so far vanished, or the one
  // easing out came back.
  const coverCounts = () => {
    const fills = [
      ...document.querySelectorAll(
        '.apexcharts-area-series .apexcharts-series path.apexcharts-area',
      ),
    ].filter((p) => p.getAttribute('fill') !== 'none' && p.getAttribute('d'))
    const { gridWidth, gridHeight } = window.chart.w.layout
    const pt = fills[0].ownerSVGElement.createSVGPoint()
    const cols = []
    for (let x = 4; x < gridWidth - 4; x += 8) {
      let col = ''
      for (let y = 0; y < gridHeight - 2; y++) {
        pt.x = x
        pt.y = y
        col += fills.filter((f) => f.isPointInFill(pt)).length
      }
      cols.push(col)
    }
    return cols
  }
  // The longest run in any column whose cover count changed.
  const coverJump = (a, b) => {
    let worst = 0
    a.forEach((col, i) => {
      let run = 0
      for (let y = 0; y < col.length; y++) {
        run = col[y] !== b[i][y] ? run + 1 : 0
        worst = Math.max(worst, run)
      }
    })
    return worst
  }
  for (const curve of stackCurves)
    for (const [label, stacked, first, then] of [
      [
        'the middle series is cut short, then restored',
        true,
        { series: stackRows([10, 8, 10]) },
        { series: stackRows([10, 10, 10]) },
      ],
      [
        'the middle series gets nulls, then loses them',
        true,
        { series: nulled(stackRows([10, 10, 10]), 1, [4, 5]) },
        { series: stackRows([10, 10, 10]) },
      ],
      [
        'stacking turns on, then the values change',
        false,
        { chart: { stacked: true } },
        { series: stackRows([10, 10, 10], 0.7) },
      ],
    ]) {
      test(`stacked area keeps its cover through an update that interrupts ${label} (${curve})`, async ({
        page,
      }) => {
        await mountChart(page, {
          chart: {
            type: 'area',
            stacked,
            height: 320,
            toolbar: { show: false },
          },
          dataLabels: { enabled: false },
          stroke: { curve, width: 2 },
          fill: { type: 'solid', opacity: 0.5 },
          xaxis: { type: 'datetime' },
          series: stackRows([10, 10, 10]),
        })
        await page.evaluate(
          (src) => (window.__cover = (0, eval)(`(${src})`)),
          stackCover.toString(),
        )
        await page.evaluate(
          (src) => (window.__counts = (0, eval)(`(${src})`)),
          coverCounts.toString(),
        )
        await page.evaluate((o) => window.chart.updateOptions(o), first)
        await recordFrames(page, 200, () => null)
        const before = await page.evaluate(() => window.__counts())
        await page.evaluate((o) => window.chart.updateOptions(o), then)
        const next = await page.evaluate(() => window.__counts())
        // The series' own areas go on from where they are drawn, so all that
        // can change on this frame is a band's lower half.
        expect(coverJump(before, next)).toBeLessThan(8)
        const during = (
          await recordFrames(page, 600, () => window.__cover())
        ).filter(Boolean)
        expect(during.length).toBeGreaterThan(10)
        const fold = curve === 'stepline' || curve === 'linestep' ? 16 : 3
        expect(
          Math.max(...during.map((f) => f.hole - f.plainHole)),
        ).toBeLessThan(fold)
      })
    }

  test('markers ride the morphing line; data labels hold until it settles', async ({
    page,
    loadChart,
  }) => {
    await loadChart('line', 'line-with-data-labels')

    const samples = await sampleDuringUpdate(
      page,
      {
        series: [
          { data: [28, 29, 33, 36, 32, 32, 33, 38] },
          { data: [12, 11, 14, 18, 17, 13, 13, 16] },
        ],
        xaxis: {
          categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
        },
      },
      () => ({
        tweening: [...document.querySelectorAll('.apexcharts-marker')].filter(
          (n) => n.getAttribute('transform'),
        ).length,
        labelsHidden: [
          ...document.querySelectorAll('.apexcharts-datalabels'),
        ].some((n) => n.classList.contains('apexcharts-element-hidden')),
      }),
    )

    const during = samples.filter((s) => s.t > 20 && s.t < 200 && !s.error)
    // Surviving markers carry a translate tween mid-morph.
    expect(Math.max(...during.map((s) => s.tweening))).toBeGreaterThan(0)
    // Data labels stay hidden through the morph.
    expect(during.every((s) => s.labelsHidden)).toBe(true)

    const settled = await page.evaluate(() => ({
      tweening: [...document.querySelectorAll('.apexcharts-marker')].filter(
        (n) => n.getAttribute('transform'),
      ).length,
      anyHidden: [...document.querySelectorAll('.apexcharts-datalabels')].some(
        (n) => n.classList.contains('apexcharts-element-hidden'),
      ),
      markers: document.querySelectorAll('.apexcharts-marker').length,
    }))
    expect(settled.tweening).toBe(0)
    expect(settled.anyHidden).toBe(false)
    // 8 points x 2 series (plus per-series start-point markers).
    expect(settled.markers).toBeGreaterThanOrEqual(16)
  })

  test('surviving axis labels slide to their new slots; new ones fade in', async ({
    page,
    loadChart,
  }) => {
    await loadChart('column', 'basic-column')

    const samples = await sampleDuringUpdate(
      page,
      {
        series: [
          { data: [44, 55, 57, 56, 61, 58, 63, 60, 66, 70] },
          { data: [76, 85, 101, 98, 87, 105, 91, 114, 94, 99] },
          { data: [35, 41, 36, 26, 45, 48, 52, 53, 41, 44] },
        ],
        xaxis: {
          categories: [
            'Feb',
            'Mar',
            'Apr',
            'May',
            'Jun',
            'Jul',
            'Aug',
            'Sep',
            'Oct',
            'Nov',
          ],
        },
      },
      () => {
        // Labels render as <text><tspan>Mar</tspan><title>Mar</title></text>,
        // so match on the tspan.
        const texts = [
          ...document.querySelectorAll('.apexcharts-xaxis-texts-g text'),
        ]
        const byTspan = (name) =>
          texts.find((t) => t.querySelector('tspan')?.textContent === name)
        const mar = byTspan('Mar')
        const nov = byTspan('Nov')
        return {
          marX: mar ? parseFloat(mar.getAttribute('x')) : null,
          novOpacity: nov
            ? nov.style.opacity === ''
              ? 1
              : parseFloat(nov.style.opacity)
            : null,
        }
      },
    )

    // Content-based (not time-window) checks so async mount timing under
    // parallel workers cannot flake them: post-update samples are those where
    // the entering Nov label already exists.
    const valid = samples.filter((s) => !s.error && s.marX != null)
    expect(valid.length).toBeGreaterThan(0)
    const finalMarX = valid[valid.length - 1].marX
    const postUpdate = valid.filter((s) => s.novOpacity != null)
    expect(postUpdate.length).toBeGreaterThan(0)
    // Mar spends part of the transition away from its final slot (sliding);
    // without the axis transition every post-update sample sits at final x.
    const sliding = postUpdate.filter((s) => Math.abs(s.marX - finalMarX) > 2)
    expect(sliding.length).toBeGreaterThan(0)
    // The entering Nov label fades in rather than popping.
    const novFading = postUpdate.filter((s) => s.novOpacity < 0.9)
    expect(novFading.length).toBeGreaterThan(0)
  })

  test('axis ticks also transition on zoom (identity join, datum set unchanged)', async ({
    page,
    loadChart,
  }) => {
    await loadChart('line', 'zoomable-timeseries')

    const res = await page.evaluate(async () => {
      const grab = () => {
        const out = {}
        document
          .querySelectorAll(
            '.apexcharts-xaxis-texts-g text:not(.apexcharts-tick-ghost)',
          )
          .forEach((t) => {
            const txt = t.querySelector('tspan')?.textContent
            if (txt) {
              out[txt] = {
                x: parseFloat(t.getAttribute('x')),
                op: t.style.opacity === '' ? 1 : parseFloat(t.style.opacity),
              }
            }
          })
        return out
      }
      const gl = window.chart.w.globals
      const span = gl.maxX - gl.minX
      const before = grab()
      const samples = []
      const t0 = performance.now()
      const timer = setInterval(() => {
        samples.push({
          t: Math.round(performance.now() - t0),
          labels: grab(),
          ghosts: document.querySelectorAll('.apexcharts-tick-ghost').length,
        })
      }, 45)
      window.chart.zoomX(gl.minX + span * 0.3, gl.minX + span * 0.62)
      await new Promise((r) => setTimeout(r, 900))
      clearInterval(timer)
      return {
        before,
        samples,
        final: grab(),
        finalGhosts: document.querySelectorAll('.apexcharts-tick-ghost').length,
      }
    })

    // A tick that survives the zoom (same text before and after) must spend
    // part of the transition away from its final position: it slides with
    // the stretching line instead of snapping.
    const survivors = Object.keys(res.final).filter((k) => res.before[k])
    expect(survivors.length).toBeGreaterThan(0)
    const slid = survivors.some((k) =>
      res.samples.some(
        (s) => s.labels[k] && Math.abs(s.labels[k].x - res.final[k].x) > 2,
      ),
    )
    expect(slid).toBe(true)

    // New finer-granularity ticks fade in rather than popping.
    const newTicks = Object.keys(res.final).filter((k) => !res.before[k])
    if (newTicks.length) {
      const faded = newTicks.some((k) =>
        res.samples.some((s) => s.labels[k] && s.labels[k].op < 0.9),
      )
      expect(faded).toBe(true)
    }

    // Outgoing ticks (texts with no new counterpart) ghost out mid-flight
    // and every ghost removes itself by the end.
    const retired = Object.keys(res.before).filter((k) => !res.final[k])
    if (retired.length) {
      expect(Math.max(...res.samples.map((s) => s.ghosts))).toBeGreaterThan(0)
    }
    expect(res.finalGhosts).toBe(0)
  })
})
