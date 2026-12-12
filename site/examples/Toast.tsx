import { useState } from 'react'
import { Toast, Button } from '@chentaoyu/foldlight-ui/react'

export default function Example() {
  const [value, set] = useState(true)
  return value ? (
    <Toast onDismiss={() => set(false)}>导出完成</Toast>
  ) : (
    <Button onClick={() => set(true)}>重新显示</Button>
  )
}
