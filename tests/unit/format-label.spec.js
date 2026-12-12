import { describe, it, expect } from 'vitest'
import {
  canWriteMarkup,
  cssColor,
  formatLabel,
  markupShape,
  nodeAsInput,
  textAsHtml,
} from '../../src/utils/nameAsHtml.js'

const EVIL = '<img src=x onerror="window.__pwned=1">'

/** Parse as a browser would and report what the markup made. */
function parse(html) {
  const el = document.createElement('div')
  el.innerHTML = String(html)
  const all = [...el.querySelectorAll('*')]
  return {
    tags: all.map((e) => e.tagName.toLowerCase()),
    attrs: all.flatMap((e) => [...e.attributes].map((a) => a.name)),
    text: el.textContent,
  }
}

describe('markupShape', () => {
  it('lists tags and attribute names, not text or values', () => {
    expect(markupShape('<b>x</b>')).toBe('b /b')
    expect(markupShape('<span title="a>b" class=c>t</span>')).toBe(
      'span @title @class /span',
    )
    expect(markupShape("<i data-k='x y'>z</i>")).toBe('i @data-k /i')
    expect(markupShape('plain & simple')).toBe('')
  })

  it('treats a < that cannot open a tag as text', () => {
    expect(markupShape('<18 years')).toBe('')
    expect(markupShape('a < b')).toBe('')
    expect(markupShape('</>')).toBe('')
  })

  it('reads comments and bogus comments as single parts', () => {
    expect(markupShape('<!-- <b>x</b> -->y')).toBe('!--')
    expect(markupShape('<!-->x<b>')).toBe('!-- b')
    expect(markupShape('<?x <b> ?>y')).toBe('?')
    expect(markupShape('<!x <b>>y')).toBe('!')
  })

  it('sees an attribute a quote in the data adds', () => {
    const fmt = (n) => '<span title="' + n + '">' + n + '</span>'
    expect(markupShape(fmt('a'))).toBe('span @title /span')
    expect(markupShape(fmt('x" onmouseover="alert(1)'))).toBe(
      'span @title @onmouseover /span',
    )
  })

  it('agrees with the browser on what the markup made', () => {
    const samples = [
      '<b>x</b>',
      '<span title="a>b" class=c>t</span>',
      "<span class='lg-x'style='animation:a 1s'onanimationstart='x'>n</span>",
      '<a href=/x title=y>z</a>',
      '<p =x y=1>t</p>',
    ]
    for (const s of samples) {
      const shape = markupShape(s)
        .split(' ')
        .filter((p) => p && !p.startsWith('/'))
      const p = parse(s)
      const fromDom = []
      const el = document.createElement('div')
      el.innerHTML = s
      for (const e of el.querySelectorAll('*')) {
        fromDom.push(e.tagName.toLowerCase())
        for (const a of e.attributes) fromDom.push('@' + a.name)
      }
      expect(shape, s).toEqual(fromDom)
      expect(p.tags.length).toBeGreaterThan(0)
    }
  })
})

describe('formatLabel', () => {
  it('runs the formatter once for a label with no < or quotes', () => {
    let calls = 0
    const out = formatLabel('R&D', (l) => {
      calls++
      return '<b>' + l + '</b>'
    })
    expect(out).toBe('<b>R&D</b>')
    expect(calls).toBe(1)
  })

  it('keeps lookups working for labels with < or quotes', () => {
    const map = { '<18': 'Minors', '12" Pizza': 'Large', "Men's": 'M' }
    for (const k of Object.keys(map)) {
      expect(formatLabel(k, (l) => map[l] ?? 'MISS')).toBe(map[k])
      expect(formatLabel(k, (l) => l + ' (' + map[l] + ')')).toBe(
        k + ' (' + map[k] + ')',
      )
      expect(formatLabel(k, (l) => '<b>' + l + '</b> ' + map[l])).toBe(
        '<b>' + k + '</b> ' + map[k],
      )
    }
  })

  it('keeps markup a formatter adds on a lookup, and never reruns it, for benign labels', () => {
    const short = { "Men's": 'M', '12" Pizza': 'L', '<18': 'Minors' }
    let calls = 0
    const fmt = (l) => {
      calls++
      // Throws when the label is not in the table, as an unguarded lookup does.
      return (
        '<i class="ic">' +
        short[l].toUpperCase() +
        '</i> <b>' +
        textAsHtml(l) +
        '</b>'
      )
    }
    for (const k of Object.keys(short)) {
      calls = 0
      const out = formatLabel(k, fmt)
      expect(calls).toBe(1)
      expect(out).toBe(fmt(k))
    }
    expect(formatLabel("FY '24", (l) => l.replace(/\d+/g, '<b>$&</b>'))).toBe(
      "FY '<b>24</b>",
    )
    expect(
      formatLabel("Children's & Baby", (l) => l.split(' & ').join('<br>')),
    ).toBe("Children's<br>Baby")
  })

  it('shows the result as text when the rerun for a risky label throws', () => {
    const table = { [EVIL]: 1 }
    const out = formatLabel(
      EVIL,
      (l) => '<b>' + l + '</b>' + table[l].toFixed(0),
    )
    const p = parse(out)
    expect(p.tags).toEqual([])
    expect(p.text).toBe('<b>' + EVIL + '</b>1')
  })

  it('keeps a formatter that escapes its own input as it was', () => {
    const out = formatLabel('<18', (l) => '<i>' + textAsHtml(l) + '</i>')
    expect(out).toBe('<i>&lt;18</i>')
    expect(parse(out).text).toBe('<18')
  })

  it('keeps a benign cut label that opens no tag', () => {
    expect(formatLabel('<18 years old', (l) => l.slice(0, 5))).toBe('<18 y')
  })

  it('uses the escaped run when a cut, wrapped or recased label opens a tag', () => {
    const long = EVIL + ' and a much longer tail of words'
    const cases = [
      (l) => l.slice(0, 40) + '...',
      (l) => l.split(' ').join('<br>'),
      (l) => l.toUpperCase(),
      (l) => '<b>' + l.replace(/_/g, ' ') + '</b>',
    ]
    for (const fmt of cases) {
      const out = formatLabel(long, fmt)
      const p = parse(out)
      expect(p.tags).not.toContain('img')
      expect(p.attrs).not.toContain('onerror')
    }
  })

  it('uses the escaped run when a label closes an attribute', () => {
    const dq = 'x" onmouseover="window.__pwned=1'
    const sq =
      "Sales East'style='animation:opaque 1s'onanimationstart='window.__pwned=1"
    const title = (n) => '<span title="' + n + '">' + n + '</span>'
    const slug = (n) =>
      "<span class='lg-" +
      n.toLowerCase().replace(/\s+/g, '-') +
      "'>" +
      n +
      '</span>'
    const trunc = (n) => "<span data-k='" + n.slice(0, 60) + "'>x</span>"
    for (const [label, fmt] of [
      [dq, title],
      [sq, slug],
      [sq, trunc],
    ]) {
      const p = parse(formatLabel(label, fmt))
      expect(p.attrs.filter((a) => a.startsWith('on'))).toEqual([])
      expect(p.attrs).not.toContain('style')
    }
  })

  it('runs a quote-only label once, as it cannot give an attribute a value', () => {
    const slug = (n) =>
      "<span class='lg-" + n.toLowerCase() + "'>" + n + '</span>'
    expect(formatLabel("Women's", slug)).toBe(slug("Women's"))
    // An icon or style a formatter adds by lookup stays, even when its
    // template uses names such as d, r or fill.
    const svg =
      '<svg width="10" height="10"><path d="M0 0h10v10H0z" fill="#c00"/></svg>'
    const icons = { "Children's": svg }
    const meta = { "Children's": { c: '#c00' }, "Dad's": { c: '#0c0' } }
    for (const [label, fmt] of [
      ["Children's", (v) => (icons[v] || '') + ' ' + v],
      [
        "Dad's",
        (v) => '<span style="color:' + meta[v].c + '">' + v + '</span>',
      ],
      [
        "Children's",
        (v) => '<svg><circle r="4" fill="' + meta[v].c + '"/></svg>',
      ],
    ]) {
      expect(formatLabel(label, fmt)).toBe(fmt(label))
    }
    // A quote and an '=' that adds no handler, style or URL, and a '<' that
    // cannot open a tag, keep the lookup too.
    const color = { "Women's (n=120)": '#c00', 'Sales < Target': '#0c0' }
    for (const label of Object.keys(color)) {
      let calls = 0
      const fmt = (v) => {
        calls++
        return '<span style="color:' + color[v] + '">' + v + '</span>'
      }
      expect(formatLabel(label, fmt)).toBe(fmt(label))
      expect(calls).toBe(2)
    }
  })

  it('reruns a label that opens a tag even when the formatter recases or normalises it', () => {
    const refs = [...'window.__pwned=1']
      .map((c) => '&#' + c.charCodeAt(0) + ';')
      .join('')
    const nfd = (v) => v.normalize('NFD').replace(/\p{M}/gu, '')
    const nfkd = (v) => v.normalize('NFKD').replace(/\p{M}/gu, '')
    const cases = [
      // dotless i and long s recase to ASCII letters
      ['<ımg ſrc=x onerror=' + refs + '>', (v) => v.toUpperCase()],
      ['<vıdeo ſrc=x onloadſtart=' + refs + '>', (v) => v.toUpperCase()],
      // accent stripping, and '≮' (not less-than), which NFD turns into '<'
      ['<img śrc=x ónerror=' + refs + '>', nfd],
      ['≮img src=x onerror=' + refs + '≯', nfd],
      // fullwidth and small forms, which NFKD turns into '<' and '>'
      ['＜img src=x onerror=' + refs + '＞', nfkd],
      ['﹤img src=x onerror=' + refs + '﹥', nfkd],
      // cutting out parenthesised text
      [
        '<details open on(x)toggle=' + refs + '>',
        (v) => v.replace(/\s*\([^)]*\)/g, ''),
      ],
    ]
    for (const [label, fmt] of cases) {
      const p = parse(formatLabel(label, (v) => '<b>' + fmt(v) + '</b>'))
      expect(p.attrs, label).toEqual([])
      expect(p.tags, label).toEqual(['b'])
    }
  })

  it('reads a datum, a multi-line label or a node as one input', () => {
    // A quote in one string and the handler in another, written into one
    // attribute, or a '<' at the end of one and the tag in the next.
    const title = (s) => '<span title="' + s + '">x</span>'
    const datum = { name: 'x" onmouseover', team: '=window.__pwned=1 y' }
    let p = parse(formatLabel(datum, (d) => title(d.name + ' ' + d.team)))
    expect(p.attrs).toEqual(['title'])
    p = parse(
      formatLabel(['x" onmouseover', '=window.__pwned=1 y'], (v) =>
        title([].concat(v).join(' ')),
      ),
    )
    expect(p.attrs).toEqual(['title'])
    p = parse(
      formatLabel(['R&D <', 'img src=x onerror=window.__pwned=1>'], (v) =>
        [].concat(v).join(''),
      ),
    )
    expect(p.tags).toEqual([])
    expect(p.text).toBe('R&D <img src=x onerror=window.__pwned=1>')
  })

  it('escapes every string of a datum at any depth, keys and shared objects included', () => {
    const fires = (input, fmt) =>
      parse(formatLabel(input, fmt)).attrs.includes('onerror')
    const U = { name: EVIL }
    const deep = { name: "Men's", meta: { owner: { profile: { name: EVIL } } } }
    expect(fires(deep, (d) => '<b>' + d.meta.owner.profile.name + '</b>')).toBe(
      false,
    )
    const shared = { a: U, b: U, list: [U, U] }
    expect(fires(shared, (d) => d.b.name + d.list[1].name)).toBe(false)
    const keys = { attrs: { [EVIL]: 'yes' } }
    expect(fires(keys, (d) => Object.keys(d.attrs).join(''))).toBe(false)
    const proto = JSON.parse(
      '{"__proto__": "' + EVIL.replace(/"/g, '\\"') + '"}',
    )
    expect(fires(proto, (d) => '<b>' + d.__proto__ + '</b>')).toBe(false)
    const cyclic = { name: EVIL }
    cyclic.self = cyclic
    expect(fires(cyclic, (d) => d.self.self.name)).toBe(false)
    const long = {
      log: [...Array.from({ length: 300 }, (_, i) => 'e' + i), EVIL],
    }
    expect(fires(long, (d) => d.log[300])).toBe(false)
  })

  it('shows a label as written when the second run highlights digits', () => {
    // The second run sees one held character for each quote or '<', never an
    // entity whose digits a formatter could match.
    const label = '<b>Q3</b> \'24 x" onclick="go()'
    const out = formatLabel(label, (v) =>
      v.replace(/\d+/g, '<span style="font-weight:700">$&</span>'),
    )
    const p = parse(out)
    expect(p.text).toBe(label)
    expect(p.attrs.filter((a) => a.startsWith('on'))).toEqual([])
    expect(out).not.toContain('>39<')
  })

  it('shows a multi-line label as text', () => {
    const raw = ['a', EVIL]
    const p = parse(formatLabel(raw, (l) => [].concat(l).join(', ')))
    expect(p.tags).toEqual([])
    expect(p.text).toBe('a, ' + EVIL)
  })

  it('takes a precomputed result', () => {
    let calls = 0
    const run = (d) => {
      calls++
      return '<b>' + d.name + '</b>'
    }
    const raw = { name: EVIL }
    const out = formatLabel(raw, run, { out: run(raw) })
    expect(calls).toBe(2)
    expect(parse(out).tags).toEqual(['b'])
    expect(formatLabel({ name: 'ok' }, run, { out: 'given' })).toBe('given')
    expect(calls).toBe(2)
  })
})

describe('the node a hierarchy tooltip formatter gets', () => {
  it('reads every descendant name and leaves the live tree alone', () => {
    const leaf = { name: EVIL, value: 3 }
    const tree = {
      name: 'g1',
      children: [{ name: 'sub', children: [leaf, { name: 'b', value: 2 }] }],
    }
    tree.children[0]._parent = tree
    const walk = (n, L = []) => (
      n.children ? n.children.forEach((c) => walk(c, L)) : L.push(n.name),
      L
    )
    const fmt = (n) => '<b>' + n.name + '</b>: ' + walk(n).join(', ')
    const p = parse(formatLabel(nodeAsInput(tree), fmt))
    expect(p.tags).toEqual(['b'])
    expect(leaf.name).toBe(EVIL)
    const kids = Array.from({ length: 200 }, (_, i) => ({ name: 'c' + i }))
    const wide = { name: 'g', children: [...kids, { name: EVIL }] }
    expect(parse(formatLabel(wide, fmt)).tags).toEqual(['b'])
  })

  it('keeps only a CSS colour, as a string or in an array, at every depth', () => {
    const bad = 'red;background:url(//x)" onmouseover="go()'
    const tree = {
      name: 'g',
      color: [bad],
      children: [{ name: 'c', color: bad }],
    }
    const n = nodeAsInput(tree)
    expect(n.color).toEqual([cssColor(bad)])
    expect(n.children[0].color).toBe(cssColor(bad))
    expect(tree.color).toEqual([bad])
    const clean = {
      name: 'g',
      color: '#c00',
      children: [{ name: 'c', color: 'rgb(1, 2, 3)' }],
    }
    expect(nodeAsInput(clean)).toBe(clean)
  })
})

describe('canWriteMarkup', () => {
  it('is true only for data that can open a tag or add a harmful attribute', () => {
    for (const s of [
      "Men's",
      '12" Pizza',
      '<18',
      '< 5',
      '<=10',
      'Sales < Target',
      'R&D',
      'a = b',
      "Women's (n=120)",
      "Q3 '24 (n=12)",
      'Rating "A" = top',
    ]) {
      expect(canWriteMarkup(s), s).toBe(false)
    }
    for (const s of [
      '<b>x</b>',
      'a<b',
      '<ımg',
      '＜img',
      '≮img',
      "x' onclick='y",
      'x" style="a',
      "x' on(x)toggle=y",
      'x＂ onclick＝y',
    ]) {
      expect(canWriteMarkup(s), s).toBe(true)
    }
  })
})
