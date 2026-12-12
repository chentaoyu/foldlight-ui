import { useState } from 'react'
import {
  PageHeader,
  TreeView,
  SmartTable,
  Stat,
  Card,
  Stack,
  SplitPane,
  Badge,
  Button,
  Row,
} from '@chentaoyu/foldlight-ui/react'
const tables = [
  { id: 'sales', label: '交易明细', fields: ['交易编号', '成交时间', '金额'] },
  { id: 'users', label: '用户画像', fields: ['用户编号', '所在城市', '加入时间'] },
  { id: 'items', label: '商品目录', fields: ['商品编号', '名称', '分类'] },
]
export default function Warehouse() {
  const [id, pick] = useState('sales')
  const [checked, run] = useState<string[]>([])
  const table = tables.find((t) => t.id === id)
  const fields = (table ? [table] : tables).flatMap((t) =>
    t.fields.map((field, i) => ({
      id: t.id + i,
      name: field,
      table: t.label,
      missing: t.id === 'users' && i === 1 ? 14 : 0,
    })),
  )
  const missing = fields.reduce((n, f) => n + f.missing, 0)
  return (
    <main>
      <Stack>
        <PageHeader
          title="数据目录"
          description="数据中台 · 模拟字段字典与质量检查"
          actions={<Badge>3 张表 · 9 个字段</Badge>}
        />
        <SplitPane
          initial={28}
          left={
            <Card>
              <h2>数据域</h2>
              <TreeView
                label="数据域"
                value={id}
                onChange={pick}
                items={[{ id: 'root', label: '全部数据', children: tables }]}
              />
            </Card>
          }
          right={
            <Stack>
              <Row className="spread">
                <h2>{table?.label ?? '全部数据'}</h2>
                <Button onClick={() => run(Array.from(new Set([...checked, id])))}>执行质量检查</Button>
              </Row>
              {checked.includes(id) && (
                <Stat
                  label="空值记录"
                  value={missing}
                  note={missing ? '请核查所在城市的缺失项。' : '检查通过'}
                />
              )}
              <SmartTable
                key={id}
                label="字段"
                rows={fields}
                rowKey={(f) => f.id}
                columns={[
                  { id: 'name', title: '字段名', value: (f) => f.name },
                  { id: 'table', title: '所属表', value: (f) => f.table },
                  { id: 'missing', title: '空值数', value: (f) => f.missing },
                ]}
              />
            </Stack>
          }
        />
      </Stack>
    </main>
  )
}
