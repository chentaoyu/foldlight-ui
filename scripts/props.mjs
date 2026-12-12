// Generate the short API tables from the same declarations consumers install.
import ts from 'typescript'
import { writeFileSync } from 'node:fs'
const program = ts.createProgram(['dist/react.d.ts'], {
  strict: true,
  module: ts.ModuleKind.NodeNext,
  target: ts.ScriptTarget.ES2022,
  skipLibCheck: true,
})
const checker = program.getTypeChecker()
const file = program.getSourceFile('dist/react.d.ts')
const props = {}
const common =
  'children onChange onClick name value disabled type defaultValue multiple required placeholder checked defaultChecked className'.split(
    ' ',
  )
for (const component of checker.getExportsOfModule(checker.getSymbolAtLocation(file))) {
  const sig = checker.getTypeOfSymbolAtLocation(component, file).getCallSignatures()[0]
  if (!sig) continue
  const arg = sig.parameters[0]
  props[component.name] = arg
    ? checker
        .getTypeOfSymbolAtLocation(arg, file)
        .getProperties()
        .flatMap((p) => {
          const decl = p.declarations?.[0]
          if (
            !decl ||
            (!common.includes(p.name) && decl.getSourceFile().fileName.includes('node_modules'))
          )
            return []
          const type = checker
            .typeToString(
              checker.getTypeOfSymbolAtLocation(p, decl),
              decl,
              ts.TypeFormatFlags.NoTruncation,
            )
            .replace(/ \| undefined$/, '')
          return [[p.name, type, p.flags & ts.SymbolFlags.Optional ? '可选' : '必填']]
        })
        .sort((a, b) => b[2].localeCompare(a[2], 'en') || a[0].localeCompare(b[0], 'en'))
    : []
}
writeFileSync('site/props.json', JSON.stringify(props, null, 2) + '\n')
