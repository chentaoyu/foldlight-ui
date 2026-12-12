// Run after npm run preview:offline, or set FOLDLIGHT_URL to an HTTP preview.
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright'
import { choose } from './choose.mjs'
import { openExample, panel, preview } from './template-navigation.mjs'

const base = process.env.FOLDLIGHT_URL || pathToFileURL('preview/foldlight-ui.html').href
const browser = await chromium.launch({ channel: 'chrome' })
const button = (root, name) => root.getByRole('button', { name, exact: true })
const graphite = ['04', 'dark', 'compact']
const cobalt = ['09', 'dark', 'compact']
const warehouse =
  'npx @foldlight/cli create my-app --template warehouse --theme graphite --dark --compact'

async function look(root, expected) {
  await root.waitFor()
  assert.deepEqual(await root.evaluate(({ dataset: d }) => [d.theme, d.mode, d.density]), expected)
}

async function command(page, scope, expected) {
  const code = scope.locator('.gl-install code:visible')
  assert.equal(await code.innerText(), expected)
  await page.evaluate(() => {
    window.copied = null
  })
  await button(scope, '复制命令').click()
  await scope.getByText('已复制', { exact: true }).waitFor()
  assert.equal(await page.evaluate(() => window.copied), expected)
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1))
}

try {
  for (const width of [1440, 390, 320]) {
    const context = await browser.newContext({
      viewport: { width, height: 900 },
      reducedMotion: 'reduce',
      offline: base.startsWith('file:'),
    })
    context.setDefaultTimeout(6000)
    context.setDefaultNavigationTimeout(45000)
    const errors = []
    context.on('page', (page) => {
      page.on('pageerror', (e) => errors.push(e.message))
      page.on('console', (m) => {
        if (m.type() === 'error') errors.push(m.text())
      })
    })
    await context.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', {
        value: {
          writeText: async (text) => {
            window.copied = text
          },
        },
      })
    })
    const p = await context.newPage()
    const planner = p.locator('details.ia-panel')
    const detail = p.locator('.gl-detail')
    const draft = () => p.evaluate(() => JSON.parse(localStorage.getItem('foldlight:studio:2')))
    const generate = async () => {
      await planner.locator('summary').click()
      await planner.getByLabel('页面需求').fill('深色紧凑石墨数据中台')
      await button(planner, '生成预览').click()
      await look(planner.locator('.starter'), graphite)
      await command(p, planner, warehouse)
    }
    const checkCanvas = async () => {
      await p.locator('.fs-paper [data-kind="template:warehouse"]').waitFor()
      assert.equal(new URL(p.url()).hash, '#studio/canvas')
      await look(p.locator('.fs-paper'), graphite)
      await p.waitForFunction(() => localStorage.getItem('foldlight:studio:2'))
      const doc = await draft()
      assert.deepEqual(doc.pages.at(-1).look, {
        theme: 'graphite',
        mode: 'dark',
        density: 'compact',
      })
      assert.equal(doc.pages.at(-1).children[0].kind, 'template:warehouse')
      return doc
    }

    await p.goto(base + '#studio?cat=pages')
    await generate()
    await planner.getByRole('link', { name: /查看详情/ }).click()
    await look(preview(p), graphite)
    assert.equal(new URL(p.url()).hash, '#studio/page-warehouse')
    await panel(p, '代码')
    await command(p, detail, warehouse)
    await panel(p, '预览')
    await look(preview(p), graphite)
    assert.equal(await draft(), null)
    await button(detail, '在 Studio 新建页面').click()
    const first = await checkCanvas()
    await p.reload()
    assert.deepEqual(await checkCanvas(), first)

    // The direct planner action appends exactly one styled page and leaves prior pages untouched.
    await p.evaluate(() => {
      location.hash = '#studio?cat=pages'
    })
    await generate()
    assert.deepEqual(await draft(), first)
    await button(planner, '添加到 Studio').click()
    await p.waitForFunction(
      (count) => JSON.parse(localStorage.getItem('foldlight:studio:2')).pages.length === count + 1,
      first.pages.length,
    )
    const second = await checkCanvas()
    assert.deepEqual(second.pages.slice(0, -1), first.pages)

    // A separate tab shares the draft, but template controls start at their defaults.
    const other = await context.newPage()
    await other.goto(base + '#dashboard')
    await look(preview(other), ['11', 'light', 'regular'])
    assert.equal(new URL(other.url()).hash, '#studio/page-dashboard')
    const controls = other.locator('.gl-controls')
    await choose(controls.getByLabel('主题', { exact: true }), '09')
    await controls.getByLabel('紧凑', { exact: true }).check()
    await button(other, '切换深色').click()
    await look(preview(other), cobalt)
    await openExample(other, 'customers')
    await look(preview(other), cobalt)
    await other.goBack()
    await other.locator('.ia-card a[href^="#studio/page-dashboard"]').waitFor()
    await other.goBack()
    await other.locator('[data-entry="dashboard"]').waitFor()
    await look(preview(other), cobalt)
    await panel(other, '代码')
    await command(
      other,
      other.locator('.gl-detail'),
      'npx @foldlight/cli create my-app --template dashboard --theme cobalt --dark --compact',
    )
    await openExample(other, 'Select', true)
    await look(preview(other), ['11', 'dark', 'regular'])
    await other.reload()
    await other.evaluate(() => {
      location.hash = '#studio/page-customers'
    })
    await other.locator('[data-entry="customers"]').waitFor()
    await look(preview(other), ['11', 'light', 'regular'])
    assert.deepEqual(await draft(), second)
    assert.deepEqual(errors, [])
    await context.close()
    console.log('PASS', width, 'planner, commands, template history, session isolation and canvas')
  }
} finally {
  await browser.close()
}
