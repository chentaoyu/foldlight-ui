import { choose } from './choose.mjs'
import { cards, catalog, openExample, panel, preview } from './template-navigation.mjs'
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
import { readFileSync, writeFileSync } from 'node:fs'
import { chromium } from 'playwright'

const registry = JSON.parse(readFileSync('starters/templates.json', 'utf8'))
const selected = process.env.FOLDLIGHT_ONLY?.split(',')
if (selected)
  for (const key of selected) assert(Object.hasOwn(registry, key), 'Unknown template ' + key)
const live = process.env.FOLDLIGHT_URL
const browser = await chromium.launch({ channel: 'chrome' })
try {
  for (const width of [1440, 390, 320]) {
    const p = await browser.newPage({ viewport: { width, height: 920 }, offline: !live })
    p.setDefaultTimeout(live ? 12000 : 4500)
    const issues = []
    p.on('pageerror', (e) => issues.push(e.message))
    p.on('console', (m) => {
      if (['warning', 'error'].includes(m.type())) issues.push(m.text())
    })
    const response = await p.goto(
      (live || pathToFileURL('preview/foldlight-ui.html').href) + '#preview/builder',
      {
        timeout: 45000,
      },
    )
    if (live) assert.equal(response.status(), 200)
    await preview(p).locator('.fl-builder').waitFor()
    assert.equal(new URL(p.url()).hash, '#studio/page-builder')
    await catalog(p)
    assert.deepEqual(
      await cards(p).evaluateAll((links) => links.map((a) => a.hash.split('?')[0]).sort()),
      Object.keys(registry)
        .map((key) => '#studio/page-' + key)
        .sort(),
    )
    assert.equal(
      await p.locator('.version').textContent(),
      'v' + JSON.parse(readFileSync('package.json', 'utf8')).version,
    )
    const scope = preview(p)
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
    async function auditFields(name) {
      const raw = await p.evaluate(() =>
        [...document.querySelectorAll('input,select,textarea,button,summary,progress')]
          .filter((el) => {
            const css = getComputedStyle(el)
            if (!el.getClientRects().length || css.visibility === 'hidden' || css.opacity === '0')
              return false
            if (el.matches('select,input:is([type=file],[type=date],[type=time],[type=color])'))
              return true
            if (el.matches('summary')) return css.listStyleType !== 'none'
            if (el.matches('button'))
              return css.appearance !== 'none' && css.borderStyle === 'outset'
            if (el.matches('textarea'))
              return !el.closest('.fl-field,.planner') && !el.classList.contains('fl-control')
            return !['none', 'textfield'].includes(css.appearance)
          })
          .map((el) => el.outerHTML.slice(0, 90)),
      )
      assert.deepEqual(raw, [], name + ' exposes native controls ' + raw.join(', '))
    }
    for (const key of Object.keys(registry)) {
      if (selected && !selected.includes(key)) continue
      await openExample(p, key)
      if (width === 390) {
        await p.locator('.gl-controls').getByLabel('紧凑', { exact: true }).check()
        assert.equal(await scope.getAttribute('data-mode'), 'light')
        assert.equal(await scope.getAttribute('data-density'), 'compact')
      }
      await auditFields(key)
      await fits(key)
      await panel(p, '代码')
      assert.match(
        await p.locator('.gl-detail > .gl-install code').innerText(),
        new RegExp(
          '--template ' + key + ' --theme aurora' + (width === 390 ? ' --compact' : '') + '$',
        ),
      )
      await panel(p, '预览')
      switch (key) {
        case 'builder': {
          const zone = scope.locator('.fl-page')
          await click('添加进度')
          await field('区块内容').fill('200')
          assert(await scope.getByRole('button', { name: '下载 TSX' }).isDisabled())
          await field('区块内容').fill('64')
          await field('区块标题').fill('业务完成率')
          await choose(field('占用列数'), '3')
          await click('前移')
          assert.equal(await field('选中区块').locator('..').locator('select').inputValue(), '4')
          await click('复制')
          await click('删除')
          await click('撤销编辑')
          assert.equal(await zone.locator('.fl-tile').count(), 7)
          await click('重做编辑')
          if (width === 1440) {
            await scope
              .getByRole('button', { name: '添加文字' })
              .dragTo(zone.locator('.fl-tile').first())
            assert.equal(await field('选中区块').locator('..').locator('select').inputValue(), '0')
            assert.equal(await field('区块标题').inputValue(), '工作摘要')
            await zone.locator('.fl-tile').first().dragTo(zone.locator('.fl-tile').nth(2))
            assert.equal(await field('选中区块').locator('..').locator('select').inputValue(), '2')
          }
          await click('页面主题')
          await field('页面标题').fill('月度看板')
          await choose(field('基础主题'), 'graphite')
          await field('品牌色').fill('#8545a1')
          await field('深色画布').check()
          await click('预览成品')
          await see('月度看板')
          await panel(p, '代码')
          await panel(p, '预览')
          await see('月度看板')
          await click('返回编辑')
          const save = async (button) => {
            const done = p.waitForEvent('download')
            await click(button)
            const download = await done
            return readFileSync(await download.path(), 'utf8')
          }
          const json = await save('导出 JSON')
          const page = JSON.parse(json)
          assert.equal(page.accent, '#8545a1')
          assert.equal(page.mode, 'dark')
          assert.equal(page.blocks.find((b) => b.title === '业务完成率').span, 3)
          assert.match(await save('主题 CSS'), /--vc-accent: #8545a1/)
          const tsx = await save('下载 TSX')
          assert.match(tsx, /月度看板/)
          if (process.env.FOLDLIGHT_EXPORT && width === 1440) {
            writeFileSync(process.env.FOLDLIGHT_EXPORT + '/page.json', json)
            writeFileSync(process.env.FOLDLIGHT_EXPORT + '/App.tsx', tsx)
          }
          await click('保存草稿')
          await see('已保存到本机浏览器')
          await field('页面标题').fill('临时改动')
          await click('恢复草稿')
          await see('月度看板')
          await click('清除草稿')
          await click('手机画布')
          assert((await zone.boundingBox()).width <= 376)
          await click('自适应画布')
          await click('页面主题')
          await field('页面标题').fill('改动')
          const file = scope.locator('input[type=file]')
          await file.setInputFiles({
            name: 'bad.json',
            mimeType: 'application/json',
            buffer: Buffer.from('{}'),
          })
          await scope.getByText(/导入失败/).waitFor()
          await see('改动')
          await file.setInputFiles({
            name: 'page.json',
            mimeType: 'application/json',
            buffer: Buffer.from(json),
          })
          await scope.getByText('已导入配置').waitFor()
          await see('月度看板')
          break
        }
        case 'research': {
          await see('38.46%')
          await see('20.46 个百分点')
          await see('-3.17%')
          await click('3 个月')
          await choose(field('自选标的'), 'FL-04')
          await see('基础材料 vs. 模拟基准')
          await see('4.17%')
          const range = field('累计涨跌幅时间点')
          await range.press('Home')
          assert.match(await range.getAttribute('aria-valuetext'), /10 月 基础材料0.00%/)
          await click('港口物流')
          await see('港口物流 vs. 模拟基准')
          await scope.locator('summary').click()
          assert.equal(await scope.locator('details tbody tr').count(), 3)
          break
        }
        case 'evidence': {
          await scope.locator('iframe').waitFor()
          const uri = await scope.locator('iframe').getAttribute('src')
          assert.match(uri, /#page=1/)
          const sample = await p.evaluate(
            async (url) => Array.from(new Uint8Array(await (await fetch(url)).arrayBuffer())),
            uri,
          )
          await field('核对值 · 营业收入').fill('4200')
          await click('确认并继续')
          await click('确认并继续')
          await see('第 2 页 · Net income')
          assert.match(await scope.locator('iframe').getAttribute('src'), /#page=2/)
          if (width === 1440 && process.env.FOLDLIGHT_EXPORT) {
            await p.waitForTimeout(650)
            await scope
              .locator('iframe')
              .screenshot({ path: process.env.FOLDLIGHT_EXPORT + '/second.png' })
          }
          await choose(field('原文定位'), '1')
          assert.equal(await field('核对值 · 营业收入').inputValue(), '4200')
          await click('撤回确认')
          await see('已确认 1 / 4')
          const d = p.waitForEvent('download')
          await click('导出字段')
          const data = readFileSync(await (await d).path(), 'utf8')
          assert.equal(JSON.parse(data)[0].value, '4200')
          await scope.locator('summary').click()
          await field('原始 PDF').setInputFiles({
            name: 'doc.pdf',
            mimeType: 'application/pdf',
            buffer: Buffer.from(sample),
          })
          await field('字段 JSON').setInputFiles({
            name: 'fields.json',
            mimeType: 'application/json',
            buffer: Buffer.from('[{}]'),
          })
          await click('载入文档与字段')
          await scope.getByText(/缺少有效/).waitFor()
          await field('字段 JSON').setInputFiles({
            name: 'fields.json',
            mimeType: 'application/json',
            buffer: Buffer.from(data),
          })
          await click('载入文档与字段')
          await scope.locator('iframe[title="doc.pdf"]').waitFor()
          await see('已确认 1 / 4')
          await click('确认并继续')
          await click('确认并继续')
          await click('确认并继续')
          await see('已全部确认')
          break
        }
        case 'portfolio': {
          await see('-10.50%')
          await click('加倍冲击')
          await see('-21.00%')
          await field('成长权重').fill('100')
          await see('合计须为 100%')
          await click('重置组合')
          await see('-10.50%')
          break
        }
        case 'copilot': {
          await field('询问制度').fill('年假')
          await click('发送')
          await click('设备管理')
          await click('查看出处 · 年假制度')
          await see('原文 · 2 / 3')
          await field('询问制度').fill('火星')
          await click('发送')
          await see('没有找到对应条款')
          break
        }
        case 'warehouse': {
          for (const name of ['全部数据', '用户画像'])
            await scope.getByRole('treeitem', { name, exact: true }).click()
          await click('执行质量检查')
          await see('请核查所在城市')
          await field('搜索字段').fill('所在城市')
          await see('共 1 条记录')
          break
        }
        case 'tenant': {
          await field('空间名称').fill('示例')
          await choose(field('订阅方案'), '企业')
          await field('企业抬头').fill('示例公司')
          await field('席位数量').fill('101')
          await click('设置角色')
          await see('请填写 1 到 100 的整数')
          await field('席位数量').fill('12')
          await click('设置角色')
          await field('访客 · 发布').check()
          await click('确认开通')
          await see('访客 · 查看、发布')
          break
        }
        case 'publisher': {
          await field('正文').fill('第一篇')
          await field('正文').selectText()
          await click('加粗')
          await click('模拟发布')
          await see('已保存第 1 版')
          await field('文章标题').fill('第二篇')
          await click('恢复版本 1')
          assert.equal(await field('文章标题').inputValue(), '编辑部周报')
          break
        }
        case 'agency': {
          await click('数据可视化')
          assert(!(await scope.innerText()).includes('林间书房'))
          await click('项目咨询')
          await choose(field('服务类型'), '产品设计')
          await field('项目描述').fill('规划')
          await click('生成咨询草稿')
          await see('本地咨询草稿')
          break
        }
        case 'workspace': {
          const sep = scope.getByRole('separator')
          if (width === 1440) {
            await sep.press('ArrowRight')
            assert.equal(await sep.getAttribute('aria-valuenow'), '63')
            const rect = await sep.boundingBox()
            await p.mouse.move(rect.x + 10, rect.y + 24)
            await p.mouse.down()
            await p.mouse.move(rect.x - 50, rect.y + 24)
            await p.mouse.up()
            assert(Number(await sep.getAttribute('aria-valuenow')) < 63)
          } else assert.equal(await sep.count(), 0)
          await click('加入收藏')
          await see('2 篇收藏')
          await click('研报批注')
          await field('我的批注').fill('关注成本')
          await click('收藏夹')
          await click('关闭收藏夹')
          assert.equal(await field('我的批注').inputValue(), '关注成本')
          await click('切换侧栏')
          assert(await scope.locator('nav').isHidden())
          await click('切换侧栏')
          break
        }
        case 'documents': {
          const f = scope.locator('input[type=file]')
          await scope.locator('iframe').waitFor()
          const url = await scope.locator('iframe').getAttribute('src')
          assert.match(url, /^blob:/)
          const sample = await p.evaluate(
            async (url) => Array.from(new Uint8Array(await (await fetch(url)).arrayBuffer())),
            url,
          )
          for (const [name, expected] of [
            ['bad.txt', '格式不支持'],
            ['broken.pdf', '找不到 PDF 文件头'],
          ]) {
            await f.setInputFiles({ name, mimeType: 'text/plain', buffer: Buffer.from('x') })
            await scope.getByText(expected, { exact: false }).waitFor()
          }
          await f.setInputFiles({
            name: 'new.pdf',
            mimeType: 'application/pdf',
            buffer: Buffer.from(sample),
          })
          await scope.locator('iframe[title="new.pdf"]').waitFor()
          assert.equal(await scope.locator('[role=alert]').count(), 0)
          await click('关闭文档')
          await see('请选择 PDF 文件')
          await click('打开示例')
          await scope.getByText('weekly.pdf', { exact: true }).waitFor()
          break
        }
        case 'filters':
          await field('条件值 1').fill('采购')
          await see('匹配 2 项')
          await click('添加条件')
          await choose(field('字段 2'), 'amount')
          await field('条件值 2').fill('5000')
          await see('匹配 1 项')
          await choose(field('匹配方式'), 'any')
          await see('匹配 2 项')
          await field('开始日期').fill('2026-06-01')
          await see('匹配 1 项')
          await field('结束日期').fill('2026-05-02')
          await see('结束日期不能早于开始日期')
          await click('重置筛选')
          await see('匹配 4 项')
          break
        case 'icons':
          await see('找到 256 个图标')
          assert.equal(await scope.locator('button[title]').count(), 32)
          await click('下一页图标')
          await see('第 2 / 8 页')
          await field('查找图标').fill('放大')
          await click('放大')
          await see('放大 · maximize')
          await field('查找图标').fill('house')
          await click('首页')
          await see('首页 · house')
          await scope.locator('summary').click()
          await see('glyph={house}')
          // Keep the system clipboard untouched.
          await p.evaluate(() =>
            Object.defineProperty(navigator, 'clipboard', {
              configurable: true,
              value: {
                writeText: async (value) => {
                  window.lastCopy = value
                },
              },
            }),
          )
          await click('复制 SVG')
          assert(
            await p.evaluate(
              () =>
                new DOMParser().parseFromString(window.lastCopy, 'image/svg+xml').documentElement
                  .localName === 'svg',
            ),
          )
          await click('复制 JSX')
          assert.match(await p.evaluate(() => window.lastCopy), /glyph=\{house\}/)
          await p.evaluate(() => delete navigator.clipboard)
          break
        case 'assistant':
          await field('消息').fill('本周有多少篇？')
          await click('发送')
          for (let i = 0; i < 3; i++) await click('完成当前步骤')
          await see('82.8%')
          await scope.locator('summary').first().click()
          await see('search_reports')
          await click('清空会话')
          await see('0 / 3')
          break
        case 'ledger': {
          const view = scope.locator('.fl-data-grid')
          const count = await view.locator('tbody tr').count()
          assert(count < 30 && count > 5)
          const first = view.locator('tbody tr[aria-rowindex] td').first()
          const left = (await first.boundingBox()).x
          await view.evaluate((el) => {
            el.scrollTop = el.scrollHeight
            el.scrollLeft = el.scrollWidth
          })
          await view.getByText('F10000', { exact: true }).waitFor()
          assert(Math.abs((await first.boundingBox()).x - left) < 2)
          await click('编号')
          await click('编号')
          assert.equal(await first.innerText(), 'F10000')
          await field('查找客户或编号').fill('F00001')
          await see('匹配 1 行')
          const btn = scope.getByRole('button', { name: '编辑 已收款 · F00001' })
          await view.evaluate((el) => (el.scrollLeft = 492))
          await btn.click()
          const edit = field('已收款 · F00001')
          await edit.fill('30000')
          await edit.press('Enter')
          await see('不超过合同额')
          await edit.fill('12456')
          await edit.press('Enter')
          await see('12,456')
          await see('7,544')
          await click('撤销上次修改')
          await see('10,000')
          await btn.click()
          await edit.fill('1')
          await edit.press('Escape')
          assert.match(await btn.innerText(), /10,000/)
          break
        }
        case 'markets':
          await click('10 日')
          await field('模拟行情 时间点').press('Home')
          await see('12/21')
          await field('成交情况 时间点').press('Home')
          assert.equal(await field('成交情况 时间点').inputValue(), '0')
          break
        case 'attribution':
          await click('12 月')
          await see('944 单')
          await click('搜索 → 复购 · 310')
          await click('搜索 · 新客 230')
          await see('24.4%')
          break
        case 'network':
          await click('数据仓库')
          await see('数据仓库 · 直连 4 个节点')
          await field('显示下游关联').uncheck()
          await see('数据仓库 · 直连 1 个节点')
          break
        case 'canvas': {
          const node = scope.getByRole('button', { name: '接收文件', exact: true })
          await node.focus()
          await node.press('ArrowRight')
          assert.equal(await node.evaluate((n) => n.style.left), '34px')
          await click('撤销')
          assert.equal(await node.evaluate((n) => n.style.left), '24px')
          if (width === 1440) {
            await node.scrollIntoViewIfNeeded()
            const box = await node.boundingBox()
            await p.mouse.move(box.x + 35, box.y + 20)
            await p.mouse.down()
            await p.mouse.move(box.x + 55, box.y + 40, { steps: 4 })
            await p.mouse.up()
            assert.equal(await node.evaluate((n) => n.style.left), '44px')
          }
          await click('合并复核')
          await click('开始连线')
          await click('接收文件')
          await see('无法连接')
          await click('取消连线')
          await click('断开 接收文件 → 识别版面')
          await see('4 条连线')
          await click('接收文件')
          await click('开始连线')
          await click('识别版面')
          await see('5 条连线')
          await field('节点名称').fill('新任务')
          await click('添加节点')
          await see('6 个节点')
          await click('删除节点')
          await see('5 个节点')
          await click('全览')
          assert(
            await scope.locator('.fl-board').evaluate((n) => n.scrollWidth <= n.clientWidth + 1),
          )
          await click('回放流程')
          await click('暂停回放')
          await see('继续回放')
          await click('继续回放')
          if (width === 1440)
            await scope.getByText('回放完成 · 5 个节点').waitFor({ timeout: 7000 })
          await click('结束')
          const url = await scope.locator('a[download]').getAttribute('href')
          assert.equal(JSON.parse(decodeURIComponent(url.split(',')[1])).edges.length, 5)
          break
        }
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
          assert.equal(
            await scope.locator('tbody tr').first().locator('td').nth(2).innerText(),
            'v2',
          )
          break
        case 'mail':
          await choose(field('邮件批次'), '会员周刊')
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
          await choose(field('工作流'), '新闻归档')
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
          await choose(field('账期'), '10 月')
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
          await choose(field('被测对象'), '摘要助手')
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
          await choose(field('移至'), '2')
          await see('50%')
          break
        default:
          throw new Error('Missing interaction: ' + key)
      }
      await fits(key)
    }
    if (process.env.FOLDLIGHT_ONLY) {
      assert.deepEqual(issues, [])
      console.log('PASS', width, process.env.FOLDLIGHT_ONLY)
      await p.close()
      continue
    }
    await catalog(p)
    await p.getByLabel('在当前分类搜索').fill('review')
    assert.equal(await cards(p).count(), 1)
    assert.match(await cards(p).getAttribute('href'), /^#studio\/page-review\?/)
    await catalog(p, true)
    if (width === 1440) {
      const names = JSON.parse(readFileSync('dist/components.json', 'utf8'))
      const links = await cards(p).evaluateAll((a) => a.map((el) => el.hash))
      for (const name of names) {
        assert.equal(links.filter((h) => h === '#components/' + name).length, 1, name)
        await openExample(p, name, true)
        await auditFields(name)
        await panel(p, '代码')
        assert((await p.locator('.gl-detail > pre').innerText()).includes('<' + name), name)
      }
    }
    await openExample(p, 'Heatmap', true)
    await p.locator('.gl-related a[href="#studio/page-analytics"]').click()
    await p.locator('.gl-detail[data-entry="analytics"] .starter').waitFor()
    await see('留存率')
    assert.deepEqual(issues, [])
    console.log(
      'PASS',
      width,
      Object.keys(registry).length,
      live ? 'online templates and actions' : 'offline templates and actions',
    )
    await p.close()
  }
} finally {
  await browser.close()
}
