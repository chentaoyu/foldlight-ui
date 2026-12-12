import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright'

const { version } = JSON.parse(readFileSync('package.json', 'utf8'))
const browser = await chromium.launch({ channel: 'chrome' })
const url = process.env.FOLDLIGHT_URL || pathToFileURL('preview/foldlight-ui.html').href
try {
  for (const width of [1360, 390, 320]) {
    const page = await browser.newPage({
      viewport: { width, height: 900 },
      reducedMotion: 'reduce',
    })
    page.setDefaultTimeout(6000)
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', {
        value: {
          writeText: async (text) => {
            if (window.deny) throw Error('blocked')
            window.copied = text
          },
        },
      })
    })
    await page.goto(url)
    const panel = page.getByRole('region', { name: 'Agent 接入' })
    const tap = (name) => panel.getByRole('button', { name, exact: true }).click()
    const read = () => page.evaluate(() => window.copied)
    const fits = () =>
      panel.evaluate(
        (el) =>
          el.scrollWidth <= el.clientWidth + 1 &&
          el.getBoundingClientRect().right <= window.innerWidth + 1,
      )
    await tap('复制给 Agent')
    const initial = await read()
    assert(initial.includes('visual-choice') && initial.includes('foldlight://design/strategy'))
    assert(initial.includes('npx -y @foldlight/cli@' + version + ' mcp'))
    assert(initial.includes('允许连接'))
    assert(await fits())
    await tap('接入详情')
    await panel.getByPlaceholder(/可筛选订单/).fill('测试订单界面')
    await panel.getByText('预览完整提示词').click()
    await tap('复制提示词')
    assert.equal(await read(), initial + '\n我的需求是 测试订单界面')
    assert.equal(await read(), await panel.locator('pre').first().textContent())
    await panel.getByText('查看 MCP 配置').click()
    await tap('复制 MCP 配置')
    assert.deepEqual(JSON.parse(await read()).mcpServers['foldlight-studio'], {
      command: 'npx',
      args: ['-y', '@foldlight/cli@' + version, 'mcp'],
    })
    assert(await fits())
    await page.evaluate(() => {
      window.deny = true
    })
    await tap('复制提示词')
    const manual = panel.getByLabel('手动复制')
    await page.waitForFunction(
      () => document.activeElement?.getAttribute('aria-label') === '手动复制',
    )
    assert.equal(
      await manual.evaluate((el) => el.value.slice(el.selectionStart, el.selectionEnd)),
      initial + '\n我的需求是 测试订单界面',
    )
    await tap('接入详情')
    assert.equal(await manual.isVisible(), false)
    console.log('Agent start passed', width)
    await page.close()
  }
} finally {
  await browser.close()
}
