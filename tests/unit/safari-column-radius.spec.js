import Helpers from '../../src/charts/common/bar/Helpers.js'
import Utils from '../../src/utils/Utils.js'

const scenarios = [
  { browser: 'Safari', safari: true, stacked: false, curves: true },
  { browser: 'Safari', safari: true, stacked: true, curves: false },
  { browser: 'other', safari: false, stacked: false, curves: true },
  { browser: 'other', safari: false, stacked: true, curves: true },
]

describe('Safari column corner workaround', () => {
  afterEach(() => vi.restoreAllMocks())

  it.each(scenarios)(
    '$browser with stacked=$stacked enables curves=$curves',
    ({ safari, stacked, curves }) => {
      vi.spyOn(Utils, 'isSafari').mockReturnValue(safari)
      const series = stacked ? [[10, 20, 30], [5, 10, 15]] : [[10, 20, 30]]
      const w = {
        config: {
          chart: { type: 'bar', stacked },
          plotOptions: { bar: { borderRadius: 8, borderRadiusWhenStacked: 'last' } },
        },
        globals: { isBarHorizontal: false },
        axisFlags: { isXNumeric: false },
        labelData: { labels: ['a', 'b', 'c'], seriesGroups: [] },
        seriesData: { series },
      }
      const helpers = new Helpers({ w })
      helpers.initVariables(series)
      const corners = helpers.arrBorderRadius.flat()
      expect(corners).toHaveLength(series.length * 3)
      expect(corners.some((corner) => corner !== 'none')).toBe(curves)
    },
  )
})
