import { mkdtempSync, readFileSync, rmSync, writeFileSync, mkdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'
import { execFileSync } from 'node:child_process'
import { unzipSync } from 'fflate'
import { preview } from 'vite'
import { spawn } from 'node:child_process'
import { createInterface } from 'node:readline'
import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { WebSocket } from 'ws'
const proc = spawn(process.execPath, [process.env.STUDIO_CLI || 'cli/foldlight.mjs', 'mcp'], {
  stdio: ['pipe', 'pipe', 'inherit'],
})
const replies = createInterface({ input: proc.stdout })[Symbol.asyncIterator]()
const browser = await chromium.launch({ channel: 'chrome' })
let id = 0
async function rpc(method, params = {}) {
  proc.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: ++id, method, params }) + '\n')
  const reply = JSON.parse((await replies.next()).value)
  assert.equal(reply.id, id)
  return reply.result
}
async function tool(name, args = {}, fail = false) {
  const result = await rpc('tools/call', { name, arguments: args })
  const text = result.content[0].text
  assert.equal(!!result.isError, fail, text.slice(0, 120))
  return fail ? text : JSON.parse(text)
}
try {
  await rpc('initialize')
  assert(
    (await rpc('tools/list')).tools.find(
      (t) => t.name === 'apply_batch' && !t.annotations.readOnlyHint,
    ),
  )
  const { url } = await tool('open_studio')
  const origin = new URL(url).origin
  const bad = new WebSocket(origin.replace('http', 'ws') + '/canvas', 'not-paired', { origin })
  await new Promise((ok, fail) => {
    bad.once('error', ok)
    bad.once('open', () => fail(Error('unauthorized client')))
  })
  const p = await browser.newPage({ viewport: { width: 1400, height: 900 } })
  p.setDefaultTimeout(5000)
  await p.goto(url)
  await tool('get_canvas', {}, true)
  const btn = (name) => p.getByRole('button', { name, exact: true })
  await btn('允许连接').click()
  await p.getByText('本机 Agent · 已连接').waitFor()
  const first = await tool('get_canvas')
  assert.equal(first.selection, 'feed')
  const shot = await rpc('tools/call', { name: 'capture_canvas', arguments: {} })
  assert.equal(shot.content[0].type, 'image', shot.content[0].text)
  assert.ok(shot.content[0].data.startsWith('/9j/'))
  assert.deepEqual(
    (await tool('audit_canvas')).views.map((v) => v.width),
    [375, 768, 1180],
  )
  await tool('repair_canvas', { baseRevision: first.revision - 1 }, true)
  const download = p.waitForEvent('download')
  await tool('export_app', { baseRevision: first.revision })
  assert.ok(unzipSync(readFileSync(await (await download).path()))['package.json'])
  const operations = [
    { action: 'update', id: 'feed', patch: { title: '今日公告', motion: 'fade', width: 400 } },
  ]
  await tool('apply_batch', { baseRevision: first.revision, operations })
  const target = p.locator('[data-layer="feed"] strong')
  await target.getByText('今日公告').waitFor()
  const measured = await tool('inspect_canvas')
  assert.equal(measured.boxes.find((v) => v.id === 'feed').width, 400)
  const changed = await tool('get_canvas')
  const undone = await tool('undo_batch', { baseRevision: changed.revision })
  await tool('undo_batch', { baseRevision: undone.revision }, true)
  await tool('apply_batch', { baseRevision: undone.revision, operations })
  await btn('撤销').click()
  assert.equal(await target.innerText(), '新闻时间轴')
  await btn('属性').click()
  await btn('锁定').click()
  const state = await tool('get_canvas')
  assert.match(
    await tool('apply_batch', { baseRevision: state.revision, operations }, true),
    /锁定/,
  )
  assert.match(
    await tool('apply_batch', { baseRevision: first.revision, operations }, true),
    /过期/,
  )
  const proposal = {
    baseRevision: state.revision,
    plans: ['行业', '市场'].map((label) => ({
      label,
      operations: [{ action: 'update', id: 'hero', patch: { title: label } }],
    })),
  }
  await tool('propose_plans', proposal)
  await btn('市场').click()
  assert.equal(await p.locator('.fs-frame h1').innerText(), '市场')
  await btn('采用方案').click()
  const rev = (await tool('get_canvas')).revision
  const form = [
    { id: 'flow', kind: 'fx:P02', live: 'transport', title: '收发' },
    { id: 'org', kind: 'Input', field: 'org', title: '公司' },
    { id: 'read', kind: 'Text', title: '反馈', text: '跟踪 {{org}}' },
    { id: 'flip', kind: 'Button', event: 'toggle', target: 'read', title: '切换反馈' },
    { id: 'load', kind: 'Button', event: 'get', target: '/api/news', title: '拉取' },
    { id: 'send', kind: 'Button', event: 'post', target: '/api/notes', title: '提交复核' },
    { id: 'jump', kind: 'Button', event: 'navigate', target: 'home', title: '跳到首页' },
    { id: 'example', kind: 'Ranking', title: '排行' },
  ]
  await tool('apply_batch', {
    baseRevision: rev,
    operations: [
      { action: 'page_add', id: 'form', name: '复核' },
      {
        action: 'page_style',
        look: { theme: 'aurora', mode: 'light', density: 'regular', transition: 'particles' },
      },
      ...form.map((node) => ({ action: 'insert', node, parent: 'form' })),
    ],
  })
  const styles = await tool('get_design_system')
  assert.ok(styles.pages[0].locked)
  const skip = await tool('sync_design_system', { baseRevision: styles.revision })
  assert.equal(skip.operations.length, 0)
  const bound = await tool('bind_motion', {
    baseRevision: styles.revision,
    mode: 'page',
    value: 'wave',
  })
  assert.equal((await tool('get_canvas')).page.look.transition, 'wave')
  await tool('undo_batch', { baseRevision: bound.revision })
  await btn('预览').click()
  await p.getByLabel('公司', { exact: true }).fill('测试组')
  await p.getByText('跟踪 测试组', { exact: true }).waitFor()
  await btn('跳到首页').click()
  assert.equal(await p.locator('.fs-frame h1').innerText(), '市场')
  await btn('返回编辑').click()
  await btn('断开 Agent').click()
  await btn('断开 Agent').waitFor({ state: 'hidden' })
  await tool('get_canvas', {}, true)
  const temp = mkdtempSync(join(tmpdir(), 'foldlight-export-'))
  let server
  try {
    await btn('导出项目').click()
    const downloading = p.waitForEvent('download')
    await btn('React 工程 ZIP').click()
    const files = unzipSync(readFileSync(await (await downloading).path()))
    for (const [name, data] of Object.entries(files)) {
      assert(!name.startsWith('/') && !name.includes('..') && !name.includes('\\'))
      const path = join(temp, name)
      mkdirSync(dirname(path), { recursive: true })
      writeFileSync(path, data)
    }
    assert(files['examples/Ranking.tsx'])
    execFileSync(
      'npm',
      ['install', '--ignore-scripts', '--prefer-offline', '--no-fund', '--no-audit'],
      { cwd: temp, timeout: 120000 },
    )
    execFileSync('npm', ['run', 'build'], { cwd: temp, timeout: 60000 })
    server = await preview({
      root: temp,
      configFile: false,
      preview: { host: '127.0.0.1', port: 0 },
    })
    const previewURL = server.resolvedUrls.local[0]
    const app = await browser.newPage()
    app.setDefaultTimeout(5000)
    await app.goto(previewURL + '#form')
    app.on('dialog', (d) => d.accept())
    await app.route('**/api/news', (r) => r.fulfill({ json: { org: '示例公司' } }))
    await app.route('**/api/notes', (r) => r.fulfill({ json: {} }))
    await app.getByRole('button', { name: '拉取' }).click()
    await app.getByText('跟踪 示例公司').waitFor()
    assert.match(await app.locator('.fl-flow output').innerText(), /传输完成.*↓ [1-9]/)
    const flip = app.getByRole('button', { name: '切换反馈' })
    await flip.click()
    await app.getByText('跟踪 示例公司').waitFor({ state: 'hidden' })
    await flip.click()
    await app.getByText('跟踪 示例公司').waitFor()
    const posted = app.waitForRequest('**/api/notes')
    await app.getByRole('button', { name: '提交复核' }).click()
    assert.deepEqual((await posted).postDataJSON(), { org: '示例公司' })
    await app.getByText('已提交', { exact: true }).waitFor()
    assert.match(await app.locator('.fl-flow output').innerText(), /传输完成.*↑ [1-9]/)
    await app.getByRole('button', { name: '跳到首页' }).click()
    await app.waitForURL('**/#home')
    await app.getByRole('heading', { name: '市场' }).waitFor()
    console.log(
      'MCP proposals → multi-page ZIP → install/build → routed form and mocked GET/POST passed',
    )
  } finally {
    await server?.close()
    rmSync(temp, { recursive: true, force: true })
  }
  console.log(
    'MCP consent, pairing, selection, patch, undo, lock, stale revision, disconnect passed',
  )
} finally {
  proc.stdin.end()
  await browser.close()
  proc.kill()
}
