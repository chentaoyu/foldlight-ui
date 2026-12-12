import { useState } from 'react'
import { Select, Button, Stack, Alert } from '@chentaoyu/foldlight-ui/react'
export default function Example() {
  const [done, set] = useState(false)
  return (
    <Stack>
      <Select label="选择同事" multiple defaultValue={['林楠', '周心']} onChange={() => set(false)}>
        <option>林楠</option>
        <option>周心</option>
        <option>陈晗</option>
      </Select>
      <Button onClick={() => set(true)}>预览邀请</Button>
      {done && <Alert>已生成邀请预览，未发送邮件。</Alert>}
    </Stack>
  )
}
