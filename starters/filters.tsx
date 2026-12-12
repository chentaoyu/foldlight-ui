import { useState } from 'react'
import {
  PageHeader,
  Stack,
  Card,
  Button,
  DateRange,
  FilterBuilder,
  DataTable,
  type FilterGroup,
} from '@chentaoyu/foldlight-ui/react'
const fields = [
  { id: 'name', label: '项目' },
  { id: 'amount', label: '金额', numeric: true },
  { id: 'region', label: '地区' },
]
const records = [
  { name: '算力采购', amount: 8600, region: '上海', date: '2026-05-10' },
  { name: '存储服务', amount: 2400, region: '北京', date: '2026-05-15' },
  { name: '设备采购', amount: 3700, region: '杭州', date: '2026-06-03' },
  { name: '运维服务', amount: 1500, region: '上海', date: '2026-06-12' },
]
const dates = { start: '', end: '' }
const empty: FilterGroup = { mode: 'all', rules: [{ field: 'name', op: 'contains', value: '' }] }
export default function Filters() {
  const [range, setRange] = useState(dates)
  const [filters, setFilters] = useState(empty)
  const rules = filters.rules.filter((r) => r.value.trim())
  const rows = records.filter((row) => {
    if ((range.start && row.date < range.start) || (range.end && row.date > range.end)) return false
    const matches = rules.map((r) => {
      const cell = row[r.field as keyof typeof row]
      switch (r.op) {
        case 'contains':
          return String(cell).includes(r.value.trim())
        case 'equals':
          return typeof cell === 'number' ? cell === Number(r.value) : cell === r.value.trim()
        case 'gte':
          return Number(cell) >= Number(r.value)
        case 'lte':
          return Number(cell) <= Number(r.value)
      }
    })
    return !matches.length || (filters.mode === 'all' ? matches.every(Boolean) : matches.some(Boolean))
  })
  return (
    <main>
      <Stack>
        <PageHeader
          title="项目支出"
          description="先限定日期，再组合条件。空条件会跳过。"
          actions={
            <Button
              variant="outline"
              onClick={() => {
                setRange(dates)
                setFilters(empty)
              }}
            >
              重置筛选
            </Button>
          }
        />
        <Card>
          <Stack>
            <DateRange value={range} onChange={setRange} />
            <FilterBuilder fields={fields} value={filters} onChange={setFilters} />
          </Stack>
        </Card>
        <Card>
          <h2 aria-live="polite">匹配 {rows.length} 项</h2>
          <DataTable
            label="模拟支出明细"
            rows={rows}
            rowKey={(r) => r.name}
            columns={[
              { id: 'date', header: '日期', cell: (r) => r.date },
              { id: 'name', header: '项目', cell: (r) => r.name },
              { id: 'region', header: '地区', cell: (r) => r.region },
              { id: 'amount', header: '金额（元）', cell: (r) => r.amount, align: 'right' },
            ]}
          />
        </Card>
      </Stack>
    </main>
  )
}
