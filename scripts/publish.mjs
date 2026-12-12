import { readFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { checkTag, verifyCli, verifyUi } from './release.mjs'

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

function candidate(version, tarball, expected, validate) {
  const integrity = 'sha512-' + createHash('sha512').update(readFileSync(tarball)).digest('base64')
  assert.equal(integrity, expected, tarball + ' checksum mismatch')
  const manifest = JSON.parse(execFileSync('tar', ['-xOf', tarball, 'package/package.json']))
  validate(manifest, version)
  const args = ['publish', tarball, '--ignore-scripts', '--access', 'public', '--tag', 'latest',
    '--registry', 'https://registry.npmjs.org/']
  return { name: manifest.name, integrity, args }
}

async function publish() {
  const { version } = JSON.parse(readFileSync('package.json'))
  const packages = [
    candidate(version, './preview/release/foldlight-ui-library-' + version + '.tgz',
      process.env.EXPECTED_UI_INTEGRITY, verifyUi),
    candidate(version, './preview/foldlight-cli-' + version + '.tgz',
      process.env.EXPECTED_INTEGRITY, verifyCli),
  ]
  if (process.argv[2] === '--dry-run') {
    for (const { args } of packages) {
      execFileSync('npm', [...args, '--dry-run', '--offline', '--cache', './preview/dry-cache'], {
        stdio: 'inherit',
      })
    }
    return
  }
  assert.equal(process.argv.length, 2)
  assert.equal(process.env.GITHUB_EVENT_NAME, 'release')
  assert.equal(process.env.GITHUB_REPOSITORY, 'chentaoyu/foldlight-ui')
  checkTag(version, process.env.GITHUB_REF_NAME)
  assert.ok(process.env.ACTIONS_ID_TOKEN_REQUEST_URL, 'Expected a GitHub OIDC job')
  // Check both registries before any write. A retry can resume after either write.
  const pending = []
  for (const pkg of packages) {
    const registry = await fetch('https://registry.npmjs.org/' + pkg.name.replace('/', '%2f'), {
      signal: AbortSignal.timeout(30000), headers: { 'cache-control': 'no-cache' },
    })
    assert.equal(registry.status, 200, 'Registry lookup failed for ' + pkg.name)
    const data = await registry.json()
    assert.equal(data.name, pkg.name)
    if (publishDecision(version, pkg.integrity, data) === 'publish') pending.push(pkg)
    else console.log(pkg.name + ' already matches latest')
  }
  for (const { args } of pending) {
    execFileSync('npm', [...args, '--provenance'], { stdio: 'inherit' })
  }
}
if (import.meta.url === pathToFileURL(resolve(process.argv[1])).href) await publish()
