import { test } from 'node:test'
import assert from 'node:assert/strict'
import { catalog, lookup, templates, starter, version, skill } from '../bin/library.mjs'
import * as ui from '../dist/react.js'
import { readFileSync } from 'node:fs'
test('same catalog in UI, CLI, and MCP', () => {
  assert.equal(catalog.filter((e) => e.kind === 'interaction').length, 16)
  assert.equal(catalog.filter((e) => e.kind === 'component').length, 60)
  assert.equal(catalog.flatMap((e) => e.samples).length, 181)
  assert.deepEqual(Object.keys(ui).sort(), catalog.map((e) => e.name).sort())
  for (const entry of catalog) {
    assert.ok(entry.props.effect.options[entry.defaultEffect])
    assert.equal(lookup(entry.name).name, entry.name)
  }
})
test('templates and guidance use the pinned UI', () => {
  for (const { id } of templates) {
    const files = starter(id)
    assert.equal(JSON.parse(files['package.json']).dependencies['@foldlight/ui'], version)
    assert.match(files['src/App.tsx'], /@foldlight\/ui/)
  }
  assert.throws(() => starter('../x'))
  for (const s of [skill, readFileSync('README.md', 'utf8'), readFileSync('docs/cli.md', 'utf8')])
    assert.ok(s.includes('@foldlight/cli@' + version))
})
