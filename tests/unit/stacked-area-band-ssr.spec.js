// Stacked area bands (AreaBand) on the server: the band's fill rule and both
// subpaths travel with the markup, a gradient fill included. (The export is
// checked in a browser, stacked-area-band.spec.js: jsdom cannot serialise it.)
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { SSRRenderer } from '../../src/ssr/SSRRenderer.js'
import { BrowserAPIs } from '../../src/ssr/BrowserAPIs.js'
import '../../src/entries/standard.js'

const options = (fill) => ({
  chart: { type: 'area', stacked: true, width: 600, height: 300 },
  dataLabels: { enabled: false },
  fill,
  series: [
    { name: 'A', data: [20, 22, 21, 23, 20] },
    { name: 'B', data: [20, 19, 22, 20, 21] },
    { name: 'C', data: [10, 15, 12, 16, 14] },
  ],
})

/** The fill paths of a rendered SVG string, in drawing order. */
const fills = (svg) =>
  [...svg.matchAll(/<path [^>]*class="apexcharts-area"[^>]*>/g)]
    .map((m) => m[0])
    .filter((p) => !/fill="none"/.test(p))

describe('stacked area bands under SSR', () => {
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

  it.each([{ type: 'solid' }, { type: 'gradient' }])(
    'renders the two upper fills as evenodd bands ($type)',
    async (fill) => {
      const svg = await SSRRenderer.renderToString(options(fill))
      const f = fills(svg)
      expect(f).toHaveLength(3)
      expect(f.filter((p) => /fill-rule="evenodd"/.test(p))).toHaveLength(2)
      for (const p of f.filter((x) => /fill-rule="evenodd"/.test(x))) {
        expect(p.match(/ d="([^"]*)"/)[1].match(/M/g)).toHaveLength(2)
      }
    },
  )
})
