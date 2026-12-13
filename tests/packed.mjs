import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import assert from 'node:assert/strict'
export const { version } = JSON.parse(readFileSync('package.json'))
export const run = (cwd, cmd, args, input) =>
  execFileSync(cmd, args, { cwd, encoding: 'utf8', input }).trim()
export async function packed(cli, check) {
  mkdirSync('preview', { recursive: true })
  const work = mkdtempSync(resolve('preview/install-'))
  try {
    const files = [resolve(process.env.FOLDLIGHT_TGZ || 'preview/foldlight-ui-' + version + '.tgz')]
    if (cli) files.push(resolve('preview/foldlight-cli-' + version + '.tgz'))
    for (const file of files)
      assert.doesNotMatch(
        run('.', 'tar', ['-tzf', file]),
        /studio|starters\/|editor\.html|site\/|\.env|\.npmrc/i,
      )
    writeFileSync(join(work, 'package.json'), '{"private":true,"type":"module"}')
    run(work, 'npm', [
      'install',
      '--ignore-scripts',
      '--offline',
      '--no-audit',
      '--no-fund',
      '--legacy-peer-deps',
      ...files,
    ])
    const bin = join(work, 'node_modules/.bin/foldlight')
    await check(work, (...args) => run(work, bin, args), bin)
  } finally {
    rmSync(work, { force: true, recursive: true })
  }
}
export function mcp(work, name, args) {
  const requests = [
    ['initialize', { protocolVersion: '2025-06-18' }],
    ['tools/list'],
    ['resources/read', { uri: 'foldlight://skill/visual-choice' }],
    ['prompts/get', { name: 'visual-choice', arguments: { goal: '项目管理' } }],
    ['tools/call', { name: 'get_component', arguments: { name: 'Table' } }],
    ['tools/call', { name: 'get_template', arguments: { id: 'dispatch' } }],
    ['tools/call', { name: 'get_template', arguments: { id: '../package.json' } }],
    ['tools/call', { name: 'search_library', arguments: { query: '连线' } }],
  ]
  const input =
    requests
      .map(([method, params], id) => JSON.stringify({ id, method, params, jsonrpc: '2.0' }))
      .join('\n') + '\n'
  const out = run(work, join(work, 'node_modules/.bin', name), args, input)
    .split('\n')
    .map((s) => JSON.parse(s).result)
  assert.equal(out[0].serverInfo.version, version)
  assert.equal(out[0].protocolVersion, '2025-06-18')
  assert.equal(out[1].tools.length, 4)
  assert.match(out[2].contents[0].text, /visual-choice/)
  assert.match(out[3].messages[0].content.text, /项目管理/)
  assert.match(out[4].content[0].text, /fixed/)
  assert.match(out[5].content[0].text, /src\/App.tsx/)
  assert.equal(out[6].isError, true)
  assert.match(out[7].content[0].text, /Connectable/)
}
