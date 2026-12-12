import { readFileSync, writeFileSync, copyFileSync, readdirSync, mkdirSync, renameSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const read = (name) => readFileSync(name, 'utf8')
const run = (bin, ...args) => execFileSync(bin, args, { encoding: 'utf8' }).trim()
const stable = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/

export function checkTag(version, tag) {
  assert.match(version, stable, 'Expected a stable x.y.z version')
  assert.equal(tag, 'v' + version, 'Release tag must match package.json')
}

function verifyPackage(manifest, version, name) {
  assert.equal(manifest.name, name)
  assert.equal(manifest.version, version)
  assert.equal(manifest.license, 'Apache-2.0')
  assert.equal(manifest.repository.url, 'git+https://github.com/chentaoyu/foldlight-ui.git')
  assert.deepEqual(manifest.publishConfig, { access: 'public', registry: 'https://registry.npmjs.org/' })
  assert.ok(!manifest.private && !manifest.scripts)
}

export function verifyCli(manifest, version) {
  verifyPackage(manifest, version, '@foldlight/cli')
  assert.deepEqual(manifest.bin, { foldlight: 'runtime/cli/foldlight.mjs' })
}

export function verifyUi(manifest, version) {
  verifyPackage(manifest, version, '@foldlight/ui')
  assert.deepEqual(manifest.bin, { 'foldlight-mcp': 'bin/mcp.mjs' })
  assert.equal(manifest.exports?.['./react']?.import, './dist/react.js')
  assert.equal(manifest.exports?.['./style.css'], './dist/style.css')
  assert.ok(!manifest.devDependencies)
}

function prepare() {
  const { version, private: local } = JSON.parse(read('package.json'))
  const release = process.env.GITHUB_EVENT_NAME === 'release'
  const tag = release ? process.env.GITHUB_REF_NAME : 'v' + version
  checkTag(version, tag)
  assert.equal(local, true)
  if (release) {
    const event = JSON.parse(read(process.env.GITHUB_EVENT_PATH))
    assert.equal(event.action, 'published')
    assert.equal(event.release.draft, false)
    assert.equal(event.release.prerelease, false)
    assert.equal(event.release.tag_name, tag)
    assert.equal(run('git', 'rev-parse', 'HEAD'), process.env.GITHUB_SHA)
    assert.equal(run('git', 'rev-parse', 'refs/tags/' + tag + '^{commit}'), process.env.GITHUB_SHA)
    run('git', 'merge-base', '--is-ancestor', 'HEAD', 'origin/main')
  }
  const cli = 'preview/foldlight-cli-' + version + '.tgz'
  verifyCli(JSON.parse(run('tar', '-xOf', cli, 'package/package.json')), version)
  const digest = createHash('sha512').update(readFileSync(cli)).digest('base64')
  const out = 'preview/release'
  mkdirSync(out)
  const packed = run('node', 'scripts/pack-ui.mjs', out)
  assert.equal(packed, 'foldlight-ui-' + version + '.tgz')
  const ui = out + '/foldlight-ui-library-' + version + '.tgz'
  renameSync(out + '/' + packed, ui)
  verifyUi(JSON.parse(run('tar', '-xOf', ui, 'package/package.json')), version)
  const uiDigest = createHash('sha512').update(readFileSync(ui)).digest('base64')
  for (const file of ['LICENSE', 'NOTICE', 'THIRD_PARTY_NOTICES.md', 'preview/foldlight-ui.html', 'preview/foldlight-lab.html',
    'brand/icon.svg', 'brand/icon.png', 'brand/showcase.png', 'brand/gallery.png',
    ...readdirSync('docs').filter((s) => s.endsWith('.md')).map((s) => 'docs/' + s)]) {
    copyFileSync(file, out + '/' + file.split('/').pop())
  }
  const page = JSON.parse(read('docs/studio.md').split('```json')[1].split('```')[0])
  writeFileSync(out + '/page.json', JSON.stringify(page, null, 2) + '\n')
  const sums = readdirSync(out).sort().map((s) =>
    createHash('sha256').update(readFileSync(out + '/' + s)).digest('hex') + '  ' + s)
  writeFileSync(out + '/SHA256SUMS', sums.join('\n') + '\n')
  const outputs = 'version=' + version + '\nintegrity=sha512-' + digest + '\nui_integrity=sha512-' + uiDigest + '\n'
  if (process.env.GITHUB_OUTPUT) writeFileSync(process.env.GITHUB_OUTPUT, outputs, { flag: 'a' })
  console.log(outputs)
}
if (import.meta.url === pathToFileURL(resolve(process.argv[1])).href) prepare()
