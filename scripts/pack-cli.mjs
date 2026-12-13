// The CLI bundles a private snapshot of @foldlight/ui for portable starter projects.
import { execFileSync } from 'node:child_process'
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const out = resolve(process.argv[2] || 'preview')
const library = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
const { version, repository, engines, license } = library
const stage = mkdtempSync(join(tmpdir(), 'foldlight-cli-'))
const manifest = (dir, data) =>
  writeFileSync(join(dir, 'package.json'), JSON.stringify(data, null, 2) + '\n')

try {
  const notices = ['LICENSE', 'NOTICE', 'THIRD_PARTY_NOTICES.md']
  for (const file of notices) cpSync(join(root, file), join(stage, file))
  const runtime = join(stage, 'runtime')
  for (const task of ['preview:offline', 'build:editor']) {
    execFileSync('npm', ['run', task], { cwd: root, stdio: ['ignore', 'ignore', 'inherit'] })
  }
  mkdirSync(out, { recursive: true })
  for (const file of [
    'cli/foldlight.mjs',
    'cli/studio.mjs',
    'cli/design.mjs',
    'skill/SKILL.md',
    'skill/references/playbook.md',
    'skill/references/interaction.md',
    'skill/references/review.md',
    'docs/live-motion.md',
    'docs/agent-studio.md',
    'bin/library.mjs',
    'site/examples',
    'preview/cli-editor.html',
    'preview/foldlight-ui.html',
    'dist',
    'starters',
    'brand/icon.svg',
    ...notices,
  ]) {
    cpSync(join(root, file), join(runtime, file), { recursive: true })
  }
  const { name, exports, types, main, peerDependencies, sideEffects } = library
  const tools = ['react', 'react-dom', '@types/react', '@types/react-dom', 'typescript', 'vite']
  manifest(runtime, {
    name,
    version,
    license,
    private: true,
    type: 'module',
    exports,
    types,
    main,
    peerDependencies,
    sideEffects,
    devDependencies: Object.fromEntries(tools.map((key) => [key, library.devDependencies[key]])),
  })
  manifest(stage, {
    name: '@foldlight/cli',
    version,
    description:
      'Foldlight UI · 折光 CLI · Scaffold React and HTML projects with templates and themes',
    type: 'module',
    dependencies: { ws: library.devDependencies.ws },
    bin: { foldlight: 'runtime/cli/foldlight.mjs' },
    files: ['runtime', ...notices],
    keywords: ['foldlight', 'cli', 'react', 'vite', 'scaffold', 'ui'],
    homepage: 'https://chentaoyu.github.io/foldlight-ui/',
    repository,
    license,
    engines,
    publishConfig: { access: 'public', registry: 'https://registry.npmjs.org/' },
  })
  const docs = readFileSync(join(root, 'docs/cli.md'), 'utf8')
  writeFileSync(join(stage, 'README.md'), docs.replaceAll('/blob/main/', '/blob/v' + version + '/'))
  execFileSync(
    process.platform === 'win32' ? 'npm.cmd' : 'npm',
    ['pack', '--ignore-scripts', '--silent', '--pack-destination', out],
    { cwd: stage, stdio: 'inherit' },
  )
} finally {
  rmSync(stage, { recursive: true, force: true })
}
