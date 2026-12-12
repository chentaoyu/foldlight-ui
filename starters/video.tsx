import { useState } from 'react'
import {
  ActivityList,
  Button,
  Card,
  Grid,
  PageHeader,
  Progress,
  Segmented,
  Stack,
} from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const [site, pick] = useState(0)
  const sites = ['东区展厅', '西区走廊', '南区仓库']
  const [checked, set] = useState<number[]>([])
  return (
    <main>
      <Stack>
        <PageHeader title="视频巡检" description="模拟数据" />
        <Grid minWidth={275}>
          <Card>
            <Stack>
              <h2>{sites[site]} · 画面示意</h2>
              <svg
                viewBox="0 0 360 198"
                role="img"
                aria-label={sites[site] + ' 示意图'}
                style={{ background: 'var(--vc-canvas)', borderRadius: 'var(--vc-radius)' }}
              >
                <path
                  d="M0 0L120 60H240L360 0M0 198L120 123H240L360 198M120 60V123M240 60V123"
                  stroke="var(--vc-muted)"
                  fill="none"
                />
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <path
                    key={i}
                    d={'M' + i * 72 + ' 198L' + (120 + 24 * i) + ' 123'}
                    stroke="var(--vc-rule)"
                  />
                ))}
                <rect
                  x={30 + site * 92}
                  y={65 + site * 10}
                  width="58"
                  height="75"
                  rx="4"
                  fill="var(--fl-soft)"
                  stroke="var(--vc-accent)"
                />
                <text x="16" y="24" fill="var(--vc-ink)" fontSize="12">
                  CAM 0{site + 1}　/　DEMO
                </text>
              </svg>
              <Segmented
                label="巡检点"
                value={String(site)}
                onChange={(v) => pick(+v)}
                options={sites.map((label, i) => ({ label, value: String(i) }))}
              />
            </Stack>
          </Card>
          <Card>
            <Stack>
              <h2>巡检记录</h2>
              <Progress label="已检查" value={checked.length} max={sites.length} />
              <ActivityList
                items={sites.map((title, i) => ({
                  title,
                  detail: checked.includes(i) ? '已检查' : '待检查',
                  time: '0' + (i + 7) + ':30',
                }))}
              />
              <Button disabled={checked.includes(site)} onClick={() => set([...checked, site])}>
                确认检查
              </Button>
            </Stack>
          </Card>
        </Grid>
      </Stack>
    </main>
  )
}
