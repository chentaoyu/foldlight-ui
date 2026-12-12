import { useState } from 'react'
import { Button, Card, PageHeader, Row, Stack, WorkflowCanvas } from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const initial = {
    nodes: ['接收文件', '识别版面', '抽取表格', '提取正文', '合并复核'].map((label, i) => ({
      id: 'n' + (i + 1),
      label,
      x: [24, 238, 452, 452, 666][i],
      y: [156, 156, 66, 246, 156][i],
    })),
    edges: [
      [1, 2],
      [2, 3],
      [2, 4],
      [3, 5],
      [4, 5],
    ].map(([a, b]) => ({ from: 'n' + a, to: 'n' + b })),
  }
  const [history, set] = useState([initial])
  const flow = history[history.length - 1]

  return (
    <main>
      <Stack>
        <PageHeader
          title="流程画布"
          description="文档处理 · 拓扑顺序回放 · 模拟数据"
          actions={
            <Row>
              <Button
                variant="outline"
                disabled={history.length === 1}
                onClick={() => set(history.slice(0, -1))}
              >
                撤销
              </Button>
              <Button variant="outline" onClick={() => set([...history.slice(-49), initial])}>
                还原示例
              </Button>
            </Row>
          }
        />
        <Card>
          <WorkflowCanvas
            label="文档处理"
            value={flow}
            onChange={(next) => set([...history.slice(-49), next])}
          />
        </Card>
        <Row className="spread">
          <p className="fl-muted">仅回放依赖顺序。修改保留在当前页面，导出 JSON 可留存流程定义。</p>
          <a
            className="fl-button"
            href={
              'data:application/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(flow, null, 2))
            }
            download="workflow.json"
          >
            导出流程
          </a>
        </Row>
      </Stack>
    </main>
  )
}
