/**
 * Guards against optional chart/feature modules leaking back into
 * `src/entries/core.js`.
 */
import { describe, it, expect } from 'vitest'
import { existsSync, readFileSync, statSync } from 'fs'
import { resolve, dirname, relative } from 'path'
import { fileURLToPath } from 'url'

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..')
const srcDir = resolve(rootDir, 'src')

function resolveRelative(fromFile, spec) {
  if (!spec.startsWith('.')) return null
  const clean = spec.split('?')[0]
  const base = resolve(dirname(fromFile), clean)
  for (const candidate of [base, `${base}.js`, resolve(base, 'index.js')]) {
    if (existsSync(candidate) && statSync(candidate).isFile()) return candidate
  }
  return null
}

function collectImports(entry) {
  const seen = new Set()
  const stack = [entry]
  const importRe =
    /(?:import|export)\s+(?:[^'"]*?\s+from\s+)?['"]([^'"]+)['"]/g

  while (stack.length) {
    const file = stack.pop()
    if (seen.has(file)) continue
    seen.add(file)
    if (!file.endsWith('.js')) continue
    const code = readFileSync(file, 'utf8')
    let match
    while ((match = importRe.exec(code))) {
      const next = resolveRelative(file, match[1])
      if (next && !seen.has(next)) stack.push(next)
    }
  }
  return new Set([...seen].map((f) => relative(srcDir, f).replace(/\\/g, '/')))
}

describe('apexcharts/core static import boundary', () => {
  const coreGraph = collectImports(resolve(srcDir, 'entries/core.js'))

  it.each([
    'charts/common/treemap/Nested.js',
    'charts/common/Hierarchy.js',
    'charts/common/Breadcrumb.js',
    'svg/SVGDraggable.js',
    'svg/SVGSelectable.js',
  ])('does not pull %s into core', (relPath) => {
    expect(coreGraph.has(relPath)).toBe(false)
  })
})
