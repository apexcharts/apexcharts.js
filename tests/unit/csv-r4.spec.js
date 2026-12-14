// CSV export, round 4.
// A cell that is only a sign ('-', '+') is not a formula, so it is written as
// is, whatever the raw value. '=' and '@' alone stay guarded.
// A reader whose list separator is not the export's (a ',' file opened where
// the separator is ';', or the reverse, or a tab) splits a cell at that
// character. A data cell holding ',', ';', a tab, a quote or a line break is
// therefore quoted whatever the delimiter, and the text after each such
// character inside it gets the formula guard too: when the cell is not first
// on its line, its opening quote is not at that reader's field start, so the
// reader splits there anyway, or ends the row at a line break inside it.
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

// A reader with list separator d. A quote opens a quoted field only at a
// field start; elsewhere it is a literal. Outside quotes CR, LF and CRLF all
// end the row. With d equal to the export's delimiter this is RFC 4180.
function readAs(text, d) {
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
    } else if (c === '\r' || c === '\n') {
      if (c === '\r' && text[i + 1] === '\n') i++
      rows[rows.length - 1].push(field)
      field = ''
      rows.push([])
    } else field += c
  }
  rows[rows.length - 1].push(field)
  return rows
}

// A looser reader: any quote toggles the quoted state.
function readToggling(text, d) {
  const rows = [[]]
  let field = ''
  let quoted = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (c === '"') {
      if (quoted && text[i + 1] === '"') {
        field += '"'
        i++
      } else quoted = !quoted
    } else if (!quoted && c === d) {
      rows[rows.length - 1].push(field)
      field = ''
    } else if (!quoted && (c === '\r' || c === '\n')) {
      if (c === '\r' && text[i + 1] === '\n') i++
      rows[rows.length - 1].push(field)
      field = ''
      rows.push([])
    } else field += c
  }
  rows[rows.length - 1].push(field)
  return rows
}

// Cells a spreadsheet would run as a formula. A cell that is only a sign is
// not one.
const formulas = (rows) =>
  rows
    .flat()
    .filter(
      (c) => /^[=+\-@\t\r]/.test(c) && isNaN(+c) && !/^\s*[+-]\s*$/.test(c),
    )

// The same, for a reader that drops leading tabs and line breaks first.
const formulasStripped = (rows) =>
  formulas(rows.map((r) => r.map((c) => c.replace(/^[\t\r\n]+/, ''))))

// The payloads the round-3 replay used against mismatched readers.
const REPLAY = [
  '=1+1',
  ' =1+1',
  '\t=1+1',
  '\r=1+1',
  '\n=1+1',
  '  +SUM(A1)',
  'x,=1+1',
  'x;=1+1',
  'x\t=1+1',
  '"=1+1',
  '=HYPERLINK("http://x","y")',
  'ok',
]

// Exports PAY as categories, a value column and a header name, with every
// delimiter and line delimiter, and reads each file with every reader.
function eachReading(PAY, check) {
  const options = {
    chart: { type: 'bar' },
    xaxis: { categories: PAY },
    series: [
      { name: 'v', data: PAY.map((_, i) => i + 1) },
      { name: 'x;=2+2', data: PAY },
    ],
  }
  for (const columnDelimiter of [',', ';', '\t']) {
    for (const lineDelimiter of ['\n', '\r\n']) {
      const csv = csvOf(options, { columnDelimiter, lineDelimiter })
      // the reader the export was made for reads every cell back whole
      const rows = readAs(csv, columnDelimiter)
      expect(rows.length).toBe(PAY.length + 1)
      expect(rows.every((r) => r.length === 3)).toBe(true)
      for (const d of [',', ';', '\t']) {
        const label = JSON.stringify({ columnDelimiter, lineDelimiter, d })
        check(readAs(csv, d), label)
        check(readToggling(csv, d), label)
      }
    }
  }
}

describe('CSV export: a cell that is only a sign', () => {
  it('guards a lone sign a category formatter returns, as the category starts the row', () => {
    // A reader using another list separator reads the row as one field that
    // starts with this cell, so a formatter's '-' there keeps the guard too.
    const csv = csvOf({
      chart: {
        type: 'bar',
        toolbar: {
          export: {
            csv: { categoryFormatter: (c) => (c === 'Total' ? '-' : c) },
          },
        },
      },
      series: [{ name: 's', data: [1, 2, 3] }],
      xaxis: { categories: ['Total', 'b', '-5'] },
    })
    expect(csv).toBe("category,s\n'-,1\nb,2\n-5,3")
  })

  it('writes a lone - or + as is, except at the start of a row', () => {
    // A reader using another list separator reads a whole row as one field
    // that starts with the first cell, so a sign there keeps the guard.
    const csv = csvOf({
      chart: { type: 'line' },
      xaxis: { categories: ['-', '+', ' - ', 'd'] },
      series: [{ name: 'A', data: ['+', 1, 2, ' + '] }],
    })
    expect(csv).toBe("category,A\n'-,+\n'+,1\n - ,2\nd, + ")
  })

  it('writes a dash a value formatter returns for text data as is', () => {
    const csv = csvOf({
      chart: {
        type: 'line',
        toolbar: {
          export: {
            csv: { valueFormatter: (v) => (typeof v === 'string' ? '-' : v) },
          },
        },
      },
      xaxis: { categories: ['a', 'b'] },
      series: [{ name: 'A', data: ['n/a', 5] }],
    })
    expect(csv).toBe('category,A\na,-\nb,5')
  })

  it('still guards a lone = or @, and a sign followed by more text', () => {
    const csv = csvOf({
      chart: { type: 'line' },
      xaxis: { categories: ['=', '@', '-x', '+1'] },
      series: [{ name: 'A', data: [1, 2, 3, 4] }],
    })
    expect(csv).toBe("category,A\n'=,1\n'@,2\n'-x,3\n+1,4")
  })
})

describe('CSV export: a reader using another list separator', () => {
  it("quotes and guards 'x;=1+1' in a ',' export", () => {
    const csv = csvOf({
      chart: { type: 'line' },
      xaxis: { categories: ['x;=1+1', 'b'] },
      series: [{ name: 'A', data: ['x;=1+1', 'ok'] }],
    })
    expect(csv).toBe(`category,A\n"x;'=1+1","x;'=1+1"\nb,ok`)
    expect(readAs(csv, ',')).toEqual([
      ['category', 'A'],
      ["x;'=1+1", "x;'=1+1"],
      ['b', 'ok'],
    ])
    expect(formulas(readAs(csv, ';'))).toEqual([])
  })

  it("quotes and guards 'x,=1+1' in a ';' export", () => {
    const csv = csvOf(
      {
        chart: { type: 'line' },
        xaxis: { categories: ['x,=1+1', 'b'] },
        series: [{ name: 'A', data: ['x,=1+1', 'ok'] }],
      },
      { columnDelimiter: ';' },
    )
    expect(csv).toBe(`category;A\n"x,'=1+1";"x,'=1+1"\nb;ok`)
    expect(formulas(readAs(csv, ','))).toEqual([])
  })

  it('leaves a plain cell without separators unquoted', () => {
    const options = {
      chart: { type: 'line' },
      xaxis: { categories: ['Apples', 'R&D <5>', 'a b'] },
      series: [{ name: 'Sales EU', data: [-1.5, '2', 'n/a'] }],
    }
    const want = (d) =>
      ['category', 'Sales EU'].join(d) +
      '\n' +
      [
        ['Apples', '-1.5'],
        ['R&D <5>', '2'],
        ['a b', 'n/a'],
      ]
        .map((r) => r.join(d))
        .join('\n')
    expect(csvOf(options)).toBe(want(','))
    expect(csvOf(options, { columnDelimiter: ';' })).toBe(want(';'))
  })

  it('leaves no replay payload in formula position for any reader', () => {
    eachReading(REPLAY, (rows, label) =>
      expect(formulas(rows), label).toEqual([]),
    )
  })

  it('guards text after a separator past tabs, CRs and quotes', () => {
    const csv = csvOf({
      chart: { type: 'line' },
      xaxis: { categories: ['a', 'b', 'c', 'd'] },
      series: [
        { name: 'v', data: [1, 2, 3, 4] },
        { name: 's', data: ['x;\t=1+1', 'x;"=1+1', 'a;-1+1;b', 'a;-5'] },
      ],
    })
    expect(readAs(csv, ',')).toEqual([
      ['category', 'v', 's'],
      ['a', '1', "x;'\t'=1+1"],
      ['b', '2', 'x;\'"=1+1'],
      ['c', '3', "a;'-1+1;b"],
      ['d', '4', "a;'-5"],
    ])
  })

  it('leaves no other payload in formula position, even for a reader that drops leading whitespace', () => {
    // A cell ending in a separator ('x,"=1+1;') hands a mismatched reader
    // its closing quote at a field start, so that field opens a quoted run
    // and starts with the line delimiter; dropping the leading CR LF shows
    // the next cell, whose own start is guarded.
    const PAY = [
      ...REPLAY,
      '\r\n=1+1',
      'x;\t=1+1',
      'x;"=1+1',
      'x,"=1+1;',
      'a;-1+1;b',
      'a;-5',
      'a,-',
    ]
    eachReading(PAY, (rows, label) =>
      expect(formulasStripped(rows), label).toEqual([]),
    )
  })
})

describe('CSV export: line breaks inside a cell', () => {
  it('guards the line after a CR or LF, so a reader that loses the quotes starts no formula row', () => {
    const csv = csvOf(
      {
        chart: { type: 'line' },
        xaxis: { categories: ['a', 'b'] },
        series: [
          { name: 'v', data: [1, 2] },
          { name: 's', data: ['\r=1+1', '\n=1+1'] },
        ],
      },
      { columnDelimiter: ';' },
    )
    expect(csv).toBe(`category;v;s\na;1;"'\r'=1+1"\nb;2;"\n'=1+1"`)
    // the matching reader keeps each cell whole
    expect(readAs(csv, ';')).toEqual([
      ['category', 'v', 's'],
      ['a', '1', "'\r'=1+1"],
      ['b', '2', "\n'=1+1"],
    ])
    // a ',' reader sees the third cell's quote mid-field and splits the row
    // at the break inside it; the line after the break is still guarded
    const rows = readAs(csv, ',')
    expect(rows.flat()).toContain('\'=1+1"')
    expect(formulas(rows)).toEqual([])
  })

  it('keeps a CRLF inside a cell together and guards the line after it', () => {
    const csv = csvOf({
      chart: { type: 'line' },
      xaxis: { categories: ['top\r\n=1+1', 'b'] },
      series: [{ name: 'A', data: [1, 2] }],
    })
    expect(csv).toBe(`category,A\n"top\r\n'=1+1",1\nb,2`)
  })

  it('leaves a multi-line cell with no formula line as it was', () => {
    const csv = csvOf({
      chart: { type: 'line' },
      xaxis: { categories: ['line 1\nline 2', 'b'] },
      series: [{ name: 'A', data: [1, 2] }],
    })
    expect(csv).toBe('category,A\n"line 1\nline 2",1\nb,2')
  })
})

describe('trellis grid CSV: the same rules', () => {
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

  it('guards a lone sign that starts a row, and = alone', async () => {
    const chart = await render({
      series: [{ name: 'Revenue', region: 'North', data: [1, 2, 3] }],
      xaxis: { categories: ['-', '=', 'plain'] },
    })
    expect(chart.trellis.exports.csv()).toBe(
      "x,facet,Revenue\n'-,North,1\n'=,North,2\nplain,North,3",
    )
    chart.destroy()
  })

  it('quotes and guards a cell holding a separator or a line break', async () => {
    const chart = await render({
      series: [
        { name: 'x;=1+1', region: 'North', data: [1, 2] },
        { name: 'x;=1+1', region: 'a,\n=2+2', data: [4, 5] },
      ],
      xaxis: { categories: ['a', 'plain'] },
    })
    const csv = chart.trellis.exports.csv()
    expect(csv.split('\n').slice(0, 3)).toEqual([
      `x,facet,"x;'=1+1"`,
      'a,North,1',
      'plain,North,2',
    ])
    expect(readAs(csv, ',').slice(3)).toEqual([
      ['a', "a,\n'=2+2", '4'],
      ['plain', "a,\n'=2+2", '5'],
    ])
    const semi = chart.trellis.exports.csv({ columnDelimiter: ';' })
    expect(semi.split('\n')[0]).toBe(`x;facet;"x;'=1+1"`)
    for (const text of [csv, semi]) {
      for (const d of [',', ';', '\t']) {
        expect(formulas(readAs(text, d)), d).toEqual([])
        expect(formulas(readToggling(text, d)), d).toEqual([])
      }
    }
    chart.destroy()
  })
})
