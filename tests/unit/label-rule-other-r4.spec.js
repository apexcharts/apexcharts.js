import { describe, it, expect } from 'vitest'
import { createChartWithOptions } from './utils/utils.js'

// A treemap branch name is data, and plotOptions.treemap.parents.tooltip.formatter
// writes only into the HTML branch tooltip. The formatter gets the raw name
// first, as it always did. For a name holding '<', '"' or "'" it also runs on
// the escaped name (o.name and o.node.name), and when the two results make
// different markup the escaped run's result is shown, so a formatter that
// cuts, wraps, recases or quotes the name cannot turn it into markup. A
// hand-back of the raw name is escaped. tooltip.custom (the fallback) gets
// the raw name only.

const EVIL = '<img src=x onerror="window.__pwned=1"> Tech group'
const QUOTE = 'x" onmouseover="window.__pwned=1'

const nested = (branch) => [
  {
    data: [
      {
        x: branch,
        children: [
          { x: 'MSFT', y: 900 },
          { x: 'ORCL', y: 300 },
        ],
      },
      {
        x: 'Energy',
        children: [
          { x: 'XOM', y: 400 },
          { x: 'CVX', y: 200 },
        ],
      },
    ],
  },
]

const treemap = (branch, formatter, tooltip = {}) =>
  createChartWithOptions({
    chart: { type: 'treemap', height: 500, width: 800 },
    series: nested(branch),
    tooltip,
    plotOptions: formatter
      ? { treemap: { parents: { tooltip: { formatter } } } }
      : {},
  })

// The branch under test is found by its attribute (getAttribute returns the
// raw name), so a hostile name never has to go inside a selector.
const hoverBranch = (c) =>
  [...c.el.querySelectorAll('.apexcharts-treemap-parent')]
    .find((g) => g.getAttribute('data:name') !== 'Energy')
    .querySelector('.apexcharts-treemap-parent-header')
    .dispatchEvent(
      new window.MouseEvent('mouseenter', { clientX: 10, clientY: 10 }),
    )

const tip = () => document.querySelector('.apexcharts-treemap-tooltip')

const noMarkupFromData = () => {
  expect(tip().querySelector('img')).toBeNull()
  expect(tip().querySelector('[onmouseover]')).toBeNull()
  expect(tip().querySelector('[onerror]')).toBeNull()
}

describe('treemap parents.tooltip.formatter keeps the branch name as text', () => {
  it('gets the raw name and the live node on its first call', () => {
    const seen = []
    const c = treemap(EVIL, (o) => {
      seen.push([o.name, o.node.name, o.node._si])
      return `<b>${o.name}</b>`
    })
    hoverBranch(c)
    expect(seen[0]).toEqual([EVIL, EVIL, 0])
    // The second run gets the escaped name in both places.
    expect(seen[1][0]).toBe(seen[1][1])
    expect(seen[1][0]).not.toContain('<')
    noMarkupFromData()
  })

  it('keeps a truncated name inert', () => {
    const c = treemap(EVIL, (o) => o.name.slice(0, 60))
    hoverBranch(c)
    noMarkupFromData()
    expect(tip().textContent).toContain('<img src=x')
  })

  it('keeps a name wrapped with <br> inert while the added markup stays', () => {
    const c = treemap(
      EVIL,
      (o) => `<b class="mine">${o.name.split(' ').join('<br>')}</b>`,
    )
    hoverBranch(c)
    noMarkupFromData()
    const b = tip().querySelector('b.mine')
    expect(b).not.toBeNull()
    expect(b.querySelectorAll('br').length).toBeGreaterThan(0)
    // The wrap glues '<img' to the next '<br', one unknown inert element.
    expect(b.querySelectorAll('[onerror], [src]').length).toBe(0)
  })

  it('keeps an upper-cased name inert', () => {
    const c = treemap(EVIL, (o) => `<i>${o.name.toUpperCase()}</i>`)
    hoverBranch(c)
    noMarkupFromData()
    expect(tip().querySelector('i').textContent).toContain('<IMG SRC=X')
  })

  it('keeps a quote in the name from closing an attribute', () => {
    const c = treemap(
      QUOTE,
      (o) => `<span class="t" title="${o.name}">${o.name}</span>`,
    )
    hoverBranch(c)
    noMarkupFromData()
    const span = tip().querySelector('span.t')
    expect(span.getAttribute('title')).toBe(QUOTE)
    expect(span.textContent).toBe(QUOTE)
  })

  it('escapes a hand-back of the raw name, through o.name or o.node.name', () => {
    for (const formatter of [(o) => o.name, (o) => o.node.name]) {
      const c = treemap(EVIL, formatter)
      hoverBranch(c)
      noMarkupFromData()
      expect(tip().textContent).toBe(EVIL)
    }
    // '&' alone does not trigger the escaped run, but a hand-back still
    // shows the name as written.
    const c = treemap('R&amp;D', (o) => o.name)
    hoverBranch(c)
    expect(tip().textContent).toBe('R&amp;D')
  })

  it('benign control: a plain name arrives unchanged and the markup renders', () => {
    const seen = []
    const totals = { 'Tech & Co': 1200 }
    const c = treemap('Tech & Co', (o) => {
      seen.push(o.name)
      return `<b class="mine">${o.name}</b> <i>${totals[o.name]}</i>`
    })
    hoverBranch(c)
    expect(seen[seen.length - 1]).toBe('Tech & Co')
    expect(tip().querySelector('b.mine').textContent).toBe('Tech & Co')
    expect(tip().querySelector('i').textContent).toBe('1200')
  })

  it('still keeps the built-in rows on a null, undefined or false return', () => {
    for (const formatter of [() => null, () => undefined, () => false]) {
      const c = treemap(EVIL, formatter)
      hoverBranch(c)
      noMarkupFromData()
      expect(tip().textContent).toContain(`${EVIL}:`)
      expect(tip().textContent).toContain('2 items')
    }
  })

  it('still clones an Element the formatter returns', () => {
    const el = document.createElement('div')
    el.className = 'custom-el'
    el.textContent = 'branch'
    const c = treemap(EVIL, () => el)
    hoverBranch(c)
    expect(tip().querySelector('.custom-el').textContent).toBe('branch')
  })

  it('leaves the raw name to the tooltip.custom fallback', () => {
    const seen = []
    const c = treemap(EVIL, null, {
      custom: (o) => {
        seen.push(o.name)
        return '<i>custom</i>'
      },
    })
    hoverBranch(c)
    expect(seen[seen.length - 1]).toBe(EVIL)
    expect(tip().textContent).toBe('custom')
  })
})
