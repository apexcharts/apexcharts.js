// Second round for the unit chart tooltip. A plotOptions.unit.tooltip.formatter
// that hands back any field a dot is described by (name, label, x, value, y,
// a primitive datum) or the series name, unchanged or in one of its string
// spellings, shows it as text; before, only the field the default body picks
// was checked, and only when the formatter returned a string. The tooltip
// title is the series name with no formatter in between, so a multi-line
// (array) name or label is text too.
import { describe, it, expect } from 'vitest'
import './__mocks__/ResizeObserver.js'
// Not in the default bundle, so imported the way an app would.
import '../../src/entries/unit.js'
import ApexCharts from '../../src/entries/standard.js'

const EVIL = '<img src=x onerror="window.__pwned=1">'

function mount(series, unit = {}, labels = []) {
  document.body.innerHTML = '<div id="chart"></div>'
  const chart = new ApexCharts(document.querySelector('#chart'), {
    chart: { type: 'unit', width: 600, height: 400, animations: { enabled: false } },
    series,
    labels,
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
const titleOf = (tt) => tt.querySelector('.apexcharts-tooltip-title')

function bodyWith(formatter, series, labels) {
  const chart = mount(series, { tooltip: { formatter } }, labels)
  const tt = hover(chart)
  const out = {
    img: tt.querySelector('img'),
    text: bodyOf(tt).textContent,
    html: bodyOf(tt).innerHTML,
  }
  chart.destroy()
  return out
}

describe('unit tooltip formatter hand-backs show as text', () => {
  it('datum.label when the datum also has a name', () => {
    const r = bodyWith((o) => o.datum.label, [
      { name: 's', data: [{ name: 'n', label: EVIL, value: 1 }] },
    ])
    expect(r.img).toBeNull()
    expect(r.text).toBe(EVIL)
  })

  it('datum.x when the datum also has a name', () => {
    const r = bodyWith((o) => o.datum.x, [
      { name: 's', data: [{ name: 'n', x: EVIL, value: 1 }] },
    ])
    expect(r.img).toBeNull()
    expect(r.text).toBe(EVIL)
  })

  it('datum.y when the datum also has a value', () => {
    const r = bodyWith((o) => o.datum.y, [
      { name: 's', data: [{ name: 'n', y: EVIL, value: 1 }] },
    ])
    expect(r.img).toBeNull()
    expect(r.text).toBe(EVIL)
  })

  it('datum.value and datum.name as before', () => {
    let r = bodyWith((o) => o.datum.value, [
      { name: 's', data: [{ name: 'n', value: EVIL }] },
    ])
    expect(r.img).toBeNull()
    expect(r.text).toBe(EVIL)
    r = bodyWith((o) => o.datum.name, [
      { name: 's', data: [{ name: EVIL, label: 'l', value: 1 }] },
    ])
    expect(r.img).toBeNull()
    expect(r.text).toBe(EVIL)
  })

  it('an array name handed back by reference', () => {
    const r = bodyWith((o) => o.datum.name, [
      { name: 's', data: [{ name: [EVIL], value: 1 }] },
    ])
    expect(r.img).toBeNull()
    expect(r.text).toBe(EVIL)
  })

  it('an array name handed back as either string spelling', () => {
    const series = [{ name: 's', data: [{ name: ['t', EVIL], value: 1 }] }]
    let r = bodyWith((o) => String(o.datum.name), series)
    expect(r.img).toBeNull()
    expect(r.text).toBe(`t,${EVIL}`)
    r = bodyWith((o) => o.datum.name.join(' '), series)
    expect(r.img).toBeNull()
    expect(r.text).toBe(`t ${EVIL}`)
  })

  it('an array series name (from labels) handed back by reference or as a string', () => {
    let r = bodyWith((o) => o.seriesName, [2], [[EVIL], 'b'])
    expect(r.img).toBeNull()
    expect(r.text).toBe(EVIL)
    r = bodyWith((o) => String(o.seriesName), [2], [['t', EVIL], 'b'])
    expect(r.img).toBeNull()
    expect(r.text).toBe(`t,${EVIL}`)
  })

  it('an array series name on an object series handed back', () => {
    const r = bodyWith((o) => o.seriesName, [
      { name: [EVIL], data: [{ name: 'n', value: 1 }] },
    ])
    expect(r.img).toBeNull()
    expect(r.text).toBe(EVIL)
  })

  it('the series name in the title shape (name + ": ")', () => {
    const r = bodyWith((o) => o.seriesName + ': ', [
      { name: EVIL, data: [{ name: 'n', value: 1 }] },
    ])
    expect(r.img).toBeNull()
    expect(r.text).toBe(`${EVIL}: `)
  })

  it('a primitive datum handed back as before', () => {
    const r = bodyWith((o) => o.datum, [{ name: 's', data: [EVIL] }])
    expect(r.img).toBeNull()
    expect(r.text).toBe(EVIL)
  })
})

describe('unit tooltip formatter output that is not a hand-back', () => {
  it('markup the formatter adds is still HTML', () => {
    const r = bodyWith(
      (o) => `<b class="f">${o.datum.label}</b>&nbsp;${o.datum.value}`,
      [{ name: 's', data: [{ name: 'n', label: 'L', value: 3 }] }],
    )
    expect(r.html).toBe('<b class="f">L</b>&nbsp;3')
    expect(r.text).toBe('L 3')
  })

  it('an entity the formatter returns renders as the character', () => {
    const r = bodyWith(() => '10 &deg;C', [
      { name: 's', data: [{ name: 'n', value: 10 }] },
    ])
    expect(r.text).toBe('10 °C')
  })

  it('a numeric value handed back still reads as the number', () => {
    let r = bodyWith((o) => o.datum.value, [
      { name: 's', data: [{ name: 'n', value: 42 }] },
    ])
    expect(r.text).toBe('42')
    r = bodyWith((o) => String(o.datum.value), [
      { name: 's', data: [{ name: 'n', value: 42 }] },
    ])
    expect(r.text).toBe('42')
  })

  it('a plain string field handed back reads the same', () => {
    const r = bodyWith((o) => o.datum.label, [
      { name: 's', data: [{ name: 'n', label: 'R&D', value: 1 }] },
    ])
    expect(r.text).toBe('R&D')
  })
})

describe('unit tooltip title is text', () => {
  it('an array category label', () => {
    const chart = mount([3, 2], {}, [[EVIL], 'b'])
    const tt = hover(chart)
    expect(tt.querySelector('img')).toBeNull()
    expect(titleOf(tt).textContent).toBe(EVIL)
    chart.destroy()
  })

  it('a multi-line array category label', () => {
    const chart = mount([3, 2], {}, [['t', EVIL], 'b'])
    const tt = hover(chart)
    expect(tt.querySelector('img')).toBeNull()
    expect(titleOf(tt).textContent).toBe(`t,${EVIL}`)
    chart.destroy()
  })

  it('an array series name on an object series', () => {
    const chart = mount([{ name: [EVIL], data: [{ name: 'n', value: 1 }] }])
    const tt = hover(chart)
    expect(tt.querySelector('img')).toBeNull()
    expect(titleOf(tt).textContent).toBe(EVIL)
    chart.destroy()
  })

  it('a string name with markup or entities reads literally', () => {
    let chart = mount([{ name: EVIL, data: [{ name: 'n', value: 1 }] }])
    let tt = hover(chart)
    expect(tt.querySelector('img')).toBeNull()
    expect(titleOf(tt).textContent).toBe(EVIL)
    chart.destroy()
    chart = mount([{ name: `R&D "x" 'y'`, data: [{ name: 'n', value: 1 }] }])
    tt = hover(chart)
    expect(titleOf(tt).textContent).toBe(`R&D "x" 'y'`)
    chart.destroy()
  })
})
