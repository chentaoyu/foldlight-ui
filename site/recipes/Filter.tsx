import { useState } from 'react'
import { Stack, SearchField, EmptyState, Badge } from '@chentaoyu/foldlight-ui/react'
export default function Example() {
  const [q, set] = useState('')
  const hits = ['设计系统', '产品周报', '研发计划'].filter((v) => v.includes(q))
  return (
    <Stack>
      <SearchField label="搜索文档" value={q} onChange={set} />
      {hits.length ? hits.map((v) => <Badge key={v}>{v}</Badge>) : <EmptyState title="未找到文档" />}
    </Stack>
  )
}
