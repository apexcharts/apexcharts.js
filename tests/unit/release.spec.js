/**
 * The RELEASE apex-commons is told about follows package.json.
 *
 * `npm run cdn:pin` writes `src/release.generated.js` and `releaseDate` in the
 * `chore: bump` step; this fails when that step is skipped, before publish.yml
 * (which also runs `npm run check:release`) ships a build that reports the
 * previous release.
 */

import { describe, it, expect } from 'vitest'
import { mkdtempSync, readFileSync, writeFileSync, mkdirSync } from 'fs'
import { tmpdir } from 'os'
import { dirname, join, resolve } from 'path'
import { fileURLToPath } from 'url'
import { parseReleaseDate } from 'apex-commons'
import { RELEASE } from '../../src/release.generated.js'
import {
  BADGE_FROM,
  stampRelease,
  withReleaseDateLine,
} from '../../build/cdn-pin.mjs'
import { checkRelease } from '../../build/write-release.mjs'

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..')
const pkg = JSON.parse(readFileSync(resolve(rootDir, 'package.json'), 'utf-8'))

describe('release.generated.js', () => {
  it('matches package.json', () => {
    expect(RELEASE.product).toBe('apexcharts')
    expect(RELEASE.version).toBe(pkg.version)
    expect(RELEASE.date).toBe(pkg.releaseDate)
    expect(parseReleaseDate(RELEASE.date)).toBe(RELEASE.date)
    expect(RELEASE.badge).toBe(parseInt(pkg.version, 10) >= BADGE_FROM)
  })

  it('passes write-release --check', () => {
    expect(checkRelease({ dir: rootDir, badgeFrom: BADGE_FROM })).toEqual([])
  })
})

describe('cdn:pin dates the release at the bump', () => {
  const PKG = [
    '{',
    '  "name": "apexcharts",',
    '  "version": "8.11.0",',
    '  "typesVersions": {',
    '    "*": { "ssr": ["types/apexcharts.d.ts"] }',
    '  }',
    '}',
    '',
  ].join('\n')

  const fixture = (generated) => {
    const dir = mkdtempSync(join(tmpdir(), 'apex-release-'))
    mkdirSync(join(dir, 'src'))
    writeFileSync(join(dir, 'package.json'), PKG)
    if (generated)
      writeFileSync(join(dir, 'src', 'release.generated.js'), generated)
    return dir
  }

  it('adds releaseDate after version, touching no other line', () => {
    const next = withReleaseDateLine(PKG, '2027-01-04')
    expect(next).toBe(
      PKG.replace(
        '"version": "8.11.0",',
        '"version": "8.11.0",\n  "releaseDate": "2027-01-04",',
      ),
    )
    // and replaces it in place on the next bump
    expect(withReleaseDateLine(next, '2027-02-02')).toBe(
      next.replace('2027-01-04', '2027-02-02'),
    )
  })

  it('writes a RELEASE that write-release --check accepts', () => {
    const dir = fixture()
    const release = stampRelease(dir, '8.11.0', '2026-12-01')
    expect(release).toEqual({
      product: 'apexcharts',
      version: '8.11.0',
      date: '2026-12-01',
      badge: false,
    })
    expect(checkRelease({ dir, badgeFrom: BADGE_FROM })).toEqual([])
  })

  it('keeps the date when the version has not moved', () => {
    const dir = fixture()
    stampRelease(dir, '8.11.0', '2026-12-01')
    expect(stampRelease(dir, '8.11.0', '2026-12-05')).toBe(null)
    const text = readFileSync(join(dir, 'src', 'release.generated.js'), 'utf-8')
    expect(text).toContain("date: '2026-12-01'")
  })

  it('flags the badge from major 9, prereleases included', () => {
    const dir = fixture()
    const pkgFile = join(dir, 'package.json')
    writeFileSync(pkgFile, PKG.replace('8.11.0', '9.0.0-beta.0'))
    expect(stampRelease(dir, '9.0.0-beta.0', '2026-12-01').badge).toBe(true)
  })
})
