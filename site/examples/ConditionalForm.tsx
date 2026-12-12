import { useState } from 'react'
import { ConditionalForm } from '@chentaoyu/foldlight-ui/react'
export default function Example() {
  const [v, set] = useState('')
  return (
    <>
      <ConditionalForm
        fields={[
          { id: 'kind', label: '账户类型', required: true, options: ['企业', '个人'] },
          { id: 'org', label: '企业名称', required: true, when: { field: 'kind', equals: '企业' } },
          { id: 'email', type: 'email', label: '邮箱', required: true },
        ]}
        onSubmit={(data) => set(JSON.stringify(data))}
      />
      <output>{v}</output>
    </>
  )
}
