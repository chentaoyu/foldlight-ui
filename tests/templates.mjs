import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
import { readFileSync } from 'node:fs'
import { chromium } from 'playwright'

const registry = JSON.parse(readFileSync('starters/templates.json', 'utf8'))
const browser = await chromium.launch({ channel: 'chrome' })
try {
  for (const width of [1440, 390, 320]) {
    const p = await browser.newPage({ viewport: { width, height: 920 }, offline: true })
    p.setDefaultTimeout(3000)
    const issues = []
    p.on('pageerror', (e) => issues.push(e.message))
    p.on('console', (m) => {
      if (['warning', 'error'].includes(m.type())) issues.push(m.text())
    })
    await p.goto(pathToFileURL('preview/foldlight-ui.html').href)
    const scope = p.locator('.starter')
    const click = async (name) => scope.getByRole('button', { name, exact: true }).first().click()
    const field = (name) => scope.getByLabel(name, { exact: true }).first()
    const see = async (text) => {
      assert((await scope.innerText()).includes(text), text + ' missing')
    }
    const fits = async (key) =>
      assert(
        await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
        key + ' overflow ' + width,
      )
    const go = async (key) => p.locator('.layouts button[title="' + key + '"]').click()
    if (width === 390) {
      await p.getByLabel('深色模式').uncheck()
      await p.getByLabel('紧凑布局').check()
    }
    for (const key of Object.keys(registry)) {
      await go(key)
      await fits(key)
      assert.match(await p.locator('.command code').innerText(), new RegExp('--template ' + key + ' '))
      switch (key) {
        case 'dashboard':
        case 'customers':
        case 'settings':
        case 'html':
        case 'landing':
          break // tests/browser.mjs
        case 'analytics':
          await click('小程序')
          await see('小程序 · 首购')
          break
        case 'secrets':
          await click('轮换')
          await click('确认轮换')
          await see('v2')
          assert.equal(await scope.locator('tbody tr').first().locator('td').nth(2).innerText(), 'v2')
          break
        case 'mail':
          await field('邮件批次').selectOption('会员周刊')
          await see('25.8%')
          break
        case 'campaigns':
          await click('新建活动')
          await field('活动名称').fill('春日清单')
          await see('名称已存在')
          await field('活动名称').fill('新一期')
          await click('保存草稿')
          await see('新一期')
          break
        case 'agents':
          await field('查找智能体').fill('没有')
          await click('清空搜索')
          await field('运行中').uncheck()
          await see('1 个运行中')
          break
        case 'pipeline':
          await field('工作流').selectOption('新闻归档')
          await see('来源不明')
          await scope.getByRole('tab').first().focus()
          await p.keyboard.press('ArrowRight')
          await see('超时')
          break
        case 'performance':
          await scope.getByRole('slider').press('Home')
          await see('季度目标已达成')
          break
        case 'finance':
          await click('项目户')
          await see('46,500')
          break
        case 'spending':
          await field('账期').selectOption('10 月')
          await see('37.5%')
          break
        case 'team-spend':
          await click('调整预算')
          await field('新预算（元）').fill('3000')
          await click('保存预算')
          await see('3,000')
          break
        case 'subscriptions':
          await click('停止续费')
          await click('确认')
          await see('¥470')
          break
        case 'security':
          await click('完成复核')
          await click('完成复核')
          await see('已全部复核')
          break
        case 'video':
          await click('西区走廊')
          await click('确认检查')
          await see('已检查')
          assert(await scope.getByRole('button', { name: '确认检查' }).isDisabled())
          break
        case 'evaluation':
          await field('被测对象').selectOption('摘要助手')
          await see('全部达标')
          break
        case 'auth':
          await click('创建账号')
          await field('邮箱').fill('demo@example.org')
          await field('密码').fill('example123')
          await click('显示')
          assert.equal(await field('密码').getAttribute('type'), 'text')
          await click('注册账号')
          await see('演示完成')
          await click('忘记密码')
          await see('发送重置链接')
          break
        case 'approvals':
          await click('查看申请')
          assert(await scope.getByRole('button', { name: '退回' }).isDisabled())
          await field('意见（退回必填）').fill('缺单据')
          await click('退回')
          await see('已退回')
          break
        case 'transactions':
          await click('下页')
          await see('2 / 2')
          await field('查找交易').fill('咨询')
          await see('1 / 1')
          break
        case 'cards':
          await click('冻结卡片')
          await click('确认变更')
          await see('已冻结')
          break
        case 'invoices':
          await click('标记收款')
          await see('撤销收款')
          break
        case 'workflow':
          await click('添加步骤')
          await click('执行下一步')
          await see('25%')
          break
        case 'integrations':
          await field('仅看已连接').check()
          await click('断开连接')
          await click('断开连接')
          await see('还没有连接应用')
          break
        case 'content':
          await field('输入标签').fill('公告')
          await click('添加')
          await click('预览正文')
          await click('保存修改')
          await see('公告')
          break
        case 'segments':
          await scope.getByRole('slider').press('End')
          await see('尝试降低')
          break
        case 'audit':
          await click('排列方式')
          await p.keyboard.press('Escape')
          await click('排列方式')
          await click('时间升序')
          assert.match(await scope.locator('li').first().innerText(), /15:21/)
          break
        case 'help':
          await field('搜索问题').fill('更新')
          await scope.locator('summary').click()
          await see('回归关键页面')
          break
        case 'review':
          await field('本期数值').fill('4700')
          await click('确认字段')
          await see('4700')
          break
        case 'comparison':
          await click('耗时')
          await see('越低越好')
          break
        case 'runs':
          await scope.getByRole('button', { name: '查看日志' }).nth(1).click()
          await click('重试任务')
          await see('第 2 次')
          await p.keyboard.press('Escape')
          break
        case 'datasets':
          await scope.locator('textarea').fill('item')
          await see('格式有误')
          await scope.locator('textarea').fill('a,b')
          await click('导入样本')
          await see('本次导入 1 条')
          break
        case 'goals':
          await click('记录存入')
          await see('27000')
          break
        case 'forecast':
          await scope.getByRole('slider').first().press('Home')
          await see('48 万元')
          break
        case 'policies':
          await field('访客可阅读').check()
          assert.match(await scope.locator('dd').first().innerText(), /允许/)
          break
        case 'notifications':
          await click('通知说明')
          await see('实际投递')
          await p.keyboard.press('Escape')
          await click('保存偏好')
          await see('汇总 2 类')
          break
        case 'reports':
          await click('季报')
          assert.equal(await scope.locator('a').getAttribute('download'), '季报.csv')
          break
        case 'board':
          await field('移至').selectOption('2')
          await see('50%')
          break
        default:
          throw new Error('Missing interaction: ' + key)
      }
      await fits(key)
    }
    await p.getByLabel('搜索模板').fill('review')
    assert.equal(await p.locator('.layouts button').count(), 1)
    await p.getByRole('button', { name: '组件', exact: true }).click()
    if (width === 1440) {
      const names = await p.locator('.part-picker option').allTextContents()
      assert.equal(names.length, 53)
      for (const name of names.slice(1)) {
        await p.getByLabel('查看组件用法').selectOption(name)
        await scope.locator('h2').first().waitFor()
        assert.equal(await scope.locator('h2').first().innerText(), name)
        await p.getByRole('button', { name: '源码', exact: true }).click()
        assert((await p.locator('pre').innerText()).includes('<' + name))
      }
    }
    await p.getByLabel('查看组件用法').selectOption('Heatmap')
    await p.locator('.examples').getByRole('button', { name: '电商分析' }).click()
    await see('留存率')
    assert.deepEqual(issues, [])
    console.log('PASS', width, Object.keys(registry).length, 'offline templates and actions')
    await p.close()
  }
} finally {
  await browser.close()
}
