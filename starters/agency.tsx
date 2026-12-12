import { useState } from 'react'
import {
  Card,
  Grid,
  Row,
  Stack,
  Button,
  Dialog,
  ConditionalForm,
  Icon,
  Alert,
  Segmented,
} from '@chentaoyu/foldlight-ui/react'
import { aperture, blocks, panelsTopLeft, chartLine } from '@chentaoyu/foldlight-ui/icons'
const projects = [
  {
    title: '山海出行',
    kind: '产品设计',
    icon: panelsTopLeft,
    body: '把路线对比、换乘与无障碍提示放进一张行程单。',
  },
  {
    title: '潮汐研究',
    kind: '数据可视化',
    icon: chartLine,
    body: '将多地潮位与季节变化绘制在统一时间轴上。',
  },
  {
    title: '林间书房',
    kind: '产品设计',
    icon: blocks,
    body: '为独立书店设计选书、预约和到店取书流程。',
  },
]
export default function Agency() {
  const [category, filter] = useState('全部')
  const [open, toggle] = useState(false)
  const [brief, save] = useState('')
  return (
    <main className="landing">
      <Stack>
        <Row className="spread">
          <Row>
            <Icon glyph={aperture} />
            <strong>檐下设计社</strong>
          </Row>
          <Button variant="outline" onClick={() => toggle(true)}>
            项目咨询
          </Button>
        </Row>
        <section>
          <h1>
            让复杂的工具，
            <br />
            用起来更顺手。
          </h1>
          <p>我们为研究团队与独立品牌设计数字产品、服务流程和数据图表。</p>
          <Button onClick={() => toggle(true)}>描述你的项目</Button>
        </section>
        <Row className="spread">
          <h2>近期作品</h2>
          <Segmented
            label="作品筛选"
            value={category}
            onChange={filter}
            options={['全部', '产品设计', '数据可视化'].map((value) => ({ value, label: value }))}
          />
        </Row>
        <Grid minWidth={180}>
          {projects
            .filter((p) => category === '全部' || category === p.kind)
            .map((p) => (
              <Card key={p.title}>
                <Stack>
                  <Icon glyph={p.icon} size={42} />
                  <strong>{p.title}</strong>
                  <p>{p.body}</p>
                </Stack>
              </Card>
            ))}
        </Grid>
        {brief && <Alert>本地咨询草稿 · {brief}（尚未发送）</Alert>}
        <Dialog open={open} onClose={() => toggle(false)} title="项目咨询">
          <ConditionalForm
            fields={[
              { id: 'type', label: '服务类型', options: ['产品设计', '数据可视化'], required: true },
              { id: 'brief', label: '项目描述', required: true },
            ]}
            submitLabel="生成咨询草稿"
            onSubmit={(v) => {
              save(v.type + ' · ' + v.brief)
              toggle(false)
            }}
          />
        </Dialog>
      </Stack>
    </main>
  )
}
