import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parsePage, starterPage } from '../dist/studio.js'
import * as controls from '../dist/react.js'
import { getTokens } from '../dist/index.js'
const json = (file) => JSON.parse(readFileSync(file, 'utf8'))
const previous = json('tests/v1.json')
test('v1.0.0 entry points, components, template IDs, and version 1 pages remain available', () => {
  const current = json('package.json').exports
  for (const [id, entry] of Object.entries(previous.exports)) assert.deepEqual(current[id], entry)
  for (const id of previous.components) assert(Object.hasOwn(controls, id), id)
  const templates = json('starters/templates.json')
  for (const [id, label] of Object.entries(previous.templates)) assert.deepEqual(templates[id], label)
  for (const theme of 'celadon cinnabar indigo graphite lilac pine amber rose cobalt citron aurora'.split(
    ' ',
  )) {
    const page = { ...starterPage, version: 1, theme }
    assert.deepEqual(parsePage(page), page)
    assert(Object.keys(getTokens(page)).length > 0)
  }
})
