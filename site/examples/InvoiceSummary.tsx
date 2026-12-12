
import { InvoiceSummary } from '@chentaoyu/foldlight-ui/react'

export default function Example() {
  return (
    <InvoiceSummary
      items={[
        { name: '月费', amount: 128 },
        { name: '增购', amount: 32 },
      ]}
    />
  )
}
