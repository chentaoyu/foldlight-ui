import { test } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createElement as h } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { Icon, SplitPane } from '@chentaoyu/foldlight-ui/react'
import * as glyphs from '@chentaoyu/foldlight-ui/icons'
import { getTokens, themes } from '@chentaoyu/foldlight-ui'

test('all themes have distinct structure in regular and compact modes', () => {
  const ids = Object.keys(themes)
  const shapes = ids.map((theme) => {
    const tokens = getTokens({ theme })
    assert(parseInt(tokens.gap) > parseInt(getTokens({ theme, density: 'compact' }).gap))
    return [tokens.gap, tokens.tracking, tokens['control-radius'], tokens['nav-width']].join('/')
  })
  assert.equal(new Set(shapes).size, 11)
})
test('256 icon names and SVGs, accessible labels and splitter limits', () => {
  const names = new Set()
  for (const glyph of Object.values(glyphs)) {
    names.add(glyph.name)
    const svg = renderToStaticMarkup(h(Icon, { glyph, label: glyph.label }))
    assert.match(svg, /aria-label=/)
    assert.match(svg, /<(path|line|circle|rect|polygon|polyline|ellipse) /)
  }
  assert.equal(names.size, 256)
  assert.match(
    renderToStaticMarkup(h(SplitPane, { left: 'x', right: 'y', initial: 100 })),
    /aria-valuenow="75"/,
  )
})
test('MCP stdio negotiates, serves only catalog entries and handles invalid calls', () => {
  const request = (method, params) => ({ method, params })
  const call = (name, args) => request('tools/call', { name, arguments: args })
  const items = [
    request('initialize', { protocolVersion: '2025-06-18' }),
    request('tools/list'),
    call('search_library', { query: 'PDF' }),
    call('get_component', { id: 'SplitPane' }),
    call('get_template', { id: 'workspace' }),
    call('get_theme', { id: '极光', mode: 'dark' }),
    call('get_icon', { id: 'house' }),
    call('get_template', { id: '../package.json' }),
    call('get_component', { id: 'constructor' }),
    call('get_theme', { id: '11', mode: 'wrong' }),
    call('search_library', { query: '', kind: 'icon', offset: 248 }),
    call('write_file', {}),
    request('ping'),
    call('plan_project', { prompt: '深色内容管理' }),
    call('plan_project', { prompt: '趋势和排名' }),
    call('plan_project', { prompt: '   ' }),
  ]
  const lines = items.map((msg, id) => JSON.stringify({ jsonrpc: '2.0', id, ...msg }))
  lines.splice(1, 0, JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }))
  const rows = execFileSync(process.execPath, ['bin/mcp.mjs'], {
    input: lines.join('\n') + '\n',
    encoding: 'utf8',
  })
    .trim()
    .split('\n')
    .map((s) => JSON.parse(s))
  assert.equal(rows.length, items.length)
  const read = (i) => JSON.parse(rows[i].result.content[0].text)
  assert.equal(rows[0].result.protocolVersion, '2025-06-18')
  assert(rows[1].result.tools.every((t) => t.annotations.readOnlyHint))
  assert(read(2).items.some((i) => i.id === 'documents'))
  assert.match(read(3).source, /<SplitPane/)
  assert.match(read(4).source, /<AppShell/)
  assert.deepEqual(read(5).tokens, getTokens({ mode: 'dark' }))
  assert.deepEqual(read(6).glyph, glyphs.house)
  for (const i of [7, 8, 9]) assert(rows[i].result.isError)
  assert.equal(read(10).items.length, 8)
  assert.equal(rows[11].error.code, -32602)
  assert.deepEqual(rows[12].result, {})
  assert.match(read(13).files['App.tsx'], /RichTextEditor/)
  assert.deepEqual(JSON.parse(read(14).files['page.json']), read(14).page)
  assert(rows[15].result.isError)
})
