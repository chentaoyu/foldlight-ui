#!/usr/bin/env node
import { mkdirSync, writeFileSync, copyFileSync, constants } from 'node:fs'
import { join, resolve, dirname } from 'node:path'
import {
  root,
  templates,
  version,
  search,
  lookup,
  starter,
  notices,
  prompt,
} from '../../bin/library.mjs'
const [cmd, ...args] = process.argv.slice(2)
function create(dest, files) {
  if (!dest) throw Error('请指定一个新目录')
  const dir = resolve(dest)
  mkdirSync(dirname(dir), { recursive: true })
  mkdirSync(dir)
  for (const [path, source] of Object.entries(files)) {
    const file = join(dir, path)
    mkdirSync(dirname(file), { recursive: true })
    if (typeof source === 'string') writeFileSync(file, source, { flag: 'wx' })
    else copyFileSync(join(root, source.from), file, constants.COPYFILE_EXCL)
  }
  console.log('已创建 ' + dir)
}
try {
  switch (cmd) {
    case 'mcp':
      await import('../../bin/mcp.mjs')
      break
    case '--version':
    case '-v':
      console.log(version)
      break
    case 'list':
      console.log(JSON.stringify({ version, templates, entries: search(args.join(' ')) }, null, 2))
      break
    case 'inspect':
      console.log(JSON.stringify(lookup(args.join(' ')), null, 2))
      break
    case 'prompt':
      console.log(prompt(args.join(' ') || undefined))
      break
    case 'skill':
      create(args[0], {
        'SKILL.md': { from: 'skill/SKILL.md' },
        'agents/openai.yaml': { from: 'skill/agents/openai.yaml' },
      })
      break
    case 'create': {
      if (args.length !== 3 || args[1] !== '--template')
        throw Error('foldlight create <新目录> --template <id>')
      const files = starter(args[2])
      for (const file of notices) files['public/licenses/foldlight-ui/' + file] = { from: file }
      create(args[0], files)
      console.log('进入项目目录，运行 npm install 和 npm run dev')
      break
    }
    default:
      if (cmd && !['--help', '-h'].includes(cmd)) throw Error('未知命令 ' + cmd)
      console.log(
        'Foldlight ' +
          version +
          '\nfoldlight create <新目录> --template ' +
          templates.map((t) => t.id).join('|') +
          '\nfoldlight list [关键词]\nfoldlight inspect <组件或交互>\nfoldlight prompt [目标]\nfoldlight skill <新目录>/visual-choice\nfoldlight mcp',
      )
  }
} catch (e) {
  console.error(e.message)
  process.exitCode = 1
}
