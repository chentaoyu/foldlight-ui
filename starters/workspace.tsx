import { useState } from 'react'
import {
  AppShell,
  SplitPane,
  Button,
  Badge,
  Stack,
  Row,
  Card,
  Grid,
  Stat,
  Trend,
  Input,
} from '@chentaoyu/foldlight-ui/react'
import { layoutDashboard, files, bookmark, users } from '@chentaoyu/foldlight-ui/icons'

const reports = ['消费行业周报', '算力成本追踪', '供应链月度观察']
export default function Workspace() {
  const [selected, set] = useState(0)
  const [saved, save] = useState<number[]>([1])
  const [notes, edit] = useState<Record<number, string>>({})
  const favorite = saved.includes(selected)
  const list = (ids: number[]) => (
    <Stack>
      {ids.length
        ? ids.map((i) => (
            <Button
              key={i}
              aria-pressed={i === selected}
              variant={i === selected ? 'primary' : 'outline'}
              onClick={() => set(i)}
            >
              {reports[i]}
            </Button>
          ))
        : '还没有收藏'}
    </Stack>
  )
  const overview = (
    <Stack>
      <Row className="spread">
        <h2>研究进度</h2>
        <Badge tone="positive">本周 · 样例</Badge>
      </Row>
      <Grid minWidth={140}>
        <Stat label="新收录" value="128" note={<Badge tone="positive">较上周 +16</Badge>} />
        <Stat label="已复核" value="106" />
        <Stat label="待复核" value="22" />
      </Grid>
      <SplitPane
        left={
          <Card>
            <h2>每日收录</h2>
            <Trend label="周一至周日收录量" values={[8, 15, 12, 21, 17, 26, 29]} />
            <Row className="spread">
              <small>周一</small>
              <small>周日</small>
            </Row>
          </Card>
        }
        right={
          <Card>
            <h2>重点跟踪</h2>
            {list([0, 1, 2])}
          </Card>
        }
      />
      <Row className="spread">
        <strong>{reports[selected]}</strong>
        <Button
          variant="outline"
          onClick={() => save(favorite ? saved.filter((i) => i !== selected) : [...saved, selected])}
        >
          {favorite ? '取消收藏' : '加入收藏'}
        </Button>
      </Row>
    </Stack>
  )
  return (
    <main>
      <AppShell
        brand="折光研究室"
        actions={<Badge>{saved.length} 篇收藏</Badge>}
        groups={[
          {
            title: '研究',
            pages: [
              { id: 'home', title: '概览', icon: layoutDashboard, content: overview },
              {
                id: 'docs',
                title: '研报批注',
                icon: files,
                content: (
                  <SplitPane
                    initial={38}
                    left={list([0, 1, 2])}
                    right={
                      <Stack>
                        <h2>{reports[selected]}</h2>
                        <Input
                          label="我的批注"
                          value={notes[selected] || ''}
                          onChange={(e) => edit({ ...notes, [selected]: e.target.value })}
                        />
                        <small>批注在当前页面保留</small>
                      </Stack>
                    }
                  />
                ),
              },
            ],
          },
          {
            title: '协作',
            pages: [
              {
                id: 'fav',
                title: '收藏夹',
                icon: bookmark,
                content: (
                  <Stack>
                    {list(saved)}
                    {saved.includes(selected) && (
                      <Button
                        variant="outline"
                        onClick={() => save(saved.filter((i) => i !== selected))}
                      >
                        移出收藏 · {reports[selected]}
                      </Button>
                    )}
                  </Stack>
                ),
              },
              {
                id: 'team',
                title: '成员',
                icon: users,
                content: (
                  <Grid>
                    <Stat label="研究员" value="6 人" />
                    <Stat label="编辑" value="2 人" />
                  </Grid>
                ),
              },
            ],
          },
        ]}
      />
    </main>
  )
}
