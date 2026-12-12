#!/usr/bin/env node
import { parseArgs } from 'node:util'
import { fileURLToPath } from 'node:url'
import { basename, join, resolve } from 'node:path'
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  renameSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { planProject, parsePage, pageSource } from '../dist/studio.js'
import { themes, themeId, themeCSS } from '../dist/index.js'

const root = fileURLToPath(new URL('../', import.meta.url))
const templates = JSON.parse(readFileSync(join(root, 'starters/templates.json'), 'utf8'))
const usage = `Foldlight UI · 折光
  foldlight mcp
  foldlight studio [--mcp]
  foldlight create <目录> [--template <名称，见 list templates>] [--theme aurora] [--dark] [--compact]
  foldlight create <目录> --spec <page.json>
  foldlight plan <需求>
  foldlight create <目录> --prompt <需求>
  foldlight list [templates|themes|cases|components]
  foldlight brief <场景名> [--visual V09] [--theme 09] [--dark] [--compact]
  foldlight search <视觉关键词>
  foldlight css [--theme celadon] [--dark] [--compact]`
const json = (value) => JSON.stringify(value, null, 2) + '\n'

function createProject(target, template, options, page) {
  if (!target || !Object.hasOwn(templates, template)) throw Error(usage)
  const dest = resolve(target)
  if (existsSync(dest)) throw Error('目标已存在，请指定新目录 ' + dest)
  const parent = resolve(dest, '..')
  mkdirSync(parent, { recursive: true })
  const stage = mkdtempSync(join(parent, '.foldlight-'))
  const write = (name, text) => writeFileSync(join(stage, name), text)
  const copy = (name, out) => cpSync(join(root, name), join(stage, out), { recursive: true })
  try {
    const id = themeId(options.theme)
    copy('brand/icon.svg', 'icon.svg')
    // Keep upstream notices with the distributed assets, separate from the user's app license.
    for (const file of ['LICENSE', 'NOTICE', 'THIRD_PARTY_NOTICES.md']) {
      if (template === 'html') copy(file, 'licenses/foldlight-ui/' + file)
      else {
        copy(file, 'vendor/foldlight-ui/' + file)
        copy(file, 'public/licenses/foldlight-ui/' + file)
      }
    }
    if (template === 'html') {
      const html = readFileSync(join(root, 'starters/static.html'), 'utf8')
      write(
        'index.html',
        html.replace(
          'data-theme="11"',
          `data-theme="${id}" data-mode="${options.mode}" data-density="${options.density}"`,
        ),
      )
      copy('dist/style.css', 'style.css')
    } else {
      const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
      const name =
        basename(dest)
          .toLowerCase()
          .replace(/[^a-z0-9-]/g, '-')
          .replace(/^-+|-+$/g, '')
          .slice(0, 150) || 'foldlight-app'
      // Keep projects movable even when created from an unpublished local package.
      copy('dist', 'vendor/foldlight-ui/dist')
      copy('brand/icon.svg', 'vendor/foldlight-ui/brand/icon.svg')
      const { version, exports, types, main, peerDependencies, sideEffects } = pkg
      write(
        'vendor/foldlight-ui/package.json',
        json({
          name: pkg.name,
          license: pkg.license,
          version,
          exports,
          types,
          main,
          peerDependencies,
          sideEffects,
          type: 'module',
          private: true,
        }),
      )
      write(
        'package.json',
        json({
          name,
          private: true,
          type: 'module',
          scripts: { dev: 'vite', build: 'tsc --noEmit && vite build', preview: 'vite preview' },
          dependencies: {
            [pkg.name]: 'file:vendor/foldlight-ui',
            react: pkg.devDependencies.react,
            'react-dom': pkg.devDependencies['react-dom'],
          },
          devDependencies: Object.fromEntries(
            ['vite', 'typescript', '@types/react', '@types/react-dom'].map((k) => [
              k,
              pkg.devDependencies[k],
            ]),
          ),
        }),
      )
      write(
        'tsconfig.json',
        json({
          compilerOptions: {
            target: 'ES2022',
            module: 'ESNext',
            moduleResolution: 'Bundler',
            jsx: 'react-jsx',
            strict: true,
            skipLibCheck: true,
          },
          include: ['*.tsx'],
        }),
      )
      write('.gitignore', 'node_modules/\ndist/\n.env*\n')
      if (page) write('App.tsx', pageSource(page))
      else copy('starters/' + template + '.tsx', 'App.tsx')
      copy('starters/layout.css', 'layout.css')
      write(
        'index.html',
        `<!doctype html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="icon" href="./icon.svg"><title>${templates[template][0]} · 折光</title></head><body style="margin:0"><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>\n`,
      )
      write(
        'main.tsx',
        `import {createRoot} from 'react-dom/client'
import {Theme} from '@foldlight/ui/react'
import '@foldlight/ui/style.css'
import './layout.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <Theme theme="${id}" mode="${options.mode}" density="${options.density}" className="starter">
    <App />
  </Theme>
)
`,
      )
    }
    if (existsSync(dest)) throw Error('目录已创建，请重选路径')
    renameSync(stage, dest)
    console.log(
      '已生成',
      dest,
      template === 'html' ? '· 打开 index.html' : '· 在项目目录执行 npm install 和 npm run dev',
    )
  } finally {
    rmSync(stage, { recursive: true, force: true })
  }
}

async function main() {
  const args=process.argv.slice(2)
  if(args[0]==='mcp'){
    if(args.length!==1) throw Error('foldlight mcp')
    const {studio}=await import('./studio.mjs')
    return studio(true,true)
  }
  if(args[0]==='studio'){
    if(args.length>2 || (args[1]&&args[1]!=='--mcp'))throw Error('foldlight studio [--mcp]')
    const {studio}=await import('./studio.mjs')
    return studio(args[1]==='--mcp')
  }
  const { positionals, values } = parseArgs({
    allowPositionals: true,
    options: {
      template: { type: 'string' },
      prompt: { type: 'string' },
      spec: { type: 'string' },
      theme: { type: 'string' },
      dark: { type: 'boolean' },
      compact: { type: 'boolean' },
      visual: { type: 'string', multiple: true },
      version: { type: 'boolean', short: 'v' },
      help: { type: 'boolean', short: 'h' },
    },
  })
  const [cmd, arg] = positionals
  if (values.version)
    return console.log(JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')).version)
  if (values.help || !cmd) return console.log(usage)
  if (positionals.length > 2) throw Error(usage)
  const options = {
    theme: values.theme,
    mode: values.dark ? 'dark' : 'light',
    density: values.compact ? 'compact' : 'regular',
  }
  if (cmd === 'plan' || values.prompt !== undefined) {
    if (
      !['plan', 'create'].includes(cmd) ||
      Object.keys(values).some((k) => k !== 'prompt') ||
      (cmd === 'plan' && values.prompt !== undefined)
    )
      throw Error('plan 和 --prompt 独立指定需求，不能混用其他选项')
    const plan = planProject(cmd === 'plan' ? arg : values.prompt)
    if (cmd === 'plan') return console.log(json(plan).trimEnd())
    return createProject(arg, plan.template, plan, plan.page)
  }
  if (values.spec !== undefined) {
    if (
      cmd !== 'create' ||
      values.template !== undefined ||
      values.dark ||
      values.compact ||
      values.theme !== undefined
    )
      throw Error('--spec 独立指定页面及主题，请勿同时设置模板或主题参数')
    const page = parsePage(JSON.parse(readFileSync(values.spec, 'utf8')))
    return createProject(arg, 'builder', page, page)
  }
  if (cmd === 'create') return createProject(arg, values.template ?? 'dashboard', options)
  if (cmd === 'css') return console.log(':root {\n' + themeCSS(options) + '\n}')
  if (cmd === 'list' && (!arg || arg === 'templates'))
    return console.log(
      Object.entries(templates)
        .map(([key, [name, group]]) => [key, name, group].join('  '))
        .join('\n'),
    )
  if (cmd === 'list' && arg === 'components')
    return console.log(JSON.parse(readFileSync(join(root, 'dist/components.json'), 'utf8')).join('\n'))
  if (cmd === 'list' && arg === 'themes')
    return console.log(
      Object.entries(themes)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([id, t]) => [id, t.slug, t.name].join('  '))
        .join('\n'),
    )
  const { catalog, searchVisuals, getBrief } = await import('../dist/catalog.js')
  if (cmd === 'list' && arg === 'cases') return console.log(Object.keys(catalog.cases).join('\n'))
  if (cmd === 'brief' && arg)
    return process.stdout.write(json(getBrief(arg, { ...options, visuals: values.visual })))
  if (cmd === 'search' && arg) return process.stdout.write(json(searchVisuals(arg)))
  throw Error(usage)
}
main().catch((error) => {
  console.error(error.message)
  process.exitCode = 1
})
