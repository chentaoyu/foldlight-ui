import { build } from 'vite'
import { readFileSync, writeFileSync } from 'node:fs'
import postcss from 'postcss'
import assert from 'node:assert/strict'
const write = (name, text) => writeFileSync('dist/' + name, text + '\n')
await build({
  configFile: false,
  build: {
    emptyOutDir: false,
    lib: {
      entry: 'src/react.js',
      formats: ['es'],
      fileName: () => 'runtime.js',
      cssFileName: 'style',
    },
    rollupOptions: { external: ['react'] },
  },
})
const { entries, icons } = await import('../dist/runtime.js')
assert.equal(entries.filter((e) => e.kind === 'component').length, 60)
assert.equal(entries.filter((e) => e.kind === 'interaction').length, 16)
assert.equal(new Set(entries.map((e) => e.name)).size, 76)
const names = entries.map((e) => e.name)
write(
  'react.js',
  "import {component} from './runtime.js'\n" +
    entries
      .map((e) => 'export const ' + e.name + ' = component(' + JSON.stringify(e.key) + ')')
      .join('\n'),
)
write('icons.js', "export {icons} from './runtime.js'; export {Icon} from './react.js'")
write(
  'icons.d.ts',
  "export {Icon} from './react.js'; export declare const icons: readonly {name:string;label:string}[]",
)
const css = postcss.parse(readFileSync('dist/style.css', 'utf8'))
css.walkRules((rule) => {
  if (rule.parent.name?.endsWith('keyframes')) return
  const selectors = rule.selectors.filter(
    (s) => !/^(:root|html|body|header|main|aside|footer)(?:$|[ .:#>])/.test(s),
  )
  if (rule.selector === 'html') {
    rule.walkDecls((d) => {
      if (!d.prop.startsWith('--')) d.remove()
    })
    rule.selector = '.fl-ui'
  } else if (!selectors.length) rule.remove()
  else rule.selectors = selectors.map((s) => ':where(.fl-ui) ' + s)
})
write(
  'style.css',
  css.toString() +
    '.fl-ui{min-width:0;box-sizing:border-box;color:#15202a;font:inherit;line-height:1.5}.fl-ui>.stage{padding:0;min-height:0;background:none;align-items:stretch}.fl-ui>.stage-b{align-items:flex-start}.fl-ui .demo-field,.fl-ui .demo-table{width:100%;max-width:100%}.fl-composed{min-width:0;box-sizing:border-box}.fl-ui[data-fl="Table"] .demo-table{padding:0}',
)
const quote = JSON.stringify
const types = {
  Image: 'src?:string',
  Avatar: 'src?:string',
  Menu: 'targets?:Record<string,string>',
  Breadcrumb: 'crumbs?:readonly {label:string;href?:string}[]',
  Table:
    'rows?: readonly object[];columns?: readonly {key:string;title:string}[];label?:string;onSelectionChange?:(rows:object[])=>void',
  Select: 'options?:Record<string,string>',
  Link: 'href?:string',
  Dialog: 'trigger?:string;open?:boolean;onOpenChange?:(open:boolean)=>void;onConfirm?:()=>void',
  Button: 'children?:string;onClick?:()=>void',
  Connectable:
    'nodes?:readonly [string,string,string];onConnectionsChange?:(targets:number[])=>void',
}
for (const n of ['Card', 'Container', 'Grid', 'Stack', 'ScrollArea'])
  types[n] = 'children?:ReactNode'
function type(k, s) {
  if (k === 'active' && s.title === '当前页面') return 'string'
  if (k === 'effect') return "'theme'|'none'|'particles'|'sweep'|'ripple'"
  if (Array.isArray(s.value)) return 'string[]'
  if (typeof s.value !== 'string') return typeof s.value
  return s.options
    ? Object.keys(s.options)
        .map((v) => quote(v))
        .join('|')
    : 'string'
}
write(
  'react.d.ts',
  `import type {ComponentType,CSSProperties,ReactNode} from 'react'
export type ComponentName=${names.map((n) => quote(n)).join('|')}
type Base={className?:string;style?:CSSProperties;onMessage?:(text:string)=>void;onChange?:(key:string,value:unknown)=>void}
` +
    entries
      .map(({ name, props }) => {
        const fields = Object.entries(props).map(([k, s]) => quote(k) + '?:' + type(k, s))
        if (props.value)
          fields.push('onValueChange?:(value:' + type('value', props.value) + ')=>void')
        return (
          'export type ' +
          name +
          'Props=Base & {' +
          fields.join(';') +
          ';' +
          (types[name] || '') +
          '}\nexport declare const ' +
          name +
          ':ComponentType<' +
          name +
          'Props>'
        )
      })
      .join('\n'),
)
const data = entries.map((e) => ({
  ...e,
  react: types[e.name] || '',
  props: {
    ...e.props,
    effect: {
      ...e.props.effect,
      options: { theme: '主题默认', none: '关闭', ...e.props.effect.options },
    },
  },
}))
write('catalog.json', quote(data))
write('catalog.js', 'export const catalog=' + quote(data))
write(
  'catalog.d.ts',
  `import type {ComponentName} from './react.js'
export declare const catalog:readonly {key:string;name:ComponentName;title:string;usage:string;kind:'interaction'|'component';props:Record<string,{title:string;value:unknown;help:string;options?:Record<string,string>}>;url:string;defaultEffect:string;react:string;samples:[string,Record<string,unknown>][]}[]`,
)
console.log(entries.length + ' exports, ' + icons.length + ' icons')
