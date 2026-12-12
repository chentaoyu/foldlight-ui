import { useState } from 'react'
import {
  Card,
  DataTable,
  Gauge,
  Grid,
  PageHeader,
  RadioGroup,
  RangeField,
  Stack,
} from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const [min, set] = useState(3),
    [type, pick] = useState('全部')
  const all = ['鹿鸣', '陈屿', '阿雅', '林一', '季明'].map((name, i) => ({
    name,
    channel: i % 2 ? '自然' : '活动',
    visits: [2, 4, 1, 9, 5][i],
  }))
  const rows = all.filter((r) => r.visits >= min && (type === '全部' || r.channel === type))
  return (
    <main>
      <Stack>
        <PageHeader title="读者分群" description="模拟数据" />
        <Grid minWidth={260}>
          <Card>
            <Stack>
              <RangeField label="最低访问次数" min={1} max={10} value={min} onChange={set} />
              <RadioGroup
                label="来源渠道"
                value={type}
                onChange={pick}
                options={['全部', '自然', '活动'].map((value) => ({ value, label: value }))}
              />
            </Stack>
          </Card>
          <Card>
            <Gauge
              label={rows.length + ' / ' + all.length + ' 位读者'}
              value={rows.length}
              max={all.length}
            />
          </Card>
        </Grid>
        <Card>
          <DataTable
            label="分群结果"
            rows={rows}
            rowKey={(r) => r.name}
            columns={[
              { id: 'name', header: '姓名', cell: (r) => r.name },
              { id: 'source', header: '渠道', cell: (r) => r.channel },
              { id: 'n', header: '访问次数', cell: (r) => r.visits },
            ]}
            empty="尝试降低访问次数"
          />
        </Card>
      </Stack>
    </main>
  )
}
