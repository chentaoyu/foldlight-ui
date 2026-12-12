import { FilterBuilder } from '@chentaoyu/foldlight-ui/react'
import { useState } from 'react'
import type { FilterGroup } from '@chentaoyu/foldlight-ui/react'
export default function Example() {
  const [group, set] = useState<FilterGroup>({ mode: 'all', rules: [] })
  return (
    <>
      <FilterBuilder
        fields={[
          { id: 'price', label: '价格', numeric: true },
          { id: 'name', label: '名称' },
        ]}
        value={group}
        onChange={set}
      />
      <p>{JSON.stringify(group)}</p>
    </>
  )
}
