// What a csv.categoryFormatter or csv.valueFormatter returns follows the
// value-type rule. When the raw value cannot carry a formula (empty, a
// boolean, a number, a numeric or blank string, a timestamp) the output is the
// developer's own and is written as is, so a signed or localised number
// ('-1.234,5', '+12%', '-$1234.50') or a '-' placeholder stays as written.
// When the raw value is text, the output still gets the formula guard, since
// a formatter that trims or recases can turn '\t=1+1' into '=1+1'. RFC 4180
// quoting applies to both.
import { describe, it, expect } from 'vitest'
import './__mocks__/ResizeObserver.js'
import { createChartWithOptions } from './utils/utils.js'
import Exports from '../../src/modules/Exports'

// Builds the CSV text a chart exports, without the BOM. `prep` runs on the
// chart before the export, to collapse a series as the legend would.
function csvOf(options, opts = {}, prep) {
  const chart = createChartWithOptions(options)
  if (prep) prep(chart)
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

const withCsv = (csv, rest, type = 'line') => ({
  chart: { type, toolbar: { export: { csv } } },
  ...rest,
})

describe('csv formatter output for values that cannot carry a formula', () => {
  it('writes signed and localised numbers a formatter returns as they are', () => {
    const out = new Map([
      ['-1234.5', '-1.234,5'],
      ['12', '+12%'],
      ['-1234.50', '-$1234.50'],
      ['0', '-0,0'],
    ])
    const csv = csvOf(
      withCsv(
        { valueFormatter: (v) => out.get(String(v)) },
        {
          xaxis: { categories: ['a', 'b', 'c', 'd'] },
          // a number, a number, a numeric string, a number
          series: [{ name: 'A', data: [-1234.5, 12, '-1234.50', 0] }],
        },
      ),
      { columnDelimiter: ';' },
    )
    expect(csv).toBe('category;A\na;-1.234,5\nb;+12%\nc;-$1234.50\nd;-0,0')
  })

  it('still quotes a localised number holding the delimiter in use', () => {
    const csv = csvOf(
      withCsv(
        { valueFormatter: (v) => (v < 0 ? '-1.234,5' : '+12%') },
        {
          xaxis: { categories: ['a', 'b'] },
          series: [{ name: 'A', data: [-1234.5, 12] }],
        },
      ),
    )
    expect(csv).toBe('category,A\na,"-1.234,5"\nb,+12%')
    expect(parseCsv(csv)).toEqual([
      ['category', 'A'],
      ['a', '-1.234,5'],
      ['b', '+12%'],
    ])
  })

  it('keeps a - placeholder for a null value and for a hidden series', () => {
    const csv = csvOf(
      withCsv(
        { valueFormatter: (v) => (v == null ? '-' : v) },
        {
          xaxis: { categories: ['a', 'b'] },
          series: [
            { name: 'A', data: [null, 5] },
            { name: 'B', data: [1, 2] },
          ],
        },
      ),
      {},
      (chart) => {
        chart.w.globals.collapsedSeriesIndices = [1]
      },
    )
    expect(csv).toBe('category,A,B\na,-,-\nb,5,-')
  })

  it('keeps a - placeholder for a hidden pie slice', () => {
    const csv = csvOf(
      withCsv(
        { valueFormatter: (v) => (v === '' ? '-' : v) },
        { labels: ['a', 'b'], series: [3, 4] },
        'pie',
      ),
      {},
      (chart) => {
        chart.w.globals.collapsedSeriesIndices = [0]
      },
    )
    expect(csv).toBe('category,value\na,-\nb,4')
  })

  it('writes a formatted number or timestamp category as is', () => {
    const csv = csvOf(
      withCsv(
        { categoryFormatter: (x) => (x < 0 ? `${x} km` : `+${x} km`) },
        {
          xaxis: { type: 'numeric' },
          series: [
            {
              name: 'A',
              data: [
                { x: -10, y: 1 },
                { x: 10, y: 2 },
              ],
            },
          ],
        },
      ),
    )
    const rows = parseCsv(csv)
    expect(rows.slice(1).map((r) => r[0])).toEqual(['-10 km', '+10 km'])

    const ts = Date.UTC(2024, 0, 1)
    const dated = csvOf(
      withCsv(
        { categoryFormatter: (t) => (t === ts ? '-' : 'later') },
        {
          xaxis: { type: 'datetime' },
          series: [
            {
              name: 'A',
              data: [
                [ts, 1],
                [ts + 86400000, 2],
              ],
            },
          ],
        },
      ),
    )
    // A lone sign starting a row keeps the guard, whatever the raw value:
    // a reader using another list separator reads the row as one field.
    expect(dated).toBe("category,A\n'-,1\nlater,2")
  })
})

describe('csv formatter output for text values', () => {
  it('guards what a trimming formatter makes of a formula string', () => {
    const csv = csvOf(
      withCsv(
        {
          categoryFormatter: (c) => String(c).trim(),
          valueFormatter: (v) => (typeof v === 'string' ? v.trim() : v),
        },
        {
          xaxis: { categories: ['\t=1+1', ' @cmd', 'plain'] },
          series: [{ name: 'A', data: ['\t=2+2', '\r-3+3', 4] }],
        },
      ),
    )
    const rows = parseCsv(csv)
    expect(rows).toEqual([
      ['category', 'A'],
      ["'=1+1", "'=2+2"],
      ["'@cmd", "'-3+3"],
      ['plain', '4'],
    ])
    expect(formulas(rows)).toEqual([])
  })

  it('guards a category formatter on a formula category, and still quotes it', () => {
    const csv = csvOf(
      withCsv(
        { categoryFormatter: (c) => String(c).toUpperCase() },
        {
          xaxis: { categories: ['=hyperlink("http://x","y")', '@sum(1)', 'b'] },
          series: [{ name: 'A', data: [1, 2, 3] }],
        },
      ),
    )
    expect(csv).toBe(
      'category,A\n' +
        '"\'=HYPERLINK(""HTTP://X"",""Y"")",1\n' +
        "'@SUM(1),2\n" +
        'B,3',
    )
    expect(formulas(parseCsv(csv))).toEqual([])
  })

  it('writes a lone sign a formatter returns for text data as is', () => {
    // A non-numeric string is data, so a formatter's output for it is
    // guarded, but a cell that is only a sign cannot be a formula.
    const csv = csvOf(
      withCsv(
        { valueFormatter: (v) => (typeof v === 'string' ? '-' : v) },
        {
          xaxis: { categories: ['a', 'b'] },
          series: [{ name: 'A', data: ['n/a', 5] }],
        },
      ),
    )
    expect(csv).toBe('category,A\na,-\nb,5')
  })

  it('leaves a formatter output for text that needs no guard as it was', () => {
    const csv = csvOf(
      withCsv(
        { categoryFormatter: (c) => `*${c}*`, valueFormatter: (v) => `@${v}@` },
        {
          xaxis: { categories: ['Apples', 'Bananas'] },
          series: [{ name: 'A', data: [2, 3] }],
        },
      ),
    )
    expect(csv).toBe('category,A\n*Apples*,@2@\n*Bananas*,@3@')
  })
})
