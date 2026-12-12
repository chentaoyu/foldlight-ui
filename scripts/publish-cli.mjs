import { readFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { checkTag, verifyCli } from './release.mjs'

export function publishDecision(version, integrity, registry) {
  const current = registry['dist-tags'].latest
  const stable = /^\d+\.\d+\.\d+$/
  assert.match(version, stable)
  assert.match(current, stable)
  const difference = version.split('.').map((n, i) => Number(n) - Number(current.split('.')[i]))
  assert.ok((difference.find((n) => n !== 0) ?? 0) >= 0, 'Refusing to roll latest back')
  if (!Object.hasOwn(registry.versions, version)) return 'publish'
  assert.equal(registry.versions[version].dist.integrity, integrity, 'Version already has a different tarball')
  assert.equal(current, version, 'Existing version is not latest, check npm tags')
  return 'already-published'
}

async function publish() {
  const { version } = JSON.parse(readFileSync('package.json'))
  const tarball = './preview/foldlight-cli-' + version + '.tgz'
  const integrity = 'sha512-' + createHash('sha512').update(readFileSync(tarball)).digest('base64')
  assert.equal(integrity, process.env.EXPECTED_INTEGRITY)
  verifyCli(JSON.parse(execFileSync('tar', ['-xOf', tarball, 'package/package.json'])), version)
  const args = ['publish', tarball, '--ignore-scripts', '--access', 'public', '--tag', 'latest',
    '--registry', 'https://registry.npmjs.org/']
  if (process.argv[2] === '--dry-run') {
    // Rehearsals also run on the current, already published version.
    execFileSync('npm', [...args, '--dry-run', '--offline', '--cache', './preview/dry-cache'], {
      stdio: 'inherit',
    })
    return
  }
  assert.equal(process.env.GITHUB_EVENT_NAME, 'release')
  assert.equal(process.env.GITHUB_REPOSITORY, 'chentaoyu/foldlight-ui')
  checkTag(version, process.env.GITHUB_REF_NAME)
  assert.ok(process.env.ACTIONS_ID_TOKEN_REQUEST_URL, 'Expected a GitHub OIDC job')
  const registry = await fetch('https://registry.npmjs.org/@foldlight%2fcli', {
    signal: AbortSignal.timeout(30000), headers: { 'cache-control': 'no-cache' },
  })
  assert.equal(registry.status, 200)
  const decision = publishDecision(version, integrity, await registry.json())
  if (decision === 'publish') execFileSync('npm', [...args, '--provenance'], { stdio: 'inherit' })
  else console.log('Package and latest already match, continuing verification')
}
if (import.meta.url === pathToFileURL(resolve(process.argv[1])).href) await publish()
