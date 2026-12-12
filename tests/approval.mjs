import assert from 'node:assert/strict'
import { chromium, webkit } from 'playwright'

const base = new URL(process.env.FOLDLIGHT_URL || '../preview/foldlight-ui.html', import.meta.url)
base.hash = '#scenes/approval'
const browser = await (process.env.ENGINE === 'webkit'
  ? webkit.launch()
  : chromium.launch({ channel: 'chrome' }))
try {
  const page = await browser.newPage({
    offline: base.protocol === 'file:',
    viewport: { width: 1360, height: 900 },
    reducedMotion: 'no-preference',
  })
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  page.setDefaultTimeout(5500)
  page.setDefaultNavigationTimeout(55000)
  const demo = page.locator('.case-approval')
  const dialog = demo.getByRole('dialog', { name: '确认采购申请' })
  const rows = demo.locator('.approval-list li')
  const first = rows.nth(0),
    second = rows.nth(1)
  const action = (scope, name) => scope.getByRole('button', { name, exact: true })
  const submit = action(dialog, '确认通过')
  const field = dialog.getByRole('textbox', { name: '审批意见' })
  const meter = dialog.getByRole('progressbar', { name: '正在提交' })
  const press = (key) => page.keyboard.press(key)
  const trace = () =>
    demo.locator('.approval-events li').evaluateAll((items) => items.map((el) => el.dataset))
  async function focused(control) {
    await control.and(page.locator(':focus')).waitFor()
    assert(await control.evaluate((el) => el === document.activeElement))
  }
  async function closed(row) {
    await demo.locator('dialog[open]').waitFor({ state: 'detached' })
    await focused(row.getByRole('button'))
  }
  async function fits() {
    const extra = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
    assert(extra <= 1, 'approval overflow ' + extra)
    assert(
      await dialog.evaluate(
        (el) =>
          el.scrollWidth <= el.clientWidth + 1 && el.getBoundingClientRect().width <= innerWidth,
      ),
    )
  }
  async function open(row, motion) {
    await action(row, '复核申请').press('Enter')
    await dialog.waitFor()
    const particles = dialog.locator('[data-fl-transition=particles][data-phase=in] canvas')
    if (motion) {
      await particles.waitFor({ state: 'visible' })
      await dialog.locator('canvas[hidden]').waitFor({ state: 'attached' })
    } else assert.equal(await dialog.locator('canvas:not([hidden])').count(), 0)
    await fits()
  }
  async function started() {
    await meter.waitFor()
    await page.waitForFunction(() => {
      const p = document.querySelector('.case-approval dialog progress')
      return p && p.value > 0 && p.value < p.max
    })
    assert(await submit.isDisabled())
    assert(await action(dialog, '退回补充').isDisabled())
  }
  const exit = () =>
    demo
      .locator('dialog[open] [data-fl-transition=particles][data-phase=out] canvas:not([hidden])')
      .waitFor({ state: 'attached' })

  await page.goto(base.href)
  await demo.getByText('模拟审批 · 采购申请').waitFor()
  assert.equal(await rows.count(), 2)
  await open(first, true)
  await press('Escape')
  await exit()
  await closed(first)
  assert.equal(await first.getByRole('status').innerText(), '等待复核')

  await open(second, true)
  await field.fill('确认数量后采购')
  await dialog.getByRole('checkbox', { name: '模拟本次提交失败' }).check()
  // Deliver two clicks in the same task, before a later render can protect the form.
  await submit.evaluate((el) => {
    el.click()
    el.click()
  })
  await started()
  await dialog.getByRole('alert').filter({ hasText: '模拟网络超时' }).waitFor()
  assert.equal(await field.inputValue(), '确认数量后采购')
  assert.equal(await meter.count(), 0)
  assert.equal(await demo.locator('.approval-list [data-highlight=true]').count(), 0)
  assert.equal(await dialog.getByRole('checkbox').isChecked(), false)
  await focused(action(dialog, '重试'))
  await press('Enter')
  await started()
  await exit()
  await closed(second)
  assert.equal(await second.getByRole('status').innerText(), '已通过，采购单已更新')
  assert.equal(await first.getByRole('status').innerText(), '等待复核')
  assert.equal(await first.getAttribute('data-highlight'), 'false')
  assert.equal(await second.getAttribute('data-highlight'), 'true')
  assert.notEqual(await second.evaluate((el) => getComputedStyle(el).boxShadow), 'none')
  assert.equal(await second.evaluate((el) => getComputedStyle(el).animationName), 'approval-result')
  await demo.locator('summary').click()
  const records = await trace()
  const phases = (target) => records.filter((e) => e.target === target).map((e) => e.phase)
  assert.deepEqual(phases('approval-dialog'), ['start', 'cancel', 'start', 'success'])
  const attempts = records.filter((e) => e.target === 'purchase-0025')
  assert.deepEqual(phases('purchase-0025'), [
    'start',
    'progress',
    'progress',
    'progress',
    'error',
    'retry',
    'progress',
    'progress',
    'progress',
    'success',
  ])
  assert.equal(new Set(attempts.slice(0, 5).map((e) => e.operation)).size, 1)
  assert.equal(new Set(attempts.slice(5).map((e) => e.operation)).size, 1)
  assert.notEqual(attempts[0].operation, attempts[5].operation)
  assert(!(await demo.locator('.approval-events').innerText()).includes('确认数量后采购'))
  const source = await demo.locator('pre').innerText()
  for (const term of [
    '@foldlight/ui/live',
    'createMotionRuntime',
    'subscribe(',
    'emit(',
    'dispose()',
  ])
    assert(source.includes(term), term)
  await action(demo, '复制事件绑定代码').waitFor()

  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 320, height: 780 })
  await page.getByRole('button', { name: '切换深色', exact: true }).click()
  await page.locator('.case-approval[data-mode=dark]').waitFor()
  await open(first, false)
  await submit.press('Enter')
  await started()
  await action(dialog, '取消').press('Enter')
  await closed(first)
  await open(first, false)
  await field.fill('请补充附件')
  await action(dialog, '退回补充').press('Enter')
  await closed(first)
  assert.equal(await first.getByRole('status').innerText(), '已退回，等待补充附件')
  assert.equal(await first.getAttribute('data-highlight'), 'true')
  assert.equal(await first.evaluate((el) => getComputedStyle(el).animationName), 'none')
  assert.equal(await second.getAttribute('data-highlight'), 'false')
  assert.equal(await second.getByRole('status').innerText(), '已通过，采购单已更新')
  const events = (await trace()).filter((e) => e.target === 'purchase-0024')
  assert.deepEqual(
    events.filter((e) => e.phase !== 'progress').map((e) => e.phase),
    ['start', 'cancel', 'start', 'success'],
  )
  assert.notEqual(events[0].operation, events.at(-1).operation)
  await action(first, '重新演示').click()
  await open(first, false)
  await submit.press('Enter')
  await started()
  await press('Escape')
  await closed(first)
  assert.equal(await first.getByRole('status').innerText(), '等待复核')

  // Navigate away during a pending request, then keep the new instance open
  // past the old request's deadline to catch late mutations and exceptions.
  await open(first, false)
  await submit.press('Enter')
  await started()
  await page.evaluate(() => {
    location.hash = '#scenes'
  })
  await demo.waitFor({ state: 'detached' })
  await page.goBack()
  await open(second, false)
  await page.waitForTimeout(1200)
  assert.equal(await dialog.isVisible(), true)
  assert.deepEqual(
    (await trace()).map((e) => e.phase),
    ['start'],
  )
  await press('Escape')
  await closed(second)
  assert.equal(await first.getByRole('status').innerText(), '等待复核')
  assert.deepEqual(errors, [])
  console.log(
    'PASS approval: particle entry and exit, progress, error, retry, row identity, cancellation, focus, keyboard, reduced motion, cleanup',
  )
} finally {
  await browser.close()
}
