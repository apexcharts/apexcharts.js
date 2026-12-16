/**
 * #5469: `xaxis.labels.datetimeBoundaries` mixes wide boundary labels
 * ("Tuesday 15 December") with narrow stride labels ("18h"). The layout code
 * was written for one shared width, so two places had to learn about the mix:
 *
 *  1. Overlap thinning (TimeScale.removeOverlappingTS) tested left-anchored
 *     text while the axis draws centred text, so the draw-time check blanked
 *     the boundary labels it had kept. It now uses the centred test and keeps
 *     boundary labels first, so the date context survives a crowded axis.
 *  2. The edge clipping test (dimensions/XAxis.additionalPaddingXLabels) used
 *     the widest label for the first and last ticks, so a short "9h" at the
 *     edge was dropped as if it were a full date.
 *  3. A wide boundary label at an edge was kept by the thinning, then blanked
 *     by that edge test. A midnight to midnight axis drew no date at all, and
 *     the space it held cost its neighbours. Blanked edge labels now leave
 *     the thinning, and the first drawn tick takes the date when none of the
 *     drawn ticks lands on a boundary.
 *  4. The first drawn tick always carries the date (the folded format the
 *     option-off axis draws), so an hourly axis from 06:00 is not left
 *     undated until midnight.
 *  5. Drawn boundary labels carry a class and a data-boundary attribute, and
 *     a formatter keeps the time scale and receives the boundary.
 *  6. That wide first label used to be pinned in the thinning and pushed out
 *     the next "15 Dec" or "04 Jan 2027", leaving a day or year unnamed. It
 *     now ranks below boundary labels; when it loses, the next drawn tick
 *     carries the context. A boundary label drawn first adds the year when
 *     the axis runs into the next one.
 *  7. A first tick left of the plot (before the first data point) was taken
 *     as the one carrying the context, but XAxis skips it, so the opening
 *     year went unnamed. On hourly axes a dropped month label passed on
 *     only the bare day ("01 03:00"): the month now goes with it.
 *  8. A first label too wide for the edge was put back to its text before
 *     the month fold ("10 2026"), so the opening month went unnamed, and a
 *     layout could stop on a blanked first label with no date drawn. The
 *     next drawn tick now takes the full date over, and the label carrying
 *     the date is always one the axis draws.
 *  9. With a weekday-only day format the context labels read "Tue 22 Dec
 *     2026", wider than before. Handing that on tick by tick could use up
 *     every label and leave the axis empty, and a month crossing could lose
 *     to the edge or the thinning. Shortening them during layout opened
 *     new narrow cases, so the format decides it once: a label that adds
 *     the date, month or year shows the date in place of the weekday ("22
 *     Dec 2026", "02 Feb", "31 Dec 2026 19:00"), and plain ticks keep it.
 *
 * All are judged on the drawn DOM in a real browser, since jsdom does not
 * measure text.
 */

import { test as base, expect } from '@playwright/test'
import { fileURLToPath } from 'url'
import { dirname, resolve } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const rootDir = resolve(__dirname, '..', '..', '..')
const distPath = resolve(rootDir, 'dist', 'apexcharts.js')

const FMT = { day: 'dddd dd MMMM', hour: 'H\\h' }

const test = base.extend({
  axis: async ({ page }, use) => {
    /**
     * @param {{ width: number, start?: number, local?: number[],
     *   steps: number, step?: number, yaxis?: any, labels: any, type?: string,
     *   tagFormatter?: boolean, exportSvg?: boolean, xaxis?: any,
     *   legend?: any, zoom?: number[] }} spec
     */
    const axis = async (spec) => {
      await page.goto('about:blank')
      await page.setContent(
        `<div id="chart" style="width:${spec.width}px"></div>`,
      )
      await page.addScriptTag({ path: distPath })
      return page.evaluate(async (spec) => {
        // `local` is read in the page, so it follows the test's timezoneId.
        const t0 = spec.local
          ? new Date(spec.local[0], spec.local[1], spec.local[2]).getTime()
          : spec.start
        const step = spec.step || 36e5
        const data = []
        for (let h = 0; h <= spec.steps; h++) {
          data.push({ x: t0 + h * step, y: (h * 7) % 13 })
        }
        const labels = { ...spec.labels }
        if (spec.tagFormatter) {
          // Functions cannot cross into the page, so build it here: it marks
          // each label with the boundary and isFirst it was handed.
          labels.formatter = (v, ts, o) =>
            o && 'boundary' in o
              ? (o.boundary ? `[${o.boundary}] ` : o.isFirst ? '> ' : '') +
                o.defaultLabel
              : ''
        }
        const chart = new ApexCharts(document.querySelector('#chart'), {
          chart: {
            type: spec.type || 'line',
            height: 300,
            animations: { enabled: false },
            toolbar: { show: false },
          },
          series: [{ name: 's', data }],
          yaxis: spec.yaxis || {},
          legend: spec.legend || {},
          xaxis: { type: 'datetime', labels, ...spec.xaxis },
        })
        await chart.render()
        if (spec.zoom) chart.zoomX(spec.zoom[0], spec.zoom[1])
        await new Promise((r) => requestAnimationFrame(() => r()))
        const svgW = chart.w.globals.svgWidth
        const kept = chart.w.labelData.timescaleLabels.map((l) => l.value)
        const texts = [
          ...document.querySelectorAll('.apexcharts-xaxis-texts-g text'),
        ]
        const drawn = texts
          .map((el) => {
            const tspan = el.querySelector('tspan')
            const text = tspan ? tspan.textContent : ''
            const r = el.getBoundingClientRect()
            return {
              text,
              left: r.left,
              right: r.right,
              boundary: el.getAttribute('data-boundary'),
              marked: el.classList.contains('apexcharts-xaxis-label-boundary'),
              look: `${getComputedStyle(el).fontWeight} ${el.getAttribute('fill')}`,
            }
          })
          .filter((l) => l.text !== '')
        const svg = spec.exportSvg ? await chart.getSvgString() : ''
        chart.destroy()
        return { drawn, svgW, kept, svg }
      }, spec)
    }
    await use(axis)
  },
})

test.describe('#5469 datetimeBoundaries layout', () => {
  test('a crowded axis keeps the boundary labels, without overlaps', async ({
    axis,
  }) => {
    const { drawn } = await axis({
      width: 600,
      start: Date.UTC(2026, 11, 14),
      steps: 47,
      labels: {
        datetimeUTC: true,
        datetimeFormatter: FMT,
        datetimeBoundaries: true,
      },
    })
    const texts = drawn.map((l) => l.text)
    expect(texts).toContain('Tuesday 15 December')
    for (let i = 1; i < drawn.length; i++) {
      expect(drawn[i].left).toBeGreaterThan(drawn[i - 1].right)
    }
  })

  test('a short last label is measured as itself', async ({ axis }) => {
    const { drawn, svgW } = await axis({
      width: 900,
      start: Date.UTC(2026, 11, 14, 9),
      steps: 22,
      labels: {
        datetimeUTC: true,
        datetimeFormatter: FMT,
        datetimeBoundaries: true,
      },
    })
    const texts = drawn.map((l) => l.text)
    // The first drawn tick carries the date: "Monday 14 December 9h" does
    // not fit at the edge, so the next tick takes it.
    expect(texts[0]).toBe('Monday 14 December 12h')
    expect(texts[texts.length - 1]).toBe('6h')
    expect(texts).toContain('Tuesday 15 December')
    expect(drawn[drawn.length - 1].right).toBeLessThanOrEqual(svgW)
    expect(drawn[0].left).toBeGreaterThanOrEqual(0)
  })

  test('an hourly axis from 06:00 is dated from the first label', async ({
    axis,
  }) => {
    const { drawn } = await axis({
      width: 800,
      start: Date.UTC(2026, 11, 14, 6),
      steps: 40,
      labels: { datetimeUTC: true, datetimeBoundaries: true },
    })
    const texts = drawn.map((l) => l.text)
    expect(texts[0]).toMatch(/^14 Dec \d\d:00$/)
    expect(texts).toContain('15 Dec')
    expect(
      texts.slice(1).every((t) => t === '15 Dec' || /^\d\d:00$/.test(t)),
    ).toBe(true)
    for (let i = 1; i < drawn.length; i++) {
      expect(drawn[i].left).toBeGreaterThan(drawn[i - 1].right)
    }
  })

  // With wide day names the opening "Monday 14 December" does not fit at
  // the edge, and the next tick used to open the axis as a bare "6h".
  for (const [name, fmt, first] of [
    ['default', undefined, /^14 Dec$/],
    ['wide', FMT, /^Monday 14 December 6h$/],
  ]) {
    test(`a crowded 600px axis names the first day (${name})`, async ({
      axis,
    }) => {
      const { drawn } = await axis({
        width: 600,
        start: Date.UTC(2026, 11, 14),
        steps: 47,
        labels: {
          datetimeUTC: true,
          datetimeFormatter: fmt,
          datetimeBoundaries: true,
        },
      })
      expect(drawn[0].text).toMatch(first)
    })
  }

  test('the option off draws the v8 folded labels', async ({ axis }) => {
    const { drawn } = await axis({
      width: 900,
      start: Date.UTC(2026, 11, 14, 9),
      steps: 22,
      labels: { datetimeUTC: true, datetimeFormatter: FMT },
    })
    expect(drawn.every((l) => / December \d+h$/.test(l.text))).toBe(true)
  })
})

test.describe('#5469 datetimeBoundaries edge labels (Europe/Paris)', () => {
  test.use({ timezoneId: 'Europe/Paris' })

  /** @param {{ drawn: any[], kept: string[] }} r */
  const expectKeptAllDrawn = (r) => {
    expect(r.drawn.map((l) => l.text)).toEqual(r.kept)
    for (let i = 1; i < r.drawn.length; i++) {
      expect(r.drawn[i].left).toBeGreaterThan(r.drawn[i - 1].right)
    }
  }

  test('a midnight to midnight axis still names the day', async ({ axis }) => {
    const r = await axis({
      width: 500,
      local: [2026, 11, 14],
      steps: 24,
      yaxis: { show: false },
      labels: { datetimeUTC: false, datetimeBoundaries: true },
    })
    expectKeptAllDrawn(r)
    expect(r.drawn[0].text).toMatch(/^14 Dec /)
  })

  test('the same with wide day names and a y axis', async ({ axis }) => {
    const r = await axis({
      width: 500,
      local: [2026, 11, 14],
      steps: 24,
      labels: {
        datetimeUTC: false,
        datetimeFormatter: FMT,
        datetimeBoundaries: true,
      },
    })
    expectKeptAllDrawn(r)
    expect(r.drawn[0].text).toMatch(/^Monday 14 December /)
  })

  test('a blanked last label does not push out its neighbour', async ({
    axis,
  }) => {
    // 90 days from 10 Oct 2026: "04 Jan 2027" sits on the right edge and is
    // blanked there, so it must not cost "21 Dec" or leave a 3-week hole.
    const r = await axis({
      width: 400,
      local: [2026, 9, 10],
      steps: 90,
      step: 864e5,
      labels: { datetimeUTC: false, datetimeBoundaries: true },
    })
    expectKeptAllDrawn(r)
    expect(r.drawn.map((l) => l.text)).toEqual([
      '12 Oct 2026',
      '26 Oct',
      '09 Nov',
      '23 Nov',
      '07 Dec',
      '21 Dec',
    ])
  })

  test('a month crossing with no added text keeps the even cadence', async ({
    axis,
  }) => {
    // "05 Oct" and "02 Nov" follow a month change but read like any other
    // "dd MMM" label, so they get no priority and the stride stays even.
    const r = await axis({
      width: 350,
      start: Date.UTC(2026, 8, 3),
      steps: 95,
      step: 864e5,
      labels: { datetimeUTC: true, datetimeBoundaries: true },
    })
    expectKeptAllDrawn(r)
    expect(r.drawn.map((l) => l.text)).toEqual([
      '07 Sep',
      '21 Sep',
      '05 Oct',
      '19 Oct',
      '02 Nov',
      '16 Nov',
      '30 Nov',
    ])
  })
})

test.describe('#5469 datetimeBoundaries styling hook and formatter', () => {
  const hourly = {
    width: 800,
    start: Date.UTC(2026, 11, 14, 6),
    steps: 40,
  }

  test('boundary labels carry the class and data-boundary', async ({
    axis,
  }) => {
    const { drawn, svg } = await axis({
      ...hourly,
      exportSvg: true,
      labels: { datetimeUTC: true, datetimeBoundaries: true },
    })
    const marked = drawn.filter((l) => l.marked)
    expect(marked.map((l) => l.text)).toEqual(['15 Dec'])
    expect(marked[0].boundary).toBe('day')
    expect(drawn.filter((l) => l.boundary !== null)).toHaveLength(1)
    // No default look: the same weight and fill as the plain labels.
    expect(new Set(drawn.map((l) => l.look)).size).toBe(1)
    // The exported SVG keeps both, on the same label.
    expect(svg).toMatch(
      /<text[^>]*class="[^"]*apexcharts-xaxis-label-boundary[^"]*"[^>]*data-boundary="day"|<text[^>]*data-boundary="day"[^>]*class="[^"]*apexcharts-xaxis-label-boundary/,
    )
  })

  test('the option off marks nothing', async ({ axis }) => {
    const { drawn, svg } = await axis({
      ...hourly,
      exportSvg: true,
      labels: { datetimeUTC: true },
    })
    expect(drawn.some((l) => l.marked || l.boundary !== null)).toBe(false)
    expect(svg).not.toContain('data-boundary')
  })

  test('a formatter keeps the time scale and sees the boundary', async ({
    axis,
  }) => {
    const { drawn, kept } = await axis({
      ...hourly,
      tagFormatter: true,
      labels: { datetimeUTC: true, datetimeBoundaries: true },
    })
    const texts = drawn.map((l) => l.text)
    expect(texts).toEqual(kept)
    expect(texts[0]).toMatch(/^> 14 Dec \d\d:00$/)
    expect(texts).toContain('[day] 15 Dec')
    expect(
      texts.slice(1).every((t) => t === '[day] 15 Dec' || /^\d\d:00$/.test(t)),
    ).toBe(true)
  })
})

test.describe('#5469 datetimeBoundaries first label against boundaries', () => {
  const noOverlap = (drawn) => {
    for (let i = 1; i < drawn.length; i++) {
      expect(drawn[i].left).toBeGreaterThan(drawn[i - 1].right)
    }
  }

  test('a wide first label never pushes out the next day', async ({ axis }) => {
    const { drawn } = await axis({
      width: 600,
      start: Date.UTC(2026, 11, 14, 14),
      steps: 72,
      labels: { datetimeUTC: true, datetimeBoundaries: true },
    })
    const texts = drawn.map((l) => l.text)
    expect(texts[0]).toMatch(/^1[45] Dec/)
    for (const day of ['15 Dec', '16 Dec', '17 Dec']) {
      expect(texts).toContain(day)
    }
    noOverlap(drawn)
  })

  test('a wide first label never pushes out the new year', async ({ axis }) => {
    const { drawn } = await axis({
      width: 300,
      start: Date.UTC(2026, 11, 26),
      steps: 40,
      step: 864e5,
      labels: { datetimeUTC: true, datetimeBoundaries: true },
    })
    const texts = drawn.map((l) => l.text)
    expect(texts.some((t) => /2027/.test(t))).toBe(true)
    expect(texts[0]).toMatch(/\d{4}/)
    noOverlap(drawn)
  })

  test('a day boundary drawn first names the year it starts in', async ({
    axis,
  }) => {
    const { drawn } = await axis({
      width: 800,
      start: Date.UTC(2026, 11, 31),
      steps: 36,
      labels: { datetimeUTC: true, datetimeBoundaries: true },
    })
    const texts = drawn.map((l) => l.text)
    // "31 Dec 2026" on midnight, or on the next tick when the edge drops it.
    expect(texts[0]).toMatch(/^31 Dec 2026( \d\d:00)?$/)
    expect(texts).toContain('2027')
    noOverlap(drawn)
  })

  for (const width of [250, 300]) {
    test(`a dropped midnight label passes its date on (${width}px)`, async ({
      axis,
    }) => {
      // Every tick falls on 31 Dec and no y axis leaves room at the left
      // edge, so "31 Dec" is blanked there.
      const { drawn } = await axis({
        width,
        start: Date.UTC(2026, 11, 30, 23),
        steps: 24,
        yaxis: { show: false },
        labels: { datetimeUTC: true, datetimeBoundaries: true },
      })
      const texts = drawn.map((l) => l.text)
      expect(texts[0]).toMatch(/^31 Dec( \d\d:00)?$/)
      expect(texts.slice(1).every((t) => /^\d\d:00$/.test(t))).toBe(true)
      noOverlap(drawn)
    })
  }

  test('a day format without the month still names a skipped month', async ({
    axis,
  }) => {
    const { drawn } = await axis({
      width: 900,
      start: Date.UTC(2027, 0, 5),
      steps: 120,
      step: 864e5,
      labels: {
        datetimeUTC: true,
        datetimeBoundaries: true,
        datetimeFormatter: { day: 'dd' },
      },
    })
    const texts = drawn.map((l) => l.text)
    // 14-day stride: 1 Apr falls between ticks, so 12 Apr names it.
    expect(texts).toEqual([
      '18 Jan',
      'Feb',
      '15',
      'Mar',
      '15',
      '29',
      '12 Apr',
      '26',
    ])
    expect(drawn[6].boundary).toBe('month')
    noOverlap(drawn)
  })
})

test.describe('#5469 datetimeBoundaries context the axis does not draw', () => {
  test.use({ timezoneId: 'UTC' })

  test('a year label left of the plot passes the year on', async ({ axis }) => {
    // The first tick, 1 Jan, sits a few px left of the plot: XAxis skips it,
    // so the first drawn tick has to name 2027.
    const { drawn } = await axis({
      width: 1400,
      start: Date.UTC(2027, 0, 5),
      steps: 400,
      step: 864e5,
      labels: { datetimeUTC: true, datetimeBoundaries: true },
    })
    const texts = drawn.map((l) => l.text)
    expect(texts[0]).toMatch(/2027/)
    expect(texts).toContain('2028')
  })

  for (const width of [250, 300, 400]) {
    test(`a dropped month label on an hourly axis names the month (${width}px)`, async ({
      axis,
    }) => {
      const { drawn } = await axis({
        width,
        type: 'area',
        start: Date.UTC(2027, 1, 1),
        steps: 24,
        yaxis: { show: false },
        labels: {
          datetimeUTC: true,
          datetimeBoundaries: true,
          datetimeFormatter: { day: 'dd' },
        },
      })
      const texts = drawn.map((l) => l.text)
      expect(texts[0]).toMatch(/^(Feb|01 Feb \d\d:00)$/)
    })
  }
})

test.describe('#5469 datetimeBoundaries widened first label (America/New_York)', () => {
  test.use({ timezoneId: 'America/New_York' })

  const noOverlap = (drawn) => {
    for (let i = 1; i < drawn.length; i++) {
      expect(drawn[i].left).toBeGreaterThan(drawn[i - 1].right)
    }
  }

  for (const width of [300, 600, 1000]) {
    test(`the opening day passes on as a full date (${width}px)`, async ({
      axis,
    }) => {
      // "30 Dec 2026" on local midnight is too wide for the left edge, so
      // the next drawn tick carries the whole date before its time.
      const { drawn, kept } = await axis({
        width,
        local: [2026, 11, 30],
        steps: 72,
        labels: {
          datetimeUTC: false,
          datetimeBoundaries: true,
          datetimeFormatter: { day: 'dd' },
        },
      })
      const texts = drawn.map((l) => l.text)
      expect(texts[0]).toMatch(/^30 Dec 2026 \d\d:00$/)
      expect(texts[0]).toBe(kept[0])
      // Every later day is named by its own boundary label.
      expect(texts).toContain('31')
      expect(texts).toContain('2027')
      expect(texts).toContain('02')
      noOverlap(drawn)
    })
  }

  test('a blanked first label never leaves the axis without a date', async ({
    axis,
  }) => {
    // 12 hours from 31 Dec 13:00 local at 250px with no y axis: each wide
    // first label is blanked in turn, and the layout used to stop on one,
    // drawing "21:00 | 2027".
    for (const day of ['ddd', 'dddd', '\\D\\a\\y d']) {
      const { drawn, kept } = await axis({
        width: 250,
        start: Date.UTC(2026, 11, 31, 18),
        steps: 12,
        yaxis: { show: false },
        labels: {
          datetimeUTC: false,
          datetimeBoundaries: true,
          datetimeFormatter: { day },
        },
      })
      const texts = drawn.map((l) => l.text)
      expect(texts[0]).toMatch(/31 Dec 2026 \d\d:00$/)
      expect(texts[0]).toBe(kept[0])
      expect(texts).toContain('2027')
      noOverlap(drawn)
    }
  })
})

test.describe('#5469 datetimeBoundaries opening month (UTC)', () => {
  test.use({ timezoneId: 'UTC' })

  for (const width of [250, 450, 800]) {
    test(`a blanked opening date hands its month on (${width}px)`, async ({
      axis,
    }) => {
      // "10 Dec 2026" on the first tick pokes out of the edge. The next
      // drawn tick names December, not a bare "10 2026".
      const { drawn, kept } = await axis({
        width,
        start: Date.UTC(2026, 11, 10),
        steps: 30,
        step: 864e5,
        labels: {
          datetimeUTC: true,
          datetimeBoundaries: true,
          datetimeFormatter: { day: 'dd' },
        },
      })
      const texts = drawn.map((l) => l.text)
      expect(texts[0]).toMatch(/^\d\d Dec 2026$/)
      expect(texts[0]).toBe(kept[0])
      expect(texts).toContain('2027')
    })
  }

  test('an opening date with no y axis names its month', async ({ axis }) => {
    const { drawn, kept } = await axis({
      width: 1400,
      start: Date.UTC(2027, 1, 24),
      steps: 10,
      step: 864e5,
      yaxis: { show: false },
      labels: {
        datetimeUTC: true,
        datetimeBoundaries: true,
        datetimeFormatter: { day: 'dd' },
      },
    })
    const texts = drawn.map((l) => l.text)
    expect(texts[0]).toMatch(/^\d\d Feb$/)
    expect(texts[0]).toBe(kept[0])
    expect(texts).toContain('Mar')
  })
})

test.describe('#5469 datetimeBoundaries opening month (Asia/Kolkata)', () => {
  test.use({ timezoneId: 'Asia/Kolkata' })

  test('a literal day format keeps the opening month and year', async ({
    axis,
  }) => {
    const { drawn, kept } = await axis({
      width: 300,
      start: Date.UTC(2026, 11, 15),
      steps: 31,
      step: 864e5,
      yaxis: { show: false },
      labels: {
        datetimeUTC: false,
        datetimeBoundaries: true,
        datetimeFormatter: { day: '\\D\\a\\y d' },
      },
    })
    const texts = drawn.map((l) => l.text)
    expect(texts[0]).toMatch(/^Day \d\d Dec 2026$/)
    expect(texts[0]).toBe(kept[0])
  })
})

const weekdayAxis = (day, extra = {}) => ({
  width: 250,
  start: Date.UTC(2026, 11, 20),
  steps: 30,
  step: 864e5,
  ...extra,
  labels: {
    datetimeUTC: true,
    datetimeBoundaries: true,
    ...extra.labels,
    datetimeFormatter: { day },
  },
})

// A context label never carries the weekday ("Mon 07 Dec", "Thu 2026"):
// only plain ticks and day boundaries show it, on their own.
const WEEKDAY_CONTEXT = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]* ./

/** @param {{ drawn: Array<{ text: string }>, kept: string[] }} r */
const weekdayTexts = ({ drawn, kept }) => {
  const texts = drawn.map((l) => l.text)
  expect(texts[0]).toBe(kept[0])
  expect(texts.filter((t) => WEEKDAY_CONTEXT.test(t))).toEqual([])
  return texts
}

for (const timezoneId of ['UTC', 'America/New_York', 'Asia/Kolkata']) {
  test.describe(`#5469 datetimeBoundaries weekday-only day format (${timezoneId})`, () => {
    test.use({ timezoneId })

    for (const [width, steps, start] of [
      [220, 60, Date.UTC(2026, 10, 20)],
      [180, 45, Date.UTC(2026, 11, 3)],
    ]) {
      test(`a month crossing never pushes out the opening month (${width}px)`, async ({
        axis,
      }) => {
        // "07 Dec" won the thinning, then shortened mid-layout it pushed
        // the opening label out, and the axis drew only "04 Jan 2027".
        const texts = weekdayTexts(
          await axis(weekdayAxis('ddd', { width, steps, start })),
        )
        expect(texts[0]).toMatch(/^\d\d Dec 2026$/)
        expect(texts).toContain('04 Jan 2027')
      })
    }

    test('a week window names its months without the weekday', async ({
      axis,
    }) => {
      // Weekly from Oct 2026, windowed to mid Nov to late Feb at 340px:
      // the opening "Monday 23 Nov 2026" was pushed out and December lost.
      const texts = weekdayTexts(
        await axis(
          weekdayAxis('dddd', {
            width: 340,
            start: Date.UTC(2026, 9, 1),
            step: 7 * 864e5,
            xaxis: { min: Date.UTC(2026, 10, 12), max: Date.UTC(2027, 1, 25) },
          }),
        ),
      )
      expect(texts[0]).toMatch(/ Dec 2026$/)
      expect(texts).toContain('04 Jan 2027')
      expect(texts).toContain('Feb')
    })

    for (const width of [250, 400]) {
      test(`month crossings over 400 days name every month they mark (${width}px)`, async ({
        axis,
      }) => {
        // tickAmount 20: a crossing that kept its weekday ("Mon 12 Apr")
        // crowded the next one out of the thinning, or the last one was
        // left a bare "Mon".
        const texts = weekdayTexts(
          await axis(
            weekdayAxis('ddd', {
              width,
              start: Date.UTC(2026, 11, 1),
              steps: 400,
              xaxis: { tickAmount: 20 },
            }),
          ),
        )
        expect(texts[0]).toBe('04 Jan 2027')
        expect(texts.length).toBeGreaterThanOrEqual(width === 250 ? 4 : 7)
        expect(
          texts.slice(1).every((t) => /^(\d\d )?[A-Z][a-z]{2}$/.test(t)),
        ).toBe(true)
      })
    }

    test('a zoomed 400 day axis names its last month', async ({ axis }) => {
      // Zoomed to 10% to 45% of the range at 300px: the last label read a
      // bare "Mon" and May went unnamed.
      const start = Date.UTC(2026, 11, 1)
      const span = 400 * 864e5
      const texts = weekdayTexts(
        await axis(
          weekdayAxis('ddd', {
            width: 300,
            start,
            steps: 400,
            zoom: [start + 0.1 * span, start + 0.45 * span],
          }),
        ),
      )
      expect(texts[texts.length - 1]).toMatch(/^\d\d May$/)
      expect(texts).toContain('12 Apr')
    })
  })
}

test.describe('#5469 datetimeBoundaries weekday-only day format (UTC)', () => {
  test.use({ timezoneId: 'UTC' })

  test('an opening weekday date that does not fit keeps its month', async ({
    axis,
  }) => {
    // "Tue 22 Dec 2026" has no room before the 2027 label; "22 Dec 2026"
    // does, so December is named rather than left out.
    const texts = weekdayTexts(await axis(weekdayAxis('ddd')))
    expect(texts[0]).toMatch(/^\d\d Dec 2026$/)
    expect(texts).toContain('2027')
    expect(texts).toContain('Tue')
  })

  test('the hand-off never leaves the axis empty (200px)', async ({ axis }) => {
    // A padded xaxis.min and 'dddd': handing "Wednesday 09 Dec 2026" on
    // tick by tick used to end on one blanked "Saturday 02 Jan 2027".
    const start = Date.UTC(2026, 11, 10)
    const texts = weekdayTexts(
      await axis(
        weekdayAxis('dddd', {
          width: 200,
          start,
          xaxis: { min: start - 3.3 * 864e5 },
        }),
      ),
    )
    expect(texts[0]).toMatch(/^\d\d Dec 2026$/)
    expect(texts).toContain('02 Jan 2027')
  })

  test('a weekday crossing at the right edge keeps its month', async ({
    axis,
  }) => {
    // Zoomed into Jan and early Feb 2027 at 250px: "Tue 02 Feb" was
    // blanked at the right edge and the drawn Feb ticks read only "Thu".
    const texts = weekdayTexts(
      await axis(
        weekdayAxis('ddd', {
          start: Date.UTC(2024, 6, 1),
          steps: 60,
          step: 2630016000,
          zoom: [1798850280960, 1801848499200],
        }),
      ),
    )
    expect(texts[0]).toMatch(/^\d\d Jan$/)
    expect(texts.some((t) => /Feb/.test(t))).toBe(true)
  })

  test('an hourly opening weekday date keeps its month', async ({ axis }) => {
    // 15 days hourly from 25 Dec 2026 09:00: "Sat 26 Dec 2026" did not fit
    // before 2027, so the axis opened on "2027" with December unnamed.
    const texts = weekdayTexts(
      await axis(
        weekdayAxis('ddd', { start: 1798182000000, steps: 360, step: 36e5 }),
      ),
    )
    expect(texts[0]).toMatch(/^\d\d Dec 2026$/)
    expect(texts).toContain('2027')
  })

  test('an hourly New Year axis dates its opening hour (280px)', async ({
    axis,
  }) => {
    // 13 hours from 31 Dec 18:00: "Thu 31 Dec 2026 19:00" never fitted
    // before 2027, so the axis opened on "2027" and 2026 went unnamed.
    const texts = weekdayTexts(
      await axis(
        weekdayAxis('ddd', {
          width: 280,
          start: Date.UTC(2026, 11, 31, 18),
          steps: 12,
          step: 36e5,
        }),
      ),
    )
    expect(texts[0]).toMatch(/^31 Dec 2026 \d\d:00$/)
    expect(texts).toContain('2027')
  })

  test('a minute window over New Year dates its opening minute', async ({
    axis,
  }) => {
    // 180px, xaxis.min and max cut 23:18 to 00:03 from minute data: the
    // edge passes ran out on the weekday and the axis drew only "2027".
    const start = Date.UTC(2026, 11, 31, 23)
    const texts = weekdayTexts(
      await axis(
        weekdayAxis('ddd', {
          width: 180,
          start,
          steps: 90,
          step: 6e4,
          xaxis: { min: start + 18 * 6e4, max: start + 63 * 6e4 },
        }),
      ),
    )
    expect(texts[0]).toMatch(/^31 Dec 2026 23:\d\d$/)
    expect(texts).toContain('2027')
  })
})

test.describe('#5469 datetimeBoundaries weekday-only day format (America/New_York)', () => {
  test.use({ timezoneId: 'America/New_York' })

  for (const width of [150, 180]) {
    test(`an hourly New Year axis in local time names 2026 (${width}px)`, async ({
      axis,
    }) => {
      // 13 hours from 31 Dec 13:00 local: the axis drew only "2027".
      const texts = weekdayTexts(
        await axis(
          weekdayAxis('ddd', {
            width,
            start: Date.UTC(2026, 11, 31, 18),
            steps: 12,
            step: 36e5,
            labels: { datetimeUTC: false },
          }),
        ),
      )
      expect(texts[0]).toMatch(/^31 Dec 2026 \d\d:00$/)
      expect(texts).toContain('2027')
    })
  }
})

test.describe('#5469 datetimeBoundaries weekday-only day format (Asia/Kolkata)', () => {
  test.use({ timezoneId: 'Asia/Kolkata' })

  test('the hand-off never leaves the axis empty (legend right)', async ({
    axis,
  }) => {
    // 260px with the legend on the right: the axis used to end with one
    // blanked "Saturday 02 Jan 2027" and draw no label at all.
    const texts = weekdayTexts(
      await axis(
        weekdayAxis('dddd', {
          width: 260,
          start: Date.UTC(2026, 11, 10),
          legend: { show: true, showForSingleSeries: true, position: 'right' },
          labels: { datetimeUTC: false },
        }),
      ),
    )
    expect(texts[0]).toMatch(/^\d\d Dec 2026$/)
    expect(texts).toContain('02 Jan 2027')
  })
})
