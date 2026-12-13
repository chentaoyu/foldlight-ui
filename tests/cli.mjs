import { packed, run, version, mcp } from './packed.mjs'
import assert from 'node:assert/strict'
import { join } from 'node:path'
import { readFileSync, existsSync } from 'node:fs'
await packed(true, (work, cli) => {
  assert.equal(cli('-v'), version)
  const { entries, templates } = JSON.parse(cli('list'))
  assert.equal(entries.length, 76)
  assert.deepEqual(
    templates.map((t) => t.id),
    ['dispatch', 'rundown', 'inventory'],
  )
  assert.equal(JSON.parse(cli('inspect', 'Sortable')).name, 'Sortable')
  assert.match(cli('prompt', '采购'), /采购/)
  cli('skill', 'visual-choice')
  assert.equal(
    readFileSync(join(work, 'visual-choice/SKILL.md'), 'utf8'),
    readFileSync('skill/SKILL.md', 'utf8'),
  )
  mcp(work, 'foldlight', ['mcp'])
  for (const { id } of templates) {
    cli('create', id, '--template', id)
    const dir = join(work, id)
    assert.equal(
      JSON.parse(readFileSync(join(dir, 'package.json'))).dependencies['@foldlight/ui'],
      version,
    )
    assert.ok(existsSync(join(dir, 'public/licenses/foldlight-ui/NOTICE')))
    assert.throws(() => cli('create', id, '--template', id))
    try {
      run(dir, 'npm', ['run', 'build'])
    } catch (err) {
      console.error(err.stdout)
      throw err
    }
    console.log(id + ' typecheck and build passed')
  }
})
