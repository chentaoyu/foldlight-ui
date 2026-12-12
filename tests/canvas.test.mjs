import { test } from 'node:test'
import assert from 'node:assert/strict'
import { start, transaction, travel, validate } from '../dist/canvas.js'
const init = () =>
  start({
    version: 2,
    pages: [
      {
        name: '工作台',
        id: 'p',
        children: [
          {
            id: 'a',
            kind: 'Grid',
            title: '指标',
            children: [{ id: 'b', kind: 'Text', title: '收入' }],
          },
        ],
      },
    ],
  })
const edit = { action: 'update', id: 'b', patch: { title: '支出' } }
const run = (s, ...operations) =>
  transaction(s, { baseRevision: s.revision, operations }, undefined, true)
test('Studio atomically edits nested layers and rejects stale writes after undo', () => {
  const s = init()
  const n = run(s, edit, { action: 'move', id: 'b', parent: 'p', index: 0 })
  assert.equal(n.doc.pages[0].children[0].title, '支出')
  assert.equal(n.past.length, 1)
  const back = travel(n)
  assert.deepEqual(s.doc, back.doc)
  assert.deepEqual(travel(back, true).doc, n.doc)
  assert.throws(() => transaction(back, { baseRevision: 0, operations: [edit] }), /过期/)
})
test('Studio protects descendants and ancestors of locked nodes', () => {
  for (const id of ['a', 'b']) {
    const n = transaction(init(), {
      baseRevision: 0,
      operations: [{ action: 'lock', id, locked: true }],
    })
    for (const op of [
      edit,
      { action: 'remove', id: 'a' },
      { action: 'lock', id, locked: false },
      { action: 'move', id: 'a', index: 0, parent: 'p' },
    ])
      assert.throws(() => run(n, op))
  }
})
test('Studio invalid operations leave draft and history intact', () => {
  const s = init()
  for (const op of [
    { action: 'move', id: 'a', parent: 'a', index: 0 },
    { action: 'insert', parent: 'p', node: { kind: 'Text', id: 'a', title: 'x' } },
    ...['onClick', 'id', 'children', 'width', 'kind', 'locked'].map((key) => ({
      ...edit,
      patch: { [key]: 'x' },
    })),
  ])
    assert.throws(() => run(s, edit, op))
  assert.deepEqual(s, init())
  assert.throws(() => validate({ ...s.doc, html: '<script>' }))
})
