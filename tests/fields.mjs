import { chromium, webkit, firefox } from 'playwright'
import { pathToFileURL } from 'node:url'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
import { choose, rail } from './choose.mjs'
const engine = process.env.ENGINE || 'chromium'
const browser = await { chromium, webkit, firefox }[engine].launch(
  engine === 'chromium' ? { channel: 'chrome' } : {},
)
const live = process.env.FOLDLIGHT_URL
const url = (live || pathToFileURL('preview/foldlight-ui.html').href) + '#controls'
const save = process.env.FOLDLIGHT_SHOTS
try {
  for (const width of [1440, 390, 320]) {
    const p = await browser.newPage({
      viewport: { width, height: width === 1440 ? 986 : 850 },
      offline: !live,
      reducedMotion: 'reduce',
    })
    const problems = []
    p.on('pageerror', (e) => problems.push(e.message))
    p.on('console', (m) => {
      if (['warning', 'error'].includes(m.type())) problems.push(m.text())
    })
    p.setDefaultTimeout(5000)
    const response = await p.goto(url, { timeout: 60000 })
    if (live) {
      assert.equal(response.status(), 200)
      const hash = (x) => createHash('sha256').update(x).digest('hex')
      assert.equal(hash(await response.body()), hash(readFileSync('preview/foldlight-ui.html')))
    }
    assert.equal(p.url(), url)
    assert.match(await p.title(), /Foldlight/)
    const scope = p.locator('.starter')
    const checkLayer = async () => {
      const layer = scope.locator('.fl-layer')
      await layer.waitFor()
      const box = await layer.boundingBox()
      assert(
        box.x >= 0 &&
          box.x + box.width <= width + 1 &&
          box.y >= 0 &&
          box.y + box.height <= p.viewportSize().height + 1,
        JSON.stringify(box),
      )
    }
    const open = async (name) => {
      await scope.getByRole('button', { name, exact: true }).click()
      await checkLayer()
    }
    const field = (name) => scope.getByLabel(name, { exact: true }).first()
    await scope.getByText('基础控件', { exact: true }).waitFor()
    assert.equal(await p.locator('vite-error-overlay').count(), 0)
    const theme = p.getByLabel('深色模式')
    if (width !== 1440) {
      await rail(p)
      await theme.check()
      await theme.uncheck()
      await rail(p, false)
    }
    await scope.getByRole('checkbox', { name: '发送副本' }).uncheck()
    await scope.getByLabel('每月').check()
    const type = field('项目类型')
    if (width === 1440) {
      const themes = p.locator('.palette button')
      assert.equal(await themes.count(), 11)
      for (let i = 0; i < 11; i++) {
        await themes.nth(i).click()
        for (const dark of [true, false])
          for (const compact of [false, true]) {
            await theme.setChecked(dark)
            await p.getByLabel('紧凑布局').setChecked(compact)
            await type.click()
            await checkLayer()
            const ok = await scope.locator('.fl-layer').evaluate((el) => {
              const style = getComputedStyle(el)
              const surface = getComputedStyle(el.closest('.fl')).getPropertyValue('--vc-surface')
              const sample = document.createElement('span')
              sample.style.backgroundColor = surface
              el.append(sample)
              const match =
                style.backgroundColor === getComputedStyle(sample).backgroundColor &&
                style.borderWidth === '0px' &&
                [...el.querySelectorAll('[role="option"]')].every((option) => {
                  const css = getComputedStyle(option)
                  return css.borderWidth === '0px' && css.boxShadow === 'none'
                })
              sample.remove()
              return match
            })
            assert(ok)
            await type.press('Escape')
          }
      }
      await themes.first().click()
      await theme.check()
      await p.getByLabel('紧凑布局').uncheck()
      console.log('PASS 44 menu themes, modes and densities')
    }
    await type.click()
    await checkLayer()
    if (save) await p.screenshot({ path: save + '/fields-' + engine + '-' + width + '.png' })
    await type.press('End')
    await type.press('Enter')
    assert.equal(await type.innerText(), '知识库')
    await type.press('ArrowUp')
    await type.press('ArrowUp')
    await type.press('Escape')
    assert.equal(await type.innerText(), '知识库')
    assert(await type.evaluate((n) => n === document.activeElement))
    await type.click()
    await field('项目名称').click()
    assert.equal(await type.getAttribute('aria-expanded'), 'false')
    await field('生效日期').fill('2028-02-01')
    await open('打开日历 · 生效日期')
    await scope.getByRole('button', { name: '2028-02-29' }).click()
    assert.equal(await field('生效日期').inputValue(), '2028-02-29')
    await open('打开时钟 · 发送时间')
    await scope.getByRole('button', { name: '12时', exact: true }).click()
    await scope.getByRole('button', { name: '35分', exact: true }).click()
    await scope.getByText('确定时间').click()
    assert.equal(await field('发送时间').inputValue(), '12:35')
    await open('打开色板 · 标记颜色')
    await scope.getByRole('button', { name: '#7944ac' }).click()
    assert.equal(await field('标记颜色').inputValue(), '#7944ac')
    await field('本地附件').setInputFiles({
      name: 'demo.txt',
      mimeType: 'text/plain',
      buffer: Buffer.from('ok'),
    })
    await scope.getByText('demo.txt', { exact: true }).waitFor()
    await rail(p)
    await choose(p.getByLabel('查看组件用法'), 'Select')
    await field('区域').click()
    await checkLayer()
    await field('区域').press('ArrowDown')
    await field('区域').press('ArrowDown')
    await field('区域').press('Enter')
    assert.equal(await field('区域').innerText(), '亚太')
    await field('关注指标').click()
    await scope.getByRole('option', { name: '现金流' }).click()
    await field('关注指标').press('Escape')
    assert.equal(await field('关注指标').innerText(), '营收、毛利、现金流')
    assert(await field('数据源').isDisabled())
    await rail(p)
    await choose(p.getByLabel('查看组件用法'), 'ActionMenu')
    await open('切换语言')
    await p.keyboard.press('ArrowDown')
    await p.keyboard.press('Enter')
    await scope.getByText('English', { exact: true }).waitFor()
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1))
    assert.deepEqual(problems, [])
    console.log('PASS', engine, width, 'form controls and keyboard')
    await p.close()
  }
} finally {
  await browser.close()
}
