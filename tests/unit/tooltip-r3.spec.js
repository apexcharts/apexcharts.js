// Third round for the tooltip. legend.tooltipHoverFormatter used as the docs
// show it, (name, o) => name + ' - <strong>' + value + '</strong>', wrote a
// series name carrying markup as live HTML on a plain legend item: the hover
// result now goes through the legend's own rule, which escapes the name. A
// plotOptions.unit.tooltip.formatter was handed the raw datum, so
// o => o.datum.value + ' people' wrote a value carrying markup as HTML: a
// value or y that may carry markup (a string that is not a number, an array)
// now reaches the formatter escaped, and a number still lets the formatter's
// own entities render.
import { describe, it, expect } from 'vitest'
import './__mocks__/ResizeObserver.js'
// Not in the default bundle, so imported the way an app would.
import '../../src/entries/unit.js'
import ApexCharts from '../../src/entries/standard.js'

const EVIL = '<img src=x onerror="window.__pwned=1">'

// The documented sample: the hovered value in bold after the name.
const docsHover = (name, o) =>
  name +
  ' - <strong>' +
  o.w.globals.series[o.seriesIndex][o.dataPointIndex] +
  '</strong>'

async function mountLine(options = {}, names = [EVIL, 'b']) {
  document.body.innerHTML = '<div id="chart"></div>'
  const chart = new ApexCharts(document.querySelector('#chart'), {
    chart: { type: 'line', height: 300, animations: { enabled: false } },
    series: [
      { name: names[0], data: [1, 2, 3] },
      { name: names[1], data: [4, 5, 6] },
    ],
    ...options,
    legend: { show: true, tooltipHoverFormatter: docsHover, ...options.legend },
  })
  await chart.render()
  return chart
}

const legendTexts = () => [
  ...document.querySelectorAll('.apexcharts-legend-text'),
]

describe('legend.tooltipHoverFormatter on a plain legend item', () => {
  it('the documented sample shows a marked-up name as text', async () => {
    const chart = await mountLine()
    chart.w.globals.tooltip.applyLegendHoverText(0, 1, false)
    const a = legendTexts()[0]
    expect(a.querySelector('img')).toBeNull()
    expect(a.querySelector('strong').textContent).toBe('2')
    expect(a.textContent).toBe(EVIL + ' - 2')
    expect(legendTexts()[1].textContent).toBe('b')
    chart.destroy()
  })

  it('resets to the literal name after the hover', async () => {
    const chart = await mountLine()
    const tt = chart.w.globals.tooltip
    tt.applyLegendHoverText(0, 1, false)
    tt.applyLegendHoverText(-1, 0, false)
    const a = legendTexts()[0]
    expect(a.querySelector('img')).toBeNull()
    expect(a.querySelector('strong')).toBeNull()
    expect(a.textContent).toBe(EVIL)
    expect(a.hasAttribute('data:html')).toBe(false)
    chart.destroy()
  })

  it('a shared hover formats every visible item safely', async () => {
    const chart = await mountLine({}, [EVIL, 'x <b>y</b>'])
    chart.w.globals.tooltip.applyLegendHoverText(-1, 2, true)
    const [a, b] = legendTexts()
    expect(document.querySelector('.apexcharts-legend img')).toBeNull()
    expect(a.textContent).toBe(EVIL + ' - 3')
    expect(b.querySelector('b')).toBeNull()
    expect(b.textContent).toBe('x <b>y</b> - 6')
    expect(b.querySelector('strong').textContent).toBe('6')
    chart.destroy()
  })

  it('after a legend.formatter that added only text', async () => {
    const chart = await mountLine({
      legend: { formatter: (n) => n + ' (3)' },
    })
    chart.w.globals.tooltip.applyLegendHoverText(0, 0, false)
    const a = legendTexts()[0]
    expect(a.querySelector('img')).toBeNull()
    expect(a.textContent).toBe(EVIL + ' (3) - 1')
    expect(a.querySelector('strong').textContent).toBe('1')
    chart.destroy()
  })

  it('a pie label in the documented sample shows as text', async () => {
    document.body.innerHTML = '<div id="chart"></div>'
    const chart = new ApexCharts(document.querySelector('#chart'), {
      chart: { type: 'pie', height: 300, animations: { enabled: false } },
      series: [44, 55],
      labels: [EVIL, 'b'],
      legend: {
        tooltipHoverFormatter: (n, o) =>
          n + ' - <strong>' + o.w.globals.series[o.seriesIndex] + '</strong>',
      },
    })
    await chart.render()
    chart.w.globals.tooltip.applyLegendHoverText(0, 0, false)
    const a = legendTexts()[0]
    expect(a.querySelector('img')).toBeNull()
    expect(a.textContent).toBe(EVIL + ' - 44')
    chart.destroy()
  })

  it('control: a benign name keeps its markup and its ampersand', async () => {
    const chart = await mountLine({}, ['North & South', 'b'])
    const tt = chart.w.globals.tooltip
    tt.applyLegendHoverText(0, 1, false)
    let a = legendTexts()[0]
    expect(a.querySelector('strong').textContent).toBe('2')
    expect(a.textContent).toBe('North & South - 2')
    tt.applyLegendHoverText(-1, 0, false)
    a = legendTexts()[0]
    expect(a.textContent).toBe('North & South')
    chart.destroy()
  })

  it('control: an identity hover formatter leaves the text alone', async () => {
    const chart = await mountLine({ legend: { tooltipHoverFormatter: (n) => n } })
    chart.w.globals.tooltip.applyLegendHoverText(0, 1, false)
    const a = legendTexts()[0]
    expect(a.querySelector('img')).toBeNull()
    expect(a.textContent).toBe(EVIL)
    chart.destroy()
  })

  it('control: a marked-up item keeps its markup through hover and reset', async () => {
    const chart = await mountLine({
      legend: { formatter: (n) => `<b>${n}</b>` },
    })
    const tt = chart.w.globals.tooltip
    tt.applyLegendHoverText(0, 1, false)
    let a = legendTexts()[0]
    expect(a.querySelector('img')).toBeNull()
    expect(a.querySelector('b').textContent).toBe(EVIL)
    expect(a.querySelector('strong').textContent).toBe('2')
    tt.applyLegendHoverText(-1, 0, false)
    a = legendTexts()[0]
    expect(a.querySelector('img')).toBeNull()
    expect(a.querySelector('strong')).toBeNull()
    expect(a.querySelector('b').textContent).toBe(EVIL)
    chart.destroy()
  })
})

function mountUnit(series, formatter) {
  document.body.innerHTML = '<div id="chart"></div>'
  const chart = new ApexCharts(document.querySelector('#chart'), {
    chart: {
      type: 'unit',
      width: 600,
      height: 400,
      animations: { enabled: false },
    },
    series,
    plotOptions: {
      unit: { clusterLabels: { show: false }, tooltip: { formatter } },
    },
  })
  chart.render()
  return chart
}

const dotAt = (chart, i, j) =>
  [...chart.w.dom.baseEl.querySelectorAll('.apexcharts-unit-area')].find(
    (d) =>
      d.getAttribute('i') === String(i) && d.getAttribute('j') === String(j),
  )

function unitBody(series, formatter, i = 0, j = 0) {
  const chart = mountUnit(series, formatter)
  chart.w.globals.tooltip.renderUnitTooltip(dotAt(chart, i, j))
  const tt = chart.w.dom.baseEl.querySelector('.apexcharts-tooltip')
  const body = tt.querySelector('.apexcharts-tooltip-text-y-value')
  const out = {
    img: tt.querySelector('img'),
    b: body.querySelector('b'),
    text: body.textContent,
  }
  chart.destroy()
  return out
}

describe('unit tooltip formatter receives a value that may carry markup escaped', () => {
  it('o => o.datum.value + " people"', () => {
    const r = unitBody(
      [{ name: 's', data: [{ name: 'n', value: EVIL }] }],
      (o) => o.datum.value + ' people',
    )
    expect(r.img).toBeNull()
    expect(r.text).toBe(EVIL + ' people')
  })

  it('o => o.datum.y + " people"', () => {
    const r = unitBody(
      [{ name: 's', data: [{ name: 'n', y: EVIL }] }],
      (o) => o.datum.y + ' people',
    )
    expect(r.img).toBeNull()
    expect(r.text).toBe(EVIL + ' people')
  })

  it('a primitive string datum', () => {
    const r = unitBody(
      [{ name: 's', data: [EVIL, 'b'] }],
      (o) => o.datum + ' people',
    )
    expect(r.img).toBeNull()
    expect(r.text).toBe(EVIL + ' people')
  })

  it('an array value', () => {
    const r = unitBody(
      [{ name: 's', data: [{ name: 'n', value: ['1', EVIL] }] }],
      (o) => o.datum.value + ' people',
    )
    expect(r.img).toBeNull()
    expect(r.text).toBe('1,' + EVIL + ' people')
  })

  it('markup the formatter adds around the value stays', () => {
    const r = unitBody(
      [{ name: 's', data: [{ name: 'n', value: EVIL }] }],
      (o) => '<b>' + o.datum.value + '</b>',
    )
    expect(r.img).toBeNull()
    expect(r.b.textContent).toBe(EVIL)
  })

  it('an ampersand in a text value shows once, not as an entity', () => {
    const r = unitBody(
      [{ name: 's', data: [{ name: 'n', value: 'R&D' }] }],
      (o) => o.datum.value + ' people',
    )
    expect(r.text).toBe('R&D people')
  })

  it('a hand-back of the escaped value still reads as the value', () => {
    const r = unitBody(
      [{ name: 's', data: [{ name: 'n', value: EVIL }] }],
      (o) => o.datum.value,
    )
    expect(r.img).toBeNull()
    expect(r.text).toBe(EVIL)
  })

  it('name, label and other fields reach the formatter as they are', () => {
    let seen
    const datum = { name: 'A &amp; B', label: 'L', value: EVIL, extra: 7 }
    unitBody([{ name: 's', data: [datum] }], (o) => {
      seen = o.datum
      return 'x'
    })
    expect(seen.name).toBe('A &amp; B')
    expect(seen.label).toBe('L')
    expect(seen.extra).toBe(7)
    expect(seen.value).not.toBe(EVIL)
    expect('y' in seen).toBe(false)
  })
})

describe('control: a value that cannot carry markup keeps formatter entities', () => {
  it('a numeric value with o => o.datum.value + " &deg;"', () => {
    const r = unitBody(
      [{ name: 's', data: [{ name: 'n', value: 42 }] }],
      (o) => o.datum.value + ' &deg;',
    )
    expect(r.text).toBe('42 °')
  })

  it('a numeric string value', () => {
    const r = unitBody(
      [{ name: 's', data: [{ name: 'n', value: '42' }] }],
      (o) => o.datum.value + ' &deg;',
    )
    expect(r.text).toBe('42 °')
  })

  it('a primitive numeric datum', () => {
    const r = unitBody(
      [{ name: 's', data: [42, 7] }],
      (o) => o.datum + ' &deg;',
    )
    expect(r.text).toBe('42 °')
  })

  it('a datum whose fields need no escaping keeps its identity', () => {
    let same
    unitBody([{ name: 's', data: [{ name: 'n', value: 5 }] }], (o) => {
      same =
        o.datum === o.w.seriesData.unitData[o.seriesIndex][o.dataPointIndex]
      return 'x'
    })
    expect(same).toBe(true)
  })
})
