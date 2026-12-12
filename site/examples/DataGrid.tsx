import { useState } from 'react'
import { DataGrid } from '@chentaoyu/foldlight-ui/react'
export default function Example() {
  const [rows, set] = useState([
    { name: '笔记本', n: 41 },
    { name: '墨水', n: 23 },
  ])
  return (
    <DataGrid
      label="库存"
      rows={rows}
      rowKey={(r) => r.name}
      columns={[
        { id: 'name', title: '产品', value: (r) => r.name },
        {
          id: 'n',
          title: '数量',
          value: (r) => r.n,
          editable: true,
          validate: (v) => (/^\d{1,6}$/.test(v) ? undefined : '请输入 1 到 6 位数字'),
        },
      ]}
      onEdit={({ row, value }) => set(rows.map((r) => (r === row ? { ...r, n: Number(value) } : r)))}
    />
  )
}
