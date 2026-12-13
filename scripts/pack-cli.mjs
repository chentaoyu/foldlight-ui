import { execFileSync } from 'node:child_process'
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, cpSync, rmSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { tmpdir } from 'node:os'
const dir = mkdtempSync(join(tmpdir(), 'foldlight-cli-'))
const { version, repository, license, engines } = JSON.parse(readFileSync('package.json'))
try {
  const pkg = {
    name: '@foldlight/cli',
    description: 'Foldlight React project generator and visual-choice MCP server',
    version,
    repository,
    license,
    engines,
    type: 'module',
    bin: { foldlight: 'runtime/cli/foldlight.mjs' },
    publishConfig: { access: 'public', registry: 'https://registry.npmjs.org/' },
  }
  writeFileSync(join(dir, 'package.json'), JSON.stringify(pkg, null, 2) + '\n')
  for (const path of [
    'LICENSE',
    'NOTICE',
    'THIRD_PARTY_NOTICES.md',
    'bin',
    'templates',
    'dist/catalog.json',
    'skill/SKILL.md',
    'skill/agents',
    'runtime/cli/foldlight.mjs',
    'docs/cli.md',
  ]) {
    const dest = path === 'docs/cli.md' ? 'README.md' : path
    cpSync(path, join(dir, dest), { recursive: true })
  }
  mkdirSync('preview', { recursive: true })
  execFileSync(
    'npm',
    ['pack', '--silent', '--ignore-scripts', '--pack-destination', resolve('preview')],
    { cwd: dir, stdio: 'inherit' },
  )
} finally {
  rmSync(dir, { recursive: true, force: true })
}
