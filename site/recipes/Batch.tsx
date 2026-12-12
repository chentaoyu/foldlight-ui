import { useState } from 'react'
import { Row, Stack, Checkbox, Button, Alert } from '@chentaoyu/foldlight-ui/react'
export default function Example() {
  const [ids, set] = useState(['日报']),
    [done, save] = useState(false)
  const all = ['日报', '研报', '公告']
  return (
    <Stack>
      <Row>
        <Checkbox
          label="全选"
          checked={ids.length === 3}
          onChange={() => {
            set(ids.length === 3 ? [] : all)
            save(false)
          }}
        />
        <Button disabled={!ids.length} onClick={() => save(true)}>
          标为已读 ({ids.length})
        </Button>
      </Row>
      {all.map((v) => (
        <Checkbox
          key={v}
          label={v}
          checked={ids.includes(v)}
          onChange={() => {
            set(ids.includes(v) ? ids.filter((x) => x !== v) : [...ids, v])
            save(false)
          }}
        />
      ))}
      {done && <Alert tone="positive">{ids.join('、')} 已读</Alert>}
    </Stack>
  )
}
