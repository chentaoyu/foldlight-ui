import { useState } from 'react'
import { SlideForward } from '@foldlight/ui/animation'
import { Aurora } from '@foldlight/ui/effects'
import { ParticleSphere } from '@foldlight/ui/particles'
import { Frame, type Options } from './frame'
import { layers, panelTop, activity, send } from '@foldlight/ui/icons'
import {
  Card,
  Row,
  Stack,
  Button,
  Badge,
  Alert,
  AppShell,
  PageBuilder,
  PageCanvas,
  WorkflowCanvas,
  NetworkGraph,
  Gauge,
  PageHeader,
  Grid,
  Switch,
  type Workflow,
} from '@foldlight/ui/react'
import { starterPage } from '@foldlight/ui/studio'
const seed = {
  ...starterPage,
  title: '夏日市集 · 招募进度',
  blocks: starterPage.blocks.map((b, i) => ({
    ...b,
    title: ['展位总数', '申请团队', '审核进度', '最近两周报名', '报名来源'][i],
    value: ['120', '186', '72%', '2,6,4,9,8,14,11,23,19,28,31,27,36,43', '社群:91,海报:62,官网:33'][
      i
    ],
  })),
}
const nodes = ['编辑', '内容复核', '发布'].map((label, i) => ({
  label,
  id: 's' + i,
  x: 18 + i * 218,
  y: 94,
}))
export default function Stage({ dark }: Options) {
  const [page, set] = useState({ ...seed, mode: dark ? ('dark' as const) : ('light' as const) }),
    [version, publish] = useState(''),
    [checked, confirm] = useState(false)
  const [flow, update] = useState<Workflow>({
    nodes,
    edges: [
      { from: 's0', to: 's1' },
      { from: 's1', to: 's2' },
    ],
  })
  const record = JSON.stringify({ page, flow })
  const live = record === version
  const preview = (
    <Stack>
      <Aurora className="sample-banner" opacity={0.25}>
        <PageHeader
          title="展会发布台"
          description="在页面编辑中修改展板，核对后模拟发布。"
          actions={<Badge tone={live ? 'positive' : 'neutral'}>{live ? '已发布' : '草稿'}</Badge>}
        />
      </Aurora>
      <SlideForward>
        <PageCanvas page={page} />
      </SlideForward>
    </Stack>
  )
  const review = (
    <Stack>
      <PageHeader title="发布检查" description="仅更新本地演示状态，无外部发布。" />
      <Grid minWidth={270}>
        <Card>
          <Stack>
            <Gauge label="发布准备度" value={live ? 100 : checked ? 80 : 50} />
            <Switch label="内容与流程已复核" checked={checked} onChange={() => confirm(!checked)} />
            <Button disabled={!checked || live} onClick={() => publish(record)}>
              模拟发布
            </Button>
          </Stack>
        </Card>
        <Card>
          <Stack>
            <h2>审核依赖</h2>
            <NetworkGraph label="当前流程" nodes={flow.nodes} edges={flow.edges} />
          </Stack>
        </Card>
      </Grid>
      {live && (
        <Alert tone="positive">
          <Row>
            <ParticleSphere style={{ width: 100 }} density={75} />
            展板已发布 · {page.title}
          </Row>
        </Alert>
      )}
    </Stack>
  )
  return (
    <Frame name="展台空间" glyph={layers} theme="amber" dark={dark}>
      <AppShell
        brand="夏日市集"
        actions={
          <Row>
            <Badge>{page.blocks.length} 个区块</Badge>
          </Row>
        }
        groups={[
          {
            title: '活动管理',
            pages: [
              { id: 'view', title: '展板预览', content: preview, icon: panelTop },
              {
                id: 'edit',
                title: '页面编辑',
                content: (
                  <PageBuilder
                    initial={page}
                    onChange={(v) => {
                      set(v)
                      confirm(false)
                    }}
                  />
                ),
                icon: layers,
              },
              {
                id: 'flow',
                title: '审批流程',
                content: (
                  <WorkflowCanvas
                    value={flow}
                    onChange={(v) => {
                      update(v)
                      confirm(false)
                    }}
                    label="市集审批"
                  />
                ),
                icon: activity,
              },
              { id: 'check', title: '发布检查', content: review, icon: send },
            ],
          },
        ]}
      />
    </Frame>
  )
}
