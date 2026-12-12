import { useState } from 'react'
import {
  Avatar,
  Badge,
  Button,
  Card,
  EmptyState,
  Gauge,
  Grid,
  PageHeader,
  Row,
  SearchField,
  Stack,
  Switch,
} from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const [list, set] = useState(
    ['舆情摘要', '报表核对', '合同归档'].map((name, i) => ({
      name,
      active: i !== 2,
      runs: [340, 189, 28][i],
      accuracy: [99, 94, 88][i],
    })),
  )
  const [filter, find] = useState('')
  return (
    <main>
      <Stack>
        <PageHeader title="智能体管理" description="模拟数据" />
        <Row className="spread">
          <SearchField label="查找智能体" value={filter} onChange={find} />
          <Badge tone="positive">{list.filter((a) => a.active).length} 个运行中</Badge>
        </Row>
        <Grid minWidth={225}>
          {list
            .filter((r) => r.name.includes(filter.trim()))
            .map((r) => (
              <Card key={r.name}>
                <Stack>
                  <Row>
                    <Avatar name={r.name} />
                    <b>{r.name}</b>
                  </Row>
                  <Gauge label={'成功率 · ' + r.runs + ' 次运行'} value={r.accuracy} />
                  <Switch
                    label={r.active ? '运行中' : '已暂停'}
                    checked={r.active}
                    onChange={() => set(list.map((x) => (x === r ? { ...r, active: !r.active } : x)))}
                  />
                </Stack>
              </Card>
            ))}
        </Grid>
        {!list.some((r) => r.name.includes(filter.trim())) && (
          <EmptyState
            title="未找到智能体"
            action={<Button onClick={() => find('')}>清空搜索</Button>}
          />
        )}{' '}
      </Stack>
    </main>
  )
}
