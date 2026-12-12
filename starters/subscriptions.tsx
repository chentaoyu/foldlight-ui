import { useState } from 'react'
import {
  Button,
  Card,
  ConfirmDialog,
  DataTable,
  Grid,
  PageHeader,
  Stack,
  Stat,
} from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const [rows, set] = useState(
    ['协作云', '字体库', '会议室'].map((name, i) => ({ name, cost: [480, 150, 320][i], renew: true })),
  )
  const [selected, pick] = useState('')
  return (
    <main>
      <Stack>
        <PageHeader title="订阅管理" description="模拟数据" />
        <Grid minWidth={210}>
          <Stat
            label="下月续费预计"
            value={'¥' + rows.reduce((s, r) => s + (r.renew ? r.cost : 0), 0)}
          />
          <Stat label="自动续费" value={rows.filter((r) => r.renew).length + ' 项'} />
        </Grid>
        <Card>
          <DataTable
            label="有效订阅"
            rows={rows}
            rowKey={(r) => r.name}
            columns={[
              { id: 'product', header: '产品', cell: (r) => r.name },
              { id: 'price', header: '月费', cell: (r) => '¥' + r.cost },
              {
                id: 'renew',
                header: '下期',
                cell: (r) => (
                  <Button variant="outline" onClick={() => pick(r.name)}>
                    {r.renew ? '停止续费' : '恢复续费'}
                  </Button>
                ),
              },
            ]}
          />
        </Card>
        <ConfirmDialog
          title="变更续费计划"
          open={!!selected}
          onClose={() => pick('')}
          onConfirm={() => {
            set(rows.map((r) => (r.name === selected ? { ...r, renew: !r.renew } : r)))
            pick('')
          }}
        >
          {selected} 将在下个账期{rows.find((r) => r.name === selected)?.renew ? '停止' : '恢复'}续费。
        </ConfirmDialog>
      </Stack>
    </main>
  )
}
