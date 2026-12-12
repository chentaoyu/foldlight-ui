import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
import { unzipSync } from 'fflate'
import { readFileSync, writeFileSync, mkdtempSync, mkdirSync, rmSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { tmpdir } from 'node:os'
import { execFileSync } from 'node:child_process'
import { defaults, starterPage } from '../dist/studio.js'
const base = process.env.FOLDLIGHT_URL || pathToFileURL('preview/foldlight-ui.html').href
const b = await chromium.launch({ channel: 'chrome' })
const dir = mkdtempSync(join(tmpdir(), 'foldlight-unified-'))
try {
  const p = await b.newPage({ viewport: { width: 1440, height: 910 }, reducedMotion: 'reduce' })
  const errors = []
  p.on('pageerror', (e) => errors.push(e.message))
  p.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text().slice(0, 180))
  })
  p.setDefaultTimeout(5500)
  const btn = (name) => p.getByRole('button', { name, exact: true })
  const shot = async (name) => {
    if (process.env.SHOTS) await p.screenshot({ path: join(process.env.SHOTS, name + '.png') })
  }
  const go = async (hash, sel, canonical = hash) => {
    await p.evaluate((h) => (location.hash = h), hash)
    await p.locator(sel).first().waitFor()
    assert.equal(new URL(p.url()).hash, canonical)
  }
  const apply = async (action) => {
    await btn(action).click()
    await p.locator('.fs-editor').waitFor()
    assert.equal(new URL(p.url()).hash, '#studio/canvas')
  }
  const download = async (label) => {
    await btn('导出项目').click()
    const wait = p.waitForEvent('download')
    await btn(label).click()
    return readFileSync(await (await wait).path())
  }
  const old = {
    ...starterPage,
    blocks: Object.values(defaults),
    gap: 14,
    radius: 12,
    accent: '#7447EE',
  }
  await p.goto(base + '#gallery', { timeout: 45000 })
  await p.waitForFunction(() => location.hash === '#components')
  assert.equal(await p.locator('nav [href="#builder"]').count(), 0)
  await p.evaluate((o) => localStorage.setItem('foldlight:page:1:studio', JSON.stringify(o)), old)
  await go('#builder', '.fs-editor', '#studio/canvas')
  await btn('迁移为新页面').click()
  assert.equal(new URL(p.url()).hash, '#studio/canvas')
  assert.equal(await p.locator('[data-span]').count(), 8)
  assert.deepEqual(JSON.parse(await download('看板 JSON v1')), old)
  assert.match(String(await download('看板 TSX')), /PageCanvas/)
  assert.match(String(await download('品牌 CSS')), /#7447EE/)
  assert.deepEqual(
    await p.evaluate(() => JSON.parse(localStorage.getItem('foldlight:page:1:studio'))),
    old,
  )
  await shot('legacy')
  await p.locator('[data-kind="block:stat"]').click()
  await btn('复制').click()
  assert.equal(JSON.parse(await download('看板 JSON v1')).blocks.length, 9)
  await btn('撤销').click()
  await btn('撤销').click()
  await p.locator('[data-layer="feed"]').waitFor()
  await p.locator('.fs-sources a[href="#components"]').click()
  await p.waitForFunction(() => location.hash === '#components')
  await go('#gallery/components/Button', '.gl-send-row', '#components/Button')
  await apply('应用主题到当前页')
  assert.equal(JSON.parse(await download('画布 JSON')).pages[0].look.theme, 'aurora')
  await btn('撤销').click()
  await go('#components/Button', '.gl-send-row')
  await apply('添加到 Studio')
  await p.locator('[data-selected][data-kind="Button"]').waitFor()
  await go('#gallery/lab/sphere', '.gl-send-row', '#components/sphere')
  await apply('应用到选中图层')
  await p.locator('[data-kind="Button"][data-effect="sphere"]').waitFor()
  await btn('撤销').click()
  assert.equal(await p.locator('[data-effect]').count(), 0)
  await go('#components/sphere', '.gl-send-row')
  await apply('设为页面背景')
  await p.locator('.fs-backdrop').waitFor()
  await go('#gallery/templates/dashboard', '.gl-send-row', '#studio/page-dashboard')
  await apply('在 Studio 新建页面')
  await p.locator('[data-kind="template:dashboard"] .starter').waitFor()
  await go('#scenes/harbor', '.project-bar', '#studio/project-harbor')
  await apply('添加到 Studio')
  await p.locator('[data-kind="project:harbor"] .fs-project').waitFor()
  await btn('模板').click()
  await p.locator('[data-kind-key="template:html"]').click()
  await p.locator('[data-kind="template:html"] img').waitFor()
  await btn('区块').click()
  await p.locator('[data-kind-key="recipe:Actions"]').click()
  await p.locator('[data-kind="recipe:Actions"] .fs-example').waitFor()
  const body = JSON.parse(await download('画布 JSON'))
  assert.equal(body.pages.length, 4)
  const zip = unzipSync(await download('React 工程 ZIP'))
  for (const file of [
    'starters/dashboard.tsx',
    'projects/harbor.tsx',
    'projects/frame.tsx',
    'projects/project.css',
    'recipes/Actions.tsx',
    'starters/static.html',
  ])
    assert(zip[file], file)
  assert(!zip['projects/ledger.tsx'])
  for (const [name, data] of Object.entries(zip)) {
    assert(!name.startsWith('/') && !name.includes('..'))
    const file = join(dir, name)
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, data)
  }
  execFileSync(
    'npm',
    ['install', '--ignore-scripts', '--prefer-offline', '--no-audit', '--no-fund'],
    { cwd: dir, timeout: 120000 },
  )
  execFileSync('npm', ['run', 'build'], { cwd: dir, timeout: 65000, stdio: 'inherit' })
  await p.reload()
  await p.locator('.fs-editor').waitFor()
  assert.equal(await p.locator('.fs-pages .fs-layer').count(), 4)
  assert.equal(await p.locator('[data-selected]').getAttribute('data-kind'), 'recipe:Actions')
  await p.locator('.fs-pages .fs-layer').first().click()
  await p.locator('.fs-backdrop').waitFor()
  await shot('desktop')
  await p.setViewportSize({ width: 390, height: 844 })
  await p.evaluate(
    () =>
      new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))),
  )
  await p.mouse.move(1, 1)
  await shot('mobile')
  assert(
    await p.evaluate(
      () =>
        document.querySelector('.fs-backdrop > div').offsetWidth <=
        document.querySelector('.fs-paper').offsetWidth,
    ),
  )
  await btn('图层与组件').click()
  await btn('模板').click()
  await shot('templates')
  assert.deepEqual(errors, [])
  console.log(
    'PASS migration, export, gallery handoff, effect, background, project and template ZIP build, reload',
  )
} finally {
  await b.close()
  rmSync(dir, { recursive: true, force: true })
}
