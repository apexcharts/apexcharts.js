import TimeScale from '../../src/modules/TimeScale'
import Graphics from '../../src/modules/Graphics'
import Dimensions from '../../src/modules/dimensions/Dimensions'
import AxesUtils from '../../src/modules/axes/AxesUtils'
import { createChartWithOptions } from './utils/utils.js'
import { SSRRenderer } from '../../src/ssr/SSRRenderer.js'
import { BrowserAPIs } from '../../src/ssr/BrowserAPIs.js'

/**
 * #5469: `xaxis.labels.datetimeBoundaries` labels a tick on a coarser
 * calendar boundary with that unit's formatter and leaves the others bare,
 * without moving any tick. Off (the default) keeps the one folded format.
 *
 * process.env.TZ is read per call in Node, so local cases pin their zone and
 * the previous one is restored after each test.
 */

const prevTZ = process.env.TZ
afterEach(() => {
  if (prevTZ === undefined) delete process.env.TZ
  else process.env.TZ = prevTZ
})

const HOUR = 36e5
const MIN = 6e4
const DAY = 24 * HOUR

function labels(minX, maxX, labelOpts = {}, { tz, tickAmount } = {}) {
  if (tz) process.env.TZ = tz
  const chart = createChartWithOptions({
    chart: { type: 'line' },
    series: [{ data: [0, 1] }],
    xaxis: {
      type: 'datetime',
      tickAmount,
      labels: { datetimeUTC: true, ...labelOpts },
    },
  })
  const ts = new TimeScale(chart.w, chart)
  const raw = ts.calculateTimeScaleTicks(minX, maxX)
  const formatted = ts.formatDates(raw)
  return {
    interval: ts.tickInterval,
    values: formatted.map((t) => t.value),
    units: formatted.map((t) => t.unit),
    timestamps: raw.map((t) => t.timestamp),
    ts,
    formatted,
  }
}

const ON = { datetimeBoundaries: true }

describe('#5469 datetimeBoundaries: issue repro', () => {
  // Hourly data over about 48 hours, local time, day names on midnight.
  const fmt = { day: 'ddd', hour: 'H\\h' }

  it('puts day names on midnight ticks and hours elsewhere', () => {
    process.env.TZ = 'Europe/Paris'
    const minX = new Date(2026, 11, 14, 0).getTime() // Mon 00:00 local
    const r = labels(
      minX,
      minX + 47 * HOUR,
      { datetimeUTC: false, datetimeFormatter: fmt, ...ON },
      { tz: 'Europe/Paris' },
    )
    expect(r.interval).toMatchObject({ unit: 'hour', step: 6 })
    expect(r.values).toEqual([
      'Mon',
      '6h',
      '12h',
      '18h',
      'Tue',
      '6h',
      '12h',
      '18h',
    ])
  })

  it('leaves the v8 folded labels when the option is off', () => {
    process.env.TZ = 'Europe/Paris'
    const minX = new Date(2026, 11, 14, 0).getTime()
    const r = labels(
      minX,
      minX + 47 * HOUR,
      { datetimeUTC: false, datetimeFormatter: fmt },
      { tz: 'Europe/Paris' },
    )
    expect(r.values).toEqual([
      'Mon 0h',
      'Mon 6h',
      'Mon 12h',
      'Mon 18h',
      'Tue 0h',
      'Tue 6h',
      'Tue 12h',
      'Tue 18h',
    ])
  })

  it('renders the repro through a real chart', () => {
    process.env.TZ = 'Europe/Paris'
    const start = new Date(2026, 11, 14, 0).getTime()
    const data = Array.from({ length: 48 }, (_, i) => [start + i * HOUR, i])
    const chart = createChartWithOptions({
      chart: { type: 'line', width: 800 },
      series: [{ data }],
      xaxis: {
        type: 'datetime',
        labels: { datetimeUTC: false, datetimeFormatter: fmt, ...ON },
      },
    })
    const vals = chart.w.labelData.timescaleLabels.map((t) => t.value)
    expect(vals).toContain('Mon')
    expect(vals).toContain('Tue')
    expect(vals.some((v) => /^\d+h$/.test(v))).toBe(true)
    expect(vals.some((v) => / /.test(v))).toBe(false)
  })
})

describe('#5469 datetimeBoundaries: units and calendars (UTC)', () => {
  it('hour stride across midnight, default formatters', () => {
    const minX = Date.UTC(2026, 11, 14, 12)
    const r = labels(minX, minX + 30 * HOUR, ON)
    expect(r.interval).toMatchObject({ unit: 'hour', step: 3 })
    expect(r.values).toEqual([
      '14 Dec 12:00',
      '15:00',
      '18:00',
      '21:00',
      '15 Dec',
      '03:00',
      '06:00',
      '09:00',
      '12:00',
      '15:00',
      '18:00',
    ])
  })

  it('day stride across a month end takes the month formatter on the 1st', () => {
    const minX = Date.UTC(2026, 0, 26)
    const r = labels(minX, minX + 9 * DAY, ON)
    expect(r.interval).toMatchObject({ unit: 'day', step: 1 })
    expect(r.values).toEqual([
      '26 Jan',
      '27 Jan',
      '28 Jan',
      '29 Jan',
      '30 Jan',
      '31 Jan',
      'Feb',
      '02 Feb',
      '03 Feb',
      '04 Feb',
    ])
  })

  it('day stride across a year end takes the year formatter on Jan 1', () => {
    const minX = Date.UTC(2026, 11, 27)
    const r = labels(minX, minX + 9 * DAY, ON)
    expect(r.values).toEqual([
      '27 Dec 2026',
      '28 Dec',
      '29 Dec',
      '30 Dec',
      '31 Dec',
      '2027',
      '02 Jan',
      '03 Jan',
      '04 Jan',
      '05 Jan',
    ])
    // Off: one format with the year folded in.
    const off = labels(minX, minX + 9 * DAY)
    expect(off.values[0]).toBe('27 Dec 2026')
    expect(off.values[5]).toBe('01 Jan 2027')
  })

  it('month stride across a year', () => {
    const minX = Date.UTC(2026, 6, 1)
    const maxX = Date.UTC(2027, 5, 1)
    const r = labels(minX, maxX, ON)
    expect(r.interval).toMatchObject({ unit: 'month', step: 1 })
    expect(r.values).toEqual([
      'Jul 2026',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
      '2027',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
    ])
    expect(labels(minX, maxX).values[0]).toBe('Jul 2026')
  })

  it('week stride labels a Monday on the 1st with the month formatter', () => {
    // 1 Jun 2026 is a Monday.
    const minX = Date.UTC(2026, 3, 20)
    const r = labels(minX, minX + 10 * 7 * DAY, ON)
    expect(r.interval).toMatchObject({ unit: 'week', step: 1 })
    expect(r.values).toEqual([
      '20 Apr',
      '27 Apr',
      '04 May',
      '11 May',
      '18 May',
      '25 May',
      'Jun',
      '08 Jun',
      '15 Jun',
      '22 Jun',
      '29 Jun',
    ])
  })

  it('minute stride across an hour and a day', () => {
    const minX = Date.UTC(2026, 11, 14, 23, 20)
    const r = labels(minX, minX + 60 * MIN, ON)
    expect(r.interval).toMatchObject({ unit: 'minute', step: 5 })
    expect(r.values).toEqual([
      '14 Dec 23:20',
      '23:25',
      '23:30',
      '23:35',
      '23:40',
      '23:45',
      '23:50',
      '23:55',
      '15 Dec',
      '00:05',
      '00:10',
      '00:15',
      '00:20',
    ])

    const hr = labels(
      Date.UTC(2026, 11, 14, 9, 40),
      Date.UTC(2026, 11, 14, 10, 30),
      { ...ON, datetimeFormatter: { hour: 'h TT' } },
    )
    expect(hr.values).toContain('10 AM')
    expect(hr.values.filter((v) => v === '10 AM')).toHaveLength(1)
  })

  it('second stride takes the minute formatter on mm:00', () => {
    const minX = Date.UTC(2026, 11, 14, 9, 59, 40)
    const r = labels(minX, minX + 50 * 1000, {
      ...ON,
      datetimeFormatter: { minute: 'HH:mm', hour: 'HH:mm' },
    })
    expect(r.interval).toMatchObject({ unit: 'second', step: 5 })
    expect(r.values).toEqual([
      '09:59:40',
      '09:59:45',
      '09:59:50',
      '09:59:55',
      '10:00',
      '10:00:05',
      '10:00:10',
      '10:00:15',
      '10:00:20',
      '10:00:25',
      '10:00:30',
    ])
  })

  it('keeps tick positions and the stride unit', () => {
    const minX = Date.UTC(2026, 11, 14, 12)
    const on = labels(minX, minX + 30 * HOUR, ON)
    const off = labels(minX, minX + 30 * HOUR)
    expect(on.timestamps).toEqual(off.timestamps)
    expect(on.formatted.map((t) => t.position)).toEqual(
      off.formatted.map((t) => t.position),
    )
    expect(new Set(on.units)).toEqual(new Set(['hour']))
  })
})

describe('#5469 datetimeBoundaries: fallback first tick', () => {
  it('keeps the full date on the first tick when no tick hits a boundary', () => {
    // A 2-day stride steps over 1 Feb (Jan 31, Feb 2), so no tick is on the
    // 1st; the first label keeps the context the bare day format lacks.
    const minX = Date.UTC(2026, 0, 23)
    const r = labels(minX, minX + 16 * DAY, ON, { tickAmount: 8 })
    expect(r.interval).toMatchObject({ unit: 'day', step: 2 })
    expect(r.values).toContain('31 Jan')
    expect(r.values).toContain('02 Feb')
    expect(r.values.every((v) => v !== 'Feb')).toBe(true)
    // dd MMM already carries the month; the fallback is the v8 format.
    expect(r.values[0]).toBe('23 Jan')
  })

  it('keeps the year on the first tick when a 2-day stride skips Jan 1', () => {
    const minX = Date.UTC(2026, 11, 23)
    const r = labels(minX, minX + 16 * DAY, ON, { tickAmount: 8 })
    expect(r.interval).toMatchObject({ unit: 'day', step: 2 })
    expect(r.values).toEqual([
      '23 Dec 2026',
      '25 Dec',
      '27 Dec',
      '29 Dec',
      '31 Dec',
      '02 Jan 2027',
      '04 Jan',
      '06 Jan',
      '08 Jan',
    ])
  })

  it('folds the day into hour labels when midnight is skipped', () => {
    // Aligned hour strides always reach midnight, so feed 12-hour ticks
    // that cross a day without touching it (06:00, 18:00, 06:00).
    const { ts } = labels(Date.UTC(2026, 11, 14), Date.UTC(2026, 11, 15), ON)
    ts.tickInterval = { unit: 'hour', step: 12, approxMs: 12 * HOUR }
    const tick = (day, hour, position) => ({
      timestamp: Date.UTC(2026, 11, day, hour),
      year: 2026,
      month: 12,
      day,
      hour,
      minute: 0,
      second: 0,
      unit: 'hour',
      position,
    })
    const raw = [tick(14, 6, 0), tick(14, 18, 50), tick(15, 6, 100)]
    expect(ts.formatDates(raw).map((t) => t.value)).toEqual([
      '14 Dec 06:00',
      '18:00',
      '15 Dec 06:00',
    ])
  })

  it('uses the bare format on the first tick when nothing is crossed', () => {
    const minX = Date.UTC(2026, 11, 14, 2)
    const r = labels(minX, minX + 18 * HOUR, ON)
    expect(r.values[0]).toBe('03:00')
    expect(r.values.every((v) => /^\d\d:\d\d$/.test(v))).toBe(true)
  })
})

describe('#5469 datetimeBoundaries: local time', () => {
  it('reads local fields when datetimeUTC is false', () => {
    // 00:00 in New York is 05:00Z; UTC midnight is not a boundary here.
    const minX = Date.UTC(2026, 11, 14, 17) // 12:00 EST
    const r = labels(
      minX,
      minX + 30 * HOUR,
      { datetimeUTC: false, ...ON },
      { tz: 'America/New_York' },
    )
    expect(r.interval).toMatchObject({ unit: 'hour', step: 3 })
    expect(r.values[0]).toBe('14 Dec 12:00')
    expect(r.values[4]).toBe('15 Dec')
    expect(r.values.filter((v) => v.includes('Dec'))).toEqual([
      '14 Dec 12:00',
      '15 Dec',
    ])
  })

  it('labels midnight on a DST change day (Amsterdam, 27 Oct 2024)', () => {
    // 22:00Z on the 26th is 00:00 CEST on the 27th, a 25-hour day.
    const minX = Date.UTC(2024, 9, 26, 16) // 18:00 CEST on the 26th
    const r = labels(
      minX,
      minX + 36 * HOUR,
      { datetimeUTC: false, ...ON },
      { tz: 'Europe/Amsterdam' },
    )
    expect(r.interval).toMatchObject({ unit: 'hour', step: 3 })
    const days = r.values.filter((v) => /Oct/.test(v))
    expect(days).toEqual(['26 Oct 18:00', '27 Oct', '28 Oct'])
    // The midnight after the 25-hour day is a boundary too.
    const i28 = r.values.indexOf('28 Oct')
    expect(new Date(r.timestamps[i28]).getHours()).toBe(0)
  })

  it('labels midnight after a spring-forward day (Amsterdam, 31 Mar 2024)', () => {
    const minX = Date.UTC(2024, 2, 30, 17) // 18:00 CET on the 30th
    const r = labels(
      minX,
      minX + 36 * HOUR,
      { datetimeUTC: false, ...ON },
      { tz: 'Europe/Amsterdam' },
    )
    expect(r.values.filter((v) => /Mar|Apr/.test(v))).toEqual([
      '30 Mar 18:00',
      '31 Mar',
      'Apr',
    ])
  })
})

describe('#5469 datetimeBoundaries: ignored', () => {
  it('when labels.format is set', () => {
    const minX = Date.UTC(2026, 11, 14, 12)
    const r = labels(minX, minX + 30 * HOUR, { ...ON, format: 'dd/MM HH:mm' })
    expect(r.values[0]).toBe('14/12 12:00')
    expect(r.values[4]).toBe('15/12 00:00')
  })

  it('when off, matches the folded format on every tick', () => {
    const minX = Date.UTC(2026, 11, 14, 12)
    const r = labels(minX, minX + 30 * HOUR)
    expect(r.values[0]).toBe('14 Dec 12:00')
    expect(r.values[4]).toBe('15 Dec 00:00')
  })
})

describe('#5469 datetimeBoundaries: crossings without a boundary tick', () => {
  it('dates every day after DST skips midnight (Santiago, 6 Sep 2026)', () => {
    // The day starts at 01:00, so a 12-hour stride sits on 01:00 and 13:00
    // for the rest of the range and never lands on midnight again.
    process.env.TZ = 'America/Santiago'
    const minX = new Date(2026, 8, 4).getTime()
    const r = labels(
      minX,
      minX + 120 * HOUR,
      { datetimeUTC: false, ...ON },
      { tz: 'America/Santiago' },
    )
    expect(r.interval).toMatchObject({ unit: 'hour', step: 12 })
    expect(r.values).toEqual([
      '04 Sep',
      '12:00',
      '05 Sep',
      '12:00',
      '06 Sep 01:00',
      '13:00',
      '07 Sep 01:00',
      '13:00',
      '08 Sep 01:00',
      '13:00',
      '09 Sep 01:00',
    ])
  })

  it('shows the year where a 2-week stride crosses it without Jan 1', () => {
    const r = labels(Date.UTC(2026, 9, 20), Date.UTC(2027, 1, 17), ON)
    expect(r.interval).toMatchObject({ unit: 'week', step: 2 })
    expect(r.values).toContain('Feb')
    expect(r.values).toContain('04 Jan 2027')
    expect(r.values.filter((v) => /\d{4}/.test(v))).toEqual([
      '26 Oct 2026',
      '04 Jan 2027',
    ])
  })

  it('shows the year where a 2-day stride crosses it without Jan 1', () => {
    const r = labels(Date.UTC(2026, 11, 30, 12), Date.UTC(2027, 1, 3), ON, {
      tickAmount: 20,
    })
    expect(r.interval).toMatchObject({ unit: 'day', step: 2 })
    expect(r.values).toContain('Feb')
    expect(r.values).toContain('02 Jan 2027')
  })

  it('names a skipped month when the day format has none', () => {
    const dd = { ...ON, datetimeFormatter: { day: 'dd' } }
    const minX = Date.UTC(2027, 0, 5)
    const r = labels(minX, minX + 120 * DAY, dd, { tickAmount: 8 })
    // A 2-week stride, as in the browser at 900px.
    expect(r.interval).toMatchObject({ unit: 'week', step: 2 })
    // The first tick past each skipped 1st carries the month, and so does
    // the first tick; the rest stay bare.
    const skipped = r.formatted.filter(
      (t, i) => i > 0 && t.month !== r.formatted[i - 1].month,
    )
    expect(skipped.length).toBeGreaterThan(0)
    for (const t of skipped) {
      expect(t.boundary).toBe('month')
      expect(t.value).toMatch(/^(\d\d [A-Z][a-z]{2}|[A-Z][a-z]{2}( '\d\d)?)$/)
    }
    expect(r.values[0]).toMatch(/^\d\d Jan$/)
    expect(r.values.filter((v) => /^\d\d$/.test(v)).length).toBeGreaterThan(0)
    // Same chart without the option: v8 bare days.
    const off = labels(
      minX,
      minX + 120 * DAY,
      { datetimeFormatter: { day: 'dd' } },
      {
        tickAmount: 8,
      },
    )
    expect(off.values.every((v) => /^\d\d$/.test(v))).toBe(true)
  })

  it('names the month and year where a bare day stride crosses a year', () => {
    const dd = { ...ON, datetimeFormatter: { day: 'dd' } }
    const r = labels(Date.UTC(2026, 11, 20), Date.UTC(2027, 0, 30), dd, {
      tickAmount: 6,
    })
    const cross = r.formatted.find(
      (t, i) => i > 0 && t.year !== r.formatted[i - 1].year,
    )
    expect(cross.boundary).toBe('year')
    expect(cross.value).toMatch(/^(\d\d Jan 2027|2027)$/)
    expect(r.values[0]).toMatch(/^\d\d Dec 2026$/)
  })
})

describe('#5469 datetimeBoundaries: overlap thinning', () => {
  // jsdom does not lay out text, so give every character 7px.
  beforeEach(() => {
    vi.spyOn(Graphics.prototype, 'getTextRects').mockImplementation((text) => ({
      width: String(text).length * 7,
      height: 14,
    }))
  })
  afterEach(() => vi.restoreAllMocks())

  const crowded = () => {
    const minX = Date.UTC(2026, 11, 14)
    const r = labels(minX, minX + 47 * HOUR, {
      ...ON,
      datetimeFormatter: { day: 'dddd dd MMMM', hour: 'H\\h' },
    })
    expect(r.values).toEqual([
      'Monday 14 December',
      '6h',
      '12h',
      '18h',
      'Tuesday 15 December',
      '6h',
      '12h',
      '18h',
    ])
    return r
  }

  it('keeps every label when they fit', () => {
    const r = crowded()
    const spaced = r.formatted.map((t, i) => ({ ...t, position: i * 200 }))
    expect(r.ts.removeOverlappingTS(spaced, r.ts.labelRanks)).toHaveLength(8)
  })

  it('keeps the day labels first and fits hours between them', () => {
    const r = crowded()
    // 70px apart: a day label (about 130px) and an hour need about 75px
    // between centres, two hours about 23px.
    const tight = r.formatted.map((t, i) => ({ ...t, position: i * 70 }))
    const kept = r.ts.removeOverlappingTS(tight, r.ts.labelRanks)
    expect(kept.map((t) => t.value)).toEqual([
      'Monday 14 December',
      '12h',
      'Tuesday 15 December',
      '12h',
      '18h',
    ])
  })

  it('tests centred text, so a short label next to a wide one survives', () => {
    // Left-anchored, "6h" would need 126 + 10px past the day label at 0;
    // centred, the two need (126 + 14) / 2 + 2 = 72px, and 80 is enough.
    const r = crowded()
    const pos = [0, 300, 400, 500, 600, 700, 800, 900]
    const arr = r.formatted.map((t, i) => ({ ...t, position: pos[i] }))
    arr[1] = { ...arr[1], position: 80 }
    const kept = r.ts.removeOverlappingTS(arr, r.ts.labelRanks)
    expect(kept.map((t) => t.value).slice(0, 2)).toEqual([
      'Monday 14 December',
      '6h',
    ])
  })

  it('leaves the default path alone when the option is off', () => {
    const minX = Date.UTC(2026, 11, 14)
    const r = labels(minX, minX + 47 * HOUR)
    expect(r.ts.labelRanks).toBe(null)
  })
})

describe('#5469 datetimeBoundaries: edge labels the layout blanks', () => {
  afterEach(() => vi.restoreAllMocks())

  // jsdom lays out no grid or text: space the ticks and give each character
  // 7px, so the thinning keeps them all and only the edge flags drop any.
  const spaced = (/** @type {any[]} */ raw) => {
    vi.spyOn(Graphics.prototype, 'getTextRects').mockImplementation((text) => ({
      width: String(text).length * 7,
      height: 14,
    }))
    return raw.map((t, i) => ({ ...t, position: i * 200 }))
  }

  // Midnight to midnight, the apexcharts-card `span.start: day` shape: the
  // only boundary ticks are the two edges.
  const dayRange = () => {
    const minX = Date.UTC(2026, 11, 14)
    return labels(minX, minX + 24 * HOUR, ON)
  }

  it('dates the first drawn tick when the boundary ticks are not drawn', () => {
    const r = dayRange()
    const last = r.values.length - 1
    expect(r.values[0]).toBe('14 Dec')
    expect(r.values[last]).toBe('15 Dec')

    const raw = r.ts.calculateTimeScaleTicks(
      Date.UTC(2026, 11, 14),
      Date.UTC(2026, 11, 15),
    )
    const values = r.ts.formatDates(raw, new Set([0, last])).map((t) => t.value)
    expect(values[1]).toMatch(/^14 Dec \d\d:00$/)
    expect(values.slice(2, last).every((v) => /^\d\d:00$/.test(v))).toBe(true)
    expect(r.ts.labelFirst).toBe(1)
    expect(r.ts.labelRanks[1]).toBeGreaterThan(r.ts.labelRanks[2])
  })

  it('drops blanked edge labels and lays out again', () => {
    const r = dayRange()
    const w = r.ts.w
    const raw = spaced(
      r.ts.calculateTimeScaleTicks(
        Date.UTC(2026, 11, 14),
        Date.UTC(2026, 11, 15),
      ),
    )
    vi.spyOn(r.ts.ctx, '_writeLayoutCoords').mockImplementation(() => {})
    // The first layout blanks both edges, as XAxis.additionalPaddingXLabels
    // does for a wide label at the grid edge; the second blanks nothing.
    const layout = vi
      .spyOn(Dimensions.prototype, 'plotCoords')
      .mockImplementation(() => {
        const first = layout.mock.calls.length === 1
        w.globals.skipFirstTimelinelabel = first
        w.globals.skipLastTimelinelabel = first
        return { layout: {} }
      })
    r.ts.recalcDimensionsBasedOnFormat(raw)
    expect(layout).toHaveBeenCalledTimes(2)
    const kept = w.labelData.timescaleLabels.map((t) => t.value)
    expect(kept[0]).toMatch(/^14 Dec \d\d:00$/)
    expect(kept).not.toContain('14 Dec')
    expect(kept).not.toContain('15 Dec')
  })

  it('lays out once when the option is off', () => {
    const minX = Date.UTC(2026, 11, 14)
    const r = labels(minX, minX + 24 * HOUR)
    const raw = spaced(r.ts.calculateTimeScaleTicks(minX, minX + 24 * HOUR))
    vi.spyOn(r.ts.ctx, '_writeLayoutCoords').mockImplementation(() => {})
    const layout = vi
      .spyOn(Dimensions.prototype, 'plotCoords')
      .mockImplementation(() => {
        r.ts.w.globals.skipFirstTimelinelabel = true
        r.ts.w.globals.skipLastTimelinelabel = true
        return { layout: {} }
      })
    r.ts.recalcDimensionsBasedOnFormat(raw)
    expect(layout).toHaveBeenCalledTimes(1)
    expect(r.ts.w.labelData.timescaleLabels.map((t) => t.value)).toEqual(
      r.values,
    )
  })

  it('stops once no label is left to take the date over', () => {
    const r = dayRange()
    const raw = spaced(
      r.ts.calculateTimeScaleTicks(
        Date.UTC(2026, 11, 14),
        Date.UTC(2026, 11, 15),
      ),
    )
    vi.spyOn(r.ts.ctx, '_writeLayoutCoords').mockImplementation(() => {})
    const layout = vi
      .spyOn(Dimensions.prototype, 'plotCoords')
      .mockImplementation(() => {
        r.ts.w.globals.skipFirstTimelinelabel = true
        return { layout: {} }
      })
    // A layout that blanks every first label: each pass past the cap hands
    // the date to the next drawn label, until only one is left.
    r.ts.recalcDimensionsBasedOnFormat(raw)
    expect(r.ts.w.labelData.timescaleLabels).toHaveLength(1)
    expect(layout.mock.calls.length).toBeLessThanOrEqual(raw.length)
  })
})

describe('#5469 datetimeBoundaries: crossing ranks', () => {
  it('gives no priority to a crossing whose text adds nothing', () => {
    // Weekly Mondays from Sep to Dec 2026: none falls on the 1st, and each
    // month change folds to the bare 'dd MMM' ("05 Oct", "02 Nov").
    const minX = Date.UTC(2026, 8, 3)
    const r = labels(minX, minX + 95 * DAY, ON, { tickAmount: 14 })
    expect(r.interval.unit).toBe('week')
    expect(r.values).toContain('05 Oct')
    expect(r.values).toContain('02 Nov')
    // The first tick carries the fallback; every other one is plain.
    expect(r.ts.labelRanks.slice(1).every((k) => k === 0)).toBe(true)
  })

  it('keeps the priority when the crossing adds the year', () => {
    const r = labels(Date.UTC(2026, 9, 20), Date.UTC(2027, 1, 17), ON)
    const i = r.values.indexOf('04 Jan 2027')
    expect(i).toBeGreaterThan(0)
    expect(r.ts.labelRanks[i]).toBeGreaterThan(0)
    const j = r.values.indexOf('09 Nov')
    expect(r.ts.labelRanks[j]).toBe(0)
  })
})

// An hourly chart from 06:00 over two days: midnight is the only boundary.
const hourlyChart = (
  labelOpts = {},
  { start, hours = 48, width = 800 } = {},
) => {
  const t0 = start ?? Date.UTC(2026, 11, 14, 6)
  const data = Array.from({ length: hours }, (_, i) => [t0 + i * HOUR, i])
  return createChartWithOptions({
    chart: { type: 'line', width },
    series: [{ data }],
    xaxis: { type: 'datetime', labels: { datetimeUTC: true, ...labelOpts } },
  })
}

describe('#5469 datetimeBoundaries: formatter metadata', () => {
  it('keeps the time scale and passes boundary, isFirst and defaultLabel', () => {
    const plain = hourlyChart(ON).w.labelData.timescaleLabels
    const calls = []
    const formatter = vi.fn((value, timestamp, opts) => {
      calls.push({ value, timestamp, ...opts })
      return `<${opts.defaultLabel}>`
    })
    const chart = hourlyChart({ ...ON, formatter })
    const drawn = chart.w.labelData.timescaleLabels

    expect(drawn.length).toBeGreaterThan(0)
    expect(drawn.map((t) => t.value)).toEqual(plain.map((t) => `<${t.value}>`))
    // Per tick calls carry the boundary. The only others are the size guess
    // made before the time scale exists (no tick index); the axis does not
    // call it again per label once the time scale has set the text.
    const perTick = calls.filter((c) => 'boundary' in c)
    expect(perTick.length).toBeGreaterThanOrEqual(drawn.length)
    expect(calls.every((c) => 'boundary' in c || c.i === undefined)).toBe(true)
    expect(perTick.every((c) => c.value === c.timestamp)).toBe(true)
    expect(perTick.every((c) => typeof c.isFirst === 'boolean')).toBe(true)
    expect(typeof perTick[0].dateFormatter).toBe('function')
    expect(
      perTick[0].dateFormatter(new Date(Date.UTC(2026, 0, 2)), 'dd MMM'),
    ).toBe('02 Jan')

    const byLabel = (v) => calls.find((c) => `<${c.defaultLabel}>` === v)
    const first = byLabel(drawn[0].value)
    expect(first).toMatchObject({ isFirst: true, boundary: null })
    expect(first.defaultLabel).toMatch(/^14 Dec \d\d:00$/)
    const midnight = byLabel('<15 Dec>')
    expect(midnight).toMatchObject({ isFirst: false, boundary: 'day' })
    expect(new Date(midnight.timestamp).getUTCHours()).toBe(0)
    const plainTick = calls.find((c) => /^\d\d:00$/.test(c.defaultLabel))
    expect(plainTick).toMatchObject({ isFirst: false, boundary: null })
  })

  it('lets the formatter return its own text per boundary', () => {
    const chart = hourlyChart({
      ...ON,
      formatter: (value, ts, opts) =>
        !('boundary' in opts)
          ? ''
          : opts.boundary === 'day'
            ? opts.dateFormatter(new Date(ts), 'ddd')
            : opts.isFirst
              ? opts.defaultLabel
              : opts.dateFormatter(new Date(ts), 'H\\h'),
    })
    const vals = chart.w.labelData.timescaleLabels.map((t) => t.value)
    expect(vals).toEqual([
      '14 Dec 06:00',
      '12h',
      '18h',
      'Tue',
      '6h',
      '12h',
      '18h',
      'Wed',
    ])
  })

  it('turns the time scale off with a formatter when the option is off', () => {
    const formatter = vi.fn(() => 'x')
    const chart = hourlyChart({ formatter })
    expect(chart.w.labelData.timescaleLabels).toEqual([])
    expect(formatter.mock.calls.some((c) => c[2] && 'boundary' in c[2])).toBe(
      false,
    )
  })

  it('turns the time scale off with a formatter when format is set', () => {
    const chart = hourlyChart({ ...ON, format: 'HH:mm', formatter: () => 'x' })
    expect(chart.w.labelData.timescaleLabels).toEqual([])
  })

  it('reports the boundary a crossing marks', () => {
    // A 2-day stride steps over Jan 1: the tick that enters 2027 says so.
    const r = labels(Date.UTC(2026, 11, 23), Date.UTC(2027, 0, 8), ON, {
      tickAmount: 8,
    })
    const i = r.values.indexOf('02 Jan 2027')
    expect(r.formatted[i].boundary).toBe('year')
    expect(r.formatted[0].boundary).toBe(null)
    expect(r.formatted[1].boundary).toBe(null)
  })
})

describe('#5469 datetimeBoundaries: the first drawn tick carries the context', () => {
  it('dates an hourly view that starts at 06:00', () => {
    const minX = Date.UTC(2026, 11, 14, 6)
    const r = labels(minX, minX + 40 * HOUR, ON)
    expect(r.values[0]).toBe('14 Dec 06:00')
    expect(r.values).toContain('15 Dec')
    expect(r.values.filter((v) => /Dec/.test(v))).toEqual([
      '14 Dec 06:00',
      '15 Dec',
    ])
    // Above plain labels, below the day label.
    const day = r.values.indexOf('15 Dec')
    expect(r.ts.labelRanks[0]).toBeGreaterThan(0)
    expect(r.ts.labelRanks[0]).toBeLessThan(r.ts.labelRanks[day])
  })

  it('dates the next tick when the first boundary label is not drawn', () => {
    // 47 hours from midnight: the opening "14 Dec" is blanked at the edge,
    // and the next drawn tick names the day while "15 Dec" stays a boundary.
    const minX = Date.UTC(2026, 11, 14)
    const r = labels(minX, minX + 47 * HOUR, ON)
    expect(r.values[0]).toBe('14 Dec')
    const raw = r.ts.calculateTimeScaleTicks(minX, minX + 47 * HOUR)
    const values = r.ts.formatDates(raw, new Set([0])).map((t) => t.value)
    expect(values[1]).toMatch(/^14 Dec \d\d:00$/)
    expect(values).toContain('15 Dec')
    expect(r.ts.labelFirst).toBe(1)
  })

  it('keeps the date when a dropped midnight label opens a one-day axis', () => {
    // Every tick falls on 31 Dec, so the range alone adds no date: the
    // dropped "31 Dec" passes it to the next drawn tick.
    const minX = Date.UTC(2026, 11, 31)
    const r = labels(minX, minX + 21 * HOUR, ON)
    expect(r.values[0]).toBe('31 Dec')
    expect(r.values.slice(1).every((v) => /^\d\d:00$/.test(v))).toBe(true)
    const raw = r.ts.calculateTimeScaleTicks(minX, minX + 21 * HOUR)
    const values = r.ts.formatDates(raw, new Set([0])).map((t) => t.value)
    expect(values[1]).toMatch(/^31 Dec \d\d:00$/)
    expect(values.slice(2).every((v) => /^\d\d:00$/.test(v))).toBe(true)
    expect(r.ts.labelFirst).toBe(1)
  })

  it('keeps the year when a dropped year label opens the axis', () => {
    const minX = Date.UTC(2027, 0, 1)
    const r = labels(minX, minX + 21 * HOUR, ON)
    expect(r.values[0]).toBe('2027')
    const raw = r.ts.calculateTimeScaleTicks(minX, minX + 21 * HOUR)
    const values = r.ts.formatDates(raw, new Set([0])).map((t) => t.value)
    expect(values[1]).toMatch(/^01 Jan 2027 \d\d:00$/)
  })

  // Runs the layout loop with every tick spaced `gap` px apart and the
  // layout never blanking an edge label.
  const relayout = (r, minX, maxX, gap) => {
    const w = r.ts.w
    const raw = r.ts
      .calculateTimeScaleTicks(minX, maxX)
      .map((t, i) => ({ ...t, position: i * gap }))
    vi.spyOn(r.ts.ctx, '_writeLayoutCoords').mockImplementation(() => {})
    vi.spyOn(Dimensions.prototype, 'plotCoords').mockImplementation(() => {
      w.globals.skipFirstTimelinelabel = false
      w.globals.skipLastTimelinelabel = false
      return { layout: {} }
    })
    r.ts.recalcDimensionsBasedOnFormat(raw)
    vi.restoreAllMocks()
    return { raw, kept: w.labelData.timescaleLabels.map((t) => t.value) }
  }
  const sevenPx = () =>
    vi.spyOn(Graphics.prototype, 'getTextRects').mockImplementation((text) => ({
      width: String(text).length * 7,
      height: 14,
    }))

  it('drops a wide first label for the next day, never the reverse', () => {
    const minX = Date.UTC(2026, 11, 14, 21)
    const r = labels(minX, minX + 30 * HOUR, ON)
    expect(r.values[0]).toBe('14 Dec 21:00')
    expect(r.values[1]).toBe('15 Dec')
    sevenPx()
    // 40px apart: the first label (84px) and the midnight one (42px) clash.
    const tight = r.formatted.map((t, i) => ({ ...t, position: i * 40 }))
    const kept = r.ts.removeOverlappingTS(tight, r.ts.labelRanks)
    expect(kept[0].value).toBe('15 Dec')
    // The layout loop then makes the day label the first drawn tick.
    const { kept: drawn } = relayout(r, minX, minX + 30 * HOUR, 40)
    expect(drawn[0]).toBe('15 Dec')
    expect(r.ts.labelFirst).toBe(1)
  })

  it('names every day with drawn ticks on a crowded hourly axis', () => {
    // 72 hours from 14:00 at about 50px a tick: "14 Dec 18:00" used to
    // push out "15 Dec", leaving the 15th undated.
    const minX = Date.UTC(2026, 11, 14, 14)
    const maxX = minX + 72 * HOUR
    const r = labels(minX, maxX, ON, { tickAmount: 12 })
    expect(r.values[0]).toMatch(/^14 Dec \d\d:00$/)
    sevenPx()
    const { raw, kept } = relayout(r, minX, maxX, 50)
    const days = r.ts.w.labelData.timescaleLabels.map((t) =>
      t.dateString.slice(8, 10),
    )
    for (const d of new Set(days)) {
      expect(kept.some((v) => v.startsWith(`${d} Dec`))).toBe(true)
    }
    expect(kept).toContain('15 Dec')
    expect(raw.length).toBeGreaterThan(kept.length)
  })

  it('shows the new year when a wide first label clashes with it', () => {
    // A weekly stride from 28 Dec: the first label "28 Dec 2026" and the
    // crossing "04 Jan 2027" cannot both fit; the year must stay named.
    const minX = Date.UTC(2026, 11, 26)
    const maxX = minX + 40 * DAY
    const r = labels(minX, maxX, ON, { tickAmount: 6 })
    sevenPx()
    const { kept } = relayout(r, minX, maxX, 60)
    expect(kept.some((v) => /2027/.test(v))).toBe(true)
    expect(kept[0]).toMatch(/\d{4}/)
  })

  it('moves isFirst to the next tick when the edge pass drops the first', () => {
    const minX = Date.UTC(2026, 11, 14)
    const seen = []
    const r = labels(minX, minX + 24 * HOUR, {
      ...ON,
      formatter: (v, ts, opts) => {
        if (opts.isFirst) seen.push(ts)
        return opts.defaultLabel
      },
    })
    const w = r.ts.w
    const raw = r.ts
      .calculateTimeScaleTicks(minX, minX + 24 * HOUR)
      .map((t, i) => ({ ...t, position: i * 200 }))
    vi.spyOn(Graphics.prototype, 'getTextRects').mockImplementation((text) => ({
      width: String(text).length * 7,
      height: 14,
    }))
    vi.spyOn(r.ts.ctx, '_writeLayoutCoords').mockImplementation(() => {})
    const layout = vi
      .spyOn(Dimensions.prototype, 'plotCoords')
      .mockImplementation(() => {
        w.globals.skipFirstTimelinelabel = layout.mock.calls.length === 1
        w.globals.skipLastTimelinelabel = false
        return { layout: {} }
      })
    seen.length = 0
    r.ts.recalcDimensionsBasedOnFormat(raw)
    vi.restoreAllMocks()
    expect(seen).toEqual([raw[0].timestamp, raw[1].timestamp])
    const kept = w.labelData.timescaleLabels
    expect(kept[0].value).toMatch(/^14 Dec \d\d:00$/)
  })
})

describe('#5469 datetimeBoundaries: Jan 1 on an hourly axis', () => {
  it('takes the year format, the coarsest boundary', () => {
    const minX = Date.UTC(2026, 11, 31, 12)
    const r = labels(minX, minX + 24 * HOUR, ON)
    expect(r.interval.unit).toBe('hour')
    const i = r.timestamps.indexOf(Date.UTC(2027, 0, 1))
    expect(i).toBeGreaterThan(0)
    expect(r.values[i]).toBe('2027')
    expect(r.formatted[i].boundary).toBe('year')
    expect(r.values[0]).toBe('31 Dec 2026 12:00')
  })

  it('names the opening year when the first tick is a day boundary', () => {
    const minX = Date.UTC(2026, 11, 31)
    const r = labels(minX, minX + 36 * HOUR, ON)
    expect(r.formatted[0].boundary).toBe('day')
    expect(r.values[0]).toBe('31 Dec 2026')
    expect(r.values).toContain('2027')
    // Inside one year the day label stays bare.
    const dec = Date.UTC(2026, 11, 14)
    expect(labels(dec, dec + 36 * HOUR, ON).values[0]).toBe('14 Dec')
  })

  it('names the opening year when the first tick is a month boundary', () => {
    const minX = Date.UTC(2026, 11, 1)
    const r = labels(minX, minX + 35 * DAY, ON, { tickAmount: 35 })
    expect(r.interval.unit).toBe('day')
    expect(r.formatted[0].boundary).toBe('month')
    expect(r.values[0]).toBe('Dec 2026')
  })
})

describe('#5469 datetimeBoundaries: boundary label styling hook', () => {
  const boundaryNodes = (chart) => [
    ...chart.w.dom.baseEl.querySelectorAll('.apexcharts-xaxis-label-boundary'),
  ]

  it('marks drawn boundary labels with a class and data-boundary', () => {
    const chart = hourlyChart(ON)
    const nodes = boundaryNodes(chart)
    expect(nodes.length).toBeGreaterThan(0)
    for (const n of nodes) {
      expect(n.classList.contains('apexcharts-xaxis-label')).toBe(true)
      expect(n.getAttribute('data-boundary')).toBe('day')
      expect(n.textContent).toMatch(/^1[56] Dec/)
    }
    // The first tick carries the date but is not a boundary.
    const all = [
      ...chart.w.dom.baseEl.querySelectorAll('.apexcharts-xaxis-label'),
    ]
    expect(all[0].textContent).toMatch(/^14 Dec \d\d:00/)
    expect(all[0].hasAttribute('data-boundary')).toBe(false)
  })

  it('adds nothing when the option is off', () => {
    const chart = hourlyChart()
    expect(boundaryNodes(chart)).toHaveLength(0)
    expect(chart.w.dom.baseEl.querySelector('[data-boundary]')).toBe(null)
  })
})

describe('#5469 datetimeBoundaries: horizontal timeline', () => {
  it('marks boundary labels and hands the formatter timestamps only', () => {
    const values = []
    const t0 = Date.UTC(2026, 11, 14, 6)
    const chart = createChartWithOptions({
      chart: { type: 'rangeBar', width: 800 },
      plotOptions: { bar: { horizontal: true } },
      series: [
        {
          data: [
            { x: 'a', y: [t0, t0 + 20 * HOUR] },
            { x: 'b', y: [t0 + 10 * HOUR, t0 + 40 * HOUR] },
          ],
        },
      ],
      xaxis: {
        type: 'datetime',
        labels: {
          datetimeUTC: true,
          ...ON,
          formatter: (v, ts, opts) => {
            values.push(v)
            return opts && 'boundary' in opts ? opts.defaultLabel : ''
          },
        },
      },
    })
    const ts = chart.w.labelData.timescaleLabels
    expect(ts.length).toBeGreaterThan(0)
    expect(values.every((v) => typeof v !== 'object')).toBe(true)
    const nodes = [
      ...chart.w.dom.baseEl.querySelectorAll(
        '.apexcharts-xaxis-label-boundary',
      ),
    ]
    expect(nodes.length).toBeGreaterThan(0)
    expect(nodes.every((n) => n.getAttribute('data-boundary') === 'day')).toBe(
      true,
    )
  })
})

describe('#5469 datetimeBoundaries: boundary labels under SSR', () => {
  let saved
  beforeEach(() => {
    saved = [global.window, global.document, global.navigator]
    global.window = undefined
    global.document = undefined
    global.navigator = undefined
    BrowserAPIs._resetShim()
  })
  afterEach(() => {
    ;[global.window, global.document, global.navigator] = saved
    BrowserAPIs._resetShim()
  })

  const render = (labelOpts) => {
    const t0 = Date.UTC(2026, 11, 14, 6)
    return SSRRenderer.renderToString({
      chart: { type: 'line', width: 800, height: 300 },
      series: [
        { data: Array.from({ length: 48 }, (_, i) => [t0 + i * HOUR, i]) },
      ],
      xaxis: { type: 'datetime', labels: { datetimeUTC: true, ...labelOpts } },
    })
  }

  it('keeps the class and data-boundary in the markup', async () => {
    const svg = await render(ON)
    const tags = svg.match(/<text[^>]*apexcharts-xaxis-label-boundary[^>]*>/g)
    expect(tags.length).toBeGreaterThan(0)
    for (const tag of tags) expect(tag).toMatch(/ data-boundary="day"/)
    expect(svg).toMatch(/>15 Dec</)
  })

  it('adds neither when the option is off', async () => {
    const svg = await render({})
    expect(svg).not.toContain('apexcharts-xaxis-label-boundary')
    expect(svg).not.toContain('data-boundary')
  })
})

describe('#5469 datetimeBoundaries: a first tick left of the plot', () => {
  afterEach(() => vi.restoreAllMocks())

  // Monthly ticks 100px apart from `shift`, 7px a character, and a layout
  // that blanks no edge label: only the left-of-grid test can drop one.
  const run = (/** @type {number} */ shift) => {
    const minX = Date.UTC(2027, 0, 1)
    const maxX = Date.UTC(2028, 1, 5)
    const r = labels(minX, maxX, ON, { tickAmount: 13 })
    const w = r.ts.w
    vi.spyOn(Graphics.prototype, 'getTextRects').mockImplementation((text) => ({
      width: String(text).length * 7,
      height: 14,
    }))
    const raw = r.ts
      .calculateTimeScaleTicks(minX, maxX)
      .map((t, i) => ({ ...t, position: shift + i * 100 }))
    vi.spyOn(r.ts.ctx, '_writeLayoutCoords').mockImplementation(() => {})
    vi.spyOn(Dimensions.prototype, 'plotCoords').mockImplementation(() => {
      w.globals.skipFirstTimelinelabel = false
      w.globals.skipLastTimelinelabel = false
      return { layout: {} }
    })
    r.ts.recalcDimensionsBasedOnFormat(raw)
    return { r, kept: w.labelData.timescaleLabels.map((t) => t.value) }
  }

  it('passes the year on when XAxis would not draw the year label', () => {
    // "2027" is 28px wide: centred at -15 it ends at -1, wholly outside.
    const { r, kept } = run(-15)
    expect(r.interval.unit).toBe('month')
    expect(kept[0]).toBe('Feb 2027')
    expect(kept).not.toContain('2027')
    expect(r.ts.labelFirst).toBe(1)
  })

  it('keeps the year label while part of it shows', () => {
    const { r, kept } = run(-13)
    expect(kept[0]).toBe('2027')
    expect(kept[1]).toBe('Feb')
    expect(r.ts.labelFirst).toBe(0)
  })

  it('shares the predicate XAxis uses to skip a label', () => {
    expect(AxesUtils.isLeftOfGrid(-15, 28)).toBe(true)
    expect(AxesUtils.isLeftOfGrid(-14, 28)).toBe(false)
  })
})

describe('#5469 datetimeBoundaries: a weekday-only day format', () => {
  // A weekday names no date, so a label that adds the month or year shows
  // the date in its place ('dd MMM'), decided once by the format: never
  // "Wed 24 Feb", which is wider and was shortened during layout before.
  // Plain ticks keep the weekday.
  const ddd = { ...ON, datetimeFormatter: { day: 'ddd' } }
  const WEEKDAY_DATE = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]* \d/

  it('shows the date, not the weekday, where it adds the month', () => {
    for (const day of ['ddd', 'dddd']) {
      const minX = Date.UTC(2027, 1, 24)
      const r = labels(minX, minX + 10 * DAY, {
        ...ON,
        datetimeFormatter: { day },
      })
      expect(r.interval.unit).toBe('day')
      expect(r.values[0]).toBe('24 Feb')
      expect(r.values[1]).toBe(day === 'ddd' ? 'Thu' : 'Thursday')
      expect(r.values).toContain('Mar')
    }
  })

  it('dates the opening label and a crossing into a new year', () => {
    const minX = Date.UTC(2026, 11, 10)
    const r = labels(minX, minX + 45 * DAY, ddd)
    expect(r.values[0]).toMatch(/^\d\d Dec 2026$/)
    const cross = r.formatted.find(
      (t, i) => i > 0 && t.year !== r.formatted[i - 1].year,
    )
    expect(cross.value).toMatch(/^(\d\d Jan 2027|2027)$/)
    expect(r.values.some((v) => WEEKDAY_DATE.test(v))).toBe(false)
    expect(r.values.some((v) => /^[A-Z][a-z]{2}$/.test(v))).toBe(true)
  })

  it('dates a month crossing on a week stride without the weekday', () => {
    // Weekly Mondays from Sep to Dec 2026: none falls on the 1st, so each
    // month change folds to its date ("05 Oct", not "Mon 05 Oct").
    const minX = Date.UTC(2026, 8, 3)
    const r = labels(minX, minX + 95 * DAY, ddd, { tickAmount: 14 })
    expect(r.interval.unit).toBe('week')
    expect(r.values).toContain('05 Oct')
    expect(r.values).toContain('02 Nov')
    expect(r.values).toContain('Mon')
    expect(r.values.some((v) => WEEKDAY_DATE.test(v))).toBe(false)
  })

  it('puts the date, not the weekday, before the time on an hourly axis', () => {
    // The opening label of 13 hours over New Year, and every label once
    // the edge drops ticks before it: "31 Dec 2026 19:00", never
    // "Thu 31 Dec 2026 19:00".
    const minX = Date.UTC(2026, 11, 31, 18)
    const r = labels(minX, minX + 12 * HOUR, ddd)
    expect(r.interval.unit).toBe('hour')
    expect(r.values[0]).toBe('31 Dec 2026 18:00')
    const raw = r.ts.calculateTimeScaleTicks(minX, minX + 12 * HOUR)
    for (const n of [1, 3]) {
      const ex = new Set(Array.from({ length: n }, (_, i) => i))
      const values = r.ts.formatDates(raw, ex).map((t) => t.value)
      expect(values[n]).toMatch(/^31 Dec 2026 \d\d:00$/)
    }
  })

  it('keeps the year a weekday-only format shows', () => {
    // 'dddd yyyy' over Jan to Feb 2027: the dated label keeps the year the
    // user asked for, even though the range stays inside one year.
    for (const day of ['dddd yyyy', 'ddd yyyy']) {
      const minX = Date.UTC(2027, 0, 30, 7)
      const r = labels(minX, minX + 60 * HOUR, {
        ...ON,
        datetimeFormatter: { day },
      })
      expect(r.interval.unit).toBe('hour')
      expect(r.values[0]).toMatch(/^30 Jan 2027 \d\d:00$/)
    }
  })

  it('keeps the weekday when the axis stays inside one month', () => {
    const minX = Date.UTC(2027, 1, 1, 6)
    const r = labels(minX, minX + 72 * HOUR, ddd)
    expect(r.values[0]).toMatch(/^Mon \d\d:00$/)
    expect(r.values).toContain('Tue')
  })

  it('reads a format with a day of the month as a date already', () => {
    for (const [day, first] of [
      ['d', '24 Feb'],
      ['dd', '24 Feb'],
      ['ddd d', 'Wed 24 Feb'],
      ['ddd dd', 'Wed 24 Feb'],
      ['\\D\\a\\y d', 'Day 24 Feb'],
    ]) {
      const minX = Date.UTC(2027, 1, 24)
      const r = labels(minX, minX + 10 * DAY, {
        ...ON,
        datetimeFormatter: { day },
      })
      expect(r.values[0]).toBe(first)
    }
  })
})

describe('#5469 datetimeBoundaries: the month on hour strides', () => {
  const dd = { ...ON, datetimeFormatter: { day: 'dd' } }

  it('names the month a dropped month label marked', () => {
    const minX = Date.UTC(2027, 1, 1)
    const r = labels(minX, minX + 24 * HOUR, dd)
    expect(r.interval.unit).toBe('hour')
    expect(r.formatted[0].boundary).toBe('month')
    const raw = r.ts.calculateTimeScaleTicks(minX, minX + 24 * HOUR)
    const values = r.ts.formatDates(raw, new Set([0])).map((t) => t.value)
    expect(values[1]).toMatch(/^01 Feb \d\d:00$/)
    expect(values.slice(2).every((v) => /^(\d\d:00|02)$/.test(v))).toBe(true)
  })

  it('names the month and year a dropped year label marked', () => {
    const minX = Date.UTC(2027, 0, 1)
    const r = labels(minX, minX + 24 * HOUR, dd)
    const raw = r.ts.calculateTimeScaleTicks(minX, minX + 24 * HOUR)
    const values = r.ts.formatDates(raw, new Set([0])).map((t) => t.value)
    expect(values[1]).toMatch(/^01 Jan 2027 \d\d:00$/)
  })

  it('passes the whole date on when a widened day label is dropped (New York)', () => {
    // 72 hours from 30 Dec 00:00 local: the opening day label gains the
    // month, and if the edge drops it the next tick carries all of it.
    const minX = Date.UTC(2026, 11, 30, 5)
    const opts = { ...dd, datetimeUTC: false }
    const r = labels(minX, minX + 72 * HOUR, opts, { tz: 'America/New_York' })
    expect(r.formatted[0].boundary).toBe('day')
    expect(r.values[0]).toBe('30 Dec 2026')
    const raw = r.ts.calculateTimeScaleTicks(minX, minX + 72 * HOUR)
    const values = r.ts.formatDates(raw, new Set([0])).map((t) => t.value)
    expect(values[1]).toMatch(/^30 Dec 2026 \d\d:00$/)
  })

  it('leaves the default day format and the option-off axis alone', () => {
    const minX = Date.UTC(2027, 0, 1)
    const r = labels(minX, minX + 24 * HOUR, ON)
    const raw = r.ts.calculateTimeScaleTicks(minX, minX + 24 * HOUR)
    const values = r.ts.formatDates(raw, new Set([0])).map((t) => t.value)
    expect(values[1]).toMatch(/^01 Jan 2027 \d\d:00$/)
    const off = labels(minX, minX + 24 * HOUR, {
      datetimeFormatter: { day: 'dd' },
    })
    // Off keeps the v8 fold: the bare day before the time, no month.
    expect(off.values.every((v) => /^\d\d( 2027)? \d\d:00$/.test(v))).toBe(true)
  })
})

describe('#5469 datetimeBoundaries: the documented first-tick examples', () => {
  // types/apexcharts.d.ts quotes these for xaxis.labels.datetimeBoundaries.
  it('adds the month to a bare day format', () => {
    const minX = Date.UTC(2027, 0, 5)
    const dd = { datetimeFormatter: { day: 'dd' } }
    const on = labels(minX, minX + 120 * DAY, { ...ON, ...dd })
    expect(on.values[0]).toMatch(/^\d\d Jan$/)
    const off = labels(minX, minX + 120 * DAY, dd)
    expect(off.values[0]).toMatch(/^\d\d$/)
  })

  it('shows the date in place of a weekday-only format', () => {
    const minX = Date.UTC(2027, 0, 5)
    const r = labels(minX, minX + 120 * DAY, {
      ...ON,
      datetimeFormatter: { day: 'ddd' },
    })
    expect(r.values[0]).toMatch(/^\d\d Jan$/)
  })

  it('puts the date with the month before the time on an hourly axis', () => {
    const minX = Date.UTC(2027, 0, 30, 5)
    const r = labels(minX, minX + 72 * HOUR, {
      ...ON,
      datetimeFormatter: { day: 'dd' },
    })
    expect(r.values[0]).toBe('30 Jan 06:00')
  })
})

describe('#5469 datetimeBoundaries: a first label blanked at the edge', () => {
  afterEach(() => vi.restoreAllMocks())
  const dd = { ...ON, datetimeFormatter: { day: 'dd' } }

  // Ticks `gap` px apart, 7px a character, and a layout that blanks the
  // first label when it reaches more than `edge` px past the left edge, as
  // dimensions/XAxis does for a wide label at the grid edge.
  const layout = (r, minX, maxX, gap, edge = 10) => {
    const w = r.ts.w
    vi.spyOn(Graphics.prototype, 'getTextRects').mockImplementation((text) => ({
      width: String(text).length * 7,
      height: 14,
    }))
    const raw = r.ts
      .calculateTimeScaleTicks(minX, maxX)
      .map((t, i) => ({ ...t, position: i * gap }))
    vi.spyOn(r.ts.ctx, '_writeLayoutCoords').mockImplementation(() => {})
    const plot = vi
      .spyOn(Dimensions.prototype, 'plotCoords')
      .mockImplementation(() => {
        const first = w.labelData.timescaleLabels[0]
        w.globals.skipFirstTimelinelabel =
          first.position - (String(first.value).length * 7) / 2 < -edge
        w.globals.skipLastTimelinelabel = false
        return { layout: {} }
      })
    r.ts.recalcDimensionsBasedOnFormat(raw)
    return {
      plot,
      kept: w.labelData.timescaleLabels,
      blanked: w.globals.skipFirstTimelinelabel,
    }
  }

  it('hands the opening date on with its month', () => {
    // "10 Dec 2026" (77px) pokes out of the edge, so a later tick names the
    // month and year, not a bare "11 2026".
    const minX = Date.UTC(2026, 11, 10)
    const r = labels(minX, minX + 30 * DAY, dd)
    expect(r.values[0]).toBe('10 Dec 2026')
    const { kept, blanked } = layout(r, minX, minX + 30 * DAY, 20)
    expect(blanked).toBe(false)
    expect(kept[0].value).toMatch(/^1\d Dec 2026$/)
    expect(r.ts.labelFirst).toBeGreaterThan(0)
  })

  it('hands a day label on as the full date on an hourly axis', () => {
    // "30 Dec 2026" on midnight is blanked, so the next tick carries the
    // whole date before its time.
    const minX = Date.UTC(2026, 11, 30)
    const r = labels(minX, minX + 72 * HOUR, dd)
    expect(r.values[0]).toBe('30 Dec 2026')
    const { kept, blanked } = layout(r, minX, minX + 72 * HOUR, 200, 30)
    expect(blanked).toBe(false)
    expect(kept[0].value).toMatch(/^30 Dec 2026 \d\d:00$/)
    expect(kept.map((t) => t.value)).toContain('31')
  })

  it('never ends the layout on a blanked first label at the pass cap', () => {
    // 8px apart from 31 Dec 02:00: "31 Dec 2026 02:00" (119px) needs its
    // tick 60px in, more ticks than the per-tick passes reach before the
    // cap. Past it, the date skips to the first tick that fits it, still
    // short of the 2027 label it would collide with further in.
    const minX = Date.UTC(2026, 11, 31, 2)
    const maxX = minX + 30 * HOUR
    const r = labels(minX, maxX, dd, { tickAmount: 30 })
    expect(r.interval).toMatchObject({ unit: 'hour', step: 1 })
    const { plot, kept, blanked } = layout(r, minX, maxX, 8, 0)
    expect(blanked).toBe(false)
    expect(kept[0].value).toMatch(/^31 Dec 2026 \d\d:00$/)
    expect(plot.mock.calls.length).toBeLessThanOrEqual(6)
  })

  it('always leaves the label carrying the date drawn', () => {
    const cases = [
      [Date.UTC(2026, 11, 31, 18), 12 * HOUR, dd],
      [Date.UTC(2026, 11, 30, 5), 72 * HOUR, dd],
      [Date.UTC(2026, 11, 10), 30 * DAY, dd],
      [
        Date.UTC(2027, 1, 24),
        10 * DAY,
        { ...ON, datetimeFormatter: { day: 'ddd' } },
      ],
      [
        Date.UTC(2026, 11, 30, 5),
        72 * HOUR,
        { ...ON, datetimeFormatter: { day: '\\D\\a\\y d' } },
      ],
    ]
    for (const [minX, span, opts] of cases) {
      for (const gap of [2, 4, 7, 10, 15, 20, 30]) {
        for (const edge of [0, 10, 30]) {
          vi.restoreAllMocks()
          const r = labels(minX, minX + span, opts)
          const { kept, blanked } = layout(r, minX, minX + span, gap, edge)
          if (kept.length >= 2) expect(blanked).toBe(false)
        }
      }
    }
  })
})
