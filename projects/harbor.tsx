import { useState } from 'react'
import { CountUp } from '@foldlight/ui/animation'
import { Shimmer } from '@foldlight/ui/effects'
import { StarBurst } from '@foldlight/ui/particles'
import { store } from '@foldlight/ui/icons'
import { Frame, choices, money, series, type Options } from './frame'
import {
  Stack,
  Card,
  PageHeader,
  Grid,
  Button,
  Row,
  Badge,
  Select,
  CompareChart,
  DonutChart,
  Ranking,
  SparkStat,
  Funnel,
  SankeyChart,
  BarChart,
  DataGrid,
  SearchField,
  EmptyState,
  Toast,
  Segmented,
  Stat,
} from '@foldlight/ui/react'
const items = [
  '海盐手冲壶',
  '苔绿马克杯',
  '胡桃木托盘',
  '亚麻桌旗',
  '雨后香氛',
  '粗陶花器',
  '云白滤杯',
  '旅行保温杯',
]
const areas = ['所有门店', '江岸店', '梧桐店', '海湾店']
export default function Harbor({ dark }: Options) {
  const [tab, change] = useState('经营概览'),
    [shop, setShop] = useState(areas[0]),
    [period, setPeriod] = useState('本周'),
    [q, search] = useState(''),
    [saved, note] = useState('')
  const [stock, set] = useState(
    items.map((name, i) => ({
      name,
      sku: 'HS-20' + (31 + i),
      units: [72, 9, 41, 12, 53, 28, 6, 97][i],
      price: [289, 78, 169, 148, 258, 229, 89, 159][i],
    })),
  )
  const filtered = stock.filter((r) =>
    (r.name + r.sku).toLowerCase().includes(q.trim().toLowerCase()),
  )
  const factor = [1, 0.43, 0.33, 0.24][areas.indexOf(shop)] * (period === '本周' ? 1 : 0.84)
  const values = [8600, 12250, 10360, 16280, 14560, 19600, 24100].map((v) => Math.round(v * factor))
  const total = values.reduce((a, b) => a + b, 0)
  const sales = ['线上商城', '到店自提', '门店零售']
  return (
    <Frame
      name="潮屿生活"
      glyph={store}
      theme="aurora"
      dark={dark}
      active={tab}
      change={change}
      tabs={['经营概览', '渠道分析', '库存管理']}
    >
      {tab === '经营概览' ? (
        <Stack>
          <PageHeader
            title="门店经营"
            description="统计口径 · 已完成订单"
            actions={
              <Row>
                <Select
                  label={null}
                  aria-label="选择门店"
                  value={shop}
                  onChange={(e) => setShop(e.target.value)}
                >
                  {areas.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </Select>
                <Segmented
                  label="周期"
                  options={choices(['上周', '本周'])}
                  value={period}
                  onChange={setPeriod}
                />
              </Row>
            }
          />
          <Grid minWidth={165}>
            <Stat
              label="销售额"
              value={<CountUp value={total} format={(n) => money(Math.round(n))} />}
              note={<Badge tone="positive">{shop}</Badge>}
            />
            <SparkStat
              label="订单量"
              display={values.reduce((s, v) => s + Math.round(v / 126), 0)}
              values={values.map((v) => Math.round(v / 126))}
            />
            <Stat
              label="需补货商品"
              value={stock.filter((r) => r.units < 15).length + ' 款'}
              note={
                <Button variant="quiet" onClick={() => change('库存管理')}>
                  管理库存 →
                </Button>
              }
            />
          </Grid>
          <div className="pair">
            <Card>
              <Stack>
                <h2>销售走势 · 元</h2>
                <CompareChart
                  label="每日销售额"
                  labels={Array.from('一二三四五六日', (v) => '周' + v)}
                  series={[
                    { name: period, values },
                    {
                      name: '前一周',
                      values: values.map((v, i) =>
                        Math.round(v * [0.63, 0.8, 1.12, 0.75, 0.69, 0.82, 0.7][i]),
                      ),
                    },
                  ]}
                />
              </Stack>
            </Card>
            <Card>
              <Stack>
                <h2>成交渠道</h2>
                <DonutChart
                  label="渠道占比"
                  data={series(sales, [48, 19, 33])}
                  format={(v) => v + '%'}
                  center="销售额"
                />
                <Button variant="outline" onClick={() => change('渠道分析')}>
                  查看转化路径
                </Button>
              </Stack>
            </Card>
          </div>
          <Card>
            <Shimmer trigger="hover" color="#63c5a0">
              <h2>热销商品</h2>
            </Shimmer>
            <Ranking
              label="成交件数"
              data={series(
                items.slice(0, 4),
                [185, 139, 121, 98].map((v) => Math.round(v * factor)),
              )}
            />
          </Card>
        </Stack>
      ) : tab === '渠道分析' ? (
        <Stack>
          <PageHeader title="渠道分析" description="品牌全渠道 · 最近 30 天" />
          <Card>
            <h2>访客流向 · 人次</h2>
            <SankeyChart
              label="来源与去向"
              data={[
                { from: '自然搜索', to: '商品详情', value: 4600 },
                { from: '内容推荐', to: '商品详情', value: 3400 },
                { from: '内容推荐', to: '门店页', value: 2000 },
              ]}
            />
          </Card>
          <div className="pair equal">
            <Card>
              <Stack>
                <h2>线上转化</h2>
                <Funnel
                  label="购物转化"
                  data={series(
                    ['商品详情', '加入购物车', '发起结账', '付款完成'],
                    [8000, 3200, 2080, 1560],
                  )}
                />
              </Stack>
            </Card>
            <Card>
              <Stack>
                <h2>各渠道客单价 · 元</h2>
                <BarChart label="客单价" data={series(sales, [136, 178, 104])} />
              </Stack>
            </Card>
          </div>
        </Stack>
      ) : (
        <Stack>
          <PageHeader
            title="库存管理"
            description="点击可用库存修改，按回车保存。低于 15 件的商品需要补货。"
          />
          <SearchField label="搜索商品" value={q} onChange={search} placeholder="商品名或 SKU" />
          {filtered.length ? (
            <Card>
              <DataGrid
                height={350}
                label="商品库存"
                rows={filtered}
                rowKey={(r) => r.sku}
                columns={[
                  { id: 'name', title: '商品', value: (r) => r.name },
                  { id: 'sku', title: 'SKU', value: (r) => r.sku },
                  {
                    id: 'units',
                    title: '可用库存',
                    value: (r) => r.units,
                    editable: true,
                    validate: (v) => (/^\d{1,5}$/.test(v) ? undefined : '请填写 0 至 99999 的整数'),
                  },
                  { id: 'cost', title: '库存货值', value: (r) => money(r.units * r.price) },
                  { id: 'state', title: '状态', value: (r) => (r.units < 15 ? '待补货' : '充足') },
                ]}
                onEdit={({ row, value }) => {
                  set(stock.map((r) => (r === row ? { ...r, units: Number(value) } : r)))
                  note(row.name + ' 库存已更新')
                }}
              />
            </Card>
          ) : (
            <EmptyState
              title="没有匹配的商品"
              action={<Button onClick={() => search('')}>清空搜索</Button>}
            />
          )}
        </Stack>
      )}
      {saved && (
        <Toast onDismiss={() => note('')}>
          <Row>
            <StarBurst
              key={saved}
              loop={false}
              style={{ width: 56, borderRadius: 10, overflow: 'hidden' }}
            />
            {saved}
          </Row>
        </Toast>
      )}
    </Frame>
  )
}
