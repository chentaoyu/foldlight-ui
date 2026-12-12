import { ChatComposer } from '@chentaoyu/foldlight-ui/react'
import { useState } from 'react'

export default function Example() {
  const [value, set] = useState('')
  return (
    <>
      <ChatComposer onSend={set} />
      <p>{value}</p>
    </>
  )
}
