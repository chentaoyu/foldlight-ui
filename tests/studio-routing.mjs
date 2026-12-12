// Run after npm run preview:offline. Exercise the same local server as open_studio.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright'
import { serve } from '../cli/studio.mjs'
import { starterPage, defaults } from '../dist/studio.js'

const preview = process.env.STUDIO_PREVIEW || 'preview/foldlight-ui.html'
const html = readFileSync(preview)
const projects = JSON.parse(readFileSync('projects/catalog.json'))
const canvas = '#studio/canvas'
const key = 'foldlight:studio:2'
const oldKey = 'foldlight:page:1:studio'
const browser = await chromium.launch({ channel: 'chrome' })
const server = await serve(html, true)
try {
  const { url } = await server.call('open_studio')
  const { origin, hash } = new URL(url)
  assert.ok(hash.startsWith(canvas + '?pair='))
  const token = hash.split('=')[1]
  assert.ok(/^[a-f0-9]{64}$/.test(token))
  const p = await browser.newPage({
    viewport: { width: 1360, height: 900 },
    reducedMotion: 'reduce',
  })
  p.setDefaultTimeout(7000)
  let leaked = false
  let connections = 0
  p.on('console', (msg) => {
    if (msg.text().includes(token)) leaked = true
  })
  p.on('websocket', () => connections++)
  p.on('pageerror', (e) => {
    throw Error(e.message.replaceAll(token, '[redacted]'))
  })
  const button = (name) => p.getByRole('button', { name, exact: true })
  const read = (k) => p.evaluate((k) => JSON.parse(localStorage.getItem(k)), k)
  const go = async (h, selector) => {
    await p.evaluate((h) => {
      location.hash = h
    }, h)
    await p.locator(selector).first().waitFor()
  }
  const clean = async () => {
    assert.ok(new URL(p.url()).hash === canvas)
    assert.ok(
      await p.evaluate(
        (t) =>
          ![
            document.body.innerText,
            JSON.stringify(history.state),
            ...Array.from(document.links, (a) => a.href),
            ...navigation.entries().map((e) => e.url),
            JSON.stringify(localStorage),
            JSON.stringify(sessionStorage),
          ].some((v) => v?.includes(t)),
        token,
      ),
    )
    assert.equal(leaked, false)
  }
  // Both forms open a prompt. No URL, validation failure or history visit grants access.
  for (const target of [url, url.replace(canvas, '#studio')]) {
    await p.goto('about:blank')
    if (target !== url) await p.setViewportSize({ width: 320, height: 800 })
    const before = connections
    await p.goto(target).catch(() => {
      throw Error('Unable to load local pairing page')
    })
    await button('允许连接').waitFor()
    await clean()
    assert.equal(connections, before)
    await assert.rejects(server.call('get_canvas', {}))
    await button('允许连接').click()
    await p.getByText('本机 Agent · 已连接').waitFor()
    assert.ok(await p.locator('.fs-bar').evaluate((bar) => bar.scrollWidth <= bar.clientWidth))
    assert.equal((await server.call('get_canvas', {})).selection, 'feed')
    await clean()
    await p.evaluate((h) => {
      location.hash = h
    }, hash)
    await button('允许连接').waitFor()
    await clean()
    assert.equal(connections, before + 1)
    await p.setViewportSize({ width: 1360, height: 900 })
    await p.reload()
    await p.locator('.fs-editor').waitFor()
    await button('Agent').click()
    assert.equal(await button('允许连接').count(), 0)
    await assert.rejects(server.call('get_canvas', {}))
  }
  for (const bad of ['#studio?pair=bad', hash + '&pair=' + token]) {
    await p.evaluate((h) => {
      location.hash = h
    }, bad)
    await clean()
    assert.equal(await button('允许连接').count(), 0)
  }
  await go('#studio/project-prism?pair=' + token, '.project-live')
  assert.ok(new URL(p.url()).hash === '#studio/project-prism')
  await go(canvas, '.fs-editor')
  await button('Agent').click()
  assert.equal(await button('允许连接').count(), 0)
  const offline = await browser.newPage()
  await offline.goto(pathToFileURL(preview).href + canvas + '?pair=' + 'a'.repeat(64))
  await offline.getByRole('button', { name: 'Agent', exact: true }).click()
  assert.ok(new URL(offline.url()).hash === canvas)
  assert.equal(await offline.getByRole('button', { name: '允许连接' }).count(), 0)
  await offline.close()
  const old = {
    ...starterPage,
    blocks: Object.values(defaults),
    accent: '#7145EF',
    gap: 14,
    radius: 12,
  }
  const base = {
    version: 2,
    pages: [
      {
        id: 'saved',
        name: '我的草稿',
        children: [{ id: 'prior', kind: 'Text', title: '保留我', text: '此前内容', locked: true }],
      },
    ],
  }
  await p.evaluate(
    ([k, v, other, o]) => {
      localStorage.setItem(k, JSON.stringify(v))
      localStorage.setItem(other, JSON.stringify(o))
    },
    [key, base, oldKey, old],
  )
  await p.goto('about:blank')
  await p.goto(origin + '/#builder')
  await button('迁移为新页面').click()
  await p.locator('[data-kind="block:stat"]').waitFor()
  await clean()
  assert.deepEqual(await read(oldKey), old)
  assert.deepEqual((await read(key)).pages[0], base.pages[0])
  await button('导出项目').click()
  const download = p.waitForEvent('download')
  await button('看板 JSON v1').click()
  assert.deepEqual(JSON.parse(readFileSync(await (await download).path())), old)
  await button('撤销').click()
  await p.locator('[data-layer="prior"]').waitFor()
  assert.deepEqual(await read(key), base)
  await p.locator('.fs-bar a[href="#studio"]').click()
  await go('#studio?cat=projects&panel=coverage', '.project-index')
  assert.equal(await p.locator('.project-index .project-key[href^="#components/"]').count(), 189)
  for (const { id, name } of projects) {
    await go('#studio/project-' + id, '.project-download[href$="/' + id + '.zip"]')
    await p.locator('.project-live .sample-app').waitFor()
    assert.equal(await p.locator('.project-detail > .gl-intro h1').innerText(), name)
    await p.locator('.project-details summary').click()
    assert.ok(await p.locator('.project-details a[href^="#components/"]').count())
    assert.deepEqual(await read(key), base)
  }
  await go('#studio/project-prism', '.project-download[href$="/prism.zip"]')
  for (const width of [390, 320, 1360]) {
    await p.setViewportSize({ width, height: 900 })
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1))
  }
  await p.locator('.project-bar .gl-send').click()
  const project = p.locator('[data-kind="project:prism"] .fs-project')
  await project.waitFor()
  await clean()
  const applied = await read(key)
  assert.equal(applied.pages.length, 2)
  assert.deepEqual(applied.pages[0], base.pages[0])
  await p.goBack()
  await p.locator('.project-live').waitFor()
  await p.goForward()
  await project.waitFor()
  assert.deepEqual(await read(key), applied)
  await button('撤销').click()
  await p.locator('[data-layer="prior"]').waitFor()
  assert.deepEqual(await read(key), base)
  await button('重做').click()
  await project.waitFor()
  await p.reload()
  await project.waitFor()
  assert.deepEqual(await read(key), applied)
  await go('#studio/page-dashboard', '.gl-send-row .gl-send')
  await p.locator('.gl-send-row .gl-send').first().click()
  await p.locator('[data-kind="template:dashboard"] .starter').waitFor()
  await clean()
  const updated = await read(key)
  assert.equal(updated.pages.length, 3)
  assert.deepEqual(updated.pages.slice(0, 2), applied.pages)
  await p.reload()
  await p.locator('[data-kind="template:dashboard"]').waitFor()
  assert.deepEqual(await read(key), updated)
  await button('模板').click()
  assert.equal(await p.locator('.fs-lib a[href="#studio/page-builder"]').count(), 1)
  assert.equal(await p.locator('[data-kind-key^="template:"]').count(), 58)
  assert.equal(await p.locator('[data-kind-key^="project:"]').count(), 6)
  await p.locator('[data-kind-key="template:html"]').click()
  await p.locator('[data-kind="template:html"] img').waitFor()
  await button('撤销').click()
  await p.locator('[data-kind="template:dashboard"]').waitFor()
  assert.deepEqual(await read(key), updated)
  // A malformed draft or a newer write from a different tab must never be replaced by the seed.
  await p.evaluate(([k, v]) => localStorage.setItem(k, JSON.stringify(v)), [key, base])
  await button('添加页面').click()
  await p.locator('.fs-compare[role="alert"]').waitFor()
  assert.deepEqual(await read(key), base)
  await p.evaluate((k) => localStorage.setItem(k, '{'), key)
  await p.reload()
  await button('添加页面').click()
  await p.locator('.fs-compare[role="alert"]').waitFor()
  assert.equal(await p.evaluate((k) => localStorage.getItem(k), key), '{')
  console.log(
    'Studio project previews, coverage, draft migration, undo, navigation and MCP consent passed',
  )
} finally {
  await browser.close()
  server.close()
}
