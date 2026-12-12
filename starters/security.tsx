import { useState } from 'react'
import {
  Badge,
  Button,
  Card,
  Checkbox,
  EmptyState,
  Gauge,
  Grid,
  PageHeader,
  Row,
  Stack,
  Stat,
} from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const [events, set] = useState(
    ['外部分享待确认', '文档权限变更', '模型版本待复核'].map((title, i) => ({
      title,
      done: i === 2,
      team: ['运营', '研发', '研发'][i],
    })),
  )
  const [pending, filter] = useState(true),
    count = events.filter((e) => !e.done).length
  return (
    <main>
      <Stack>
        <PageHeader title="AI 安全概览" description="模拟数据" />
        <Grid minWidth={195}>
          <Stat label="待处理" value={count} />
          <Stat label="已复核" value={events.length - count} />
          <Card>
            <Gauge value={events.length - count} max={events.length} label="复核进度" />
          </Card>
        </Grid>
        <Card>
          <Stack>
            <Row className="spread">
              <h2>风险记录</h2>
              <Checkbox label="仅看待处理" checked={pending} onChange={() => filter(!pending)} />
            </Row>
            {events
              .filter((e) => !pending || !e.done)
              .map((r) => (
                <Row className="spread" key={r.title}>
                  <b>{r.title}</b>
                  <Badge>{r.team}</Badge>
                  <Button
                    variant="outline"
                    onClick={() => set(events.map((e) => (e === r ? { ...r, done: !r.done } : e)))}
                  >
                    {r.done ? '重新打开' : '完成复核'}
                  </Button>
                </Row>
              ))}
            {!count && pending && <EmptyState title="已全部复核" />}
          </Stack>
        </Card>
      </Stack>
    </main>
  )
}
