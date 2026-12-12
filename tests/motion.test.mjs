import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { motionIds, mountMotion } from '../dist/motion.js'
import { motionArt, studyEngine, particleDemo } from '../dist/atlas.js'
import { catalog } from '../dist/catalog.js'
test('motion works as a browser-only mount with SSR-safe imports and complete registry', () => {
  assert.equal(new Set(motionIds).size, 111)
  assert.throws(() => mountMotion(null, 'missing'), RangeError)
  for (const id of Object.keys(catalog.visuals).filter((k) => /^[ACP]/.test(k))) {
    assert(motionIds.includes(id), id)
    if (id.startsWith('A'))
      for (const t of [0, 0.45, 1]) {
        const frame = motionArt(id, t)
        assert.match(frame, /^<svg/)
        assert(!frame.includes('NaN'), id)
      }
    if (id.startsWith('C')) assert.equal(typeof studyEngine.demos[id.slice(1)], 'function')
    if (id.startsWith('P')) assert(particleDemo.durations[Number(id.slice(1))] > 0)
  }
})
test('component reference covers every React export and does not embed build paths', () => {
  const props = readFileSync('site/props.json', 'utf8')
  assert.doesNotMatch(props, /\/Users\/|node_modules\//)
  assert.deepEqual(
    Object.keys(JSON.parse(props)).sort(),
    JSON.parse(readFileSync('dist/components.json')).sort(),
  )
})

test('all SVG illustrations use the active Foldlight palette at each sampled frame', async () => {
  const { sceneColors } = await import('../dist/scene.js')
  const { themes } = await import('../dist/index.js')
  for (const theme of Object.keys(themes))
    for (const mode of ['light', 'dark']) {
      const palette = sceneColors({ theme, mode })
      for (const id of motionIds.filter((id) => id.startsWith('A')))
        for (const t of [0, 0.36, 1]) {
          const frame = motionArt(id, t, undefined, palette)
          assert(frame.includes(palette.haze), id + ' ' + theme + ' ' + mode)
          assert.doesNotMatch(frame, /NaN|undefined|Infinity/)
        }
    }
})
