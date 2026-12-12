import test from 'node:test'
import assert from 'node:assert/strict'
import { createElement as h } from 'react'
import { renderToString } from 'react-dom/server'
import { executionOrder } from '../dist/workflow.js'
import {
  CandleChart,
  DualAxisChart,
  TreeMap,
  NetworkGraph,
  SankeyChart,
  DataGrid,
  WorkflowCanvas,
} from '@chentaoyu/foldlight-ui/react'
const nodes = ['a', 'b', 'c', 'd'].map((id, i) => ({ id, label: id, x: i * 170, y: 10 }))
const edges = [
  { from: 'a', to: 'b' },
  { from: 'a', to: 'c' },
  { from: 'b', to: 'd' },
  { from: 'c', to: 'd' },
]
test('workflow respects dependencies and rejects ambiguous or circular edges', () => {
  assert.deepEqual(executionOrder({ nodes: [...nodes].reverse(), edges }), ['a', 'b', 'c', 'd'])
  for (const edge of [
    edges[0],
    { from: 'a', to: 'a' },
    { from: 'd', to: 'a' },
    { from: 'd', to: 'outside' },
  ]) {
    assert.equal(executionOrder({ nodes, edges: [...edges, edge] }), null)
  }
  assert.equal(executionOrder({ nodes: [...nodes, nodes[0]], edges }), null)
  assert.match(
    renderToString(h(WorkflowCanvas, { value: { nodes, edges }, onChange: () => {} })),
    /回放流程/,
  )
})
test('windowed table has complete row metadata but bounded DOM', () => {
  const html = renderToString(
    h(DataGrid, {
      label: 'test',
      rows: Array.from({ length: 10000 }, (_, i) => i),
      rowKey: (n) => n,
      columns: [{ id: 'n', title: 'n', value: (n) => n }],
    }),
  )
  assert.match(html, /aria-rowcount="10001"/)
  assert.equal(html.match(/aria-rowindex=/g).length, 18)
})
test('advanced charts handle flat data and reject malformed inputs', () => {
  const render = (type, props) => renderToString(h(type, { label: '示意', ...props }))
  for (const [type, props] of [
    [CandleChart, { data: [{ label: '1', open: 20, close: 18, low: 19, high: 21 }] }],
    [DualAxisChart, { data: [{ label: '1', left: NaN, right: 0 }] }],
    [SankeyChart, { data: [{ from: 'a', to: 'b', value: -2 }] }],
    [TreeMap, { data: [{ label: 'a', value: 0 }] }],
    [NetworkGraph, { nodes, edges: [{ from: 'a', to: 'x' }] }],
  ])
    assert.match(render(type, props), /暂无有效数据/)
  for (const html of [
    render(CandleChart, { data: [{ label: '1', open: 1, close: 1, high: 1, low: 1 }] }),
    render(DualAxisChart, {
      data: [
        { label: 'A', left: -2, right: 0 },
        { label: 'B', left: 0, right: 0 },
      ],
    }),
    render(SankeyChart, {
      data: [
        { from: 'a', to: 'b', value: 2 },
        { from: 'a', to: 'c', value: 4 },
      ],
    }),
    render(TreeMap, { data: [{ label: 'X', value: 1 }] }),
  ])
    assert.doesNotMatch(html, /NaN|Infinity|暂无有效数据/)
})
