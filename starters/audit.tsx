import { useState } from 'react'
import {
  ActionMenu,
  ActivityList,
  Card,
  PageHeader,
  Row,
  Segmented,
  Stack,
} from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const [kind, pick] = useState('全部')
  const [reverse, sort] = useState(false)
  const rows = ['更新权限', '编辑文档', '新增成员', '更新权限', '导出文档']
    .map((title, i) => ({ title, detail: ['林夏', '方远'][i % 2], time: '15:2' + (5 - i) }))
    .filter((r) => kind === '全部' || r.title.includes(kind))
  if (reverse) rows.reverse()
  return (
    <main>
      <Stack>
        <PageHeader title="审计日志" description="模拟数据" />
        <Card>
          <Stack>
            <Row className="spread">
              <Segmented
                label="事件筛选"
                value={kind}
                onChange={pick}
                options={['全部', '权限', '文档'].map((value) => ({ label: value, value }))}
              />
              <ActionMenu
                label="排列方式"
                items={[
                  { label: '时间升序', action: () => sort(true) },
                  { label: '时间降序', action: () => sort(false) },
                ]}
              />
            </Row>
            <ActivityList items={rows} />
          </Stack>
        </Card>
      </Stack>
    </main>
  )
}
