// A stacked area band measures the x span of each area path. With one
// argument per point, Math.min(...xs) threw "Maximum call stack size
// exceeded" once a series had more than about 120k points.
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { fits, within } from '../../src/charts/common/line/AreaBand.js'
import { SSRRenderer } from '../../src/ssr/SSRRenderer.js'
import { BrowserAPIs } from '../../src/ssr/BrowserAPIs.js'
import '../../src/entries/standard.js'

/** An area path over n points, closed on the baseline. */
const area = (n, top) => {
  let d = `M 0 ${top}`
  for (let i = 1; i < n; i++) d += ` L ${i} ${top + (i % 7)}`
  return `${d} L ${n - 1} 300 L 0 300 Z`
}

describe('stacked area bands with a long series', () => {
  it('measures the span of areas with 200k points', () => {
    const a = area(200_000, 100)
    const b = area(200_000, 150)
    expect(fits(a, b)).toBe(true)
    expect(within(a, b)).toBe(b)
  })

  it('holds an area inside one split into 100k pieces by null gaps', () => {
    // Each piece spans [2k, 2k + 1]; the area above runs past both ends and
    // over the gaps, so it is clamped to [0, 2n - 1] instead of kept as is.
    const n = 100_000
    let a = ''
    for (let k = 0; k < n; k++) {
      a += `M ${2 * k} 100 L ${2 * k + 1} 100 L ${2 * k + 1} 300 L ${2 * k} 300 Z `
    }
    const b = `M -10 50 L ${2 * n + 10} 50 L ${2 * n + 10} 300 L -10 300 Z`
    const held = within(a, b)
    expect(held).not.toBe(b)
    const xs = held
      .match(/-?[\d.]+/g)
      .map(Number)
      .filter((_, i) => !(i % 2))
    expect(Math.min(...xs)).toBe(0)
    expect(Math.max(...xs)).toBe(2 * n - 1)
  })

  describe('under SSR', () => {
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

    it('renders a stacked area chart of 150k points per series', async () => {
      const n = 150_000
      const data = (base) =>
        Array.from({ length: n }, (_, i) => base + (i % 13))
      const svg = await SSRRenderer.renderToString({
        chart: { type: 'area', stacked: true, width: 600, height: 300 },
        dataLabels: { enabled: false },
        series: [
          { name: 'A', data: data(20) },
          { name: 'B', data: data(10) },
        ],
      })
      expect(svg).toMatch(/fill-rule="evenodd"/)
    }, 60_000)
  })
})
