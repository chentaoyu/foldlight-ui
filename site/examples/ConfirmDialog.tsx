import { useState } from 'react'
import { Button, ConfirmDialog } from '@chentaoyu/foldlight-ui/react'

export default function Example() {
  const [value, set] = useState(false)
  return (
    <>
      <Button onClick={() => set(true)}>恢复设置</Button>
      <ConfirmDialog
        title="恢复默认设置"
        open={value}
        onClose={() => set(false)}
        onConfirm={() => set(false)}
      >
        将清空当前偏好。
      </ConfirmDialog>
    </>
  )
}
