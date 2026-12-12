import { useState } from 'react'
import { AuthForm } from '@chentaoyu/foldlight-ui/react'

export default function Example() {
  const [value, set] = useState(false)
  return value ? <p>演示提交完成</p> : <AuthForm mode="login" onSubmit={() => set(true)} />
}
