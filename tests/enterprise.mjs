import { choose, rail } from './choose.mjs'
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright'
const browser = await chromium.launch({ channel: 'chrome' })
try {
  for (const width of [1440, 320]) {
    const p = await browser.newPage({
      offline: !process.env.FOLDLIGHT_URL,
      viewport: { width, height: 900 },
    })
    const errors = []
    p.on('pageerror', (e) => errors.push(e.message))
    await p.goto(
      (process.env.FOLDLIGHT_URL || pathToFileURL('preview/foldlight-ui.html').href) + '#dashboard',
      {
        timeout: 65000,
      },
    )
    p.setDefaultTimeout(4000)
    await p.getByRole('link', { name: '组件工作台', exact: true }).click()
    const scope = p.locator('.starter')
    const go = async (name) => {
      await rail(p)
      await choose(p.getByLabel('查看组件用法'), name)
      assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), name)
    }
    const click = (name) => scope.getByRole('button', { name, exact: true }).first().click()
    const field = (name) => scope.getByLabel(name, { exact: true })
    await go('TreeView')
    await scope.getByRole('treeitem', { name: '工作区' }).press('ArrowRight')
    await p.keyboard.press('ArrowDown')
    assert.equal(
      await scope.getByRole('treeitem', { name: '资料库' }).getAttribute('aria-selected'),
      'true',
    )
    await go('ConditionalForm')
    await click('提交')
    assert.equal(await scope.getByRole('alert').count(), 2)
    await choose(field('账户类型'), '企业')
    await field('企业名称').fill('示例公司')
    await choose(field('账户类型'), '个人')
    await field('邮箱').fill('demo@example.com')
    await click('提交')
    assert.deepEqual(JSON.parse(await scope.locator('output').innerText()), {
      kind: '个人',
      email: 'demo@example.com',
    })
    await go('PermissionMatrix')
    assert(await field('管理员 · 编辑').isDisabled())
    await field('成员 · 编辑').check()
    assert(await field('成员 · 编辑').isChecked())
    await go('SmartTable')
    await click('金额')
    assert.match(await scope.locator('tbody tr').first().innerText(), /蓝海/)
    await scope.locator('summary').click()
    await field('金额').uncheck()
    await field('搜索客户').fill('青')
    assert.equal(await scope.locator('tbody tr').count(), 1)
    await go('FileManager')
    const file = { name: 'note.txt', mimeType: 'text/plain', buffer: Buffer.from('test') }
    await field('添加本地文件').setInputFiles(file)
    await field('添加本地文件').setInputFiles(file)
    await scope.getByText('存在同名文件').waitFor()
    await click('重命名')
    await field('新文件名').fill('a.txt')
    await click('保存文件名')
    await click('移除文件')
    await click('撤销移除')
    await scope.getByText('a.txt · 4 B').waitFor()
    await go('RichTextEditor')
    await field('正文').fill('<b>文字</b>')
    await field('正文').selectText()
    await click('加粗')
    assert.equal(await scope.locator('article strong').innerText(), '<b>文字</b>')
    assert.equal(await scope.locator('article b').count(), 0)
    assert.deepEqual(errors, [])
    console.log('PASS enterprise', width)
    await p.close()
  }
} finally {
  await browser.close()
}
