
import { DataTable } from '@chentaoyu/foldlight-ui/react'

export default function Example() {
  return (
    <DataTable
      label="团队"
      rows={[
        { id: 1, name: '张予' },
        { id: 2, name: '林然' },
      ]}
      rowKey={(r) => r.id}
      columns={[{ id: 'name', header: '成员', cell: (r) => r.name }]}
    />
  )
}
