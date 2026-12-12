import { chromium, webkit, firefox } from 'playwright'
import { pathToFileURL } from 'node:url'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
import { choose } from './choose.mjs'
import { openPreview } from './field-preview.mjs'
const engine = process.env.ENGINE || 'chromium'
const browser = await { chromium, webkit, firefox }[engine].launch(
  engine === 'chromium' ? { channel: 'chrome' } : {},
)
const live = process.env.FOLDLIGHT_URL
const url = (live || pathToFileURL('preview/foldlight-ui.html').href) + '#components'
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
    p.setDefaultTimeout(live ? 12000 : 5000)
    const response = await p.goto(url, { timeout: 60000 })
    if (live) {
      assert.equal(response.status(), 200)
      const hash = (x) => createHash('sha256').update(x).digest('hex')
      assert.equal(hash(await response.body()), hash(readFileSync('preview/foldlight-ui.html')))
    }
    assert.equal(p.url(), url)
    assert.match(await p.title(), /Foldlight/)
    const scope = p.locator('[data-entry] [data-preview-route]')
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
    await openPreview(p, 'Checkbox')
    assert.equal(await p.locator('vite-error-overlay').count(), 0)
    const mode = async (dark) => {
      const expected = dark ? 'dark' : 'light'
      if ((await scope.getAttribute('data-mode')) !== expected)
        await p.getByRole('button', { name: dark ? '切换深色' : '切换浅色' }).click()
      assert.equal(await scope.getAttribute('data-mode'), expected)
    }
    await mode(true)
    await mode(false)
    const monthly = scope.getByRole('checkbox', { name: '接收月报' })
    assert(await monthly.isChecked())
    await monthly.uncheck()
    assert(!(await monthly.isChecked()))
    await openPreview(p, 'RadioGroup')
    await scope.getByLabel('每月').check()
    assert(await scope.getByLabel('每月').isChecked())
    assert(!(await scope.getByLabel('每周').isChecked()))
    await openPreview(p, 'Input')
    const title = field('标题')
    await title.fill('用于测试的标题')
    const invalid = p.getByLabel('错误提示', { exact: true })
    await invalid.check()
    assert.equal(await title.getAttribute('aria-invalid'), 'true')
    assert.equal(await scope.getByRole('alert').innerText(), '请检查填写的内容')
    await invalid.uncheck()
    assert.equal(await scope.getByRole('alert').count(), 0)
    assert.equal(await title.inputValue(), '用于测试的标题')
    await openPreview(p, 'Select')
    const region = scope.getByRole('combobox', { name: '区域' })
    if (width === 1440) {
      const themes = p.getByRole('combobox', { name: '主题' })
      const compactMode = p.getByLabel('紧凑', { exact: true })
      await themes.click()
      const options = p.getByRole('listbox', { name: '主题' }).getByRole('option')
      await options.first().waitFor()
      const ids = await options.evaluateAll((els) => els.map((el) => el.dataset.value))
      assert.equal(ids.length, 11)
      assert.equal(new Set(ids).size, 11)
      await themes.press('Escape')
      for (const id of ids) {
        await choose(themes, id)
        assert.equal(await scope.getAttribute('data-theme'), id)
        for (const dark of [true, false])
          for (const compact of [false, true]) {
            await mode(dark)
            await compactMode.setChecked(compact)
            assert.equal(await scope.getAttribute('data-density'), compact ? 'compact' : 'regular')
            await region.click()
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
            assert(ok, JSON.stringify({ id, dark, compact }))
            await region.press('Escape')
            assert.equal(await region.getAttribute('aria-expanded'), 'false')
          }
      }
      await choose(themes, '11')
      await mode(true)
      await compactMode.uncheck()
      console.log('PASS 44 menu themes, modes and densities')
    }
    await region.click()
    await checkLayer()
    if (save) await p.screenshot({ path: save + '/fields-' + engine + '-' + width + '.png' })
    await region.press('End')
    await region.press('Enter')
    assert.equal(await region.innerText(), '欧洲')
    await region.press('ArrowUp')
    await region.press('ArrowUp')
    const active = await region.getAttribute('aria-activedescendant')
    assert(
      active && active === (await scope.getByRole('option', { name: '亚太' }).getAttribute('id')),
    )
    assert.equal(await scope.getByRole('option', { selected: true }).innerText(), '欧洲')
    await region.press('Escape')
    assert.equal(await region.innerText(), '欧洲')
    assert(await region.evaluate((n) => n === document.activeElement))
    await region.click()
    await p.getByRole('heading', { name: '下拉选择', level: 1 }).click()
    assert.equal(await region.getAttribute('aria-expanded'), 'false')
    await openPreview(p, 'Checks', '#scenes/onboarding')
    const email = field('团队邮箱')
    await email.fill('invalid@')
    assert.equal(await email.getAttribute('aria-invalid'), 'true')
    assert.equal(await scope.getByRole('alert').innerText(), '请输入完整的邮箱地址')
    await email.fill('team@example.com')
    assert.equal(await email.getAttribute('aria-invalid'), null)
    assert.equal(await scope.getByRole('alert').count(), 0)
    await openPreview(p, 'Calendar', '#scenes/calendar')
    await field('发布日期').fill('2027-02-29')
    assert(await field('发布日期').evaluate((el) => el.validity.customError))
    await field('发布日期').fill('2028-02-01')
    assert(await field('发布日期').evaluate((el) => el.validity.valid))
    await open('打开日历 · 发布日期')
    await scope.getByRole('button', { name: '2028-02-29' }).click()
    assert.equal(await field('发布日期').inputValue(), '2028-02-29')
    await open('打开时钟 · 时间')
    await scope.getByRole('button', { name: '12时', exact: true }).click()
    await scope.getByRole('button', { name: '35分', exact: true }).click()
    await scope.getByText('确定时间').click()
    assert.equal(await field('时间').inputValue(), '12:35')
    await openPreview(p, 'Swatch', '#scenes/image')
    await open('打开色板 · 主题色')
    await scope.getByRole('button', { name: '#7944ac' }).click()
    assert.equal(await field('主题色').inputValue(), '#7944ac')
    await openPreview(p, 'evidence', '#studio/page-evidence')
    await scope.getByText('替换文档与字段 JSON').click()
    await field('字段 JSON').setInputFiles({
      name: 'demo.json',
      mimeType: 'application/json',
      buffer: Buffer.from('[]'),
    })
    await scope.getByText('demo.json', { exact: true }).waitFor()
    await openPreview(p, 'Select')
    await region.click()
    await checkLayer()
    await region.press('ArrowDown')
    await region.press('ArrowDown')
    await region.press('Enter')
    assert.equal(await region.innerText(), '亚太')
    await field('关注指标').click()
    await scope.getByRole('option', { name: '现金流' }).click()
    await field('关注指标').press('Escape')
    assert.equal(await field('关注指标').innerText(), '营收、毛利、现金流')
    assert(await field('数据源').isDisabled())
    await openPreview(p, 'ActionMenu')
    await open('切换语言')
    await p.keyboard.press('ArrowDown')
    await p.keyboard.press('Enter')
    await scope.getByText('English', { exact: true }).waitFor()
    assert(
      await scope
        .getByRole('button', { name: '切换语言' })
        .evaluate((el) => document.activeElement === el),
    )
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1))
    assert.deepEqual(problems, [])
    console.log('PASS', engine, width, 'form controls and keyboard')
    await p.close()
  }
} finally {
  await browser.close()
}
