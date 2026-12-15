/**
 * #5479: columns + a denser line on a datetime axis. The edge pad was sized
 * on the line's 15 min spacing, so the first 2 h column was drawn over the y
 * axis labels. Read off the rendered DOM: the edge columns must stay inside
 * the plot (its pad included) and clear the y axis labels.
 */

import { test, expect } from '@playwright/test'
import { fileURLToPath } from 'url'
import { dirname, resolve } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const rootDir = resolve(__dirname, '..', '..', '..')
const distPath = resolve(rootDir, 'dist', 'apexcharts.js')

for (const zoomed of [false, true]) {
  test(`columns + line keep the edge columns inside the plot${zoomed ? ', zoomed' : ''}`, async ({
    page,
  }) => {
    await page.goto('about:blank')
    await page.setContent('<div id="chart"></div>')
    await page.addScriptTag({ path: distPath })
    const r = await page.evaluate(async (zoomed) => {
      const H = 3600000
      const T0 = Date.UTC(2026, 11, 1)
      const pts = (n, step) =>
        Array.from({ length: n }, (_, i) => ({
          x: T0 + i * step,
          y: 3 + (i % 5),
        }))
      const chart = new ApexCharts(document.querySelector('#chart'), {
        chart: {
          type: 'line',
          width: 600,
          height: 250,
          animations: { enabled: false },
        },
        series: [
          { name: 'Columns', type: 'column', data: pts(12, 2 * H) },
          { name: 'Line', type: 'line', data: pts(96, H / 4) },
        ],
        xaxis: { type: 'datetime' },
      })
      await chart.render()
      if (zoomed) await chart.zoomX(T0 + 4 * H, T0 + 8 * H)
      await new Promise((res) => requestAnimationFrame(() => res()))
      const cols = [...document.querySelectorAll('.apexcharts-bar-area')]
        .map((b) => b.getBoundingClientRect())
        .filter((b) => b.width > 0.01)
        .sort((a, b) => a.left - b.left)
      const yLabels = document
        .querySelector('.apexcharts-yaxis-texts-g')
        .getBoundingClientRect()
      const svg = document
        .querySelector('.apexcharts-svg')
        .getBoundingClientRect()
      const w = chart.w
      const plotLeft =
        svg.left + w.layout.translateX - w.globals.barPadForNumericAxis
      const plotRight =
        svg.left +
        w.layout.translateX +
        w.layout.gridWidth +
        w.globals.barPadForNumericAxis
      return {
        n: cols.length,
        firstLeft: cols[0].left,
        lastRight: cols[cols.length - 1].right,
        labelsRight: yLabels.right,
        plotLeft,
        plotRight,
      }
    }, zoomed)
    expect(r.n).toBe(zoomed ? 3 : 12)
    expect(r.firstLeft).toBeGreaterThanOrEqual(r.plotLeft - 0.5)
    expect(r.firstLeft).toBeGreaterThanOrEqual(r.labelsRight)
    expect(r.lastRight).toBeLessThanOrEqual(r.plotRight + 0.5)
  })
}
