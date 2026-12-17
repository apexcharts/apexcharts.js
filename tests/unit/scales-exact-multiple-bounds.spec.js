import { createChartWithOptions } from './utils/utils.js'

// 0.3 / 0.1 is 2.9999999999999996 and 0.07 / 0.01 is 7.000000000000001, so
// flooring or ceiling the quotient added a tick below or above data that
// already sits on a step. [3, 5, 7] gives 3..7, but [0.3, 0.5, 0.7] gave 0.2..0.7.
describe('y-axis bounds on an exact multiple of the step', () => {
  const ticks = (data, yaxis = {}) =>
    createChartWithOptions({
      chart: { type: 'line', height: 300, width: 500 },
      series: [{ data }],
      yaxis,
    }).w.globals.yAxisScale[0].result

  it('does not add a tick below the data', () => {
    expect(ticks([0.3, 0.5, 0.7])).toEqual([0.3, 0.4, 0.5, 0.6, 0.7])
    expect(ticks([0.6, 1.2])).toEqual([0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2])
    expect(ticks([0.3, 0.5, 0.7], { max: 0.7 })).toEqual([
      0.3, 0.4, 0.5, 0.6, 0.7,
    ])
  })

  it('does not add a tick above the data', () => {
    expect(ticks([0.03, 0.07])).toEqual([0.03, 0.04, 0.05, 0.06, 0.07])
    expect(ticks([-0.7, -0.3])).toEqual([-0.7, -0.6, -0.5, -0.4, -0.3])
    expect(ticks([0.03, 0.07], { min: 0.03 })).toEqual([
      0.03, 0.04, 0.05, 0.06, 0.07,
    ])
  })

  it('keeps off-step data inside the axis at large offsets', () => {
    const cases = [
      [1e14 + 0.3, 1e14 + 0.7],
      [29873769809393.55, 29873769809396.55],
      [743376296132.8772, 743376296132.8822],
    ]
    cases.forEach((data) => {
      const scale = ticks(data)
      expect(scale[0]).toBeLessThanOrEqual(Math.min(...data))
      expect(scale[scale.length - 1]).toBeGreaterThanOrEqual(Math.max(...data))
    })
  })

  it('still pads data between steps', () => {
    expect(ticks([0.31, 0.69])).toEqual([0.3, 0.4, 0.5, 0.6, 0.7])
  })

  it('keeps more than one tick when the spread is far narrower than a step', () => {
    expect(
      ticks([99.9999999999999, 100.0000000000001, 100], { stepSize: 10 }),
    ).toEqual([90, 100, 110])

    const scale = ticks([1e8 - 1e-7, 1e8, 1e8 + 1e-7], { stepSize: 1 })
    expect(scale.length).toBeGreaterThan(1)
    expect(scale[0]).toBeLessThan(scale[scale.length - 1])
  })
})
