import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { parsePage } from '../dist/studio.js'
const read = (f) => readFileSync(f, 'utf8')
test('coverage index, local docs links and importable page match the package', () => {
  const coverage = read('docs/coverage.md')
  for (const name of JSON.parse(read('dist/components.json'))) assert(coverage.includes(name), name)
  for (const name of Object.keys(JSON.parse(read('starters/templates.json'))))
    assert(coverage.includes('`' + name + '`'), name)
  for (const path of [
    'README.md',
    'component-lab/README.md',
    'component-lab/features.md',
    'docs/gallery.md',
    'docs/coverage.md',
    'docs/controls.md',
    'docs/workspace.md',
    'docs/studio.md',
    'docs/upgrade.md',
    'docs/roadmap.md',
  ]) {
    for (const [, link] of read(path).matchAll(/\]\(([^)]+)\)/g))
      if (link.startsWith('https://chentaoyu.github.io/foldlight-ui/')) {
        const url = new URL(link)
        assert.equal(url.pathname, '/foldlight-ui/', link)
        assert(!url.hash || url.hash.startsWith('#/'), link)
      } else if (!link.includes('://'))
        assert(existsSync(resolve(dirname(path), link.split('#')[0])), link)
  }
  parsePage(JSON.parse(read('docs/studio.md').split('```json')[1].split('```')[0]))
})
