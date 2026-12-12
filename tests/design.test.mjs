import test from 'node:test'
import assert from 'node:assert/strict'
import { themes } from '@chentaoyu/foldlight-ui'
function light(hex) {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b + 0.05
}
test('44 variants include typography, rhythm, motion, readable text and button labels', () => {
  let n = 0
  for (const theme of Object.values(themes))
    for (const v of Object.values(theme.variants)) {
      for (const key of [
        'body-size',
        'subtitle-size',
        'leading',
        'space-sm',
        'space-lg',
        'ease',
        'motion',
        'mono',
      ])
        assert(v[key])
      for (const [a, b] of [
        ['ink', 'surface'],
        ['ink', 'canvas'],
        ['muted', 'surface'],
        ['accent', 'on-accent'],
      ]) {
        const ratio = light(v[a]) / light(v[b])
        assert(Math.max(ratio, 1 / ratio) >= 4.5, [theme.slug, a, b, ratio].join(' '))
      }
      n++
    }
  assert.equal(n, 44)
})
