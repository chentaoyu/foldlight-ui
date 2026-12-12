// Verify the immutable preview bytes before interacting with the public Pages site.
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
const { version } = JSON.parse(readFileSync('package.json', 'utf8'))
const url = 'https://chentaoyu.github.io/foldlight-ui/?v=' + version
const hash = (b) => createHash('sha256').update(b).digest('hex')
const expected = hash(readFileSync('preview/foldlight-ui.html'))
const actual = hash(
  execFileSync('curl', ['-q', '-fsSL', '--retry', '3', '--max-time', '30', url], {
    maxBuffer: 5 * 1024 * 1024,
  }),
)
assert.equal(actual, expected, 'Pages has different HTML than the local release')
console.log('PASS', url, actual)
process.env.FOLDLIGHT_URL = url
await import('./templates.mjs')
await import('./browser.mjs')
await import('./enterprise.mjs')
await import('./fields.mjs')
await import('./gallery.mjs')
