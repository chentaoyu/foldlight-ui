import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createFlow, indexGraph } from '../dist/live.js'
import { validate } from '../dist/canvas.js'
test('graph retains directed adjacency and rejects ambiguous IDs or dangling edges', () => {
  const nodes = [
    { id: 'a', label: 'A' },
    { id: 'b', label: 'B' },
  ]
  const edge = { source: 'b', target: 'a' }
  const g = indexGraph({ nodes, edges: [edge] })
  assert.equal(g.neighbors[0][0].out, false)
  assert.equal(g.neighbors[1][0].index, 0)
  assert.throws(() => indexGraph({ nodes: [...nodes, nodes[0]], edges: [] }))
  assert.throws(() => indexGraph({ nodes, edges: [{ source: 'a', target: 'c' }] }))
})
test('stream observation preserves bytes, directions and unsubscribe', async () => {
  const flow = createFlow(),
    events = []
  const off = flow.subscribe((e) => events.push(e))
  const body = new ReadableStream({
    start(c) {
      c.enqueue(Uint8Array.of(1))
      c.enqueue(Uint8Array.of(2, 3))
      c.close()
    },
  })
  assert.deepEqual(
    [...new Uint8Array(await new Response(body.pipeThrough(flow.tap())).arrayBuffer())],
    [1, 2, 3],
  )
  off()
  flow.emit({ direction: 'send' })
  assert.deepEqual(events, [
    { direction: 'receive', bytes: 1 },
    { direction: 'receive', bytes: 2 },
    { direction: 'receive', state: 'done' },
  ])
})
test('canvas validates target and transition before applying a binding', () => {
  const layer = { id: 'n', kind: 'fx:sphere', live: 'entities', motion: 'particles', title: '图' }
  const look = { theme: 'aurora', mode: 'light', density: 'regular', transition: 'fold' }
  const check = () =>
    validate({ version: 2, pages: [{ id: 'p', name: '页面', look, children: [layer] }] }, [
      'fx:sphere',
    ])
  check()
  layer.live = 'transport'
  assert.throws(check)
  layer.live = 'entities'
  look.transition = 'unknown'
  assert.throws(check)
})
