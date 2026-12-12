import { useEffect, useState } from 'react'
import { Crossfade } from '@foldlight/ui/animation'
import { SilkWaves } from '@foldlight/ui/effects'
import { DotWave } from '@foldlight/ui/particles'
import { chartCandlestick } from '@foldlight/ui/icons'
import { Frame, type Options, series } from './frame'
import {
  Stack,
  Grid,
  Card,
  Row,
  Badge,
  Button,
  PageHeader,
  Select,
  Trend,
  Heatmap,
  TreeMap,
  KeyValues,
  DualAxisChart,
  CandleChart,
  RangeField,
  NoteEditor,
  TagEditor,
  Popover,
  Skeleton,
  Alert,
  DataTable,
} from '@foldlight/ui/react'
const names = ['青峰能源', '林野科技', '南岛物流']
const prices = [
  72, 74, 73, 70, 71, 74, 78, 75, 76, 81, 80, 84, 83, 79, 78, 76, 82, 81, 86, 85, 89, 92, 90, 88,
  89, 93, 97, 95, 99, 102, 101,
]
export default function Prism({ dark }: Options) {
  const [tab, change] = useState('自选行情'),
    [asset, pick] = useState(0),
    [span, setSpan] = useState(20),
    [loading, setLoading] = useState(false)
  const [note, write] = useState('观察成交量与价格的变化。'),
    [tags, tag] = useState(['跟踪']),
    [log, save] = useState<{ name: string; memo: string; tags: string }[]>([])
  useEffect(() => {
    if (loading) {
      const t = setTimeout(() => setLoading(false), 850)
      return () => clearTimeout(t)
    }
  }, [loading, asset])
  const data = prices
    .slice(1)
    .map((v, i) => {
      const adjust = (n: number, j: number) => n + asset * (Math.round(7 * Math.sin(j * 0.47)) - 16)
      const open = adjust(prices[i], i),
        close = adjust(v, i + 1)
      return {
        open,
        close,
        high: Math.max(open, close) + 2 + (i % 3),
        low: Math.min(open, close) - 2 - (i % 2),
        label: 'T' + (i + 1),
      }
    })
    .slice(-span)
  const last = data.at(-1)!
  return (
    <Frame
      name="棱镜研究"
      glyph={chartCandlestick}
      theme="cobalt"
      dark={dark}
      active={tab}
      change={change}
      tabs={['自选行情', '行业分布', '研究笔记']}
    >
      {tab === '自选行情' ? (
        <Stack>
          <PageHeader
            title={names[asset]}
            description="演示行情 · 价格单位为元"
            actions={
              <Row>
                <Select
                  label={null}
                  aria-label="切换标的"
                  value={String(asset)}
                  onChange={(e) => {
                    pick(Number(e.target.value))
                    setLoading(true)
                  }}
                >
                  {names.map((s, i) => (
                    <option value={i} key={s}>
                      {s}
                    </option>
                  ))}
                </Select>
                <Button onClick={() => change('研究笔记')}>记录观察</Button>
              </Row>
            }
          />
          {loading ? (
            <Card>
              <Skeleton label="载入行情" lines={10} />
            </Card>
          ) : (
            <>
              <div className="pair">
                <Card>
                  <Stack>
                    <div className="sample-between">
                      <h2>日线走势</h2>
                      <Badge>{span} 个交易日</Badge>
                    </div>
                    <CandleChart key={asset + '-' + span} label="日线价格" data={data} />
                    <RangeField
                      label="观察周期"
                      unit=" 日"
                      min={5}
                      max={30}
                      step={5}
                      value={span}
                      onChange={setSpan}
                    />
                  </Stack>
                </Card>
                <Stack>
                  <SilkWaves className="lead" opacity={0.22} speed={0.4}>
                    <small>最新收盘</small>
                    <Crossfade key={asset}>
                      <strong className="amount">{last.close.toFixed(2)}</strong>
                    </Crossfade>
                    <span>区间变化 {((last.close / data[0].open - 1) * 100).toFixed(2)}%</span>
                    <Trend label="收盘变化" values={data.map((p) => p.close)} />
                  </SilkWaves>
                  <Card>
                    <Stack>
                      <div className="sample-between">
                        <h2>当日数据</h2>
                        <Popover label="口径">以最近一个模拟交易日的收盘价计算区间变化。</Popover>
                      </div>
                      <KeyValues
                        entries={[
                          ['开盘', last.open],
                          ['最高', last.high],
                          ['最低', last.low],
                          ['收盘', last.close],
                        ]}
                      />
                    </Stack>
                  </Card>
                </Stack>
              </div>
              <Card>
                <h2>价格与成交量</h2>
                <DualAxisChart
                  label="量价对照"
                  leftLabel="收盘价"
                  rightLabel="成交量 · 万股"
                  data={data.map((d, i) => ({
                    label: d.label,
                    left: d.close,
                    right: 80 + (((i + asset) * 13) % 45) + Math.abs(d.close - d.open) * 12,
                  }))}
                />
              </Card>
            </>
          )}
        </Stack>
      ) : tab === '行业分布' ? (
        <Stack>
          <PageHeader title="行业分布" description="样本组合 · 按市值统计" />
          <Grid minWidth={340}>
            <Card>
              <h2>持仓占比 · %</h2>
              <TreeMap
                label="行业权重"
                data={series(
                  ['能源', '软件', '物流', '消费', '制造', '其他'],
                  [28, 24, 18, 14, 10, 6],
                )}
              />
            </Card>
            <Card>
              <Stack>
                <Row>
                  <DotWave style={{ width: 80 }} density={65} />
                  <h2>月度活跃度</h2>
                </Row>
                <Heatmap
                  label="各行业换手率 · %"
                  columns={['一月', '二月', '三月', '四月']}
                  rows={['能源', '软件', '物流', '消费', '制造'].map((label, i) => ({
                    label,
                    values: [21 + i, 16 + i * 6, 40 - i * 5, 19 + i * 3],
                  }))}
                />
              </Stack>
            </Card>
          </Grid>
        </Stack>
      ) : (
        <Stack>
          <PageHeader title="研究笔记" description={names[asset] + ' · ' + span + ' 日观察'} />
          <Card>
            <Stack>
              <NoteEditor label="本期观察" value={note} onChange={write} />
              <TagEditor label="研究标签" value={tags} onChange={tag} />
              <Row>
                <Button
                  disabled={!note.trim()}
                  onClick={() => {
                    save([{ name: names[asset], memo: note.trim(), tags: tags.join('、') }, ...log])
                    write('')
                  }}
                >
                  保存笔记
                </Button>
                <Button variant="quiet" onClick={() => change('自选行情')}>
                  返回行情
                </Button>
              </Row>
            </Stack>
          </Card>
          {log.length > 0 && (
            <>
              <Alert tone="positive">已保存 {log.length} 条笔记</Alert>
              <Card>
                <DataTable
                  label="笔记记录"
                  rows={log}
                  rowKey={(r) => log.indexOf(r)}
                  columns={[
                    { id: 'name', header: '标的', cell: (r) => r.name },
                    { id: 'memo', header: '内容', cell: (r) => r.memo },
                    { id: 'tags', header: '标签', cell: (r) => r.tags },
                  ]}
                />
              </Card>
            </>
          )}
        </Stack>
      )}
    </Frame>
  )
}
