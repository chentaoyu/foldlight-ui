import { useState } from 'react'
import {
  Alert,
  Badge,
  Button,
  Card,
  ConfirmDialog,
  DataTable,
  PageHeader,
  Stack,
} from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const [rows, set] = useState(
    ['报表服务', '消息推送', '数据同步'].map((name, i) => ({
      name,
      version: i + 1,
      scope: i ? '测试' : '生产',
    })),
  )
  const [target, select] = useState('')
  return (
    <main>
      <Stack>
        <PageHeader title="密钥管理" description="模拟数据" />
        <Alert>仅展示密钥元数据，轮换只更新演示版本号。</Alert>
        <Card>
          <DataTable
            label="凭据清单"
            rows={rows}
            rowKey={(r) => r.name}
            columns={[
              { id: 'name', header: '服务', cell: (r) => <b>{r.name}</b> },
              { id: 'env', header: '环境', cell: (r) => <Badge>{r.scope}</Badge> },
              { id: 'ver', header: '版本', cell: (r) => 'v' + r.version },
              {
                id: 'act',
                header: '操作',
                cell: (r) => (
                  <Button variant="outline" onClick={() => select(r.name)}>
                    轮换
                  </Button>
                ),
              },
            ]}
          />
        </Card>
        <ConfirmDialog
          title="轮换凭据"
          open={!!target}
          onClose={() => select('')}
          confirm="确认轮换"
          onConfirm={() => {
            set(rows.map((r) => (r.name === target ? { ...r, version: r.version + 1 } : r)))
            select('')
          }}
        >
          {target} 的旧版本将被替换。
        </ConfirmDialog>
      </Stack>
    </main>
  )
}
