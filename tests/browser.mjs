import { choose, rail } from './choose.mjs'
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
    const url = (live || server.resolvedUrls.local[0]) + '#dashboard'
    await page.goto(url, { timeout: 45000 })
    assert.equal(page.url(), url)
    assert.match(await page.title(), /Foldlight/)
    await page.getByText('销售概览').waitFor()
    await fits()
    await page.getByRole('link', { name: 'Studio', exact: true }).click()
    await page.locator('.fs-editor').waitFor()
    await page.goBack()
    await page.getByText('销售概览').waitFor()
    await click('近 30 天')
    await click('每日明细')
    assert.equal(await page.locator('tbody tr').count(), 30)
    await page.keyboard.press('Escape')
    await page.locator('dialog').waitFor({ state: 'hidden' })
    await rail(page)
    await click('客户管理')
    await page.getByLabel('松野设计').check()
    await click('分派客户 (1)')
    await click('确认分派')
    await click('撤销')
    assert.match(await page.locator('tbody tr').first().innerText(), /苏遥/)
    await fits()
    await rail(page)
    await click('权限管理')
    await page.getByLabel('编辑预算').check()
    await click('检查变更')
    await click('确认保存')
    await page.getByText('已在当前预览保存权限').waitFor()
    await rail(page)
    await click('产品首页')
    await click('查看简报示例')
    await page.keyboard.press('Escape')
    await fits()
    await rail(page)
    await click('静态网页')
    await click('源码')
    assert.match(await page.locator('pre').innerText(), /团队资源库/)
    await page.getByRole('link', { name: '组件工作台' }).click()
    await rail(page)
    await click('钴蓝')
    await page.getByLabel('深色模式').uncheck()
    await page.getByLabel('紧凑布局').check()
    await rail(page, false)
    assert.equal(await page.locator('.starter').getAttribute('data-theme'), '09')
    await page.getByLabel('项目名称').fill('A'.repeat(15))
    await page.getByText('请缩短至 12 个字以内').waitFor()
    await fits()
    await page.getByRole('link', { name: '场景与视觉' }).click()
    await page.locator('.gl-main a[href="#scenes/guide"]').click()
    await choose(page.getByLabel('业务场景'), { label: '市场日报' })
    await page.getByLabel('查找视觉参考').fill('V09')
    await page.getByText('1 条匹配', { exact: true }).waitFor()
    await fits()
    await page.getByRole('link', { name: '页面模板' }).click()
    await page.locator('.gl-work').click()
    await rail(page)
    await page.locator('.planner summary').click()
    const prompt = page.getByLabel('页面需求')
    await prompt.fill('深色浅色官网')
    await click('生成预览')
    await page.getByText(/主题或布局有冲突/).waitFor()
    await prompt.fill('深色紧凑石墨数据中台')
    await click('生成预览')
    await page.getByText('执行质量检查').waitFor()
    assert.match(
      await page.locator('.command code').innerText(),
      /warehouse --theme graphite --dark --compact/,
    )
    await rail(page)
    await prompt.fill('「运营」看板，趋势和排名')
    await click('生成预览')
    await page.locator('.fs-editor').waitFor()
    assert.equal(await page.locator('.fs-paper [data-span]').count(), 2)
    await fits()
    assert.deepEqual(errors, [])
    await page.close()
    console.log('PASS', width, 'templates, components, recovery, catalog')
  }
} finally {
  await browser.close()
  await server?.close()
}
