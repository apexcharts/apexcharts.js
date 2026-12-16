import { describe, it, expect, afterEach, vi } from 'vitest'
import { createChartWithOptions } from './utils/utils.js'
import Graphics from '../../src/modules/Graphics.js'

// #5483: on a datetime axis the last label was blanked when it reached past
// the chart's right edge, judged as upright text centred on its tick. With
// `rotateAlways` the label is drawn rotated with `text-anchor: end`, so it
// ends at its tick and only its rotated height reaches to the right.

const CHAR_W = 7
const LINE_H = 14

// jsdom has no text layout: a width proportional to the string's length.
function mockTextRects() {
  vi.spyOn(Graphics.prototype, 'getTextRects').mockImplementation((text) => ({
    width: String(text).length * CHAR_W,
    height: LINE_H,
  }))
}

let chart
afterEach(() => {
  chart?.destroy()
  chart = undefined
  vi.restoreAllMocks()
})

function render(labels = {}, grid = {}, xaxis = {}) {
  mockTextRects()
  chart = createChartWithOptions({
    chart: { type: 'line', height: 300, width: 470 },
    series: [
      {
        name: 'a',
        data: Array.from({ length: 12 }, (_, i) => [Date.UTC(2026, i, 1), i]),
      },
    ],
    grid: { padding: grid },
    xaxis: {
      type: 'datetime',
      labels: {
        format: 'MM/yy',
        rotate: -45,
        rotateAlways: true,
        hideOverlappingLabels: false,
        ...labels,
      },
      ...xaxis,
    },
  })
  return chart.w.globals.skipLastTimelinelabel
}

describe('#5483 rotated datetime labels: last label at the right edge', () => {
  it('keeps the last label when the rotated text fits', () => {
    expect(render()).toBe(false)
  })

  it.each([-90, -30, 45])('keeps it at rotate %d', (rotate) => {
    expect(render({ rotate })).toBe(false)
  })

  it('still drops it when even the rotated text crosses the edge', () => {
    // No right padding: the rotated label reaches past the chart's edge.
    expect(render({}, { right: 0 })).toBe(true)
  })

  it('counts a positive xaxis.offsetX in the reach', () => {
    // Shifted 20px right, the label would end past the edge and be clipped.
    expect(render({}, {}, { offsetX: 20 })).toBe(true)
    // With 20px more padding it fits again.
    expect(render({}, { right: 30 }, { offsetX: 20 })).toBe(false)
    // A shift left only moves it away from the edge.
    expect(render({}, {}, { offsetX: -20 })).toBe(false)
  })

  it('still judges upright labels as centred on their tick', () => {
    expect(render({ rotateAlways: false })).toBe(true)
  })
})
