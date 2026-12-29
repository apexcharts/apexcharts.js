import { afterEach, describe, expect, it, vi } from 'vitest'
import { createChartWithOptions } from './utils/utils.js'
import Graphics from '../../src/modules/Graphics.js'
import AxesUtils from '../../src/modules/axes/AxesUtils.js'
import XAxis from '../../src/modules/axes/XAxis.js'

// A crowded category axis blanks most of its labels, but it measured every one
// of them first, and then read the centre of each label and turned it before
// reading the next. Both cost a layout of the whole SVG per category. It now
// measures a label when its size is needed, and reads every centre before it
// turns the first label. What it draws is unchanged.

const CHAR_W = 7
const CATEGORIES = Array.from({ length: 300 }, (_, i) => `minute ${1000 + i}`)

// jsdom has no text layout: give every string a width proportional to its
// length.
function mockTextRects() {
  vi.spyOn(Graphics.prototype, 'getTextRects').mockImplementation((text) => ({
    width: String(text).length * CHAR_W,
    height: 14,
  }))
}

function crowdedChart(labels = {}, xaxis = {}) {
  return createChartWithOptions({
    chart: { type: 'line', width: 600, height: 300, toolbar: { show: false } },
    series: [{ name: 'S', data: CATEGORIES.map((_, i) => i % 50) }],
    xaxis: { categories: CATEGORIES, labels, ...xaxis },
  })
}

function drawnLabels(chart) {
  return Array.from(
    chart.w.dom.baseEl.querySelectorAll('.apexcharts-xaxis-label tspan'),
  )
    .map((el) => el.textContent)
    .filter((text) => text !== '')
}

let chart = null
afterEach(() => {
  vi.restoreAllMocks()
  chart?.destroy()
  chart = null
})

describe('a crowded category axis', () => {
  it('measures the labels it draws and none it blanks', () => {
    mockTextRects()
    const measure = vi.spyOn(AxesUtils.prototype, 'labelTextRect')
    chart = crowdedChart()
    expect(chart.w.layout.rotateXLabels).toBe(true)

    const drawn = drawnLabels(chart)
    // Crowded: some labels are drawn, and most are not.
    expect(drawn.length).toBeGreaterThan(5)
    expect(drawn.length).toBeLessThan(CATEGORIES.length / 2)

    const measured = measure.mock.calls.map(([text]) => text)
    expect(measured.length).toBeGreaterThan(0)
    expect(measured.filter((text) => !drawn.includes(text))).toEqual([])
    // Each at most once.
    expect(new Set(measured).size).toBe(measured.length)
  })

  it('measures next to nothing where tickAmount picks the labels', () => {
    mockTextRects()
    const measure = vi.spyOn(AxesUtils.prototype, 'labelTextRect')
    chart = crowdedChart({}, { tickAmount: 10 })
    expect(drawnLabels(chart).length).toBeGreaterThan(5)
    // Only a label centred left of the grid is asked for its size.
    expect(measure.mock.calls.length).toBeLessThanOrEqual(1)
  })

  it('reads every centre before it turns the first label', () => {
    mockTextRects()
    chart = crowdedChart()
    const log = []
    const center = Graphics.prototype.rotateAroundCenter
    vi.spyOn(Graphics.prototype, 'rotateAroundCenter').mockImplementation(
      function (el) {
        log.push('R')
        return center.call(this, el)
      },
    )
    const set = Element.prototype.setAttribute
    vi.spyOn(Element.prototype, 'setAttribute').mockImplementation(function (
      ...args
    ) {
      log.push('W')
      return set.apply(this, args)
    })
    new XAxis(chart.w, chart).xAxisLabelCorrections()
    expect(log.filter((entry) => entry === 'R').length).toBe(CATEGORIES.length)
    expect(log.join('')).toMatch(/^R+W+$/)
  })
})
