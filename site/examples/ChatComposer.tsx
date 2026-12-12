import { ChatComposer } from '@foldlight/ui/react'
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
