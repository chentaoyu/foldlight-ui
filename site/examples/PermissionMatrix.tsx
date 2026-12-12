import { useState } from 'react'
import { PermissionMatrix } from '@chentaoyu/foldlight-ui/react'
export default function Example() {
  const [v, set] = useState<Record<string, string[]>>({ 管理员: ['阅读', '编辑'], 成员: ['阅读'] })
  return (
    <PermissionMatrix
      roles={['管理员', '成员']}
      permissions={['阅读', '编辑']}
      value={v}
      onChange={set}
      locked={['管理员']}
    />
  )
}
