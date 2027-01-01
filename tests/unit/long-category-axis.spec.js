// A category axis with multi-line labels picks the label with the most lines
// to size itself. Math.max(...lineCounts) took one argument per category and
// threw "Maximum call stack size exceeded" on a long axis.
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { SSRRenderer } from '../../src/ssr/SSRRenderer.js'
import { BrowserAPIs } from '../../src/ssr/BrowserAPIs.js'
import '../../src/entries/standard.js'

describe('a long category axis with multi-line labels', () => {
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

  it('renders 250k categories when one label has two lines', async () => {
    const n = 250_000
    const categories = Array.from({ length: n }, (_, i) =>
      i === 7 ? ['Jan', '2020'] : `c${i}`,
    )
    const svg = await SSRRenderer.renderToString({
      chart: {
        type: 'line',
        width: 600,
        height: 300,
        animations: { enabled: false },
      },
      dataLabels: { enabled: false },
      xaxis: { type: 'category', categories },
      series: [
        { name: 'A', data: Array.from({ length: n }, (_, i) => i % 50) },
      ],
    })
    expect(svg).toMatch(/apexcharts-line-series/)
  }, 60_000)
})
