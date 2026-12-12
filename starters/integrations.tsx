import { useState } from 'react'
import {
  Avatar,
  Badge,
  Button,
  Card,
  EmptyState,
  Grid,
  PageHeader,
  Row,
  Stack,
  Switch,
} from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const [list, set] = useState(
    ['日历', '邮箱', '云盘', '工单系统', '知识库', '数据仓库'].map((name, i) => ({ name, on: i < 2 })),
  )
  const [active, filter] = useState(false)
  return (
    <main>
      <Stack>
        <PageHeader
          title="应用集成"
          description="模拟数据"
          actions={<Switch label="仅看已连接" checked={active} onChange={() => filter(!active)} />}
        />
        <Grid minWidth={210}>
          {list
            .filter((i) => !active || i.on)
            .map((r) => (
              <Card key={r.name}>
                <Stack>
                  <Row>
                    <Avatar name={r.name} />
                    <b>{r.name}</b>
                  </Row>
                  <Badge tone={r.on ? 'positive' : 'neutral'}>{r.on ? '已连接' : '未连接'}</Badge>
                  <Button
                    variant="outline"
                    onClick={() => set(list.map((x) => (x === r ? { ...x, on: !x.on } : x)))}
                  >
                    {r.on ? '断开连接' : '模拟连接'}
                  </Button>
                </Stack>
              </Card>
            ))}
        </Grid>
        {active && !list.some((i) => i.on) && (
          <EmptyState
            title="还没有连接应用"
            action={<Button onClick={() => filter(false)}>查看全部</Button>}
          />
        )}
      </Stack>
    </main>
  )
}
