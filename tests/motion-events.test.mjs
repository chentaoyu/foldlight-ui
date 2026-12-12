import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createMotionRuntime } from '@foldlight/ui/live'

const record = (phase, timestamp, patch = {}) => ({
  type: 'approval.submit',
  targetId: 'dialog',
  operationId: 'a',
  phase,
  timestamp,
  ...patch,
})

test('only well-formed starts open a target, including timestamp zero', () => {
  const { emit } = createMotionRuntime()
  for (const invalid of [
    null,
    undefined,
    false,
    [],
    {},
    ...['progress', 'success', 'error', 'cancel', 'retry', 'unknown'].map((p) =>
      record(p, 1, { progress: 0.5 }),
    ),
    ...['type', 'targetId', 'operationId'].flatMap((key) =>
      ['', '  ', null, 1].map((value) => record('start', 1, { [key]: value })),
    ),
    ...[-1, Infinity, NaN, null, '0'].map((value) => record('start', value)),
    ...[-0.1, 1.1, Infinity, NaN, '1', null].map((progress) => record('start', 1, { progress })),
  ])
    assert.equal(emit(invalid), false)
  assert.equal(emit(record('start', 0)), true)
  assert.equal(emit(record('progress', 1)), false)
  assert.equal(emit(record('progress', 1, { progress: 0 })), true)
  assert.equal(emit(record('success', 1, { progress: 2 })), false)
  assert.equal(emit(record('success', 1, { progress: 1 })), true)
})

test('duplicate or regressing events cannot advance the clock or finish an operation', () => {
  const { emit, subscribe } = createMotionRuntime()
  const received = []
  subscribe('dialog', (e) => received.push([e.phase, e.progress]))
  assert.ok(emit(record('start', 10)))
  assert.equal(emit(record('start', 10)), false)
  assert.equal(emit(record('start', 20)), false)
  assert.ok(emit(record('progress', 12, { progress: 0.6 })))
  assert.equal(emit(record('progress', 13, { progress: 0.6 })), false)
  assert.equal(emit(record('progress', 13, { progress: 0.1 })), false)
  assert.equal(emit(record('progress', 11, { progress: 0.9 })), false)
  assert.equal(emit(record('success', 11)), false)
  assert.equal(emit(record('success', 13, { progress: 0.3 })), false)
  assert.equal(emit(record('success', 13, { type: 'approval.close' })), false)
  assert.ok(emit(record('progress', 12, { progress: 1 })))
  assert.ok(emit(record('success', 12, { progress: 1 })))
  assert.deepEqual(received, [
    ['start', undefined],
    ['progress', 0.6],
    ['progress', 1],
    ['success', 1],
  ])
})

test('success, cancel and error are final for that operation', () => {
  for (const terminal of ['success', 'cancel', 'error']) {
    const { emit } = createMotionRuntime()
    assert.ok(emit(record('start', 1)))
    assert.ok(emit(record(terminal, 2)))
    for (const phase of ['start', 'retry', 'success', 'cancel', 'error', 'progress'])
      assert.equal(emit(record(phase, 3, { progress: 1 })), false)
    if (terminal !== 'error') assert.equal(emit(record('retry', 3, { operationId: 'b' })), false)
    assert.ok(emit(record('start', 3, { operationId: 'b' })))
  }
})

test('only a fresh operation can retry a failure and restart progress', () => {
  const { emit } = createMotionRuntime()
  const retry = { operationId: 'b' }
  assert.ok(emit(record('start', 1)))
  assert.equal(emit(record('retry', 2, retry)), false)
  assert.ok(emit(record('progress', 2, { progress: 0.8 })))
  assert.ok(emit(record('error', 3)))
  assert.equal(emit(record('retry', 2, retry)), false)
  assert.equal(emit(record('retry', 4, { ...retry, type: 'unrelated' })), false)
  assert.ok(emit(record('retry', 4, retry)))
  assert.equal(emit(record('retry', 4, retry)), false)
  assert.equal(emit(record('success', 99)), false)
  assert.ok(emit(record('progress', 5, { ...retry, progress: 0.1 })))
  assert.ok(emit(record('error', 5, retry)))
  assert.equal(emit(record('retry', 6)), false)
  assert.ok(emit(record('retry', 6, { operationId: 'c' })))
  assert.ok(emit(record('success', 7, { operationId: 'c' })))
})

test('new starts supersede active work only on their own target', () => {
  const { emit, subscribe } = createMotionRuntime()
  const dialog = [],
    row = []
  const bind = (id, output) => subscribe(id, (e) => output.push([e.operationId, e.phase]))
  bind('dialog', dialog)
  bind('row', row)
  const next = { operationId: 'b', type: 'approval.close' }
  assert.ok(emit(record('start', 10)))
  assert.ok(emit(record('start', 1, { targetId: 'row' })))
  assert.equal(emit(record('start', 9, next)), false)
  assert.ok(emit(record('start', 10, next)))
  assert.equal(emit(record('cancel', 11)), false)
  assert.equal(emit(record('success', 12)), false)
  assert.equal(emit(record('start', 13)), false)
  assert.ok(emit(record('success', 11, next)))
  assert.ok(emit(record('success', 2, { targetId: 'row' })))
  assert.deepEqual(dialog, [
    ['a', 'start'],
    ['b', 'start'],
    ['b', 'success'],
  ])
  assert.deepEqual(row, [
    ['a', 'start'],
    ['a', 'success'],
  ])
})

test('observers receive only immutable metadata and cannot interrupt each other', async () => {
  const { emit, subscribe } = createMotionRuntime()
  const received = []
  const source = {
    ...record('start', 1),
    body: { text: 'private' },
    get payload() {
      throw Error('unexpected read')
    },
  }
  subscribe('dialog', (e) => {
    e.phase = 'success'
  })
  subscribe('dialog', () => {
    throw Error('renderer failed')
  })
  subscribe('dialog', async () => {
    throw Error('async renderer failed')
  })
  subscribe('dialog', (e) => received.push(e))
  assert.equal(emit(source), true)
  source.operationId = 'mutated'
  assert.ok(emit(record('cancel', 2)))
  await new Promise((resolve) => setImmediate(resolve))
  assert.deepEqual(received, [record('start', 1), record('cancel', 2)])
  assert.ok(received.every(Object.isFrozen))
})

test('nested emits retain delivery order and subscriptions do not replay events', () => {
  const { emit, subscribe } = createMotionRuntime()
  const seen = [],
    results = []
  const observe = (e) => seen.push(e.phase)
  const off = subscribe('dialog', observe)
  off()
  subscribe('dialog', (e) => {
    if (e.phase !== 'start') return
    results.push(emit(record('progress', 1, { progress: 0.5 })))
    subscribe('dialog', (v) => seen.push('late:' + v.phase))
    results.push(emit(record('success', 2)))
  })
  subscribe('dialog', observe)
  off()
  assert.ok(emit(record('start', 1)))
  assert.deepEqual(results, [true, true])
  assert.deepEqual(seen, ['start', 'progress', 'success', 'late:success'])
})

test('unsubscribe and disposal work during dispatch and discard queued events', () => {
  const { emit, subscribe, dispose } = createMotionRuntime()
  const seen = []
  subscribe('dialog', (e) => {
    seen.push(e.phase)
    off()
    if (e.phase === 'progress') {
      emit(record('success', 3))
      dispose()
    }
  })
  const off = subscribe('dialog', () => seen.push('removed'))
  subscribe('dialog', () => seen.push('other'))
  assert.ok(emit(record('start', 1)))
  assert.ok(emit(record('progress', 2, { progress: 1 })))
  dispose()
  off()
  subscribe('dialog', () => seen.push('disposed'))()
  assert.equal(emit(record('start', 4, { operationId: 'b' })), false)
  assert.deepEqual(seen, ['start', 'other', 'progress'])
  assert.ok(createMotionRuntime().emit(record('start', 1)))
})
