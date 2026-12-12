import { useState } from 'react'
import {
  Badge,
  Button,
  Card,
  DataGrid,
  PageHeader,
  Row,
  SearchField,
  Select,
  Stack,
} from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const [rows, set] = useState(() =>
    Array.from({ length: 10000 }, (_, i) => ({
      id: 'F' + String(i + 1).padStart(5, '0'),
      company: ['青禾', '晴川', '松庭', '北辰'][i % 4] + ' ' + (i + 1),
      region: ['华北', '华东', '华南'][i % 3],
      revenue: 20000 + ((i * 7919) % 150000),
      paid: 10000 + ((i * 113) % 10000),
      owner: ['苏遥', '陈澄', '林夏'][i % 3],
      day: '12/' + String(1 + (i % 28)).padStart(2, '0'),
    })),
  )
  const [query, find] = useState(''),
    [region, pick] = useState('全部'),
    [undo, remember] = useState<(typeof rows)[number]>()
  const filtered = rows.filter(
    (r) =>
      (region === '全部' || r.region === region) &&
      (r.id + r.company + r.owner).toLowerCase().includes(query.trim().toLowerCase()),
  )
  function replace(next: (typeof rows)[number]) {
    set(rows.map((r) => (r.id === next.id ? next : r)))
  }

  return (
    <main>
      <Stack>
        <PageHeader title="万行数据表" description="客户回款 · 固定首列 · 模拟数据" />
        <Card>
          <Stack>
            <Row className="spread">
              <Row>
                <SearchField label="查找客户或编号" value={query} onChange={find} />
                <Select label="区域" value={region} onChange={(e) => pick(e.target.value)}>
                  {['全部', '华东', '华北', '华南'].map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </Select>
              </Row>
              <Badge tone="positive">匹配 {filtered.length.toLocaleString('zh-CN')} 行</Badge>
            </Row>
            <DataGrid
              label="应收明细"
              rows={filtered}
              rowKey={(r) => r.id}
              height={440}
              onEdit={({ row, value, column }) => {
                remember(row)
                replace(
                  column === 'paid' ? { ...row, paid: Number(value) } : { ...row, owner: value.trim() },
                )
              }}
              columns={[
                { id: 'id', title: '编号', width: 106, group: '索引', value: (r) => r.id },
                { id: 'company', title: '客户', group: '项目', value: (r) => r.company },
                { id: 'region', title: '区域', group: '项目', value: (r) => r.region, width: 100 },
                {
                  id: 'revenue',
                  title: '合同额',
                  group: '收款情况 · 元',
                  align: 'right',
                  value: (r) => r.revenue,
                  render: (r) => r.revenue.toLocaleString(),
                },
                {
                  id: 'paid',
                  title: '已收款',
                  group: '收款情况 · 元',
                  align: 'right',
                  value: (r) => r.paid,
                  render: (r) => r.paid.toLocaleString(),
                  editable: true,
                  validate: (v, r) =>
                    /^\d+$/.test(v) && +v <= r.revenue ? undefined : '请输入不超过合同额的非负整数',
                },
                {
                  id: 'due',
                  title: '待收款',
                  group: '收款情况 · 元',
                  align: 'right',
                  value: (r) => r.revenue - r.paid,
                  render: (r) => (
                    <Badge tone={r.revenue === r.paid ? 'positive' : 'neutral'}>
                      {(r.revenue - r.paid).toLocaleString()}
                    </Badge>
                  ),
                },
                {
                  id: 'owner',
                  title: '负责人',
                  group: '跟进',
                  value: (r) => r.owner,
                  editable: true,
                  validate: (v) =>
                    v.trim() && v.trim().length <= 16 ? undefined : '负责人需填写 1 到 16 个字符',
                },
                { id: 'date', title: '回访日期', group: '跟进', value: (r) => r.day },
              ]}
            />
            <Row className="spread">
              <span className="fl-muted">点击列名排序，点 ✎ 编辑。回车保存，Esc 或移开焦点放弃。</span>
              <Button
                variant="outline"
                disabled={!undo}
                onClick={() => {
                  if (undo) replace(undo)
                  remember(undefined)
                }}
              >
                撤销上次修改
              </Button>
            </Row>
          </Stack>
        </Card>
      </Stack>
    </main>
  )
}
