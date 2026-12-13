import { agentPrompt } from './prompt.mjs'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
export const root = fileURLToPath(new URL('../', import.meta.url))
const read = (path) => readFileSync(resolve(root, path), 'utf8')
export const { version } = JSON.parse(read('package.json'))
export const templates = JSON.parse(read('templates/index.json'))
export const catalog = JSON.parse(read('dist/catalog.json'))
export const skill = read('skill/SKILL.md')
export const prompt = (goal) => agentPrompt(version, goal)
export function lookup(name) {
  const entry = catalog.find((e) =>
    [e.name.toLowerCase(), e.key, e.title].includes(name.trim().toLowerCase()),
  )
  if (!entry) throw Error('未知组件或交互 ' + name)
  return {
    ...entry,
    events: [
      'onChange(key, value)',
      'onMessage(text)',
      ...(entry.props.value ? ['onValueChange(value)'] : []),
    ],
    import: 'import { ' + entry.name + " } from '@foldlight/ui'",
  }
}
const aliases = {
  Connectable: '节点连线 连线 workflow',
  Sortable: '拖动排序 排期',
  Table: '数据表格 虚拟列表 固定列',
  Input: '搜索框',
  Select: '下拉框 下拉选择',
}
export function search(query = '') {
  return catalog
    .filter((e) =>
      [
        e.name,
        e.title,
        e.key,
        e.usage,
        e.kind,
        aliases[e.name],
        ...Object.values(e.props).map((p) => p.title),
      ]
        .join(' ')
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
    )
    .map(({ name, title, kind, url }) => ({ name, title, kind, url }))
}
export function starter(id) {
  const template = templates.find((t) => t.id === id)
  if (!template) throw Error('请选择 ' + templates.map((t) => t.id).join(', '))
  const manifest = {
    name: 'foldlight-' + id,
    version: '0.1.0',
    private: true,
    type: 'module',
    scripts: { dev: 'vite', build: 'tsc --noEmit && vite build', preview: 'vite preview' },
    dependencies: { '@foldlight/ui': version, react: '19.3.1', 'react-dom': '19.3.1' },
    devDependencies: {
      '@types/react': '19.3.3',
      '@types/react-dom': '19.3.0',
      typescript: '5.9.3',
      vite: '7.3.8',
    },
  }
  const ts = {
    compilerOptions: {
      target: 'ES2022',
      module: 'ESNext',
      moduleResolution: 'Bundler',
      jsx: 'react-jsx',
      strict: true,
      skipLibCheck: true,
      noEmit: true,
    },
    include: ['src'],
  }
  return {
    'package.json': JSON.stringify(manifest, null, 2) + '\n',
    'tsconfig.json': JSON.stringify(ts, null, 2) + '\n',
    'index.html':
      '<!doctype html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
      template.title +
      '</title></head><body><div id="root"></div><script type="module" src="./src/main.tsx"></script></body></html>',
    'src/main.tsx':
      "import {createRoot} from 'react-dom/client'\nimport '@foldlight/ui/style.css'\nimport './app.css'\nimport App from './App'\ncreateRoot(document.getElementById('root')!).render(<App />)\n",
    'src/App.tsx': read('templates/' + id + '.tsx'),
    'src/app.css': read('templates/app.css'),
    '.gitignore': 'node_modules/\ndist/\n.env*\n',
    'README.md':
      '# ' +
      template.title +
      '\n\n' +
      template.description +
      '\n\n示例使用本地演示数据，刷新会重置。运行 npm install、npm run dev 开发，npm run build 检查类型并构建。Foldlight 模板使用 Apache-2.0，保留 public/licenses/foldlight-ui 内的授权文件。\n',
  }
}
export const notices = ['LICENSE', 'NOTICE', 'THIRD_PARTY_NOTICES.md']
