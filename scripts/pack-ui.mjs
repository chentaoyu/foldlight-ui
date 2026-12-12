// Keep the workspace private. Ship only the public library and its documented entry points.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const out = resolve(process.argv[2] || 'preview')
const library = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
assert.equal(library.name, '@foldlight/ui')
assert.equal(library.private, true)
assert.deepEqual(Object.keys(library.bin), ['foldlight-mcp'])
const stage = mkdtempSync(join(tmpdir(), 'foldlight-ui-'))
try {
  mkdirSync(out, { recursive: true })
  for (const path of [...library.files, 'README.md']) {
    cpSync(join(root, path), join(stage, path), { recursive: true })
  }
  const fields = [
    'name', 'version', 'description', 'license', 'repository', 'type', 'main', 'types',
    'exports', 'bin', 'sideEffects', 'peerDependencies', 'peerDependenciesMeta', 'engines',
  ]
  const manifest = {
    ...Object.fromEntries(fields.map((key) => [key, library[key]])),
    homepage: 'https://chentaoyu.github.io/foldlight-ui/',
    publishConfig: { access: 'public', registry: 'https://registry.npmjs.org/' },
  }
  writeFileSync(join(stage, 'package.json'), JSON.stringify(manifest, null, 2) + '\n')
  execFileSync(process.platform === 'win32' ? 'npm.cmd' : 'npm',
    ['pack', '--ignore-scripts', '--silent', '--pack-destination', out],
    { cwd: stage, stdio: 'inherit' })
} finally {
  rmSync(stage, { recursive: true, force: true })
}
