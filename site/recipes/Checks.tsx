import { useState } from 'react'
import { Input } from '@chentaoyu/foldlight-ui/react'
export default function Example() {
  const [email, set] = useState('team@')
  return (
    <Input
      label="团队邮箱"
      type="email"
      value={email}
      onChange={(e) => set(e.target.value)}
      error={/^\S+@\S+\.\S+$/.test(email) ? undefined : '请输入完整的邮箱地址'}
    />
  )
}
