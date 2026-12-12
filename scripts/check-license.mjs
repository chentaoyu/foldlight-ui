import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'

const read = (name) => readFileSync(new URL('../' + name, import.meta.url), 'utf8')
const manifest = JSON.parse(read('package.json'))
const lock = JSON.parse(read('package-lock.json')).packages['']
assert.equal(manifest.license, 'Apache-2.0')
assert.equal(lock.license, manifest.license)
assert.equal(lock.version, manifest.version)
// Canonical https://www.apache.org/licenses/LICENSE-2.0.txt with LF line endings.
assert.equal(
  createHash('sha256').update(read('LICENSE').replaceAll('\r\n', '\n')).digest('hex'),
  'cfc7749b96f63bd31c3c42b5c471bf756814053e847c10f3eb003417bc523d30',
  'Check Apache License 2.0 against the official text',
)
assert.ok(read('NOTICE').includes('Copyright (c) 2026 chentaoyu'))
for (const path of ['README.md', 'docs/cli.md']) assert.ok(read(path).includes('Apache-2.0'), path)
const notices = read('THIRD_PARTY_NOTICES.md').replaceAll('\r\n', '\n')
for (const path of [
  'node_modules/react-router/LICENSE.md', 'node_modules/cookie/LICENSE', 'node_modules/set-cookie-parser/LICENSE',
  'dist/LUCIDE-LICENSE', 'dist/continuity-license.txt',
  'skill/assets/offline/continuity-craft/LICENSE',
  ...['react', 'react-dom', 'scheduler', 'lucide-react', 'html-to-image'].map((pkg) => 'node_modules/' + pkg + '/LICENSE'),
]) {
  assert.ok(notices.includes(read(path).replaceAll('\r\n', '\n').trim()), 'Update notices for ' + path)
}
for (const name of ['LICENSE', 'NOTICE', 'THIRD_PARTY_NOTICES.md']) assert.ok(manifest.files.includes(name))
