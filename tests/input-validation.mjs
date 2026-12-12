import assert from 'node:assert/strict'
import { check, fits } from './ia-browser.mjs'
import { panel, preview } from './template-navigation.mjs'

const message = '请缩短至 12 个字以内'

async function validate(page) {
  const sample = preview(page)
  const title = sample.getByRole('textbox', { name: '标题' })
  const name = sample.getByRole('textbox', { name: '项目名称' })
  const type = sample.getByRole('combobox', { name: '项目类型' })
  const alert = sample.getByText(message, { exact: true })
  const invalid = page.getByRole('switch', { name: '错误提示' })
  const disabled = page.getByRole('switch', { name: '禁用' })

  const limit = '折光'.repeat(6)
  await title.fill('季度报告')
  await name.fill(limit)
  assert.equal(await alert.count(), 0)
  await name.press('End')
  await name.press('A')
  await alert.waitFor()
  assert.equal(await name.getAttribute('aria-invalid'), 'true')
  assert.equal(await alert.getAttribute('role'), 'alert')
  const errorId = await alert.getAttribute('id')
  assert(errorId)
  assert.equal(await name.getAttribute('aria-describedby'), errorId)
  assert(await name.evaluate((el) => el === document.activeElement))
  await fits(page)
  assert(await sample.evaluate((el) => el.scrollWidth <= el.clientWidth + 1))

  await name.press('Tab')
  assert(await type.evaluate((el) => el === document.activeElement))
  await type.press('Enter')
  const list = sample.getByRole('listbox', { name: '项目类型' })
  await list.waitFor()
  assert.deepEqual(await list.getByRole('option').allTextContents(), [
    '工作台',
    '品牌首页',
    '数据中台',
    '知识库',
    '移动应用 · 暂未开放',
  ])
  assert(await list.getByRole('option', { name: /移动应用/ }).isDisabled())
  await type.press('End')
  await type.press('Enter')
  assert.equal(await type.innerText(), '知识库')

  // The parameter switches affect the title independently of the live name validation.
  await invalid.check()
  await disabled.check()
  assert(await title.isDisabled())
  assert.equal(await title.getAttribute('aria-invalid'), 'true')
  assert.equal(await title.inputValue(), '季度报告')
  assert.equal(await sample.getByRole('alert').count(), 2)
  await name.fill(limit)
  await alert.waitFor({ state: 'detached' })
  assert.equal(await name.getAttribute('aria-invalid'), null)
  assert.equal(await name.getAttribute('aria-describedby'), null)
  assert.equal(await sample.getByRole('alert').innerText(), '请检查填写的内容')
  assert.equal(await type.innerText(), '知识库')
  await page.getByRole('button', { name: '切换深色' }).click()
  await name.fill('A'.repeat(15))
  await alert.waitFor()
  await page.addScriptTag({ path: 'node_modules/axe-core/axe.min.js' })
  const violations = await sample.evaluate(async (el) => {
    const result = await window.axe.run(el, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
    })
    return result.violations.map((v) => [v.id, v.nodes[0].failureSummary])
  })
  assert.deepEqual(violations, [])
  await name.clear()
  assert.equal(await alert.count(), 0)

  const code = page.locator('[data-entry="Input"] pre code')
  await panel(page, '代码')
  const configured = await code.innerText()
  assert.match(configured, /<Input disabled error="请检查填写的内容" label="标题"/)
  assert.match(configured, /label="项目名称"/)
  assert.match(configured, /name\.length > 12/)
  assert(configured.includes(message))
  assert.match(configured, /<Select label="项目类型">/)
  assert.doesNotMatch(configured, /titleProps|季度报告/)
  await panel(page, '预览')
  await page.getByRole('button', { name: '重置示例' }).click()
  assert(await title.isEnabled())
  assert.equal(await sample.getByRole('alert').count(), 0)
  await panel(page, '代码')
  assert.equal(await code.innerText(), configured.replace(' disabled error="请检查填写的内容"', ''))
}

for (const width of [1440, 390, 320])
  check('Input · validation, keyboard, parameters and source', validate, width, '#components/Input')
