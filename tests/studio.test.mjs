import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { PageCanvas, PageBuilder } from '@chentaoyu/foldlight-ui/react'
import { parsePage, pageSource, pageCSS, starterPage, defaults } from '@chentaoyu/foldlight-ui/studio'
const page = { ...starterPage, radius: 0, gap: 12, accent: '#782e90', blocks: Object.values(defaults) }
test('all eight editable blocks render in SSR and CSS export uses the same brand', () => {
  const parsed = parsePage(page)
  assert.deepEqual(parsed, page)
  assert.equal(parsed.blocks.length, 8)
  const markup = renderToString(createElement(PageCanvas, { page }))
  for (const b of page.blocks) assert(markup.includes(b.title))
  assert.match(pageCSS(page), /--vc-radius: 0px/)
  assert.match(markup, /--vc-accent:#782e90/)
  assert.match(renderToString(createElement(PageBuilder, { initial: page })), /导出 JSON/)
})
test('strict input limits and literal text are enforced for generated pages', () => {
  for (const patch of [
    { mode: 'x' },
    { theme: 'invalid' },
    { version: 2 },
    { extra: 'bad' },
    { blocks: [] },
    { blocks: Array(37).fill(defaults.bar) },
    { radius: NaN },
    { gap: 0 },
    { accent: 'red;' },
  ])
    assert.throws(() => parsePage({ ...page, ...patch }))
  for (const patch of [
    { kind: 'constructor' },
    { value: 'bad' },
    { span: 0 },
    { value: '3e999' },
    { value: '20,-1' },
    { title: ' ' },
    { value: '20,,30' },
  ])
    assert.throws(() => parsePage({ ...page, blocks: [{ ...defaults.bar, ...patch }] }))
  const title = '</script><script>alert("demo")</script>'
  assert(!pageSource({ ...page, title }).includes('<script>'))
  assert(!renderToString(createElement(PageCanvas, { page: { ...page, title } })).includes('<script>'))
})
test('MCP compose_page returns validated, reusable artifacts', () => {
  const request = (p, id) =>
    JSON.stringify({
      jsonrpc: '2.0',
      method: 'tools/call',
      params: { name: 'compose_page', arguments: { page: p } },
      id,
    })
  const replies = execFileSync(process.execPath, ['bin/mcp.mjs'], {
    encoding: 'utf8',
    input: request(page, 1) + '\n' + request({ blocks: [] }, 2) + '\n',
  })
    .trim()
    .split('\n')
    .map((s) => JSON.parse(s).result)
  const out = JSON.parse(replies[0].content[0].text)
  assert.deepEqual(out.page, page)
  assert.equal(out.source, pageSource(page))
  assert.equal(out.css, pageCSS(page))
  assert(replies[1].isError)
})

test('comparison chart covers constant series, negatives and missing cells', async () => {
  const { CompareChart } = await import('@chentaoyu/foldlight-ui/react')
  const render = (values) =>
    renderToString(
      createElement(CompareChart, {
        label: '例',
        labels: ['A', 'B'],
        series: [{ name: '指数', values }],
      }),
    )
  assert.doesNotMatch(render([2, 2]), /NaN|Infinity/)
  assert.match(render([-1, 3]), /polyline/)
  assert.match(render([1]), /暂无有效数据/)
  assert.match(render([Infinity, 1]), /暂无有效数据/)
})
