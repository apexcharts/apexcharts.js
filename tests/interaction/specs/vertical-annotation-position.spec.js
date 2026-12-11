import { test, expect } from '@playwright/test'
import { mountChart } from '../helpers/frames.js'

for (const position of ['top', 'center', 'bottom']) {
  test(`vertical multiline labels keep the single-line position at ${position}`, async ({
    page,
  }) => {
    const errors = await mountChart(page, {
      chart: { type: 'line', height: 320, animations: { enabled: false } },
      series: [{ data: [10, 20, 30, 40, 50] }],
      xaxis: { categories: ['A', 'B', 'C', 'D', 'E'] },
    })

    const positions = []
    for (const count of [1, 2, 3, 5]) {
      positions.push(
        await page.evaluate(
          ({ count, position }) => {
            window.chart.clearAnnotations()
            window.chart.addXaxisAnnotation({
              x: 'C',
              label: {
                text: count === 1 ? 'Label' : Array(count).fill('Label'),
                orientation: 'vertical',
                position,
              },
            })
            const label = document
              .querySelector('.apexcharts-xaxis-annotation-label')
              .getBoundingClientRect()
            const line = document
              .querySelector('.apexcharts-xaxis-annotations line')
              .getBoundingClientRect()
            return { gap: line.x - label.right, top: label.top - line.top }
          },
          { count, position },
        ),
      )
    }

    for (const measured of positions.slice(1)) {
      expect(Math.abs(measured.gap - positions[0].gap)).toBeLessThan(0.25)
      expect(Math.abs(measured.top - positions[0].top)).toBeLessThan(0.25)
    }
    expect(errors).toEqual([])
  })
}
