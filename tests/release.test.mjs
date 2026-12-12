import assert from 'node:assert/strict'
import test from 'node:test'
import { publishDecision } from '../scripts/publish.mjs'
import { checkTag, verifyCli, verifyUi } from '../scripts/release.mjs'

test('publish only a matching stable tag', () => {
  checkTag('1.2.3', 'v1.2.3')
  for (const version of ['1.2.3-beta.1', '1.02.3', '1.0', '1.1.1+build', 'latest']) {
    assert.throws(() => checkTag(version, 'v' + version))
  }
  assert.throws(() => checkTag('1.2.3', 'v1.2.2'))
  assert.throws(() => checkTag('1.2.3', 'main'))
})
test('the CLI publisher rejects UI tarballs and unexpected registries', () => {
  const valid = {
    name: '@foldlight/cli', version: '1.2.3', license: 'Apache-2.0',
    repository: { url: 'git+https://github.com/chentaoyu/foldlight-ui.git' },
    bin: { foldlight: 'runtime/cli/foldlight.mjs' },
    publishConfig: { access: 'public', registry: 'https://registry.npmjs.org/' },
  }
  verifyCli(valid, valid.version)
  for (const override of [{name:'@foldlight/ui'}, {private:true}, {version:'1.0.0'},
    {publishConfig:{registry:'https://example.org'}}, {scripts:{prepublishOnly:'echo hello'}}]) {
    assert.throws(() => verifyCli({...valid, ...override}, valid.version))
  }
})

test('a release retry can only reuse the identical npm tarball without downgrading latest', () => {
  const registry = {
    'dist-tags': { latest: '1.10.0' },
    versions: { '1.10.0': { dist: { integrity: 'sha512-example' } } },
  }
  assert.equal(publishDecision('2.0.0', 'sha512-next', registry), 'publish')
  assert.equal(publishDecision('1.10.0', 'sha512-example', registry), 'already-published')
  assert.throws(() => publishDecision('1.9.9', 'sha512-example', registry))
  assert.throws(() => publishDecision('1.10.0', 'sha512-changed', registry))
})

test('only the packaged UI with the expected public entry points can be published', () => {
  const valid = {
    name: '@foldlight/ui', version: '1.2.3', license: 'Apache-2.0',
    repository: { url: 'git+https://github.com/chentaoyu/foldlight-ui.git' },
    bin: { 'foldlight-mcp': 'bin/mcp.mjs' },
    exports: { './react': { import: './dist/react.js' }, './style.css': './dist/style.css' },
    publishConfig: { access: 'public', registry: 'https://registry.npmjs.org/' },
  }
  verifyUi(valid, valid.version)
  for (const override of [{ name: '@foldlight/cli' }, { private: true }, { version: '1.2.4' },
    { bin: {} }, { exports: {} }, { scripts: {} }, { devDependencies: {} }, { publishConfig: {} }]) {
    assert.throws(() => verifyUi({ ...valid, ...override }, valid.version))
  }
})
