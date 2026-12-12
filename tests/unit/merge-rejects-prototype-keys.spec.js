import { describe, it, expect, afterEach } from 'vitest'
import { createChartWithOptions } from './utils/utils.js'
import ApexCharts from '../../src/entries/standard.js'
import Utils from '../../src/utils/Utils.js'
import Config from '../../src/modules/settings/Config.js'

/**
 * JSON.parse turns a "__proto__" key into an ordinary own key. Every option
 * merge used to write that key back through [[Set]] (bracket assignment or
 * Object.assign), which replaced the merged object's prototype, so the
 * payload's values showed up as inherited options. The merge and clone
 * and clone helpers now skip "__proto__"; the responsive layer and
 * Config.dropEmptyOptions, which walk option paths, also skip "constructor"
 * and "prototype". Merge and clone keep those two as plain data keys, since
 * they only write into fresh copies and a data point can carry them.
 */

const P = (/** @type {string} */ s) => JSON.parse(s)
const isPlain = (/** @type {any} */ o) =>
  Object.getPrototypeOf(o) === Object.prototype

/** Nothing reached the shared prototype either. */
function expectNoGlobalPollution() {
  const probe = /** @type {any} */ ({})
  expect(probe.injected).toBeUndefined()
  expect(probe.polluted).toBeUndefined()
  expect(probe.min).toBeUndefined()
  expect(probe.type).toBeUndefined()
}

function setViewportWidth(/** @type {number} */ width) {
  Object.defineProperty(window, 'innerWidth', {
    value: width,
    writable: true,
    configurable: true,
  })
}

const baseSeries = () => [{ name: 'A', data: [10, 20, 30] }]

describe('ApexCharts.merge / Utils.extend reject prototype keys', () => {
  it('drops a nested "__proto__" object', () => {
    const out = ApexCharts.merge(
      { xaxis: { type: 'category' } },
      P('{"xaxis":{"__proto__":{"injected":"x"}}}'),
    )
    expect(isPlain(out.xaxis)).toBe(true)
    expect(out.xaxis.injected).toBeUndefined()
    expect(Object.keys(out.xaxis)).toEqual(['type'])
    expect(out.xaxis.type).toBe('category')
    expectNoGlobalPollution()
  })

  it('drops a "__proto__" object for a key the target does not have', () => {
    const out = ApexCharts.merge(
      {},
      P('{"custom":{"__proto__":{"injected":"x"},"a":1}}'),
    )
    // Not in the target: kept by reference as before. JSON.parse made
    // "__proto__" an own data key, so it is not the prototype.
    expect(isPlain(out.custom)).toBe(true)
    expect(out.custom.injected).toBeUndefined()
    expect(out.custom.a).toBe(1)
  })

  it('drops a top-level "__proto__"', () => {
    const out = ApexCharts.merge(
      { a: 1 },
      P('{"__proto__":{"injected":"x"},"b":2}'),
    )
    expect(isPlain(out)).toBe(true)
    expect(out.injected).toBeUndefined()
    expect(out).toEqual({ a: 1, b: 2 })
    expectNoGlobalPollution()
  })

  it('drops "__proto__": null at the top level and nested', () => {
    const top = ApexCharts.merge({ a: 1 }, P('{"__proto__":null,"b":2}'))
    expect(isPlain(top)).toBe(true)
    expect(top).toEqual({ a: 1, b: 2 })

    const nested = ApexCharts.merge(
      { xaxis: { type: 'category' } },
      P('{"xaxis":{"__proto__":null,"type":"numeric"}}'),
    )
    expect(isPlain(nested.xaxis)).toBe(true)
    expect(nested.xaxis.type).toBe('numeric')
  })

  it('keeps "constructor" and "prototype" as plain data keys', () => {
    const out = ApexCharts.merge(
      { chart: { type: 'line' } },
      P(
        '{"constructor":{"prototype":{"injected":"x"}},' +
          '"chart":{"constructor":{"prototype":{"injected":"y"}},"prototype":{"injected":"z"}}}',
      ),
    )
    expect(isPlain(out)).toBe(true)
    expect(isPlain(out.chart)).toBe(true)
    expect(out.constructor).toEqual({ prototype: { injected: 'x' } })
    expect(out.chart.prototype).toEqual({ injected: 'z' })
    expect(out.chart.type).toBe('line')
    expect(Object.prototype.injected).toBeUndefined()
    expect(/** @type {any} */ (Object).injected).toBeUndefined()
    expectNoGlobalPollution()
  })

  it('keeps an own "constructor" on the target and merges inherited defaults', () => {
    expect(ApexCharts.merge({ constructor: 'keep', a: 1 }, { b: 2 })).toEqual({
      constructor: 'keep',
      a: 1,
      b: 2,
    })
    // A target whose defaults are inherited (a class instance with getters,
    // Object.create) still deep-merges into them, as before.
    const out = ApexCharts.merge(Object.create({ xaxis: { type: 'category' } }), {
      xaxis: { title: { text: 'T' } },
    })
    expect(out.xaxis).toEqual({ type: 'category', title: { text: 'T' } })
  })

  it('copies a target that carries an own "__proto__" key without it', () => {
    // The caller's options object is the target of later merges
    // (chart.opts), and a JSON.parse'd one can hold the key.
    const target = P('{"__proto__":{"injected":"t"},"a":1}')
    const out = Utils.extend(target, { b: 2 })
    expect(isPlain(out)).toBe(true)
    expect(out.injected).toBeUndefined()
    expect(out).toEqual({ a: 1, b: 2 })
  })

  it('extendArray goes through the same guard', () => {
    const [out] = Utils.extendArray(
      [P('{"__proto__":{"injected":"x"},"min":1}')],
      { min: 0, max: 10 },
    )
    expect(isPlain(out)).toBe(true)
    expect(out.injected).toBeUndefined()
    expect(out).toEqual({ min: 1, max: 10 })
  })
})

describe('Utils.clone rejects prototype keys', () => {
  it('drops "__proto__" at any depth and keeps "constructor" as data', () => {
    const out = Utils.clone(
      P(
        '{"__proto__":{"injected":"x"},"a":[{"__proto__":{"injected":"y"},"v":1}],' +
          '"b":{"constructor":{"prototype":{"injected":"z"}},"w":2}}',
      ),
    )
    expect(isPlain(out)).toBe(true)
    expect(isPlain(out.a[0])).toBe(true)
    expect(isPlain(out.b)).toBe(true)
    expect(out.injected).toBeUndefined()
    expect(out.a[0].injected).toBeUndefined()
    expect(Object.keys(out)).toEqual(['a', 'b'])
    expect(out.a).toEqual([{ v: 1 }])
    expect(out.b.w).toBe(2)
    expect(out.b.constructor).toEqual({ prototype: { injected: 'z' } })
    expectNoGlobalPollution()
  })

  it('a data point with a "constructor" field survives resetSeries', async () => {
    const data = [
      { x: 'Hamilton', y: 100, constructor: 'Mercedes' },
      { x: 'Verstappen', y: 120, constructor: 'Red Bull' },
    ]
    const c = createChartWithOptions({
      chart: { type: 'bar' },
      series: [{ name: 'Points', data }],
    })
    expect(Utils.clone(data[0]).constructor).toBe('Mercedes')
    c.resetSeries()
    expect(c.w.config.series[0].data[0].constructor).toBe('Mercedes')
    c.destroy()
  })

  it('handles "__proto__": null', () => {
    const out = Utils.clone(P('{"__proto__":null,"a":1}'))
    expect(isPlain(out)).toBe(true)
    expect(out).toEqual({ a: 1 })
  })
})

describe('Config.dropEmptyOptions rejects prototype keys', () => {
  it('never writes "__proto__" and still drops empty sections', () => {
    const out = Config.dropEmptyOptions(
      P('{"__proto__":null,"xaxis":null,"yaxis":{"__proto__":null}}'),
    )
    expect(isPlain(out)).toBe(true)
    expect('xaxis' in out).toBe(false)
    expect(isPlain(out.yaxis)).toBe(true)
    expectNoGlobalPollution()
  })
})

describe('chart entry points reject prototype keys', () => {
  let chart
  const originalWidth = window.innerWidth

  afterEach(() => {
    if (chart) {
      chart.destroy()
      chart = null
    }
    document.body.innerHTML = ''
    setViewportWidth(originalWidth)
  })

  it('constructor options', () => {
    chart = createChartWithOptions(
      P(
        '{"chart":{"type":"line"},"series":[{"name":"A","data":[10,20,30]}],' +
          '"xaxis":{"__proto__":{"injected":"x"}},' +
          '"yaxis":{"__proto__":{"min":-1000,"polluted":"y"}},' +
          '"tooltip":{"__proto__":{"polluted":"t"}}}',
      ),
    )
    const { config } = chart.w
    expect(isPlain(config.xaxis)).toBe(true)
    expect(config.xaxis.injected).toBeUndefined()
    expect(isPlain(config.yaxis[0])).toBe(true)
    expect(config.yaxis[0].polluted).toBeUndefined()
    expect(config.yaxis[0].min).toBeUndefined()
    expect(isPlain(config.tooltip)).toBe(true)
    expect(config.tooltip.polluted).toBeUndefined()
    expect(document.querySelector('.apexcharts-svg')).toBeTruthy()
    expectNoGlobalPollution()
  })

  it('constructor options with a top-level "__proto__" and "constructor"', () => {
    chart = createChartWithOptions(
      P(
        '{"__proto__":{"polluted":"top","chart":{"type":"bar"}},' +
          '"constructor":{"prototype":{"polluted":"c"}},' +
          '"chart":{"type":"line"},"series":[{"name":"A","data":[1,2,3]}]}',
      ),
    )
    const { config } = chart.w
    expect(isPlain(config)).toBe(true)
    expect(config.polluted).toBeUndefined()
    expect(config.chart.type).toBe('line')
    expectNoGlobalPollution()
  })

  it('updateOptions', async () => {
    chart = createChartWithOptions({
      chart: { type: 'line' },
      series: baseSeries(),
    })
    await chart.updateOptions(
      P(
        '{"grid":{"__proto__":{"polluted":"g"}},' +
          '"xaxis":{"__proto__":{"polluted":"x"},"type":"category"},' +
          '"__proto__":{"polluted":"top"},"title":{"text":"T"}}',
      ),
    )
    const { config } = chart.w
    expect(isPlain(config)).toBe(true)
    expect(isPlain(config.grid)).toBe(true)
    expect(isPlain(config.xaxis)).toBe(true)
    expect(config.grid.polluted).toBeUndefined()
    expect(config.xaxis.polluted).toBeUndefined()
    expect(config.polluted).toBeUndefined()
    expect(config.title.text).toBe('T')
    expectNoGlobalPollution()
  })

  it('updateOptions after constructor options that carry "__proto__"', async () => {
    chart = createChartWithOptions(
      P(
        '{"__proto__":{"polluted":"top"},"chart":{"type":"line"},' +
          '"series":[{"name":"A","data":[1,2,3]}]}',
      ),
    )
    await chart.updateOptions({ title: { text: 'T' } })
    expect(isPlain(chart.w.config)).toBe(true)
    expect(chart.w.config.polluted).toBeUndefined()
    expect(chart.w.config.title.text).toBe('T')
    expectNoGlobalPollution()
  })

  it('updateSeries with "__proto__" inside a series object', async () => {
    chart = createChartWithOptions({
      chart: { type: 'bar' },
      series: [{ name: 'A', data: [10, 20, 30] }],
    })
    await chart.updateSeries([
      P(
        '{"data":[4,5,6],' +
          '"__proto__":{"type":"line","name":"INH","color":"#ff0000"}}',
      ),
    ])
    const s = chart.w.config.series[0]
    expect(isPlain(s)).toBe(true)
    expect(s.type).toBeUndefined()
    expect(s.name).toBeUndefined()
    expect(s.color).toBeUndefined()
    expect(s.data).toEqual([4, 5, 6])
    expect(chart.w.globals.seriesNames[0]).not.toBe('INH')
    expect(
      chart.w.globals.initialSeries.every((/** @type {any} */ x) => isPlain(x)),
    ).toBe(true)
    // Still drawn as a bar chart: the inherited type did not apply.
    expect(document.querySelector('.apexcharts-bar-series')).toBeTruthy()
    expect(document.querySelector('.apexcharts-line-series')).toBeFalsy()
    expectNoGlobalPollution()
  })

  it('responsive[].options', async () => {
    setViewportWidth(800)
    chart = createChartWithOptions({
      chart: { type: 'line' },
      series: baseSeries(),
      yaxis: { min: 0, max: 100 },
      responsive: [
        {
          breakpoint: 1024,
          options: P(
            '{"__proto__":{"polluted":"top"},' +
              '"xaxis":{"__proto__":{"polluted":"x"}},' +
              '"yaxis":{"__proto__":{"polluted":"y"},"max":50},' +
              '"constructor":{"prototype":{"polluted":"c"}},' +
              '"legend":{"position":"bottom"}}',
          ),
        },
      ],
    })
    const check = () => {
      const { config } = chart.w
      expect(config.legend.position).toBe('bottom')
      expect(config.yaxis[0].max).toBe(50)
      expect(config.yaxis[0].min).toBe(0)
      expect(isPlain(config)).toBe(true)
      expect(isPlain(config.xaxis)).toBe(true)
      expect(isPlain(config.yaxis[0])).toBe(true)
      expect(config.polluted).toBeUndefined()
      expect(config.xaxis.polluted).toBeUndefined()
      expect(config.yaxis[0].polluted).toBeUndefined()
      // The paths the layer recorded (and writes back on removal) never run
      // through a blocked key.
      const paths = [...chart.responsive._base.keys()]
      expect(paths).toContain('legend.position')
      expect(
        paths.filter((p) =>
          p
            .split('.')
            .some((k) => /^(__proto__|constructor|prototype)$/.test(k)),
        ),
      ).toEqual([])
      expectNoGlobalPollution()
    }
    check()
    // A later update takes the breakpoint's layer off and puts it back on,
    // which walks and writes every path the layer recorded.
    await chart.updateOptions({ title: { text: 'T' } })
    check()
    expect(chart.w.config.title.text).toBe('T')
  })
})

describe('control: ordinary merges are unchanged', () => {
  it('deep-merges nested objects and keeps keys merely named like the blocked ones', () => {
    const out = ApexCharts.merge(
      { xaxis: { labels: { show: true, style: { colors: '#000' } } } },
      {
        xaxis: { labels: { style: { fontSize: '12px' } } },
        proto: { a: 1 },
        __proto: 1,
        _proto_: { b: 2 },
        prototypes: 3,
        constructors: { c: 4 },
        protoType: 'x',
      },
    )
    expect(out.xaxis.labels).toEqual({
      show: true,
      style: { colors: '#000', fontSize: '12px' },
    })
    expect(out.proto).toEqual({ a: 1 })
    expect(out.__proto).toBe(1)
    expect(out._proto_).toEqual({ b: 2 })
    expect(out.prototypes).toBe(3)
    expect(out.constructors).toEqual({ c: 4 })
    expect(out.protoType).toBe('x')
  })

  it('keeps arrays, functions, Dates, class instances and null as before', () => {
    class Thing {
      constructor() {
        this.v = 1
      }
    }
    const arr = [1, 2]
    const fn = () => 1
    const date = new Date(5)
    const inst = new Thing()
    const out = ApexCharts.merge(
      { a: [9], f: () => 0, n: { x: 1 } },
      { a: arr, f: fn, d: date, i: inst, n: null },
    )
    expect(out.a).toBe(arr)
    expect(out.f).toBe(fn)
    // Absent from the target: shared by reference, not cloned.
    expect(out.d).toBe(date)
    expect(out.i).toBe(inst)
    expect(out.n).toBeNull()
  })

  it('JSON options without blocked keys merge as own keys', () => {
    const out = ApexCharts.merge(
      { xaxis: { type: 'category' } },
      P('{"xaxis":{"injected":"benign"}}'),
    )
    expect(Object.prototype.hasOwnProperty.call(out.xaxis, 'injected')).toBe(
      true,
    )
    expect(out.xaxis.injected).toBe('benign')
  })

  it('clone keeps shared and circular references', () => {
    const shared = { s: 1 }
    const circ = /** @type {any} */ ({ a: 1, list: [shared, shared] })
    circ.self = circ
    const out = Utils.clone(circ)
    expect(out.self).toBe(out)
    expect(out.list[0]).toBe(out.list[1])
    expect(out.list[0]).not.toBe(shared)
  })
})
