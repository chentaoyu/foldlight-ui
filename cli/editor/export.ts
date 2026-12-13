import { zipSync, strToU8 } from 'fflate'
import { flatten, type CanvasDoc } from '@foldlight/ui/canvas'
import meta from '../../package.json'
import { direct } from './Runtime'
import app from './App.tsx.txt?raw'
import runtime from './Runtime.tsx?raw'
import style from './runtime.css?raw'
import motions from '../motions.ts?raw'
import logo from '../../brand/icon.svg?raw'
const files = import.meta.glob<string>(
  [
    '../../dist/*',
    '../../LICENSE',
    '../../NOTICE',
    '../../THIRD_PARTY_NOTICES.md',
    '../../site/examples/*.tsx',
    '../../site/recipes/*.tsx',
    '../../starters/*.tsx',
    '../../starters/static.html',
    '../../starters/layout.css',
    '../../projects/*.tsx',
    '../../projects/project.css',
  ],
  { query: '?raw', eager: true, import: 'default' },
)
const json = (v: unknown) => JSON.stringify(v, null, 2)
export function exportApp(doc: CanvasDoc) {
  const {
    version,
    license,
    main,
    types,
    name,
    exports,
    peerDependencies,
    sideEffects,
    devDependencies: deps,
  } = meta
  const vendor = 'vendor/foldlight-ui/'
  const selected = new Set(
    doc.pages
      .flatMap((page) => flatten(page.children).map((n) => n.kind))
      .filter((k) => !direct.includes(k)),
  )
  const output: Record<string, string> = {
    'index.html':
      '<!doctype html><html lang="zh-CN"><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Foldlight</title><body style="margin:0"><div id="root"></div><script type="module" src="./studio/App.tsx"></script></body></html>',
    'package.json': json({
      name: 'foldlight-app',
      private: true,
      type: 'module',
      scripts: { dev: 'vite', build: 'tsc --noEmit && vite build', preview: 'vite preview' },
      dependencies: {
        '@foldlight/ui': 'file:vendor/foldlight-ui',
        react: deps.react,
        'react-dom': deps['react-dom'],
      },
      devDependencies: {
        vite: deps.vite,
        typescript: deps.typescript,
        '@types/react': deps['@types/react'],
        '@types/react-dom': deps['@types/react-dom'],
      },
    }),
    'tsconfig.json': json({
      compilerOptions: {
        target: 'ES2022',
        module: 'ESNext',
        moduleResolution: 'Bundler',
        jsx: 'react-jsx',
        strict: true,
        types: ['vite/client'],
        resolveJsonModule: true,
        skipLibCheck: true,
      },
      include: ['studio', 'examples', 'recipes', 'projects', 'starters', 'motions.ts'],
    }),
    'studio/studio.json': json(doc),
    'studio/App.tsx': app,
    'studio/Runtime.tsx': runtime
      .replaceAll('../../site/', '../')
      .replaceAll('../../starters/', '../starters/')
      .replaceAll('../../projects/', '../projects/')
      .replace('../../brand/icon.svg', '../vendor/foldlight-ui/brand/icon.svg'),
    'studio/runtime.css':
      (Array.from(selected).some((k) => k.startsWith('template:'))
        ? files['../../starters/layout.css'] + '\n'
        : '') + style,
    'motions.ts': motions,
    [vendor + 'brand/icon.svg']: logo,
    [vendor + 'package.json']: json({
      name,
      license,
      main,
      types,
      version,
      exports,
      peerDependencies,
      sideEffects,
      type: 'module',
      private: true,
    }),
    'README.md':
      '# Foldlight Studio\n\nnpm install 后执行 npm run dev。构建用 npm run build。页面数据在 studio/studio.json，可重新导入 Studio。接口按钮需要同源 /api/ 服务。示例数据请自行替换。\n',
  }
  for (const [path, source] of Object.entries(files)) {
    if (path.startsWith('../../starters/')) {
      const id = path.endsWith('/static.html') ? 'html' : path.split('/').pop()!.slice(0, -4)
      if (selected.has('template:' + id)) output[path.slice(6)] = source
    } else if (path.startsWith('../../projects/')) {
      const resource = path.split('/').pop()!
      if (
        selected.has('project:' + resource.slice(0, -4)) ||
        (['project.css', 'frame.tsx'].includes(resource) &&
          [...selected].some((k) => k.startsWith('project:')))
      )
        output[path.slice(6)] = source
    } else if (path.startsWith('../../site/recipes/')) {
      if (selected.has('recipe:' + path.split('/').pop()!.slice(0, -4)))
        output[path.slice('../../site/'.length)] = source
    } else if (path.startsWith('../../site/examples/')) {
      if (selected.has(path.slice('../../site/examples/'.length, -4))) output[path.slice('../../site/'.length)] = source
    } else {
      const relative = path.slice(6)
      output[vendor + relative] = source
      if (!relative.startsWith('dist/')) output['public/licenses/' + relative] = source
    }
  }
  const zip = zipSync(Object.fromEntries(Object.entries(output).map(([k, s]) => [k, strToU8(s)])), {
    level: 5,
  })
  return new Blob([new Uint8Array(zip)], { type: 'application/zip' })
}
