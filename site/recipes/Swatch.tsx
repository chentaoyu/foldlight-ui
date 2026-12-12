import { useState } from 'react'
import { Input, Stack } from '@chentaoyu/foldlight-ui/react'
export default function Example() {
  const [color, set] = useState('#00aa88')
  return (
    <Stack>
      <Input label="主题色" type="color" value={color} onChange={(e) => set(e.target.value)} />
      <div style={{ height: 64, borderRadius: 12, backgroundColor: color }} />
    </Stack>
  )
}
