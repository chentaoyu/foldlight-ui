import { useState } from 'react'
import {
  Badge,
  Card,
  DataTable,
  NetworkGraph,
  PageHeader,
  Row,
  Stack,
  Switch,
} from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const [full, set] = useState(true)
  const nodes = ['新闻入口', '财报抽取', '数据仓库', '全文检索', '复核台', '日报', '归档'].map(
    (id) => ({ id, label: id }),
  )
  const edges = [
    [0, 1],
    [0, 3],
    [1, 2],
    [1, 4],
    [3, 5],
    [4, 2],
    [2, 5],
    [2, 6],
  ]
    .map(([a, b]) => ({ from: nodes[a].id, to: nodes[b].id }))
    .filter((_, i) => full || i < 4)

  return (
    <main>
      <Stack>
        <PageHeader
          title="依赖关系"
          description="模拟数据"
          actions={<Switch label="显示下游关联" checked={full} onChange={() => set(!full)} />}
        />
        <Card>
          <Stack>
            <Row className="spread">
              <h2>数据服务关系</h2>
              <Badge>{edges.length} 条关联</Badge>
            </Row>
            <NetworkGraph label="服务关联" nodes={nodes} edges={edges} />
          </Stack>
        </Card>
        <Card>
          <h2>服务输入与输出</h2>
          <DataTable
            label="来源与目标"
            rows={edges}
            rowKey={(e) => e.from + '-' + e.to}
            columns={[
              { id: 'from', header: '来源', cell: (e) => e.from },
              { id: 'to', header: '目标', cell: (e) => e.to },
            ]}
          />
        </Card>
      </Stack>
    </main>
  )
}
