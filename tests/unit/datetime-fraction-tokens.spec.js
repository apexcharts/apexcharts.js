import DateTime from '../../src/utils/DateTime.js'

// ff and f are the leading digits of fff. Rounding them instead printed
// 995 ms as ".100" and 950 ms as ".10", a tenth of a second where the time
// was nearly a whole one, since nothing carried into the seconds.

const locale = { months: [], shortMonths: [], days: [], shortDays: [] }
const dt = (utc) =>
  new DateTime({
    config: { xaxis: { labels: { datetimeUTC: utc } } },
    globals: { locale },
  })

describe('formatDate fraction-of-second tokens', () => {
  it.each([
    [0, '05.000', '05.00', '05.0'],
    [149, '05.149', '05.14', '05.1'],
    [950, '05.950', '05.95', '05.9'],
    [995, '05.995', '05.99', '05.9'],
    [999, '05.999', '05.99', '05.9'],
  ])('%i ms', (ms, fff, ff, f) => {
    const d = new Date(Date.UTC(2024, 0, 2, 3, 4, 5, ms))
    for (const utc of [true, false]) {
      expect(dt(utc).formatDate(d, 'ss.fff')).toBe(fff)
      expect(dt(utc).formatDate(d, 'ss.ff')).toBe(ff)
      expect(dt(utc).formatDate(d, 'ss.f')).toBe(f)
    }
  })
})
