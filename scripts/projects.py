"""Build self-contained source downloads after npm run pack:ui."""
from pathlib import Path
import json
import zipfile

root = Path(__file__).resolve().parents[1]
source = root / 'projects'
out = root / 'preview/projects'
out.mkdir(parents=True, exist_ok=True)
meta = json.loads((root / 'package.json').read_text())
deps = meta['devDependencies']
library = f"foldlight-ui-{meta['version']}.tgz"
options = dict(target='ES2022', module='ESNext', moduleResolution='Bundler',
               jsx='react-jsx', strict=True, skipLibCheck=True, noEmit=True,
               types=['vite/client'])

for project in json.loads((source / 'catalog.json').read_text()):
    key = project['id']
    title = project['name']
    files = [key + '.tsx', 'frame.tsx', 'project.css']
    manifest = {
        'name': 'foldlight-' + key,
        'private': True, 'license': meta['license'], 'type': 'module',
        'scripts': {'dev': 'vite', 'build': 'tsc && vite build', 'preview': 'vite preview'},
        'dependencies': {'@foldlight/ui': 'file:vendor/' + library,
                         'react': deps['react'], 'react-dom': deps['react-dom']},
        'devDependencies': {k: deps[k] for k in ('typescript', 'vite', '@types/react', '@types/react-dom')},
    }
    with zipfile.ZipFile(out / (key + '.zip'), 'w', zipfile.ZIP_DEFLATED) as z:
        def add(name, data):
            info = zipfile.ZipInfo(name)
            info.compress_type = zipfile.ZIP_DEFLATED
            info.external_attr = 0o100644 << 16
            z.writestr(info, data)

        for name in files:
            add(name, (source / name).read_bytes())
        for name in ('LICENSE', 'NOTICE', 'THIRD_PARTY_NOTICES.md'):
            add(name, (root / name).read_bytes())
        add('vendor/' + library, (root / 'preview' / library).read_bytes())
        add('package.json', json.dumps(manifest, indent=2) + '\n')
        add('tsconfig.json', json.dumps({'compilerOptions': options, 'include': ['*.tsx']}, indent=2) + '\n')
        add('main.tsx', f"""import {{ createRoot }} from 'react-dom/client'
import App from './{key}'

createRoot(document.getElementById('root')!).render(<App />)
""")
        add('index.html', f"""<!doctype html>
<html lang="zh-CN">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title} · Foldlight</title><style>body{{margin:0}}.sample-app.fl{{min-height:100vh}}</style></head>
<body><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>
""")
        add('README.md', f"""# {title} · Foldlight

{project['description']} {project['hint']}

在本目录使用 Node.js 22.12+，先执行 `npm install`，再执行 `npm run dev`。
`npm run build` 可检查类型并生成 dist。修改 {key}.tsx 自定义流程。
Foldlight UI 随包提供，其他依赖从 npm 安装。示例使用内存数据，刷新重置，不连接真实业务服务。
仅使用演示数据。许可见 LICENSE、NOTICE 与 THIRD_PARTY_NOTICES.md。
""")
        print(key + '.zip')
