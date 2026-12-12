import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import assert from 'node:assert/strict'
const temp = mkdtempSync(join(tmpdir(), 'foldlight-pack-'))
const run = (cwd, bin, ...args) =>
  execFileSync(bin, args, { cwd, encoding: 'utf8', stdio: 'pipe', timeout: 120000 })
const install = (cwd, ...args) =>
  run(cwd, 'npm', 'install', '--no-audit', '--no-fund', '--prefer-offline', ...args)
function checkNotices(dir, hasManifest = false) {
  if (hasManifest) assert.equal(JSON.parse(readFileSync(join(dir, 'package.json'))).license, 'Apache-2.0')
  for (const name of ['LICENSE', 'NOTICE', 'THIRD_PARTY_NOTICES.md']) {
    assert.deepEqual(readFileSync(join(dir, name)), readFileSync(name), join(dir, name))
  }
}
try {
  const cliOnly = process.env.FOLDLIGHT_CLI_TGZ
  const pkg =
    cliOnly || process.env.FOLDLIGHT_TGZ ||
    run(process.cwd(), 'node', 'scripts/pack-ui.mjs', temp).trim()
  install(temp, cliOnly || process.env.FOLDLIGHT_TGZ ? resolve(pkg) : join(temp, pkg))
  const cli = join(temp, 'node_modules', '.bin', 'foldlight')
  if (!cliOnly) {
    const ui = join(temp, 'node_modules/@foldlight/ui')
    checkNotices(ui, true)
    const manifest = JSON.parse(readFileSync(join(ui, 'package.json')))
    assert.equal(manifest.name, '@foldlight/ui')
    assert.equal(manifest.version, JSON.parse(readFileSync('package.json')).version)
    assert.ok(!manifest.private && !manifest.scripts && !manifest.devDependencies)
    assert.deepEqual(manifest.publishConfig, { access: 'public', registry: 'https://registry.npmjs.org/' })
    assert.deepEqual(Object.keys(manifest.bin), ['foldlight-mcp'])
    assert(!existsSync(cli), 'UI install must not expose the old CLI')
    for (const path of ['bin/foldlight.mjs', 'cli/foldlight.mjs']) assert(!existsSync(join(ui, path)))
    run(temp, 'node', '--input-type=module', '-e', `
      import assert from 'node:assert/strict'
      import { pageSource, starterPage } from '@foldlight/ui/studio'
      import { existsSync } from 'node:fs'
      for (const entry of ['', '/catalog', '/icons', '/motion', '/live', '/animation', '/effects', '/particles', '/react', '/style.css', '/icon.svg']) {
        assert.ok(existsSync(new URL(import.meta.resolve('@foldlight/ui' + entry))), entry)
      }
      assert.ok(pageSource(starterPage).includes('@foldlight/ui/react'))
    `)
    const tools = execFileSync(join(temp, 'node_modules', '.bin', 'foldlight-mcp'), [], {
      cwd: temp,
      input: JSON.stringify({ jsonrpc: '2.0', method: 'tools/list', id: 1 }) + '\n',
      encoding: 'utf8',
    })
    assert.equal(JSON.parse(tools).result.tools.length, 7)
    console.log('PASS UI library and standalone MCP without a bundled CLI')
  } else {
    const requests = [
      ['tools/list'], ['resources/list'], ['prompts/list'],
      ['resources/read', { uri: 'foldlight://design/studio' }],
      ['tools/call', { name: 'search_motion', arguments: { query: '实体关系' } }],
      ['tools/call', { name: 'design_brief', arguments: {} }],
    ]
    const result = execFileSync(cli, ['mcp'], {
      cwd: temp, timeout: 12000, encoding: 'utf8',
      input: requests.map(([method, params], id) =>
        JSON.stringify({ jsonrpc: '2.0', id: id+1, method, params })).join('\n')+'\n',
    }).trim().split('\n').map(line=>JSON.parse(line)).sort((a,b)=>a.id-b.id).map(r=>r.result)
    for (const name of ['apply_batch','search_library','bind_motion','export_app','capture_canvas'])
      assert.ok(result[0].tools.some(t=>t.name===name), name)
    assert.equal(result[1].resources.length,6)
    assert.equal(result[2].prompts.length,3)
    assert.match(result[3].contents[0].text,/sync_design_system/)
    assert.ok(JSON.parse(result[4].content[0].text).items.some(m=>m.id==='sphere'))
    assert.ok(JSON.parse(result[5].content[0].text).scenarios.length)
    console.log('PASS packaged unified MCP')
    checkScaffolds(temp, cli)
  }
} finally {
  rmSync(temp, { recursive: true, force: true })
}

function checkScaffolds(temp, cli) {
  assert.equal(
    run(temp, cli, '--version').trim(),
    JSON.parse(readFileSync('package.json', 'utf8')).version,
  )
  assert.equal(
    run(temp, cli, 'list', 'components').trim().split('\n').length,
    JSON.parse(readFileSync('dist/components.json', 'utf8')).length,
  )
  const root = join(temp, 'node_modules/@foldlight/cli')
  checkNotices(root, true)
  checkNotices(join(root, 'runtime'), true)
  const lab = readFileSync(join(root, 'runtime/preview/foldlight-lab.html'), 'utf8')
  assert.match(lab, /基础组件 · Foldlight/)
  assert.ok(!lab.includes('<script type="module" crossorigin src='))
  const manifest = JSON.parse(readFileSync(join(temp, 'node_modules/@foldlight/cli/package.json')))
  assert.deepEqual(Object.keys(manifest.bin), ['foldlight'])
  assert.equal(manifest.version, run(temp, cli, '--version').trim())
  assert.equal(run(temp, cli, 'list', 'themes').trim().split('\n').length, 11)
  const plan = JSON.parse(run(temp, cli, 'plan', '深色数据中台'))
  assert.ok(plan.template)
  assert.ok(plan.command.startsWith('npx @foldlight/cli create '))
  assert.ok(JSON.parse(run(temp, cli, 'search', '面积')).length)
  const registry = JSON.parse(readFileSync('starters/templates.json', 'utf8'))
  const list = run(temp, cli, 'list', 'templates')
    .trim()
    .split('\n')
    .map((s) => s.split(' ')[0])
  assert.deepEqual(list, Object.keys(registry))
  const selected = process.env.FOLDLIGHT_ONLY?.split(',')
  for (const key of selected || []) assert.ok(list.includes(key), 'Unknown template ' + key)
  const partition = process.env.FOLDLIGHT_PART
  const [part, count] = (partition || '1/1').split('/').map(Number)
  assert(
    Number.isInteger(part) &&
      Number.isInteger(count) &&
      part >= 1 &&
      part <= count &&
      count <= list.length,
  )
  for (const [i, key] of list.entries()) {
    if ((selected && !selected.includes(key)) || i % count !== part - 1) continue
    const dir = join(temp, key)
    run(temp, cli, 'create', key, '--template', key, '--dark', '--compact')
    if (key === 'html') {
      checkNotices(join(dir, 'licenses/foldlight-ui'))
      assert(existsSync(join(dir, 'style.css')))
      assert.match(readFileSync(join(dir, 'index.html'), 'utf8'), /data-mode="dark"/)
    } else {
      checkNotices(join(dir, 'vendor/foldlight-ui'), true)
      const project = JSON.parse(readFileSync(join(dir, 'package.json')))
      assert.equal(project.dependencies['@foldlight/ui'], 'file:vendor/foldlight-ui')
      for (const file of ['App.tsx', 'main.tsx']) {
        assert.ok(readFileSync(join(dir, file), 'utf8').includes('@foldlight/ui/react'), file)
      }
      checkNotices(join(dir, 'public/licenses/foldlight-ui'))
      install(dir)
      run(dir, 'npm', 'run', 'build')
      checkNotices(join(dir, 'dist/licenses/foldlight-ui'))
      assert(existsSync(join(dir, 'dist', 'index.html')))
    }
    console.log('PASS', key)
    rmSync(dir, { recursive: true, force: true })
  }
}
