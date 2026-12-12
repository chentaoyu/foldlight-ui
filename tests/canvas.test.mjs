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
test('Forms reject duplicate fields, off-site calls and dangling routes', () => {
  const doc = init().doc
  const kinds = ['Input', 'Button']
  const input = { kind: 'Input', id: 'company', title: '公司', field: 'company' }
  for (const extra of [
    { ...input, id: 'dup' },
    { kind: 'Button', id: 'go', title: '确认', event: 'post', target: '//host/path' },
    { kind: 'Button', id: 'go', title: '确认', event: 'get', target: '/api/../admin' },
    { kind: 'Button', id: 'go', title: '确认', event: 'navigate', target: 'missing' },
  ]) {
    doc.pages[0].children = [input, extra]
    assert.throws(() => validate(doc, kinds))
  }
  doc.pages[0].children = [
    input,
    { id: 'load', title: '读取', kind: 'Button', event: 'get', target: '/api/data' },
  ]
  validate(doc, kinds)
})

import { migratePage, legacyPage, blockKinds } from '../dist/canvas.js'
import { defaults, starterPage } from '../dist/studio.js'
test('PageSpec migration keeps all block kinds, original data and brand tokens', () => {
  const spec = {
    ...starterPage,
    accent: '#abcDEF',
    radius: 0,
    gap: 11,
    title: '标'.repeat(80),
    blocks: Object.values(defaults),
  }
  const page = migratePage(spec)
  validate({ version: 2, pages: [page] })
  assert.deepEqual(legacyPage(page), spec)
  assert.deepEqual(
    page.children[1].children.map((n) => n.kind),
    blockKinds,
  )
  assert.throws(() => migratePage({ ...spec, gap: -1 }))
  assert.throws(() =>
    legacyPage({
      ...page,
      children: [...page.children, { id: 'extra', kind: 'Text', title: 'new' }],
    }),
  )
})
test('reject unknown effects and unsafe brand values, preserve locks', () => {
  const s = init()
  const change = (look) =>
    transaction(s, {
      baseRevision: 0,
      operations: [
        {
          action: 'page_style',
          look: { theme: 'studio', mode: 'light', density: 'compact', ...look },
        },
      ],
    })
  for (const patch of [{ accent: 'url(1)' }, { gap: 0 }, { radius: 40 }, { background: 'bogus' }])
    assert.throws(() => change(patch))
  assert.throws(() =>
    transaction(s, {
      baseRevision: 0,
      operations: [{ action: 'update', id: 'b', patch: { effect: 'unknown' } }],
    }),
  )
  assert.equal(change({ accent: '#112233', gap: 25, radius: 0 }).doc.pages[0].look.radius, 0)
})
