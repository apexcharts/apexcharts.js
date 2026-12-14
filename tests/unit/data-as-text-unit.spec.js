// A unit chart's per-dot data (a datum's name/label/x, its value/y, a
// primitive datum, its fillColor) is data. The per-unit tooltip wrote it as
// HTML, so '<img src=x onerror=...>' became a live element and a fillColor
// could close the marker's style attribute. It now shows as text; markup a
// plotOptions.unit.tooltip.formatter adds is still the HTML that option
// documents.
import { describe, it, expect } from 'vitest'
import './__mocks__/ResizeObserver.js'
// Not in the default bundle, so imported the way an app would.
import '../../src/entries/unit.js'
import ApexCharts from '../../src/entries/standard.js'

const EVIL = '<img src=x onerror="window.__pwned=1">'
const ATTR_TAG = '"><img src=x onerror=window.__pwned=1>'
const ATTR_ON = 'red" onmouseover="window.__pwned=1'

function mount(series, unit = {}) {
  document.body.innerHTML = '<div id="chart"></div>'
  const chart = new ApexCharts(document.querySelector('#chart'), {
    chart: { type: 'unit', width: 600, height: 400, animations: { enabled: false } },
    series,
    labels: [],
    plotOptions: { unit: { clusterLabels: { show: false }, ...unit } },
  })
  chart.render()
  return chart
}

const dotAt = (chart, i, j) =>
  [...chart.w.dom.baseEl.querySelectorAll('.apexcharts-unit-area')].find(
    (d) => d.getAttribute('i') === String(i) && d.getAttribute('j') === String(j),
  )

function hover(chart, i = 0, j = 0) {
  chart.w.globals.tooltip.renderUnitTooltip(dotAt(chart, i, j))
  return chart.w.dom.baseEl.querySelector('.apexcharts-tooltip')
}

const bodyOf = (tt) => tt.querySelector('.apexcharts-tooltip-text-y-value')
const markerOf = (tt) => tt.querySelector('.apexcharts-tooltip-marker')

describe('unit tooltip renders per-dot data as text', () => {
  it('a datum name with markup shows as its literal text', () => {
    const chart = mount([{ name: 'S', data: [{ name: EVIL, value: 1 }] }])
    const tt = hover(chart)
    expect(tt.querySelector('img')).toBeNull()
    expect(bodyOf(tt).textContent).toBe(`${EVIL}: 1`)
    chart.destroy()
  })

  it('label and x fall back the same way', () => {
    const chart = mount([
      { name: 'S', data: [{ label: EVIL }, { x: 'R&amp;D' }] },
    ])
    let tt = hover(chart, 0, 0)
    expect(tt.querySelector('img')).toBeNull()
    expect(bodyOf(tt).textContent).toBe(EVIL)
    tt = hover(chart, 0, 1)
    expect(bodyOf(tt).textContent).toBe('R&amp;D')
    chart.destroy()
  })

  it('a datum value or y with markup shows as its literal text', () => {
    const chart = mount([
      { name: 'S', data: [{ name: 'A', value: EVIL }, { y: EVIL }] },
    ])
    let tt = hover(chart, 0, 0)
    expect(tt.querySelector('img')).toBeNull()
    expect(bodyOf(tt).textContent).toBe(`A: ${EVIL}`)
    tt = hover(chart, 0, 1)
    expect(tt.querySelector('img')).toBeNull()
    expect(bodyOf(tt).textContent).toBe(EVIL)
    chart.destroy()
  })

  it('a primitive string datum shows as its literal text', () => {
    const chart = mount([{ name: 'S', data: [EVIL, 'Alice <ok>'] }])
    let tt = hover(chart, 0, 0)
    expect(tt.querySelector('img')).toBeNull()
    expect(bodyOf(tt).textContent).toBe(EVIL)
    tt = hover(chart, 0, 1)
    expect(bodyOf(tt).textContent).toBe('Alice <ok>')
    chart.destroy()
  })

  it('a fillColor cannot close the marker style attribute', () => {
    for (const bad of [ATTR_TAG, ATTR_ON]) {
      const chart = mount([
        { name: 'S', data: [{ name: 'A', value: 1, fillColor: bad }] },
      ])
      const tt = hover(chart)
      expect(tt.querySelector('img')).toBeNull()
      const marker = markerOf(tt)
      expect(marker.hasAttribute('onmouseover')).toBe(false)
      expect(marker.getAttributeNames()).toEqual(['class', 'style'])
      expect(bodyOf(tt).textContent).toBe('A: 1')
      chart.destroy()
    }
  })

  it('a plain fillColor still tints the marker', () => {
    const chart = mount([
      { name: 'S', data: [{ name: 'A', value: 1, fillColor: '#ff0000' }] },
    ])
    const tt = hover(chart)
    expect(markerOf(tt).getAttribute('style')).toContain('#ff0000')
    chart.destroy()
  })

  it('numbers format as before', () => {
    const chart = mount([
      { name: 'S', data: [{ name: 'A', value: 42 }, 7] },
    ])
    expect(bodyOf(hover(chart, 0, 0)).textContent).toBe('A: 42')
    expect(bodyOf(hover(chart, 0, 1)).textContent).toBe('7')
    chart.destroy()
  })

  it('the flat-count body keeps its position text', () => {
    document.body.innerHTML = '<div id="chart"></div>'
    const chart = new ApexCharts(document.querySelector('#chart'), {
      chart: { type: 'unit', width: 600, height: 400, animations: { enabled: false } },
      series: [1000],
      labels: ['People'],
      plotOptions: { unit: { unitValue: 100, clusterLabels: { show: false } } },
    })
    chart.render()
    const tt = hover(chart, 0, 3)
    expect(bodyOf(tt).textContent).toBe('#4 of 10 · 100 per dot')
    chart.destroy()
  })
})

describe('plotOptions.unit.tooltip.formatter', () => {
  it('markup the formatter adds is still HTML', () => {
    const chart = mount([{ name: 'S', data: [{ name: 'A', score: 42 }] }], {
      tooltip: {
        formatter: (o) => `<b class="f">${o.datum.name}</b>: ${o.datum.score}`,
      },
    })
    const tt = hover(chart)
    const b = bodyOf(tt).querySelector('b.f')
    expect(b).not.toBeNull()
    expect(b.textContent).toBe('A')
    expect(bodyOf(tt).textContent).toBe('A: 42')
    chart.destroy()
  })

  it('a formatter that hands back the datum label unchanged shows it as text', () => {
    const chart = mount([{ name: 'S', data: [{ name: EVIL, value: 1 }] }], {
      tooltip: { formatter: (o) => o.datum.name },
    })
    const tt = hover(chart)
    expect(tt.querySelector('img')).toBeNull()
    expect(bodyOf(tt).textContent).toBe(EVIL)
    chart.destroy()
  })

  it('a formatter that hands back a primitive datum or the series name shows it as text', () => {
    let chart = mount([{ name: 'S', data: [EVIL] }], {
      tooltip: { formatter: (o) => o.datum },
    })
    let tt = hover(chart)
    expect(tt.querySelector('img')).toBeNull()
    expect(bodyOf(tt).textContent).toBe(EVIL)
    chart.destroy()

    chart = mount([{ name: EVIL, data: [{ name: 'A' }] }], {
      tooltip: { formatter: (o) => o.seriesName },
    })
    tt = hover(chart)
    expect(tt.querySelector('img')).toBeNull()
    expect(bodyOf(tt).textContent).toBe(EVIL)
    chart.destroy()
  })

  it('the formatter is handed a colour that cannot close an attribute', () => {
    let got = null
    const chart = mount(
      [{ name: 'S', data: [{ name: 'A', value: 1, fillColor: ATTR_TAG }] }],
      {
        tooltip: {
          formatter: (o) => {
            got = o.color
            return 'ok'
          },
        },
      },
    )
    hover(chart)
    expect(got).not.toMatch(/["'<>;{}\\]/)
    chart.destroy()
  })
})
