import { useState } from 'react'
import {
  Button,
  Card,
  Input,
  PageHeader,
  Progress,
  Row,
  Stack,
  Steps,
} from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const [steps, set] = useState(['读取文档', '抽取字段', '人工复核']),
    [step, edit] = useState('生成摘要'),
    [run, start] = useState(0)
  return (
    <main>
      <Stack>
        <PageHeader title="工作流编排" description="模拟数据" />
        <Card>
          <Stack>
            <Steps steps={steps} current={run} />
            <Progress label="模拟执行" value={run} max={steps.length} />
            <Row>
              <Button disabled={run >= steps.length} onClick={() => start(run + 1)}>
                执行下一步
              </Button>
              <Button variant="outline" onClick={() => start(0)}>
                重置进度
              </Button>
            </Row>
          </Stack>
        </Card>
        <Card>
          <Stack>
            <h2>编辑步骤</h2>
            {steps.map((s, i) => (
              <Row className="spread" key={i}>
                <b>
                  {i + 1} · {s}
                </b>
                <Row>
                  <Button
                    variant="quiet"
                    disabled={!i}
                    onClick={() => {
                      const a = [...steps]
                      a.splice(i - 1, 0, ...a.splice(i, 1))
                      set(a)
                      start(0)
                    }}
                  >
                    上移
                  </Button>
                  <Button
                    variant="outline"
                    disabled={steps.length < 2}
                    onClick={() => {
                      set(steps.filter((_, j) => j !== i))
                      start(0)
                    }}
                  >
                    删除
                  </Button>
                </Row>
              </Row>
            ))}
            <Input label="步骤名称" value={step} onChange={(e) => edit(e.target.value)} />
            <Button
              disabled={!step.trim()}
              onClick={() => {
                set([...steps, step.trim()])
                edit('')
                start(0)
              }}
            >
              添加步骤
            </Button>
          </Stack>
        </Card>
      </Stack>
    </main>
  )
}
