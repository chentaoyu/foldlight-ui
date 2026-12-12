import { SmartTable } from '@chentaoyu/foldlight-ui/react'
export default function Example() {
  return (
    <SmartTable
      label="客户"
      rows={[
        { name: '青松', amount: 200 },
        { name: '蓝海', amount: 100 },
      ]}
      rowKey={(r) => r.name}
      columns={[
        { id: 'name', title: '客户', value: (r) => r.name },
        { id: 'amount', title: '金额', value: (r) => r.amount },
      ]}
    />
  )
}
