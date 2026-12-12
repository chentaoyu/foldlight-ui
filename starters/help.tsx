import { useState } from 'react'
import {
  Accordion,
  Breadcrumbs,
  Button,
  Card,
  EmptyState,
  PageHeader,
  SearchField,
  Stack,
} from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const [q, set] = useState('')
  const items = [
    ['如何创建项目？', '选择模板并复制命令，在有折光 CLI 的目录运行。'],
    ['如何切换主题？', '设置 Theme 的 theme 和 mode。'],
    ['如何更新依赖？', '先在分支中把本地快照依赖换成新版本包，再回归关键页面。'],
  ]
    .filter((a) => a.join('').includes(q.trim()))
    .map(([label, content]) => ({ label, content }))
  return (
    <main>
      <Stack>
        <PageHeader title="帮助中心" description="模拟数据" />
        <Breadcrumbs items={[{ label: '折光文档' }, { label: '常见问题' }]} />
        <Card>
          <Stack>
            <SearchField label="搜索问题" value={q} onChange={set} />
            {items.length ? (
              <Accordion items={items} />
            ) : (
              <EmptyState
                title="没有匹配问题"
                action={<Button onClick={() => set('')}>清空搜索</Button>}
              />
            )}
          </Stack>
        </Card>
      </Stack>
    </main>
  )
}
