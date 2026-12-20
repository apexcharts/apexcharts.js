/**
 * Runs the BUILT bundles through the keyless console notice (plan 39, 8.x).
 *
 * The notice is the only thing 8.11 adds for keyless pages, and nothing on the
 * page shows it, so a build that lost it would pass every other check. Seeing
 * its text in a minified file proves nothing either: `apexcharts.min.js` is
 * built with `drop_console`, which deletes a bare `console.*` call and leaves
 * its string arguments behind. So each bundle is loaded the way a page loads
 * it, in jsdom at a given URL, on a fake clock, and the console is counted:
 *
 *   https://example.com/, no key       one notice, 2 seconds after the render
 *   http://localhost/                  none (a development host)
 *   any key (page, chart, Apex global) none
 *   premium trial watermark showing    none (the watermark says enough)
 *   a host product's watermark around  none (Stock, Analyst, Grid Enterprise;
 *   the chart, before or after mount   a Community key would not remove it)
 *
 * Usage:
 *   node tests/license/check-keyless-notice.mjs              # every bundle
 *   node tests/license/check-keyless-notice.mjs <bundle>     # one bundle
 *
 * Run after `yarn build`. The publish workflow runs it before `npm publish`.
 */

import { existsSync, readFileSync } from 'fs'
import { createRequire } from 'module'
import { resolve, basename } from 'path'
import { fileURLToPath, pathToFileURL } from 'url'
import { execFileSync } from 'child_process'
import vm from 'vm'

const SELF = fileURLToPath(import.meta.url)
const WATERMARK = '[data-apexcharts-watermark]'
const NOTICE = /has no license key\. From the next major version/

/**
 * Each bundle, how a page loads it, and the ink add-on that pairs with it for
 * the trial-watermark case (ink ships outside the default bundle).
 */
const BUNDLES = {
  'dist/apexcharts.min.js': { load: 'script', ink: 'dist/features/ink.js' },
  'dist/apexcharts.js': { load: 'script', ink: 'dist/features/ink.js' },
  'dist/apexcharts.common.js': {
    load: 'require',
    ink: 'dist/features/ink.common.js',
  },
  'dist/apexcharts.esm.js': { load: 'import', ink: 'dist/features/ink.esm.js' },
}

// Structurally a key; whether it verifies does not matter to the notice.
const KEY =
  'APEX-' +
  Buffer.from(
    JSON.stringify({
      issueDate: '2026-01-01',
      expiryDate: '2099-12-31',
      plan: 'premium',
    }),
  ).toString('base64')

const CASES = {
  'production-keyless': { url: 'https://example.com/', notices: 1 },
  'production-two-charts': {
    url: 'https://example.com/',
    notices: 1,
    charts: 2,
  },
  localhost: { url: 'http://localhost/', notices: 0 },
  'file-page': { url: 'file:///Users/me/chart.html', notices: 0 },
  'set-license': { url: 'https://example.com/', notices: 0, key: 'page' },
  'set-license-late': { url: 'https://example.com/', notices: 0, key: 'late' },
  'chart-license': { url: 'https://example.com/', notices: 0, key: 'chart' },
  'apex-license': { url: 'https://example.com/', notices: 0, key: 'apex' },
  'trial-watermark': { url: 'https://example.com/', notices: 0, ink: true },
  'host-watermark': { url: 'https://example.com/', notices: 0, host: 'before' },
  'host-watermark-late': {
    url: 'https://example.com/',
    notices: 0,
    host: 'late',
  },
}

/**
 * A host product's trial watermark, as Stock's `Watermark.add` leaves it: a
 * direct `data-apexcharts-watermark` child of the host container, with the
 * chart further down the tree.
 */
function addHostWatermark(host) {
  const mark = document.createElement('div')
  mark.setAttribute('data-apexcharts-watermark', '')
  mark.textContent = 'Trial version'
  host.appendChild(mark)
}

/* ── fake clock ───────────────────────────────────────────────────────────── */

/**
 * setTimeout and friends on a clock that moves only when told. Installed before
 * the bundle loads, so the bundle's own timers (the notice's 2s wait among
 * them) run on it. Microtasks still run for real between timers.
 */
function installFakeClock() {
  const realImmediate = setImmediate
  const flush = () => new Promise((r) => realImmediate(r))
  let now = 0
  let seq = 0
  const timers = new Map()

  const add = (fn, ms, args, every) => {
    const id = ++seq
    const delay = Math.max(0, Number(ms) || 0)
    timers.set(id, {
      at: now + delay,
      fn,
      args,
      every: every ? Math.max(1, delay) : 0,
    })
    return id
  }
  const clear = (id) => timers.delete(Number(id))

  globalThis.setTimeout = (fn, ms, ...args) => add(fn, ms, args, false)
  globalThis.setInterval = (fn, ms, ...args) => add(fn, ms, args, true)
  globalThis.clearTimeout = clear
  globalThis.clearInterval = clear
  globalThis.requestAnimationFrame = (cb) => add(() => cb(now), 16, [], false)
  globalThis.cancelAnimationFrame = clear

  return {
    now: () => now,
    /** Advance `ms`, running every timer that falls due, in order. */
    async tick(ms) {
      const target = now + ms
      for (;;) {
        await flush()
        let next = null
        for (const [id, t] of timers) {
          if (t.at <= target && (!next || t.at < next[1].at)) next = [id, t]
        }
        if (!next) break
        const [id, t] = next
        now = t.at
        if (t.every) t.at += t.every
        else timers.delete(id)
        try {
          typeof t.fn === 'function' ? t.fn(...t.args) : null
        } catch {
          // A page error is not this check's business; the counts are.
        }
      }
      now = target
      await flush()
    },
  }
}

/* ── worker: one bundle, one case, in its own process ─────────────────────── */

/**
 * One process per case: the notice is once per page (a globalThis slot), and
 * licence state is page-wide, so cases sharing a process would see each other.
 */
async function runCase(bundlePath, caseName) {
  const { JSDOM } = await import('jsdom')
  const spec = CASES[caseName]
  const how = BUNDLES[bundlePath] ?? { load: loaderFor(bundlePath) }
  const bundle = resolve(bundlePath)
  if (!existsSync(bundle)) {
    throw new Error(`built bundle not found at ${bundle} (run: yarn build)`)
  }

  const dom = new JSDOM('<!doctype html><html><body></body></html>', {
    pretendToBeVisual: true,
    url: spec.url,
  })
  globalThis.window = dom.window
  globalThis.document = dom.window.document
  globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window)

  // As in check-license-enforcement.mjs: copy the window surface, but keep
  // Node's own timers (replaced below by the fake clock) and process.
  const KEEP_NODE = new Set([
    'crypto',
    'global',
    'globalThis',
    'process',
    'Buffer',
    'setTimeout',
    'clearTimeout',
    'setInterval',
    'clearInterval',
  ])
  for (const name of Object.getOwnPropertyNames(dom.window)) {
    if (KEEP_NODE.has(name) || name in globalThis) continue
    try {
      globalThis[name] = dom.window[name]
    } catch {
      // Getter-only window properties.
    }
  }
  // `location` and `origin` decide production or development. Node has no
  // `location`, but it may already have `origin`-like names, so set both.
  Object.defineProperty(globalThis, 'location', {
    configurable: true,
    get: () => dom.window.location,
  })
  Object.defineProperty(globalThis, 'origin', {
    configurable: true,
    get: () => dom.window.origin,
  })

  globalThis.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  const bbox = () => ({
    x: 0,
    y: 0,
    width: 10,
    height: 10,
    top: 0,
    right: 10,
    bottom: 10,
    left: 0,
  })
  for (const C of [globalThis.SVGElement, globalThis.SVGGraphicsElement]) {
    if (C && typeof C.prototype.getBBox !== 'function')
      C.prototype.getBBox = bbox
  }

  const clock = installFakeClock()

  const warns = []
  const realWarn = console.warn
  console.warn = (...args) => {
    warns.push({ at: clock.now(), text: args.map(String).join(' ') })
  }
  console.error = () => {}

  globalThis.Apex = {}
  dom.window.Apex = globalThis.Apex
  if (spec.key === 'apex') globalThis.Apex.license = KEY

  const ApexCharts = await load(how.load, bundle)
  if (typeof ApexCharts !== 'function') {
    throw new Error(`no ApexCharts constructor from ${basename(bundle)}`)
  }
  if (spec.ink) {
    if (!how.ink) throw new Error('no ink add-on for this bundle')
    await load(how.load, resolve(how.ink), ApexCharts)
  }
  for (const name of ['SVG', 'Apex']) {
    if (dom.window[name] !== undefined) globalThis[name] = dom.window[name]
  }

  if (spec.key === 'page') ApexCharts.setLicense(KEY)

  const charts = []
  const start = clock.now()
  for (let i = 0; i < (spec.charts ?? 1); i++) {
    const el = document.createElement('div')
    if (spec.host) {
      const host = document.createElement('div')
      const inner = document.createElement('div')
      host.appendChild(inner)
      inner.appendChild(el)
      document.body.appendChild(host)
      if (spec.host === 'before') addHostWatermark(host)
    } else {
      document.body.appendChild(el)
    }
    const chart = new ApexCharts(el, {
      chart: {
        type: 'line',
        width: 600,
        height: 400,
        animations: { enabled: false },
        ...(spec.key === 'chart' ? { license: KEY } : {}),
        ...(spec.ink ? { ink: { enabled: true } } : {}),
      },
      series: [{ name: 's', data: [3, 1, 4, 1, 5] }],
      xaxis: { categories: ['a', 'b', 'c', 'd', 'e'] },
    })
    let done = false
    chart.render().then(() => (done = true))
    for (let t = 0; t < 200 && !done; t++) await clock.tick(1)
    if (!done) throw new Error('render did not settle on the fake clock')
    charts.push(chart)
  }
  if (spec.key === 'late') {
    await clock.tick(500)
    ApexCharts.setLicense(KEY)
  }
  if (spec.host === 'late') {
    // The host draws its mark after the chart mounted, inside the 2s wait.
    await clock.tick(500)
    addHostWatermark(document.body.firstElementChild)
  }

  const rendered = !!document.querySelector('svg')
  const watermark = !!document.querySelector(WATERMARK)

  // Just short of the wait, then past it, then long after.
  await clock.tick(Math.max(0, start + 1990 - clock.now()))
  const before = warns.filter((w) => NOTICE.test(w.text)).length
  await clock.tick(start + 2200 - clock.now())
  const after = warns.filter((w) => NOTICE.test(w.text)).length
  await clock.tick(30000)
  const notices = warns.filter((w) => NOTICE.test(w.text))

  console.warn = realWarn
  return {
    rendered,
    watermark,
    before,
    after,
    notices: notices.length,
    noticeAt: notices.length ? notices[0].at - start : null,
    warns: warns.length,
  }
}

function loaderFor(file) {
  if (file.endsWith('.esm.js')) return 'import'
  if (file.endsWith('.common.js')) return 'require'
  return 'script'
}

/** Load a bundle the way a page or an application does. */
async function load(kind, file, ApexCharts) {
  if (kind === 'script') {
    // A classic <script>: no module, no exports, so the UMD wrapper assigns
    // the global (an add-on registers onto it).
    vm.runInThisContext(readFileSync(file, 'utf-8'), { filename: file })
    return globalThis.ApexCharts ?? ApexCharts
  }
  if (kind === 'require') {
    const mod = createRequire(file)(file)
    return mod && mod.default ? mod.default : mod
  }
  const mod = await import(pathToFileURL(file).href)
  return mod.default ?? mod.ApexCharts ?? ApexCharts
}

/* ── driver ───────────────────────────────────────────────────────────────── */

const args = process.argv.slice(2)
const workerIdx = args.indexOf('--worker')

if (workerIdx !== -1) {
  const [bundlePath, caseName] = args.slice(workerIdx + 1)
  try {
    const r = await runCase(bundlePath, caseName)
    process.stdout.write(JSON.stringify(r))
    process.exit(0)
  } catch (err) {
    process.stdout.write(JSON.stringify({ error: err.message }))
    process.exit(1)
  }
}

const given = args.find((a) => !a.startsWith('-'))
const bundles = given ? [given] : Object.keys(BUNDLES)

let failed = false
for (const bundlePath of bundles) {
  console.log(`Keyless notice in ${bundlePath}`)
  for (const [caseName, spec] of Object.entries(CASES)) {
    let out
    try {
      out = JSON.parse(
        execFileSync(
          'node',
          ['--conditions=browser', SELF, '--worker', bundlePath, caseName],
          { encoding: 'utf-8', stdio: ['ignore', 'pipe', 'pipe'] },
        ),
      )
    } catch (err) {
      try {
        out = JSON.parse(err.stdout || '{}')
      } catch {
        out = {
          error: (err.stderr || err.message || '')
            .split('\n')
            .slice(-6)
            .join(' '),
        }
      }
    }

    const problems = []
    if (out.error) problems.push(`errored: ${out.error}`)
    else {
      if (!out.rendered)
        problems.push('the chart did not render, so the count proves nothing')
      if ((spec.ink || spec.host) && !out.watermark)
        problems.push('no trial watermark, so the case proves nothing')
      if (out.notices !== spec.notices)
        problems.push(`${out.notices} notices, expected ${spec.notices}`)
      if (spec.notices === 1 && out.before !== 0)
        problems.push(`logged before 2 seconds (${out.noticeAt} ms)`)
      if (spec.notices === 1 && out.after !== 1)
        problems.push('not logged by 2.2 seconds')
    }

    if (problems.length) {
      failed = true
      console.log(`  ✗ ${caseName}: ${problems.join('; ')}`)
    } else {
      const at = out.noticeAt === null ? '' : ` at ${out.noticeAt} ms`
      console.log(
        `  ✓ ${caseName}: ${out.notices} notice${out.notices === 1 ? '' : 's'}${at} (${out.warns} warn${out.warns === 1 ? '' : 's'} in all)`,
      )
    }
  }
}

if (failed) {
  console.error(
    '\nThe keyless notice is wrong in a built bundle. Do NOT publish.',
  )
  process.exit(1)
}
console.log(
  '\nEvery built bundle logs the keyless notice once, and only when it should.',
)
