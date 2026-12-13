import { packed, run, version, mcp } from './packed.mjs'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
import { writeFileSync } from 'node:fs'
if (!process.env.FOLDLIGHT_TGZ) execFileSync('npm', ['run', 'pack:ui'])
await packed(false, async (work) => {
  const code = `import * as ui from '@foldlight/ui'; import {catalog} from '@foldlight/ui/catalog'; import {icons} from '@foldlight/ui/icons'; import * as react from '@foldlight/ui/react'; import pkg from '@foldlight/ui/package.json' with {type:'json'};
 console.log(JSON.stringify([pkg.version,Object.keys(ui).length,icons.length,catalog.every(e=>ui[e.name]&&ui[e.name]===react[e.name])]))`
  assert.deepEqual(JSON.parse(run(work, 'node', ['--input-type=module', '-e', code])), [
    version,
    76,
    316,
    true,
  ])
  writeFileSync(
    join(work, 'check.ts'),
    "import {Table,Input,Sortable,Connectable} from '@foldlight/ui'; import {catalog} from '@foldlight/ui/catalog'; import {Icon} from '@foldlight/ui/icons'; console.log(Table,Input,Sortable,Connectable,Icon,catalog)",
  )
  run(work, process.execPath, [
    '../../node_modules/typescript/bin/tsc',
    '--noEmit',
    '--strict',
    '--target',
    'es2022',
    '--module',
    'nodenext',
    'check.ts',
  ])
  mcp(work, 'foldlight-mcp', [])
  console.log('UI tarball: ESM, types, 76 exports, 316 icons, MCP passed')
})
