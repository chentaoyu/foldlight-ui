// Verify the immutable preview bytes before interacting with the public Pages site.
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
const url = 'https://chentaoyu.github.io/foldlight-ui/'
const hash = (b) => createHash('sha256').update(b).digest('hex')
const expected = hash(readFileSync('preview/foldlight-ui.html'))
const actual = hash(
  // Allow the same transfer time as fields.mjs while bounding retries on network errors.
  execFileSync(
    'curl',
    ['-q', '-fsSL', '--retry', '3', '--retry-max-time', '180', '--max-time', '60', url],
    {
      maxBuffer: 5 * 1024 * 1024,
    },
  ),
)
assert.equal(actual, expected, 'Pages has different HTML than the local release')
console.log('PASS', url, actual)
process.env.FOLDLIGHT_URL = url
await import('./a11y.mjs')
