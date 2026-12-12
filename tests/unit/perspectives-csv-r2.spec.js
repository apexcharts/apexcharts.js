// Two follow-ups to the untrusted-perspective-token and CSV-cell guards.
//
// Perspectives: an annotation tooltip's text from a token used to be escaped
// on every page that applied it, including text an earlier hop had already
// escaped, so re-sharing a view showed 'R&D', then 'R&amp;D', then
// 'R&amp;amp;D'. Inside innerHTML only a '<' can start markup, so token text
// is escaped only when it holds one; anything else passes unchanged and an
// escaped value is stable on the next hop.
//
// CSV: the formula guard skipped what a csv.categoryFormatter or
// csv.valueFormatter returned unless it was the raw value unchanged, so a
// formatter that trims ('\t=1+1' to '=1+1') or recases a value wrote a live
// formula cell. Every string a formatter returns now gets the guard.
import { describe, it, expect, afterEach } from 'vitest'
import './__mocks__/ResizeObserver.js'
// perspectives is Tier 2: entries/standard.js does not register it.
import '../../src/features/perspectives.js'
import ApexCharts from '../../src/entries/standard.js'
import { textAsHtml } from '../../src/utils/nameAsHtml.js'
import { createChartWithOptions } from './utils/utils.js'
import Exports from '../../src/modules/Exports'

const EVIL = '<img src=x onerror="window.__pwned=1">'

const sleep = (ms = 30) => new Promise((r) => setTimeout(r, ms))

/** @type {any} */
let chart

// A fresh page with no authored annotations. xaxis stays out of the token: a
// captured xaxis carries the resolved (emptied) categories, which moves
// category annotations on restore.
async function freshPage() {
  if (chart) chart.destroy()
  document.body.innerHTML = '<div id="chart"></div>'
  chart = new ApexCharts(document.querySelector('#chart'), {
    chart: {
      type: 'line',
      height: 300,
      animations: { enabled: false },
      perspectives: { serializeOptions: ['theme', 'title'] },
    },
    series: [{ name: 'Revenue', data: [10, 30, 20, 40] }],
    xaxis: { categories: ['A', 'B', 'C', 'D'] },
  })
  await chart.render()
  return chart
}

// Open a shared link the documented way: fromURL() then apply().
async function openLink(encoded) {
  const shared = ApexCharts.perspectives.fromURL(
    'https://app.example/dash#apex=' + encoded,
  )
  expect(shared).not.toBeNull()
  chart.perspectives.apply(shared, { animate: false })
  await sleep()
}

const root = () => chart.w.globals.dom.baseEl
const hoverText = () => {
  root()
    .querySelector('.apexcharts-point-annotation-marker')
    .dispatchEvent(new Event('mouseenter'))
  const tip = root().querySelector('.apexcharts-annotation-tooltip')
  expect(tip.querySelector('img')).toBeNull()
  expect(chart.el.querySelector('img')).toBeNull()
  return tip.textContent
}

// The sender adds a point at runtime and shares the view. Each hop opens the
// link on a fresh page and shares it again. Returns what each hop showed and
// what its config held.
async function reshare(point, hops = 3) {
  await freshPage()
  await chart.updateOptions({ annotations: { points: [point] } })
  let link = chart.perspectives.encode()
  const seen = []
  for (let i = 0; i < hops; i++) {
    await freshPage()
    await openLink(link)
    const p = chart.w.config.annotations.points[0]
    seen.push({ shown: hoverText(), text: p.tooltip.text })
    link = chart.perspectives.encode()
  }
  return seen
}

afterEach(() => {
  if (chart) chart.destroy()
  chart = null
  delete window.__pwned
})

describe('re-sharing a perspective does not escape annotation text again', () => {
  it('a label with & reads the same on every hop', async () => {
    const seen = await reshare({
      x: 'B',
      y: 30,
      marker: { size: 6 },
      label: { text: 'R&D team' },
      tooltip: { enabled: true },
    })
    expect(seen).toEqual([
      { shown: 'R&D team', text: 'R&D team' },
      { shown: 'R&D team', text: 'R&D team' },
      { shown: 'R&D team', text: 'R&D team' },
    ])
  })

  it('tooltip text with an entity keeps its meaning on every hop', async () => {
    const seen = await reshare({
      x: 'B',
      y: 30,
      marker: { size: 6 },
      tooltip: { enabled: true, text: 'R&amp;D &lt;team&gt;' },
    })
    seen.forEach((hop) =>
      expect(hop).toEqual({
        shown: 'R&D <team>',
        text: 'R&amp;D &lt;team&gt;',
      }),
    )
  })

  it('markup in token text shows as text and the escape is stable', async () => {
    const text = '<b>R&D</b> ' + EVIL
    const seen = await reshare({
      x: 'B',
      y: 30,
      marker: { size: 6 },
      tooltip: { enabled: true, text },
    })
    seen.forEach((hop) =>
      expect(hop).toEqual({ shown: text, text: textAsHtml(text) }),
    )
    expect(window.__pwned).toBeUndefined()
  })

  it('an array of tooltip lines is stable too', async () => {
    const seen = await reshare({
      x: 'B',
      y: 30,
      marker: { size: 6 },
      tooltip: { enabled: true, text: ['R&D', EVIL] },
    })
    seen.forEach((hop) =>
      expect(hop).toEqual({
        shown: 'R&D' + EVIL,
        text: ['R&D', textAsHtml(EVIL)],
      }),
    )
  })

  it('a label fallback with markup shows as text on every hop', async () => {
    const seen = await reshare({
      x: 'B',
      y: 30,
      marker: { size: 6 },
      label: { text: EVIL },
      tooltip: { enabled: true },
    })
    seen.forEach((hop) =>
      expect(hop).toEqual({ shown: EVIL, text: textAsHtml(EVIL) }),
    )
  })
})

// Builds the CSV text a chart exports, without the BOM.
function csvOf(options, opts = {}) {
  const c = createChartWithOptions(options)
  const exports = new Exports(c.ctx.w, c.ctx)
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

const withCsv = (csv, rest) => ({
  chart: { type: 'line', toolbar: { export: { csv } } },
  ...rest,
})

describe('CSV export: what a csv formatter returns for text data is guarded', () => {
  it('a trimming formatter cannot turn a guarded cell into a formula', () => {
    const csv = csvOf(
      withCsv(
        {
          categoryFormatter: (c) => String(c).trim(),
          valueFormatter: (v) => (typeof v === 'string' ? v.trim() : v),
        },
        {
          xaxis: { categories: ['\t=1+1', ' =2+2', '\r=3+3', 'plain'] },
          series: [{ name: 'A', data: ['\t=4+4', ' @cmd', '\n-5+5', 6] }],
        },
      ),
    )
    const rows = parseCsv(csv)
    expect(rows).toEqual([
      ['category', 'A'],
      ["'=1+1", "'=4+4"],
      ["'=2+2", "'@cmd"],
      ["'=3+3", "'-5+5"],
      ['plain', '6'],
    ])
    expect(formulas(rows)).toEqual([])
  })

  it('a recasing formatter is guarded, and its quotes still quote the cell', () => {
    const csv = csvOf(
      withCsv(
        { categoryFormatter: (c) => String(c).toUpperCase() },
        {
          xaxis: { categories: ['=hyperlink("http://x","y")'] },
          series: [{ name: 'A', data: [1] }],
        },
      ),
    )
    expect(csv).toBe('category,A\n"\'=HYPERLINK(""HTTP://X"",""Y"")",1')
    expect(formulas(parseCsv(csv))).toEqual([])
  })

  it('guards a formula the formatter builds from text, not from a number', () => {
    const csv = csvOf(
      withCsv(
        {
          categoryFormatter: (c) => `=${c}`,
          valueFormatter: (v) => `=SUM(${v})`,
        },
        { xaxis: { categories: ['Acme'] }, series: [{ name: 'A', data: [4] }] },
      ),
    )
    // The category is text data, so a formula built from it is guarded. The
    // value is a number, which cannot steer what the formatter returns, so
    // the developer's own formula is written as is.
    expect(csv).toBe("category,A\n'=Acme,=SUM(4)")
  })

  it('leaves numbers and numeric text a formatter returns as they are', () => {
    const csv = csvOf(
      withCsv(
        {
          categoryFormatter: (c) => `Q${c}`,
          valueFormatter: (v) => (v > 0 ? -v : (v / 2).toFixed(2)),
        },
        {
          xaxis: { categories: ['1', '2'] },
          series: [{ name: 'A', data: [4, -3] }],
        },
      ),
    )
    expect(csv).toBe('category,A\nQ1,-4\nQ2,-1.50')
  })

  it('quotes a formatter result holding the delimiter in use', () => {
    const csv = csvOf(
      withCsv(
        { categoryFormatter: (c) => `${c};x` },
        { xaxis: { categories: ['a'] }, series: [{ name: 'A', data: [1] }] },
      ),
      { columnDelimiter: ';' },
    )
    expect(csv).toBe('category;A\n"a;x";1')
  })
})
