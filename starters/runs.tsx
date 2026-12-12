import { useState } from 'react'
import {
  ActivityList,
  Badge,
  Button,
  Card,
  Drawer,
  PageHeader,
  Progress,
  Row,
  Stack,
} from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const [runs, set] = useState(
    ['提取表头', '字段对齐', '跨页合并'].map((name, i) => ({ name, ok: i === 0, attempt: 1 })),
  )
  const [selected, pick] = useState(-1),
    current = runs[selected]
  return (
    <main>
      <Stack>
        <PageHeader title="运行日志" description="模拟数据" />
        <Card>
          <Stack>
            <Progress label="成功任务" max={runs.length} value={runs.filter((x) => x.ok).length} />
            {runs.map((r, i) => (
              <Row key={r.name} className="spread">
                <b>{r.name}</b>
                <Badge tone={r.ok ? 'positive' : 'danger'}>{r.ok ? '成功' : '失败'}</Badge>
                <Button variant="outline" onClick={() => pick(i)}>
                  查看日志
                </Button>
              </Row>
            ))}
          </Stack>
        </Card>
        <Drawer title={current?.name} open={!!current} onClose={() => pick(-1)}>
          {current && (
            <Stack>
              <ActivityList
                items={[
                  { title: '开始运行', detail: '第 ' + current.attempt + ' 次' },
                  { title: current.ok ? '写入演示结果' : '读取样本超时' },
                ]}
              />
              <Button
                disabled={current.ok}
                onClick={() =>
                  set(runs.map((x) => (x === current ? { ...x, ok: true, attempt: x.attempt + 1 } : x)))
                }
              >
                重试任务
              </Button>
            </Stack>
          )}
        </Drawer>
      </Stack>
    </main>
  )
}
