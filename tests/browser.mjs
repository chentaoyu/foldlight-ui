import { choose } from './choose.mjs'
import { catalog, menu, openExample, panel, preview } from './template-navigation.mjs'
import { chromium } from 'playwright'
import { createServer } from 'vite'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'

const live = process.env.FOLDLIGHT_URL
const server = live
  ? null
  : await createServer({ root: resolve('site'), server: { host: '127.0.0.1', port: 0 } })
await server?.listen()
const browser = await chromium.launch({ channel: 'chrome' }).catch(async (error) => {
  await server?.close()
  throw error
})
try {
  const failures = []
  for (const width of [1440, 390, 320]) {
    const page = await browser.newPage({
      viewport: { width, height: 900 },
      reducedMotion: 'reduce',
    })
    page.setDefaultTimeout(4000)
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (m) => {
      if (['error', 'warning'].includes(m.type())) errors.push(m.text())
    })
    const click = (name) => page.getByRole('button', { name, exact: true }).click()
    const fits = async () =>
      assert(
        await page.evaluate(
          () =>
            document.documentElement.scrollWidth <= innerWidth + 1 &&
            !document.querySelector('vite-error-overlay'),
        ),
        width + ' overflow',
      )
    const base = live || server.resolvedUrls.local[0]
    const url = base + '#studio/page-dashboard'
    await page.goto(base + '#dashboard', { timeout: 45000 })
    await page.getByText('销售概览').waitFor()
    assert.equal(page.url(), url)
    assert.match(await page.title(), /Foldlight/)
    await fits()
    await menu(page, '当前画布')
    await page.locator('.fs-editor').waitFor()
    assert.equal(new URL(page.url()).hash, '#studio/canvas')
    await page.goBack()
    await page.getByText('销售概览').waitFor()
    assert.equal(page.url(), url)
    assert.match(await page.title(), /经营看板/)
    await click('近 30 天')
    await click('每日明细')
    assert.equal(await page.locator('tbody tr').count(), 30)
    await page.keyboard.press('Escape')
    await page.locator('dialog').waitFor({ state: 'hidden' })
    await openExample(page, 'customers')
    await page.getByLabel('松野设计').check()
    await click('分派客户 (1)')
    await click('确认分派')
    await click('撤销')
    assert.match(await page.locator('tbody tr').first().innerText(), /苏遥/)
    await fits()
    await openExample(page, 'settings')
    await page.getByLabel('编辑预算').check()
    await click('检查变更')
    await click('确认保存')
    await page.getByText('已在当前预览保存权限').waitFor()
    await openExample(page, 'landing')
    await click('查看简报示例')
    await page.keyboard.press('Escape')
    await fits()
    await openExample(page, 'html')
    await panel(page, '代码')
    assert.match(await page.locator('.gl-detail > pre').innerText(), /团队资源库/)
    await openExample(page, 'Input', true)
    const controls = page.locator('.gl-controls')
    await choose(controls.getByLabel('主题', { exact: true }), '09')
    await click('切换深色')
    assert.equal(await preview(page).getAttribute('data-mode'), 'dark')
    await click('切换浅色')
    await controls.getByLabel('紧凑', { exact: true }).check()
    assert.equal(await preview(page).getAttribute('data-theme'), '09')
    assert.equal(await preview(page).getAttribute('data-mode'), 'light')
    assert.equal(await preview(page).getAttribute('data-density'), 'compact')
    // Collect independent form and planner regressions across all three viewports.
    try {
      const name = preview(page).getByLabel('项目名称', { exact: true })
      assert.equal(await name.count(), 1, '找不到项目名称字段')
      await name.fill('A'.repeat(15))
      await page.getByText('请缩短至 12 个字以内').waitFor()
      await name.fill('A'.repeat(12))
      await page.getByText('请缩短至 12 个字以内').waitFor({ state: 'hidden' })
    } catch (e) {
      errors.push('项目名称校验 · ' + e.message)
    }
    await fits()
    await page.evaluate(() => (location.hash = '#controls/Select'))
    await preview(page).getByLabel('区域', { exact: true }).first().waitFor()
    assert.equal(new URL(page.url()).hash, '#components/Select')
    await menu(page, '场景')
    await page.locator('.ia-card a[href="#scenes/onboarding"]').click()
    const email = page.getByLabel('团队邮箱', { exact: true })
    await email.fill('user@example.org')
    assert.equal(await email.getAttribute('aria-invalid'), null)
    await email.fill('user@')
    await page.getByText('请输入完整的邮箱地址').waitFor()
    assert.equal(await email.getAttribute('aria-invalid'), 'true')
    await email.fill('user@example.org')
    await page.getByText('请输入完整的邮箱地址').waitFor({ state: 'hidden' })
    await menu(page, '场景')
    await page.locator('.ia-card a[href="#scenes/digest"]').click()
    await page.getByRole('heading', { level: 1, name: '市场日报' }).waitFor()
    await page.getByLabel('查找视觉参考').fill('V09')
    await page.getByText('1 条匹配', { exact: true }).waitFor()
    await fits()
    await menu(page, 'Studio')
    await catalog(page)
    const planner = page.locator('details.ia-panel')
    await planner.locator('summary').click()
    const prompt = page.getByLabel('页面需求')
    await prompt.fill('深色浅色官网')
    await click('生成预览')
    await page.getByText(/主题或布局有冲突/).waitFor()
    await prompt.fill('深色紧凑石墨数据中台')
    await click('生成预览')
    await planner.getByRole('button', { name: '执行质量检查', exact: true }).waitFor()
    const planned = planner.locator('.starter')
    assert.equal(await planned.getAttribute('data-theme'), '04')
    assert.equal(await planned.getAttribute('data-mode'), 'dark')
    assert.equal(await planned.getAttribute('data-density'), 'compact')
    try {
      assert.match(
        (await planner.locator('code:visible').allInnerTexts()).join('\n'),
        /warehouse --theme graphite --dark --compact/,
      )
    } catch (e) {
      errors.push('计划器命令 · ' + e.message)
    }
    await prompt.fill('「运营」看板，趋势和排名')
    await click('生成预览')
    await planned.getByText('运营', { exact: true }).waitFor()
    assert.equal(await planned.locator('.fl-page-grid > .fl-tile').count(), 2)
    await planner.getByRole('button', { name: '添加到 Studio' }).click()
    await page.locator('.fs-editor').waitFor()
    assert.equal(new URL(page.url()).hash, '#studio/canvas')
    assert.equal(await page.locator('.fs-paper [data-span]').count(), 2)
    await fits()
    failures.push(...errors.map((e) => width + ' · ' + e))
    await page.close()
    if (!errors.length) console.log('PASS', width, 'templates, components, recovery, catalog')
  }
  assert.deepEqual(failures, [])
} finally {
  await browser.close()
  await server?.close()
}
