import { chromium, webkit } from 'playwright'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
const b = await (process.env.ENGINE === 'webkit'
  ? webkit.launch()
  : chromium.launch({ channel: 'chrome' }))
const url = process.env.FOLDLIGHT_URL || pathToFileURL('preview/foldlight-ui.html').href
try {
  const p = await b.newPage({
    viewport: { width: 1360, height: 950 },
    offline: !process.env.FOLDLIGHT_URL,
  })
  const errors = []
  p.on('pageerror', (e) => errors.push(e.message))
  p.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  p.setDefaultTimeout(5500)
  p.setDefaultNavigationTimeout(55000)
  const demo = p.locator('.ml-demo')
  const btn = (name) => demo.getByRole('button', { name, exact: true })
  const screenshot = async (name) => {
    if (process.env.SHOTS) await demo.screenshot({ path: process.env.SHOTS + '/' + name + '.png' })
  }
  await p.goto(url + '#gallery/lab/sphere/live')
  await p.waitForFunction(() => location.hash === '#components/sphere?view=live')
  await p.getByRole('button', { name: '动效应用', pressed: true }).waitFor()
  const plot = demo.locator('.fl-orbit-plot canvas')
  await plot.waitFor()
  await btn('暂停').click()
  await screenshot('graph')
  await plot.press('ArrowRight')
  assert.equal(await demo.locator('.fl-orbit-info h3').innerText(), '芯片模组')
  await demo.locator('.fl-orbit-info button').first().click()
  assert.equal(await demo.locator('.fl-orbit-info h3').innerText(), '青屿智能')
  await btn('2048 个实体').click()
  await demo.getByLabel('搜索实体').fill('N2048')
  await demo.locator('.fl-orbit-info button').first().click()
  assert.match(await demo.locator('.fl-orbit-info').innerText(), /N2048/)
  await screenshot('dense')
  await btn('查看实体详情').press('Enter')
  await p
    .locator('dialog[open] [data-phase=in] canvas:not([hidden])')
    .waitFor({ state: 'attached' })
  await p.locator('dialog[open] [data-phase=in] canvas[hidden]').waitFor({ state: 'attached' })
  await p.keyboard.press('Escape')
  await p.locator('dialog[open] [data-phase=out]').waitFor({ state: 'attached' })
  await p.locator('dialog').waitFor({ state: 'hidden' })
  assert.equal(await btn('查看实体详情').evaluate((el) => el === document.activeElement), true)
  await btn('弹窗开合').click()
  await btn('隐藏卡片').click()
  await btn('显示卡片').click()
  await demo.locator('.ml-board').waitFor()
  await btn('页面切换').click()
  await btn('物流轨迹').click()
  await btn('结算明细').click()
  await demo.getByText('¥ 48,600.00').waitFor()
  await btn('翻折').click()
  await btn('物流轨迹').click()
  await demo.getByText('已到达苏州仓').waitFor()
  await btn('数据传输').click()
  await btn('模拟断线').click()
  await demo.getByText('连接中断').waitFor()
  await demo.getByText('6 实体 · 5 关系').waitFor()
  await btn('请求数据').click()
  await demo.locator('.ml-meter i[data-filled=true]').nth(11).waitFor()
  await screenshot('flow')
  await demo.getByText('接收完成').waitFor()
  await demo.getByText('24 实体 · 23 关系').waitFor()
  assert.match(await demo.locator('output').innerText(), /传输完成/)
  await p.emulateMedia({ reducedMotion: 'reduce' })
  for (const width of [320, 390, 768, 1280]) {
    await p.setViewportSize({ width, height: 840 })
    for (const tab of ['弹窗开合', '页面切换', '数据传输', '关系球']) {
      await btn(tab).click()
      assert(
        await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
        tab + ' fit ' + width,
      )
    }
  }
  await btn('查看实体详情').click()
  assert.equal(await demo.locator('dialog[open] canvas:not([hidden])').count(), 0)
  await btn('完成').click()
  for (const [id, tab, source] of [
    ['P02', '数据传输', 'createFlow'],
    ['P09', '页面切换', 'Transition'],
    ['P10', '页面切换', 'Transition'],
    ['Dialog', '弹窗开合', 'Dialog'],
    ['sphere', '关系球', 'ParticleSphere'],
  ]) {
    const hash = '#components/' + id + '?view=live'
    await p.goto(url + hash)
    await p.locator('.gl-detail[data-entry="' + id + '"] .ml-demo').waitFor()
    assert.equal(new URL(p.url()).hash, hash)
    assert.equal(await btn(tab).getAttribute('aria-pressed'), 'true')
    await demo.getByText('查看接入代码').click()
    assert.ok((await demo.locator('pre').innerText()).includes(source))
    await btn('复制接入代码').waitFor()
  }
  await btn('添加示例关系球 → Studio').click()
  await p.locator('.fs-editor .fl-orbit').waitFor()
  assert.equal(new URL(p.url()).hash, '#studio/canvas')
  await p.getByRole('button', { name: '预览', exact: true }).click()
  await p.locator('.fs-editor .fl-orbit-info button').first().click()
  await p.locator('.fl-orbit-info h3').filter({ hasText: '光学模组' }).waitFor()
  assert.deepEqual(errors, [])
  console.log(
    'PASS graph, 2048 entities, dialogs, focus, rapid navigation, stream recovery, reduced motion, layout, Studio',
  )
} finally {
  await b.close()
}
