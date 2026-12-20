/**
 * Guards against shipping a bundle that verifies licence signatures but fails to
 * act on the result.
 *
 * Signature verification is asynchronous (`crypto.subtle` has no sync API) while
 * the watermark decision is made synchronously during render. So a forged key is
 * accepted *provisionally*, and something must correct the chart once the real
 * verdict lands a microtask later. If that correction is missing, or reaches only
 * some charts, the library verifies signatures and enforces nothing.
 *
 * That is not hypothetical. 6.6.0 shipped exactly this: the correction walked
 * `Apex._chartInstances`, which a chart joins only when the user declares
 * `chart.id`, so on every anonymous chart a forged key was never caught. The
 * unit suite was green throughout, because it tested the verifier's mechanism
 * rather than the sequence a customer produces. Fixed in 6.6.1.
 *
 * So this drives the BUILT bundle through that exact sequence: setLicense,
 * render, wait for the verdict, look at the DOM. The `no-id` case is the one
 * that regressed and the reason this file exists.
 *
 * It runs twice: on the default bundle with each fixture's add-on loaded the way
 * an application loads it, and on the full bundle with no add-on at all, which
 * is also the check that the full bundle carries them.
 *
 * Usage:
 *   node tests/license/check-license-enforcement.mjs                # default + full
 *   node tests/license/check-license-enforcement.mjs <bundle-path>
 *
 * Set APEX_TEST_LICENSE_KEY to additionally assert a real production-signed key
 * is accepted. Skipped when unset, because that needs the private key.
 *
 * Run after `yarn build`. The publish workflow runs it before `npm publish`.
 */

import { existsSync } from 'fs'
import { resolve, basename } from 'path'
import { fileURLToPath, pathToFileURL } from 'url'
import { execFileSync } from 'child_process'

const SELF = fileURLToPath(import.meta.url)
const WATERMARK = '[data-apexcharts-watermark]'
const DEFAULT_BUNDLES = ['dist/apexcharts.esm.js', 'dist/full.esm.js']

/**
 * What each fixture needs on top of the default bundle, as an application
 * loads it (paths relative to the bundle). Premium types and features ship
 * outside the default bundle, so every fixture has one. The full bundle is
 * checked with none of them.
 */
const ADDONS = {
  ink: 'features/ink.esm.js',
  // The raincloud entry: the violin renderer (not in the default bundle since
  // 8.0) plus the statistics. features/raincloud alone no longer draws.
  raincloud: 'raincloud.esm.js',
  unit: 'unit.esm.js',
}

const envelope = (payload) =>
  'APEX-' + Buffer.from(JSON.stringify(payload)).toString('base64')

const FORGED = () =>
  envelope({
    issueDate: '2026-07-01',
    expiryDate: '2099-12-31',
    plan: 'enterprise',
    // Structurally perfect, 64 bytes of nonsense: the shape an attacker
    // produces by editing the payload of a real key.
    sig: Buffer.alloc(64, 7).toString('base64'),
  })

// A Community key (APEX2-) in the shape the issuer signs, with a nonsense
// signature: provisionally valid until the verdict lands, like FORGED above.
const b64url = (buf) =>
  buf.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
const COMMUNITY = () =>
  'APEX2-' +
  b64url(
    Buffer.from(
      JSON.stringify({ v: 2, tier: 'community', iat: '2026-01-01', exp: '2099-12-31' }),
    ),
  ) +
  '.' +
  b64url(Buffer.alloc(64, 7))

const CASES = {
  // THE regression case. A forged key on a chart with no chart.id.
  'forged-no-id': { watermark: true, premium: true, id: false, key: FORGED },
  'forged-with-id': { watermark: true, premium: true, id: true, key: FORGED },
  // A key issued before signing existed. MUST keep working.
  unsigned: {
    watermark: false,
    premium: true,
    id: false,
    key: () =>
      envelope({ issueDate: '2025-01-01', expiryDate: '2099-12-31', plan: 'premium' }),
  },
  expired: {
    watermark: true,
    premium: true,
    id: false,
    key: () =>
      envelope({ issueDate: '2019-01-01', expiryDate: '2020-01-01', plan: 'premium' }),
  },
  'no-key': { watermark: true, premium: true, id: false, key: () => null },
  // A Community key is below Premium: the watermark shows at once, while the
  // key still reads as valid (before the verdict), which is the plan gate
  // rather than the signature at work. A forged premium key shows none then.
  'community-plan': {
    watermark: true,
    immediately: true,
    premium: true,
    id: false,
    key: COMMUNITY,
    planWarning: 'the community plan does not include',
  },
  // A chart using nothing premium is never watermarked, whatever the key says.
  // Without this, a bundle that watermarked everything would pass every case
  // above while being catastrophically wrong for free users.
  'free-chart': { watermark: false, premium: false, id: false, key: FORGED },
  // The raincloud chart TYPE is premium the way unit is: the type is the
  // product. Driven through the real pairing an application ships (default
  // bundle + the raincloud add-on, which is never in it), so a forged key must
  // settle to a watermark on it.
  'raincloud-forged': {
    watermark: true,
    premium: true,
    id: false,
    key: FORGED,
    fixture: 'raincloud',
  },
  // The unit TYPE, the same way: outside the default bundle since 8.0, so the
  // licence decision for it lives in an add-on's class.
  'unit-forged': {
    watermark: true,
    premium: true,
    id: false,
    key: FORGED,
    fixture: 'unit',
  },
  real: {
    watermark: false,
    premium: true,
    id: false,
    key: () => process.env.APEX_TEST_LICENSE_KEY ?? null,
    requiresEnv: 'APEX_TEST_LICENSE_KEY',
  },
}

/* ── worker: one case, in its own process ─────────────────────────────────── */

/**
 * One process per case, deliberately: LicenseManager caches a verdict per key
 * and the enforcer tracks charts across a page, so cases would contaminate each
 * other.
 */
async function runCase(bundlePath, caseName) {
  const { JSDOM } = await import('jsdom')
  const spec = CASES[caseName]
  const bundle = resolve(bundlePath)

  if (!existsSync(bundle)) {
    throw new Error(`built bundle not found at ${bundle} (run: yarn build)`)
  }

  const dom = new JSDOM('<!doctype html><html><body></body></html>', {
    pretendToBeVisual: true,
  })

  globalThis.window = dom.window
  globalThis.document = dom.window.document
  globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window)

  // Copy the window surface rather than guessing which DOM globals the bundle
  // touches. `crypto` is the one exception: jsdom's has no `subtle`, and
  // substituting it would make every signature "unverifiable", which is treated
  // as provisionally valid, so every case would pass while checking nothing.
  const KEEP_NODE = new Set([
    'crypto',
    'global',
    'globalThis',
    'process',
    'Buffer',
    'setTimeout',
    'clearTimeout',
  ])
  for (const name of Object.getOwnPropertyNames(dom.window)) {
    if (KEEP_NODE.has(name) || name in globalThis) continue
    try {
      globalThis[name] = dom.window[name]
    } catch {
      // Getter-only window properties; none of them matter here.
    }
  }

  globalThis.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  globalThis.requestAnimationFrame = (cb) => setTimeout(() => cb(0), 0)
  globalThis.cancelAnimationFrame = (id) => clearTimeout(id)

  // The same shims tests/unit/setup.js installs for jsdom.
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
    if (C && typeof C.prototype.getBBox !== 'function') C.prototype.getBBox = bbox
  }

  // The ESM build reads a bare `Apex` global for chart-wide defaults (the UMD
  // build creates window.Apex itself), and it registers its SVG factory as
  // `window.SVG` then reads it back as `globalThis.SVG`. In a browser window and
  // globalThis are the same object; here they are not, so bridge them.
  globalThis.Apex = {}
  dom.window.Apex = globalThis.Apex

  const mod = await import(pathToFileURL(bundle).href)
  const ApexCharts = mod.default ?? mod.ApexCharts
  if (typeof ApexCharts !== 'function') {
    throw new Error(`no ApexCharts constructor exported from ${bundle}`)
  }

  // Every fixture uses something premium so the licence decision has something
  // to act on, and none of it is in the default bundle. Load the add-on the way
  // an application does. This import is also the check that the pairing WORKS:
  // both files resolve apexcharts/core to one module, so the add-on registers
  // onto the class this bundle exports. When the default bundle inlined its own
  // core instead, ink registered into a registry no chart read, every case came
  // back "no watermark", and this script said so.
  //
  // The full bundle gets none: it has to carry them itself.
  const fixture = spec.fixture ?? 'ink'
  if (basename(bundle) !== 'full.esm.js') {
    const addon = resolve(bundle, '..', ADDONS[fixture])
    if (!existsSync(addon)) {
      throw new Error(`premium add-on not found at ${addon} (run: yarn build)`)
    }
    await import(pathToFileURL(addon).href)
  }

  for (const name of ['SVG', 'Apex']) {
    if (dom.window[name] !== undefined) globalThis[name] = dom.window[name]
  }

  const container = document.createElement('div')
  document.body.appendChild(container)

  // The enforcer names the plan when a VALID key is below Premium; that is how
  // a case tells the plan gate apart from a key that never parsed.
  const warnings = []
  console.warn = (...a) => warnings.push(a.map(String).join(' '))

  const key = spec.key()
  if (key !== null) ApexCharts.setLicense(key)

  const chart = new ApexCharts(
    container,
    fixture === 'unit'
      ? {
          // The premium chart TYPE itself is the licence trigger.
          chart: {
            type: 'unit',
            width: 600,
            height: 400,
            animations: { enabled: false },
            ...(spec.id ? { id: 'enforcement-check' } : {}),
          },
          series: [
            { name: 'A', data: [12] },
            { name: 'B', data: [8] },
          ],
        }
      : fixture === 'raincloud'
      ? {
          // The premium chart TYPE itself is the licence trigger here; the
          // add-on imported above supplies its statistics transform.
          chart: {
            type: 'raincloud',
            width: 600,
            height: 400,
            animations: { enabled: false },
            ...(spec.id ? { id: 'enforcement-check' } : {}),
          },
          series: [
            { name: 's', data: [{ x: 'G1', points: [3, 1, 4, 1, 5, 9, 2, 6] }] },
          ],
        }
      : {
          chart: {
            type: 'line',
            width: 600,
            height: 400,
            animations: { enabled: false },
            ...(spec.id ? { id: 'enforcement-check' } : {}),
            // A premium feature, so the licence decision has an effect at all.
            // Without one, every case returns "no watermark" and the check
            // proves nothing. Ink ships outside the default bundle since 7.0;
            // the add-on is imported above.
            ...(spec.premium ? { ink: { enabled: true } } : {}),
          },
          series: [{ name: 's', data: [3, 1, 4, 1, 5] }],
          xaxis: { categories: ['a', 'b', 'c', 'd', 'e'] },
        },
  )

  await chart.render()

  // Proves the fixture drew something, so "no watermark" means the licence was
  // accepted rather than the chart never rendering. A raincloud without its
  // statistics still renders an <svg>, over series it blanked (Data.js), and
  // is flagged premium from its config alone, so for it "drew something"
  // means the transform ran: otherwise a full bundle that lost
  // features/raincloud would pass the run that claims it carries it.
  const rendered =
    !!container.querySelector('svg') &&
    (fixture !== 'raincloud' ||
      chart.w.config.series.some((s) => s.data && s.data.length > 0))
  const immediately = !!container.querySelector(WATERMARK)

  // The verdict settles a microtask after importKey/verify, then enforcement
  // re-runs. Several turns of the loop, so a slow verify is not mistaken for a
  // verdict.
  for (let i = 0; i < 25; i++) await new Promise((r) => setTimeout(r, 4))

  const settled = !!container.querySelector(WATERMARK)
  const planWarning = spec.planWarning
    ? warnings.some((w) => w.includes(spec.planWarning))
    : undefined
  return { rendered, immediately, settled, planWarning }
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
const bundles = given ? [given] : DEFAULT_BUNDLES

let failed = false
for (const bundlePath of bundles) {
  console.log(`Licence enforcement in ${bundlePath}`)

  for (const [caseName, spec] of Object.entries(CASES)) {
    if (spec.requiresEnv && !process.env[spec.requiresEnv]) {
      console.log(`    ${caseName}: skipped (set ${spec.requiresEnv})`)
      continue
    }

    let out
    try {
      // `browser` resolves the package's own name the way a bundler targeting
      // the browser does. Under Node's default conditions `apexcharts` is the SSR
      // build, so the full bundle, which builds on `apexcharts`, would be checked
      // on top of a file no browser app receives.
      out = JSON.parse(
        execFileSync(
          'node',
          ['--conditions=browser', SELF, '--worker', bundlePath, caseName],
          { encoding: 'utf-8', stdio: ['ignore', 'pipe', 'pipe'] },
        ),
      )
    } catch (err) {
      // A non-zero worker still prints its JSON on stdout.
      try {
        out = JSON.parse(err.stdout || '{}')
      } catch {
        out = {
          error: (err.stderr || err.message || '')
            .split('\n')
            .slice(-6)
            .join(' ')
            .trim(),
        }
      }
    }

    if (out.error) {
      failed = true
      console.log(`  ✗ ${caseName}: ERRORED — ${out.error}`)
    } else if (!out.rendered) {
      failed = true
      console.log(
        `  ✗ ${caseName}: FIXTURE DID NOT RENDER (no <svg>), so the result proves nothing`,
      )
    } else if (spec.planWarning && !out.planWarning) {
      failed = true
      console.log(
        `  ✗ ${caseName}: no "${spec.planWarning}" warning, so the key was not read as a valid Community key`,
      )
    } else if (
      spec.immediately !== undefined &&
      out.immediately !== spec.immediately
    ) {
      failed = true
      console.log(
        `  ✗ ${caseName}: watermark at render ${out.immediately} but expected ${spec.immediately}`,
      )
    } else if (out.settled !== spec.watermark) {
      failed = true
      console.log(
        `  ✗ ${caseName}: watermark ${out.settled} but expected ${spec.watermark} (immediately=${out.immediately})`,
      )
    } else {
      console.log(
        `  ✓ ${caseName}: ok (immediately=${out.immediately}, settled=${out.settled})`,
      )
    }
  }
}

if (failed) {
  console.error('\nLicence enforcement is broken in the built bundle. Do NOT publish.')
  console.error(
    'A forged key that is not watermarked means signatures are verified and ignored.',
  )
  process.exit(1)
}
console.log('\nThe built bundle enforces the licence verdict it computes.')
