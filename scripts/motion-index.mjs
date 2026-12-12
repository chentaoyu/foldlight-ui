import { readFileSync, writeFileSync } from 'node:fs'
import { motionIds } from '../dist/motion.js'
const entries = []
for (const pkg of ['animation', 'effects', 'particles']) {
  const text = readFileSync('src/' + pkg + '.tsx', 'utf8')
  for (const [, title, id, name] of text.matchAll(
    /\/\*\* (.*?) · (\S+) \*\/\s*export const (\w+)/g,
  )) {
    entries.push({ id, title, name, pkg })
  }
}
if (
  new Set(entries.map((m) => m.id)).size !== motionIds.length ||
  !motionIds.every((id) => entries.some((m) => m.id === id))
)
  throw Error('动效目录和组件不一致')
writeFileSync('dist/motions.json', JSON.stringify(entries, null, 2) + '\n')
