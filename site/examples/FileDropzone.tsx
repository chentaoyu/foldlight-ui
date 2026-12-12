import { FileDropzone } from '@chentaoyu/foldlight-ui/react'
import { useState } from 'react'

export default function Example() {
  const [name, set] = useState('')
  return (
    <>
      <FileDropzone onFile={(f) => set(f.name)} />
      <p>{name}</p>
    </>
  )
}
