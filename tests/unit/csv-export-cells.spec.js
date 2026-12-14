// CSV cells are data. A spreadsheet runs a cell that starts with = + - @ as a
// formula, so the export guards such text with a leading quote. The series
// name in the header skipped that guard, and cells were never quoted, so a
// line break in a category or a delimiter inside a string value started a
// new row or cell that began with '=' past the guard. Every header, category
// and value cell now gets the guard and RFC 4180 quoting, in the plain chart
// CSV and in the trellis grid CSV. Plain cells are written exactly as before.
import { describe, it, expect, beforeAll, beforeEach } from 'vitest'
import './__mocks__/ResizeObserver.js'
import ApexCharts from '../../src/entries/standard.js'
import '../../src/features/trellis.js'
import { createChartWithOptions } from './utils/utils.js'
import Exports from '../../src/modules/Exports'

// Builds the CSV text a chart exports, without the BOM.
function csvOf(options, opts = {}) {
  const chart = createChartWithOptions(options)
  const exports = new Exports(chart.ctx.w, chart.ctx)
  let csv = ''
  exports.triggerDownload = (href) => {
    csv = decodeURIComponent(
      href.replace(/^data:text\/csv;\s*charset=utf-8,/, ''),
    ).replace('﻿', '')
  }
  exports.exportToCSV(opts)
  return csv
}

// What a spreadsheet reads: RFC 4180 fields, quotes doubled inside quotes.
function parseCsv(text, d = ',') {
  const rows = [[]]
  let field = ''
  let quoted = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {
        field += '"'
        i++
      } else if (c === '"') quoted = false
      else field += c
    } else if (c === '"' && field === '') quoted = true
    else if (c === d) {
      rows[rows.length - 1].push(field)
      field = ''
    } else if (c === '\n') {
      rows[rows.length - 1].push(field)
      field = ''
      rows.push([])
    } else field += c
  }
  rows[rows.length - 1].push(field)
  return rows
}

// Cells a spreadsheet would run as a formula.
const formulas = (rows) =>
  rows.flat().filter((c) => /^[=+\-@\t\r]/.test(c) && isNaN(+c))

describe('CSV export: series names in the header', () => {
  it('guards a series name that starts like a formula', () => {
    const csv = csvOf({
      chart: { type: 'line' },
      xaxis: { categories: ['a', 'b'] },
      series: [
        { name: '=1+1', data: [1, 2] },
        { name: 'Sales', data: [3, 4] },
      ],
    })
    expect(csv).toBe("category,'=1+1,Sales\na,1,3\nb,2,4")
    expect(formulas(parseCsv(csv))).toEqual([])
  })

  it('guards and quotes the per-field heads of a multi-series candlestick', () => {
    const csv = csvOf({
      chart: { type: 'candlestick' },
      series: [
        { name: '=HYPERLINK("x")', data: [{ x: 1000, y: [1, 5, 0, 3] }] },
        { name: 'c2', data: [{ x: 1000, y: [11, 15, 10, 13] }] },
      ],
    })
    const [head] = parseCsv(csv)
    expect(head.slice(0, 2)).toEqual(['category', `'=HYPERLINK("x") open`])
    expect(head.slice(5)).toEqual(['c2 open', 'c2 high', 'c2 low', 'c2 close'])
    expect(formulas(parseCsv(csv))).toEqual([])
  })

  it('keeps a delimiter in a name by quoting it, not dropping it', () => {
    const csv = csvOf({
      chart: { type: 'line' },
      xaxis: { categories: ['a'] },
      series: [{ name: 'Sales, EU', data: [1] }],
    })
    expect(csv).toBe('category,"Sales, EU"\na,1')
  })
})

describe('CSV export: a line break or delimiter cannot start a new cell', () => {
  it('quotes a category holding a line break, so no row starts with a formula', () => {
    const csv = csvOf({
      chart: { type: 'line' },
      xaxis: { categories: ['ok\n=2+2', 'b'] },
      series: [{ name: 'A', data: [1, 2] }],
    })
    const rows = parseCsv(csv)
    // the line after the break is guarded too, for a reader that loses the
    // quotes and starts a row there
    expect(rows).toEqual([
      ['category', 'A'],
      ["ok\n'=2+2", '1'],
      ['b', '2'],
    ])
    expect(formulas(rows)).toEqual([])
  })

  it('quotes a string value holding the delimiter', () => {
    const csv = csvOf({
      chart: { type: 'line' },
      xaxis: { categories: ['a', 'b'] },
      series: [{ name: 'A', data: ['5,=3+3', 'say "hi"'] }],
    })
    // the text after the delimiter is guarded too, for a reader that splits
    // the cell there
    expect(csv).toBe('category,A\na,"5,\'=3+3"\nb,"say ""hi"""')
    const rows = parseCsv(csv)
    expect(rows.map((r) => r.length)).toEqual([2, 2, 2])
    expect(formulas(rows)).toEqual([])
  })

  it('quotes a pie label holding a line break and guards a formula label', () => {
    const csv = csvOf({
      chart: { type: 'pie' },
      labels: ['ok\n=2+2', '=1+1'],
      series: [1, 2],
    })
    const rows = parseCsv(csv)
    expect(rows).toEqual([
      ['category', 'value'],
      ["ok\n'=2+2", '1'],
      ["'=1+1", '2'],
    ])
    expect(formulas(rows)).toEqual([])
  })

  it('quotes a cell holding a , or ; whatever the delimiter in use', () => {
    const csv = csvOf(
      {
        chart: { type: 'line' },
        xaxis: { categories: ['a;b', 'c,d'] },
        series: [{ name: 'A', data: [1, 2] }],
      },
      { columnDelimiter: ';' },
    )
    expect(csv).toBe('category;A\n"a;b";1\n"c,d";2')
  })
})

describe('CSV export: plain cells, numbers and formatters', () => {
  it('writes plain cells and numbers exactly as before', () => {
    const csv = csvOf({
      chart: { type: 'line' },
      xaxis: { categories: ['Apples', 'Bananas'] },
      series: [
        { name: 'Series 1', data: [-5, 2.5] },
        { name: 'Series 2', data: ['-7', 3] },
      ],
    })
    expect(csv).toBe('category,Series 1,Series 2\nApples,-5,-7\nBananas,2.5,3')
  })

  it('quotes what a csv formatter wrote only when it must, and writes its output for a number as is', () => {
    const csv = csvOf({
      chart: {
        type: 'line',
        toolbar: {
          export: {
            csv: {
              categoryFormatter: (c) => `${c}, Inc`,
              valueFormatter: (v) => `=SUM(${v})`,
            },
          },
        },
      },
      xaxis: { categories: ['Acme'] },
      series: [{ name: 'A', data: [4] }],
    })
    // A number cannot steer what the formatter returns, so the developer's
    // own formula is written as is (csv-formatter-values.spec.js holds the
    // rule).
    expect(csv).toBe('category,A\n"Acme, Inc",=SUM(4)')
  })

  it('still guards a value a formatter hands back unchanged', () => {
    const csv = csvOf({
      chart: {
        type: 'line',
        toolbar: {
          export: {
            csv: {
              categoryFormatter: (c) => c,
              valueFormatter: (v) => v,
            },
          },
        },
      },
      xaxis: { categories: ['=2+2', 'b'] },
      series: [{ name: 'A', data: ['@cmd', 7] }],
    })
    expect(csv).toBe("category,A\n'=2+2,'@cmd\nb,7")
  })
})

describe('trellis grid CSV', () => {
  beforeAll(() => {
    Object.defineProperty(window.SVGElement.prototype, 'getBBox', {
      writable: true,
      value: () => ({ x: 0, y: 0, width: 0, height: 0 }),
    })
  })

  beforeEach(() => {
    document.body.innerHTML = ''
    if (typeof Apex !== 'undefined') Apex._chartInstances = []
  })

  async function render(options) {
    const el = document.createElement('div')
    document.body.appendChild(el)
    const chart = new ApexCharts(el, {
      chart: { type: 'bar', height: 300, animations: { enabled: false } },
      trellis: { by: 'region' },
      ...options,
    })
    await chart.render()
    return chart
  }

  it('guards the series name, facet key and category', async () => {
    const chart = await render({
      series: [
        { name: '=1+1', region: '=2+2', data: [1, 2] },
        { name: 'Sales', region: 'North', data: [3, 4] },
      ],
      xaxis: { categories: ['=3+3', 'a'] },
    })
    const csv = chart.trellis.exports.csv()
    const rows = parseCsv(csv)
    expect(rows[0]).toEqual(['x', 'facet', "'=1+1", 'Sales'])
    expect(rows.flat()).toEqual(expect.arrayContaining(["'=2+2", "'=3+3"]))
    expect(rows.flat()).toEqual(expect.arrayContaining(['North', 'a']))
    expect(formulas(rows)).toEqual([])
    chart.destroy()
  })

  it('quotes a category holding a line break and keeps plain rows as before', async () => {
    const chart = await render({
      series: [
        { name: 'Revenue', region: 'North', data: [1, -2] },
        { name: 'Revenue', region: 'South', data: [4, 5] },
      ],
      xaxis: { categories: ['ok\n=2+2', 'Feb'] },
    })
    const csv = chart.trellis.exports.csv()
    expect(csv.split('\n').slice(-1)).toEqual(['Feb,South,5'])
    const rows = parseCsv(csv)
    expect(rows).toEqual([
      ['x', 'facet', 'Revenue'],
      ["ok\n'=2+2", 'North', '1'],
      ['Feb', 'North', '-2'],
      ["ok\n'=2+2", 'South', '4'],
      ['Feb', 'South', '5'],
    ])
    expect(formulas(rows)).toEqual([])
    chart.destroy()
  })
})
