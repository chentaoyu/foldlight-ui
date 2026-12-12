import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createElement as h } from 'react'
import { renderToString } from 'react-dom/server'
import { themeId, getTokens, themes } from '@chentaoyu/foldlight-ui'
import { catalog, searchVisuals, getBrief } from '@chentaoyu/foldlight-ui/catalog'
import { Theme, Stat, Trend } from '@chentaoyu/foldlight-ui/react'

test('theme names, CSS variables and SSR', () => {
  const css = readFileSync('dist/style.css', 'utf8')
  for (const [id, theme] of Object.entries(themes)) {
    assert.equal(themeId(theme.slug), id)
    assert.equal(themeId(theme.name), id)
    for (const mode of ['light', 'dark'])
      for (const density of ['regular', 'compact']) {
        const values = getTokens({ theme: id, mode, density })
        assert.ok(css.includes('--vc-accent: ' + values.accent))
        for (const key of [
          'tracking',
          'nav-width',
          'rail',
          'gap',
          'control-radius',
          'chip-radius',
          'title-weight',
          'elevation',
        ])
          assert.ok(values[key])
      }
  }
  assert.throws(() => getTokens({ theme: 'constructor' }))
  const page = renderToString(
    h(
      Theme,
      null,
      h(Stat, { label: '金额', value: 0 }),
      h(Trend, { values: [1, 1, 1], label: '相等' }),
    ),
  )
  assert.ok(page.includes('<strong>0</strong>') && !page.includes('NaN'))
})
test('all scenarios match the original skill and reject bad identifiers', () => {
  assert.equal(Object.keys(catalog.cases).length, 48)
  assert.equal(Object.keys(catalog.elements).length, 77)
  assert.equal(Object.keys(catalog.visuals).length, 221)
  assert.equal(searchVisuals('v09')[0].id, 'V09')
  for (const name of Object.keys(catalog.cases)) {
    const expected = JSON.parse(
      execFileSync('python3', [
        '-B',
        'skill/scripts/brief.py',
        name,
        '--format',
        'json',
        '--visual',
        'V09',
      ]),
    )
    assert.deepEqual(getBrief(name, { visuals: ['V09'] }), expected)
  }
  assert.throws(() => getBrief('__proto__'))
  assert.throws(() => getBrief('市场日报', { extra: ['missing'] }))
})
test('scaffolds do not overwrite existing projects', () => {
  const dir = mkdtempSync(join(tmpdir(), 'foldlight-test-'))
  try {
    const create = (target, template) =>
      execFileSync(
        process.execPath,
        ['bin/foldlight.mjs', 'create', join(dir, target), '--template', template],
        { stdio: 'pipe' },
      )
    create('site', 'html')
    const html = readFileSync(join(dir, 'site/index.html'), 'utf8')
    assert.ok(html.includes('data-theme="11"'))
    assert.throws(() => create('site', 'landing'))
    assert.throws(() => create('unknown', 'invalid'))
    assert.equal(readFileSync(join(dir, 'site/index.html'), 'utf8'), html)
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})

test('the public React API, CLI and standalone examples stay in sync', async () => {
  const ui = await import('@chentaoyu/foldlight-ui/react')
  const list = execFileSync(process.execPath, ['bin/foldlight.mjs', 'list', 'components'], {
    encoding: 'utf8',
  })
    .trim()
    .split('\n')
  assert.deepEqual(list, Object.keys(ui).sort())
  for (const name of list)
    assert(readFileSync('site/examples/' + name + '.tsx', 'utf8').includes('<' + name))
})
test('charts handle missing, invalid and zero values without invalid SVG', async () => {
  const ui = await import('@chentaoyu/foldlight-ui/react')
  for (const [component, props] of [
    [ui.BarChart, { data: [] }],
    [ui.DonutChart, { data: [{ label: 'A', value: 0 }] }],
    [ui.Progress, { value: 1, max: 0 }],
    [ui.Heatmap, { columns: ['A'], rows: [{ label: 'B', values: [] }] }],
    [ui.Gauge, { value: NaN }],
    [ui.SparkStat, { values: [Infinity] }],
    [
      ui.Funnel,
      {
        data: [
          { label: 'A', value: 1 },
          { label: 'B', value: 2 },
        ],
      },
    ],
  ]) {
    assert.match(renderToString(h(component, { ...props, label: 'test' })), /暂无有效数据/)
  }
  const data = [
    { label: 'zero', value: 0 },
    { label: 'other', value: 0 },
  ]
  assert.doesNotMatch(renderToString(h(ui.Ranking, { label: 'rank', data })), /NaN|Infinity/)
})
