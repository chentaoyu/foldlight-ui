import { useState, useRef } from 'react'
import {
  Icon,
  Input,
  Select,
  Grid,
  Row,
  Stack,
  PageHeader,
  Card,
  Button,
} from '@chentaoyu/foldlight-ui/react'
import * as glyphs from '@chentaoyu/foldlight-ui/icons'
const items = Object.entries(glyphs)
export default function Icons() {
  const [query, search] = useState('')
  const [category, filter] = useState('')
  const [page, go] = useState(0)
  const size = 32
  const [id, select] = useState('house')
  const [notice, tell] = useState('')
  const svg = useRef<HTMLSpanElement>(null)
  const active = glyphs[id as keyof typeof glyphs]
  const hits = items.filter(
    ([key, g]) =>
      (!category || g.category === category) &&
      [g.name, key, g.label, g.category].join(' ').toLowerCase().includes(query.trim().toLowerCase()),
  )
  const jsx =
    "import { Icon } from '@chentaoyu/foldlight-ui/react'\nimport { " +
    id +
    " } from '@chentaoyu/foldlight-ui/icons'\n\nexport const SymbolView = () => <Icon glyph={" +
    id +
    '} size={24} />'
  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text)
      tell('已复制')
    } catch {
      tell(text)
    }
  }
  return (
    <main>
      <Stack>
        <PageHeader
          title="图标中心"
          description={'Lucide · ' + items.length + ' 个矢量图标 · 支持中英文搜索'}
        />
        <Grid>
          <Input
            label="查找图标"
            type="search"
            placeholder="搜索、house、文件…"
            value={query}
            onChange={(e) => {
              search(e.target.value)
              go(0)
            }}
          />
          <Select
            label="类别"
            value={category}
            onChange={(e) => {
              filter(e.target.value)
              go(0)
            }}
          >
            <option value="">全部</option>
            {[...new Set(items.map(([, g]) => g.category))].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </Select>
        </Grid>
        <Card>
          <Stack>
            <Row className="spread">
              <Row>
                <span ref={svg} style={{ color: 'var(--vc-accent)', display: 'flex' }}>
                  <Icon glyph={active} size={42} />
                </span>
                <strong>
                  {active.label} · {active.name}
                </strong>
              </Row>
              <Row>
                <Button
                  onClick={() =>
                    copy(
                      svg.current!.innerHTML.replace(
                        '<svg ',
                        '<svg xmlns="http://www.w3.org/2000/svg" ',
                      ),
                    )
                  }
                >
                  复制 SVG
                </Button>
                <Button variant="outline" onClick={() => copy(jsx)}>
                  复制 JSX
                </Button>
              </Row>
            </Row>
            <details>
              <summary>按需导入代码与许可</summary>
              <pre style={{ whiteSpace: 'pre-wrap' }}>{jsx}</pre>
              <small>Lucide / Feather · ISC + MIT。再分发请保留 dist/LUCIDE-LICENSE。</small>
            </details>
            {notice && (
              <div role="status" style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
                {notice}
              </div>
            )}
          </Stack>
        </Card>
        <Row className="spread">
          <strong aria-live="polite">
            找到 {hits.length} 个图标
            {hits.length > size &&
              ' · 第 ' + (page + 1) + ' / ' + Math.ceil(hits.length / size) + ' 页'}
          </strong>
          {hits.length > size && (
            <Row>
              <Button variant="outline" disabled={!page} onClick={() => go(page - 1)}>
                上一页图标
              </Button>
              <Button
                variant="outline"
                disabled={(page + 1) * size >= hits.length}
                onClick={() => go(page + 1)}
              >
                下一页图标
              </Button>
            </Row>
          )}
        </Row>
        <div
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(88px,1fr))', gap: 8 }}
        >
          {hits.slice(page * size, (page + 1) * size).map(([key, g]) => (
            <Button
              key={key}
              aria-pressed={key === id}
              title={g.name}
              variant={key === id ? 'primary' : 'outline'}
              style={{ flexDirection: 'column', minHeight: 82, paddingInline: 4 }}
              onClick={() => {
                select(key)
                tell('')
              }}
            >
              <Icon glyph={g} size={24} />
              <small>{g.label}</small>
            </Button>
          ))}
        </div>
      </Stack>
    </main>
  )
}
