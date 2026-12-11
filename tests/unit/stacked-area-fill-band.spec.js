import { createChartWithOptions } from './utils/utils.js'
import ApexCharts from '../../src/entries/standard.js'
import { parsePath } from '../../src/svg/PathMorphing.js'

const A = [20, 22, 21, 23, 20]
const B = [20, 19, 22, 20, 21]
const C = [50, 55, 52, 56, 54]

function stackedArea({ curve = 'straight', series, collapsed } = {}) {
  const chart = createChartWithOptions({
    chart: { type: 'area', stacked: true, width: 600, height: 300 },
    stroke: { curve, width: 1 },
    dataLabels: { enabled: false },
    series: series || [
      { name: 'A', data: A },
      { name: 'B', data: B },
    ],
    xaxis: { categories: ['a', 'b', 'c', 'd', 'e'] },
  })
  if (collapsed) chart.hideSeries(collapsed)
  return chart
}

// An area series draws its fill and its stroke as two path.apexcharts-area:
// the fill is the closed one.
function seriesPaths(chart, name) {
  return [
    ...chart.el.querySelectorAll(
      `.apexcharts-area-series .apexcharts-series[seriesName="${name}"] path.apexcharts-area`,
    ),
  ]
}

function areaEl(chart, name) {
  return seriesPaths(chart, name).find((p) => /z\s*$/i.test(p.getAttribute('d')))
}

function lineEl(chart, name) {
  return seriesPaths(chart, name).find((p) => !/z\s*$/i.test(p.getAttribute('d')))
}

function vertices(d) {
  return parsePath(d)
    .filter((c) => c[0] !== 'Z')
    .map((c) => [c[c.length - 2], c[c.length - 1]])
}

function lowest(d) {
  return Math.max(...vertices(d).map(([, y]) => y))
}

function hasVertex(d, [x, y]) {
  return vertices(d).some(
    ([vx, vy]) => Math.abs(vx - x) < 0.01 && Math.abs(vy - y) < 0.01,
  )
}

describe('stacked area fill', () => {
  it('closes the upper series along every point of the line below', () => {
    const chart = stackedArea()
    const plotBottom = chart.w.layout.gridHeight
    const areaB = areaEl(chart, 'B').getAttribute('d')

    expect(lowest(areaB)).toBeLessThan(plotBottom)
    for (const vertex of vertices(lineEl(chart, 'A').getAttribute('d'))) {
      expect(hasVertex(areaB, vertex)).toBe(true)
    }
  })

  it.each(['smooth', 'monotoneCubic'])(
    'closes the upper series on the curve below (%s)',
    (curve) => {
      const chart = stackedArea({ curve })
      const areaB = areaEl(chart, 'B').getAttribute('d')
      const lineA = lineEl(chart, 'A').getAttribute('d')

      expect(lowest(areaB)).toBeLessThan(chart.w.layout.gridHeight)
      const [first] = vertices(lineA)
      const last = vertices(lineA).at(-1)
      expect(hasVertex(areaB, first)).toBe(true)
      expect(hasVertex(areaB, last)).toBe(true)
      expect(areaB).not.toMatch(/NaN/)
    },
  )

  it('keeps the bottom series closed on the baseline', () => {
    const chart = stackedArea()
    expect(lowest(areaEl(chart, 'A').getAttribute('d'))).toBeCloseTo(
      chart.w.layout.gridHeight,
      1,
    )
  })

  it('closes each layer on the one directly below it', () => {
    const chart = stackedArea({
      series: [
        { name: 'A', data: A },
        { name: 'B', data: B },
        { name: 'C', data: C },
      ],
    })
    const areaC = areaEl(chart, 'C').getAttribute('d')
    const lineB = lineEl(chart, 'B').getAttribute('d')

    for (const vertex of vertices(lineB)) {
      expect(hasVertex(areaC, vertex)).toBe(true)
    }
    expect(lowest(areaC)).toBeCloseTo(lowest(lineB), 1)
  })

  it('starts the entrance from a band of the same shape', async () => {
    document.body.innerHTML = '<div id="chart" />'
    const chart = new ApexCharts(document.querySelector('#chart'), {
      chart: { type: 'area', stacked: true, width: 600, height: 300 },
      stroke: { curve: 'straight', width: 1 },
      dataLabels: { enabled: false },
      series: [
        { name: 'A', data: A },
        { name: 'B', data: B },
      ],
      xaxis: { categories: ['a', 'b', 'c', 'd', 'e'] },
    })
    await chart.render()
    const area = areaEl(chart, 'B')
    const from = parsePath(area.getAttribute('pathFrom'))
    const to = parsePath(area.getAttribute('pathTo'))

    expect(from.map((c) => c[0])).toEqual(to.map((c) => c[0]))
  })

  it('keeps the baseline closing for a fill split by a null', () => {
    const chart = stackedArea({
      series: [
        { name: 'A', data: A },
        { name: 'B', data: [20, 19, null, 20, 21] },
      ],
    })
    const areaB = areaEl(chart, 'B').getAttribute('d')

    expect(areaB).not.toMatch(/NaN/)
    expect(lowest(areaB)).toBeCloseTo(chart.w.layout.gridHeight, 1)
  })

  it('closes on the visible series below when the middle one is hidden', () => {
    const chart = stackedArea({
      series: [
        { name: 'A', data: A },
        { name: 'B', data: B },
        { name: 'C', data: C },
      ],
      collapsed: 'B',
    })
    const areaC = areaEl(chart, 'C').getAttribute('d')

    expect(areaC).not.toMatch(/NaN/)
    for (const vertex of vertices(lineEl(chart, 'A').getAttribute('d'))) {
      expect(hasVertex(areaC, vertex)).toBe(true)
    }
  })
})
