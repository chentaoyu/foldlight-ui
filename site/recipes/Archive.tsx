import { useState } from 'react'
import { Button, ConfirmDialog, Alert, Row } from '@chentaoyu/foldlight-ui/react'
export default function Example() {
  const [open, toggle] = useState(false),
    [done, set] = useState(false)
  return done ? (
    <Row>
      <Alert tone="positive">项目已归档</Alert>
      <Button variant="outline" onClick={() => set(false)}>
        撤销
      </Button>
    </Row>
  ) : (
    <>
      <Button variant="danger" onClick={() => toggle(true)}>
        归档项目
      </Button>
      <ConfirmDialog
        title="归档此项目？"
        open={open}
        onClose={() => toggle(false)}
        onConfirm={() => {
          set(true)
          toggle(false)
        }}
      >
        归档后可恢复。
      </ConfirmDialog>
    </>
  )
}
