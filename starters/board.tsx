import { useState } from 'react'
import {
  Badge,
  Card,
  Grid,
  PageHeader,
  Progress,
  Row,
  Select,
  Stack,
} from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const [tasks, set] = useState(
    ['跟进意向客户', '梳理报价', '归档合同', '寄送样品'].map((name, i) => ({ name, stage: i % 3 })),
  )
  const lanes = ['待处理', '执行中', '已完成']
  return (
    <main>
      <Stack>
        <PageHeader title="任务看板" description="模拟数据" />
        <Grid minWidth={210}>
          {lanes.map((label, i) => (
            <Card key={label}>
              <Stack>
                <Row>
                  <h2>{label}</h2>
                  <Badge>{tasks.filter((t) => t.stage === i).length}</Badge>
                </Row>
                {tasks
                  .filter((t) => t.stage === i)
                  .map((t) => (
                    <Stack key={t.name}>
                      <b>{t.name}</b>
                      <Select
                        label="移至"
                        value={i}
                        onChange={(e) =>
                          set(tasks.map((x) => (t === x ? { ...x, stage: Number(e.target.value) } : x)))
                        }
                      >
                        {lanes.map((name, j) => (
                          <option value={j} key={j}>
                            {name}
                          </option>
                        ))}
                      </Select>
                    </Stack>
                  ))}
              </Stack>
            </Card>
          ))}
        </Grid>
        <Progress
          label="任务完成率"
          max={tasks.length}
          value={tasks.filter((t) => t.stage === 2).length}
        />
      </Stack>
    </main>
  )
}
