import React, { useMemo, useState } from 'react'
import { Card, Button, Select, Switch, Table } from '@foldlight/ui'
const locations = { all: '所有仓库', east: '华东仓', south: '华南仓', north: '华北仓' }
const items = Array.from({ length: 10000 }, (_, i) => ({
  code: 'S' + String(10001 + i),
  product: ['竹制笔筒', '记事本', '折叠灯', '文件夹', '台历'][i % 5],
  zone: (['east', 'south', 'north'] as const)[i % 3],
  stock: (i * 61) % 299,
  bin: 'A-' + ((i % 98) + 1),
})).map((row) => ({ ...row, warehouse: locations[row.zone] }))
const columns = [
  { key: 'code', title: '货号' },
  { key: 'product', title: '品名' },
  { key: 'warehouse', title: '仓库' },
  { key: 'bin', title: '货位' },
  { key: 'stock', title: '可用量' },
]
function download(rows: object[]) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(rows, null, 2)], { type: 'application/json' }),
  )
  a.download = 'stock.json'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}
export default function App() {
  const [zone, setZone] = useState(['all']),
    [low, setLow] = useState(false),
    [selected, select] = useState<object[]>([])
  const rows = useMemo(
    () => items.filter((r) => (zone[0] === 'all' || zone[0] === r.zone) && (!low || r.stock < 20)),
    [zone, low],
  )
  return (
    <main className="inventory">
      <header>
        <small>STOCK　/　今日库存</small>
        <h1>库存核查</h1>
      </header>
      <Card>
        <div className="tools">
          <Select
            label="库存范围"
            options={locations}
            value={zone}
            clearable={false}
            onValueChange={(v) => {
              setZone(v)
              select([])
            }}
          />
          <Switch
            label="仅看不足 20 件"
            checked={low}
            confirm={false}
            fail={false}
            onChange={(_, v) => {
              setLow(Boolean(v))
              select([])
            }}
          />
          <Button
            label={'导出已选 · ' + selected.length}
            icon="download"
            state={selected.length ? 'normal' : 'disabled'}
            onClick={() => download(selected)}
          />
        </div>
        <p>范围内 {rows.length.toLocaleString()} 条记录 · 点击可用量排序</p>
        <Table
          label="库存记录"
          columns={columns}
          rows={rows}
          selectable
          striped
          fixed="both"
          density="compact"
          onSelectionChange={select}
        />
      </Card>
    </main>
  )
}
