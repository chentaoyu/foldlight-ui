import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const { version } = JSON.parse(readFileSync('package.json', 'utf8'))
process.env.FOLDLIGHT_CLI_TGZ = resolve('preview', 'foldlight-cli-' + version + '.tgz')
await import('./package.mjs')
