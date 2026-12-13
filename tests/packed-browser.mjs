import { packed } from './packed.mjs'
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import assert from 'node:assert/strict'
import { createServer } from 'vite'
import { chromium } from 'playwright'
await packed(true, async (work, cli) => {
  const names = JSON.parse(cli('list')).templates.map((t) => t.id)
  for (const id of names) cli('create', id, '--template', id)
  writeFileSync(
    join(work, 'index.html'),
    '<div id="ui"></div><script type="module" src="/check.jsx"></script>',
  )
  writeFileSync(
    join(work, 'check.jsx'),
    `
 import React from 'react'
 import {createRoot} from 'react-dom/client'
 import * as ui from '@foldlight/ui'
 import '@foldlight/ui/style.css'
 const root=createRoot(document.getElementById('ui'))
 root.render(<React.StrictMode>{Object.entries(ui).map(([name,C])=><C key={name}/>)}</React.StrictMode>)
 window.stopUI=()=>root.unmount()
 `,
  )
  const server = await createServer({
    root: work,
    configFile: false,
    server: { port: 0, host: '127.0.0.1', hmr: false, fs: { allow: [process.cwd()] } },
    optimizeDeps: {
      include: [
        'react',
        'react-dom/client',
        'react/jsx-runtime',
        'react/jsx-dev-runtime',
        '@foldlight/ui',
      ],
    },
  })
  const browser = await chromium.launch(
    process.env.LAB_CHANNEL ? { channel: process.env.LAB_CHANNEL } : {},
  )
  try {
    await server.listen()
    const url = server.resolvedUrls.local[0]
    const errors = []
    const p = await browser.newPage()
    p.setDefaultTimeout(6000)
    p.on('pageerror', (e) => {
      errors.push(e.message)
      console.error(e.stack)
    })
    await p.goto(url)
    await p.waitForFunction(() => document.querySelectorAll('[data-fl]>.stage>*').length >= 76)
    assert.equal(await p.locator('[data-fl]').count(), 76)
    assert.equal(await p.locator('.stage:empty').count(), 0)
    await p.locator('[data-fl=Dialog] button').first().click()
    await p.locator('dialog[open]').waitFor()
    await p.keyboard.press('Escape')
    await p.locator('dialog[open]').waitFor({ state: 'detached' })
    await p.evaluate(() => window.stopUI())
    assert.equal(await p.locator('.fl-ui,dialog').count(), 0)
    console.log('All 76 React exports mounted and disposed under StrictMode')
    for (const width of [1280, 360]) {
      await p.setViewportSize({ width, height: 880 })
      for (const name of names) {
        await p.goto(url + name + '/')
        await p.locator('main .stage>*').first().waitFor()
        if (name === 'dispatch') {
          await p.getByLabel('工单标题').fill('核实发货状态')
          await p.locator('.choice-button').click()
          await p.getByRole('option', { name: '基础设施' }).click()
          await p.getByText('加入队列').click()
          const row = p.locator('article').first()
          await row.getByText('核实发货状态').waitFor()
          await row.getByText('基础设施').waitFor()
          await row.getByText('标为完成').click()
          assert.equal(await p.getByText('重新打开').count(), 2)
        } else if (name === 'rundown') {
          await p.locator('.ix-item').first().press('ArrowDown')
          await p.locator('article').first().getByText('即兴三重奏').waitFor()
          await p.getByText('恢复原顺序').click()
          await p.locator('article').first().getByText('入场序曲').waitFor()
        } else {
          assert.equal(await p.locator('table').getAttribute('aria-rowcount'), '10001')
          assert.ok((await p.locator('tbody tr').count()) < 25)
          await p.getByRole('switch').click()
          await p.waitForFunction(
            () => Number(document.querySelector('table').getAttribute('aria-rowcount')) < 1000,
          )
          await p.locator('.ledger-choice').first().click()
          const download = p.waitForEvent('download')
          await p.getByText('导出已选 · 1').click()
          assert.equal((await download).suggestedFilename(), 'stock.json')
        }
        assert.ok(
          await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
          name + ' overflow ' + width,
        )
        if (process.env.SHOTS)
          await p.screenshot({ path: join(process.env.SHOTS, name + width + '.png') })
        console.log(name, width, 'passed')
      }
    }
    assert.deepEqual(errors, [])
  } finally {
    await browser.close()
    await server.close()
  }
})
