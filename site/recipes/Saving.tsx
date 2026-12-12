import { useState } from 'react'
import { Button, Row, Badge } from '@chentaoyu/foldlight-ui/react'
export default function Example() {
  const [status, set] = useState('待提交')
  return (
    <Row>
      <Button
        busy={status === '提交中'}
        onClick={() => {
          set('提交中')
          setTimeout(() => set('完成'), 1400)
        }}
      >
        {status === '完成' ? '再次提交' : '提交申请'}
      </Button>
      <Badge tone={status === '完成' ? 'positive' : 'neutral'}>{status}</Badge>
    </Row>
  )
}
