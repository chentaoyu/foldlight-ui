import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'

test('React starters and component examples use shared form controls', () => {
  for (const dir of ['starters', 'site/examples', 'site/recipes']) {
    for (const file of readdirSync(dir).filter((name) => name.endsWith('.tsx'))) {
      const source = readFileSync(dir + '/' + file, 'utf8')
      assert.doesNotMatch(
        source,
        /<(?:input|select|textarea|button|progress|meter|datalist)\b/,
        dir + '/' + file,
      )
    }
  }
  assert.doesNotMatch(readFileSync('site/main.tsx', 'utf8'), /<(?:input|select|textarea)\b/)
})
