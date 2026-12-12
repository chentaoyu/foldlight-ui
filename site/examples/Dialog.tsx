import { useState } from 'react'
import { Button, Dialog } from '@chentaoyu/foldlight-ui/react'

export default function Example() {
  const [value, set] = useState(false)
  return (
    <>
      <Button onClick={() => set(true)}>打开详情</Button>
      <Dialog title="订单详情" open={value} onClose={() => set(false)}>
        已完成结算。
      </Dialog>
    </>
  )
}
