import { createServer } from 'vite'
import { chromium } from 'playwright'
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'
import * as api from '../dist/react.js'
import { choose } from './choose.mjs'
import config from '../site/vite.config.mjs'
const catalog = JSON.parse(readFileSync('projects/catalog.json'))
const keys = Object.keys(api).sort()
const trace = resolve('tests/project-trace.js')
const server = await createServer({
  ...config,
  configFile: false,
  server: { host: '127.0.0.1', port: 0 },
  resolve: {
    alias: [{ find: '@foldlight/ui/react', replacement: trace }, ...config.resolve.alias],
  },
  optimizeDeps: {
    noDiscovery: true,
    include: [
      'react',
      'react-dom',
      'react-dom/client',
      'react/jsx-runtime',
      'react/jsx-dev-runtime',
    ],
  },
  plugins: [
    {
      name: 'trace',
      enforce: 'pre',
      transform(code, id) {
        if (id === trace)
          return (
            code + '\n' + keys.map((k) => 'export const ' + k + '=wrap("' + k + '")').join('\n')
          )
      },
    },
  ],
})
await server.listen()
const browser = await chromium.launch({ channel: 'chrome' })
const usage = {}
const mapping = {},
  errors = []
try {
  const pdf = await browser.newPage()
  const file = await pdf.pdf()
  await pdf.close()
  for (const { id } of catalog) {
    const p = await browser.newPage({
      viewport: { width: 1120, height: 740 },
      reducedMotion: 'reduce',
    })
    p.setDefaultTimeout(7000)
    p.on('pageerror', (e) => errors.push(id + ' ' + e.message))
    p.on('console', (m) => {
      if (m.type() === 'error') errors.push(id + ' ' + m.text().slice(0, 150))
    })
    const text = (s) => p.getByText(s, { exact: true }).first()
    const click = (s) => text(s).click()
    const label = (s) => p.getByLabel(s).first()
    const load = async (dark) => {
      await p.goto(
        server.resolvedUrls.local[0] + 'tests/project.html?id=' + id + (dark ? '&dark' : ''),
      )
      await p.locator('.sample-app').waitFor()
    }
    const fit = async () =>
      assert.ok(
        await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
        id + ' overflows ' + p.viewportSize().width,
      )
    try {
      const motionSteps = {},
        observed = new Set()
      const steps = {},
        seen = new Set()
      // Tabs keeps inactive panels mounted. Count their content only after revealing it.
      const checkpoint = async (path, hidden = []) => {
        const ids = await p
          .locator('[data-fl-motion]')
          .evaluateAll((nodes) =>
            nodes.filter((n) => n.getClientRects().length).map((n) => n.dataset.flMotion),
          )
        const fresh = [...new Set(ids.filter((key) => !observed.has(key)))].sort()
        if (fresh.length) motionSteps[path] = fresh
        fresh.forEach((key) => observed.add(key))
        const added = (await p.evaluate(() => [...window.seen].sort())).filter(
          (k) => !seen.has(k) && !hidden.includes(k),
        )
        assert.ok(added.length, path + ' has no new components')
        steps[path] = added
        added.forEach((k) => seen.add(k))
      }
      await load(false)
      await checkpoint(
        {
          harbor: '经营概览',
          prism: '自选行情',
          ledger: '费用概览',
          folio: '编审台',
          orbit: '成员',
          stage: '展板预览',
        }[id],
      )
      if (process.env.SHOTS)
        await p.screenshot({ path: process.env.SHOTS + '/' + id + '.jpg', quality: 90 })
      await fit()
      if (id === 'harbor') {
        await click('渠道分析')
        await checkpoint('渠道分析')
        await click('库存管理')
        await checkpoint('库存管理')
        await label('搜索商品').fill('no matching sku')
        await checkpoint('库存管理 → 搜索不存在的商品')
        await click('清空搜索')
        await p
          .getByRole('button', { name: /编辑 .*可用库存/ })
          .nth(1)
          .click()
        await p.keyboard.type('25')
        await p.keyboard.press('Enter')
        await p.getByText(/库存已更新/).waitFor()
        await checkpoint('库存管理 → 修改库存并回车')
        await click('经营概览')
        await text('2 款').waitFor()
      }
      if (id === 'prism') {
        await choose(label('切换标的'), { label: '林野科技' })
        await checkpoint('自选行情 → 切换标的')
        await p.locator('.fl-skeleton').first().waitFor({ state: 'hidden' })
        await click('口径')
        await p.keyboard.press('Escape')
        await click('行业分布')
        await checkpoint('行业分布')
        await click('研究笔记')
        await checkpoint('研究笔记')
        await click('保存笔记')
        await checkpoint('研究笔记 → 保存笔记')
      }
      if (id === 'ledger') {
        await click('申请报销')
        await checkpoint('申请报销')
        await label('报销事由').fill('参展')
        await label('金额（元）').fill('30000')
        await p.getByText(/超出可用预算/).waitFor()
        await checkpoint('申请报销 → 填入超预算金额')
        await label('金额（元）').fill('230')
        await p
          .locator('input[type=file]')
          .setInputFiles({ name: 'demo.pdf', mimeType: 'application/pdf', buffer: file })
        await p.locator('iframe.fl-pdf').waitFor()
        await checkpoint('申请报销 → 选择 PDF 票据')
        await click('已核对金额和日期')
        await click('核对申请')
        await checkpoint('申请报销 → 填写并核对申请')
        await click('提交报销')
        await checkpoint('费用明细')
        await click('参展')
        await text('申请详情').waitFor()
        await checkpoint('费用明细 → 点击事由')
        await p.keyboard.press('Escape')
      }
      if (id === 'folio') {
        await label('发给编辑').fill('已校对')
        await click('发送')
        await text('已校对').waitFor()
        await click('提交审阅')
        await checkpoint('编审台 → 提交审阅')
        await click('稿件操作')
        await click('撤回送审')
        await click('素材库')
        await checkpoint('素材库')
      }
      if (id === 'orbit') {
        await click('按成员和角色筛选')
        await text('添加条件').waitFor()
        await checkpoint('成员 → 按成员和角色筛选')
        await click('＋ 邀请成员')
        await checkpoint('成员 → 邀请成员')
        await label('成员姓名').fill('小王')
        await p.getByRole('dialog').getByLabel('工作邮箱').fill('wang@example.org')
        await choose(p.getByRole('dialog').getByRole('combobox'), { label: '访客' })
        await label('访问天数').fill('7')
        await click('加入团队')
        await text('小王').waitFor()
        await click('角色权限')
        await checkpoint('角色权限')
        await click('账户安全')
        await checkpoint('账户安全', ['AuthForm'])
        await click('找回账户')
        await text('发送重置链接').waitFor()
        await checkpoint('账户安全 → 找回账户')
      }
      if (id === 'stage') {
        await click('页面编辑')
        await checkpoint('页面编辑')
        await p.getByRole('button', { name: '添加进度', exact: true }).click()
        await click('展板预览')
        await text('6 个区块').waitFor()
        await click('审批流程')
        await checkpoint('审批流程')
        await click('发布检查')
        await checkpoint('发布检查')
        await click('内容与流程已复核')
        await click('模拟发布')
        await p.getByText(/展板已发布/).waitFor()
        await checkpoint('发布检查 → 复核并模拟发布')
      }
      assert.ok(observed.size >= 3, id + ' must exercise at least three motions')
      usage[id] = motionSteps
      mapping[id] = steps
      console.log(id, seen.size)
      await p.setViewportSize({ width: 320, height: 790 })
      await load(true)
      const nav = p.locator('.sample-top button, .fl-shell nav button')
      for (const tab of await nav.all()) {
        await tab.click()
        await fit()
      }
      await fit()
    } catch (e) {
      errors.push(id + ' ' + e.message.slice(0, 270))
      console.log(id, (await p.locator('body').innerText()).slice(0, 170))
    }
    await p.close()
  }
  console.log(errors)
  assert.equal(errors.length, 0)
  const used = [...new Set(Object.values(mapping).flatMap((s) => Object.values(s).flat()))].sort()
  assert.deepEqual(used, keys)
  const motionPath = 'projects/motions.json'
  if (process.argv.includes('--update'))
    writeFileSync(motionPath, JSON.stringify(usage, null, 2) + '\n')
  assert.deepEqual(usage, JSON.parse(readFileSync(motionPath)))
  console.log(
    'Business motions',
    new Set(Object.values(usage).flatMap((s) => Object.values(s).flat())).size,
  )
  const path = 'projects/coverage.json'
  if (process.argv.includes('--update'))
    writeFileSync(path, JSON.stringify(mapping, null, 2) + '\n')
  assert.deepEqual(mapping, JSON.parse(readFileSync(path)))
  console.log('Public React components mounted:', used.length, '/', keys.length)
} finally {
  await browser.close()
  await server.close()
}
