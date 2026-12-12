import { test } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { planProject, pageSource } from '../dist/studio.js'
test('plan a project from a single intent and reject invalid combinations', () => {
  const all = JSON.parse(readFileSync('dist/components.json'))
  for (const prompt of [
    '组合压力测试',
    '知识库',
    '数据中台',
    'SaaS',
    '内容管理',
    '官网',
    'PDF复核',
    '投研',
    '万行',
    '搭建器',
    'dashboard',
    '指标趋势条形占比排名进度摘要明细表',
  ]) {
    const plan = planProject(prompt)
    const src = readFileSync('starters/' + plan.template + '.tsx', 'utf8')
    for (const name of plan.components) {
      assert(all.includes(name))
      if (!plan.page) assert(src.includes(name))
    }
  }
  for (const prompt of [
    null,
    '',
    '   ',
    '天气',
    '官网和数据中台',
    '深色浅色官网',
    '石墨极光官网',
    'compact regular dashboard',
    '看板'.repeat(501),
  ])
    assert.throws(() => planProject(prompt))
  assert.equal(
    planProject('dark compact warehouse 石墨; echo abc').command,
    'npx @foldlight/cli create my-app --template warehouse --theme graphite --dark --compact',
  )
})
test('CLI uses the same ordered blocks as the planner, independent from template options', () => {
  const dir = mkdtempSync(join(tmpdir(), 'plan-'))
  const cli = (...args) =>
    execFileSync(process.execPath, ['cli/foldlight.mjs', ...args], { encoding: 'utf8', stdio: 'pipe' })
  try {
    const prompt = '创建「日常运营」看板，排名、趋势、指标'
    const plan = JSON.parse(cli('plan', prompt))
    assert.equal(plan.page.title, '日常运营')
    assert.deepEqual(
      plan.page.blocks.map((x) => x.kind),
      ['ranking', 'trend', 'stat'],
    )
    assert.throws(() => cli('create', join(dir, 'app'), '--prompt', prompt, '--template', 'agency'))
    cli('create', join(dir, 'app'), '--prompt', prompt)
    assert.equal(readFileSync(join(dir, 'app/App.tsx'), 'utf8'), pageSource(plan.page))
    cli('create', join(dir, 'web'), '--prompt', '深色官网')
    assert.equal(
      readFileSync(join(dir, 'web/App.tsx'), 'utf8'),
      readFileSync('starters/agency.tsx', 'utf8'),
    )
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})
