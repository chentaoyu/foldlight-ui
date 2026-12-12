import { useState } from 'react'
import { Row, Checkbox, Switch } from '@chentaoyu/foldlight-ui/react'
export default function Example() {
  const [on, set] = useState(true)
  return (
    <Row>
      <Switch label="邮件" checked={on} onChange={() => set(!on)} />
      <Checkbox label="周报" disabled={!on} defaultChecked />
      <Checkbox label="月报" disabled={!on} />
    </Row>
  )
}
