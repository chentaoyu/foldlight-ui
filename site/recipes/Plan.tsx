import { useState } from 'react'
import { RangeField, Stat, Stack, Switch } from '@chentaoyu/foldlight-ui/react'
export default function Example() {
  const [n, set] = useState(5),
    [annual, toggle] = useState(true)
  return (
    <Stack>
      <Stat label="每月价格" value={'¥ ' + n * (annual ? 48 : 60)} />
      <RangeField label="席位" min={1} max={30} value={n} onChange={set} />
      <Switch label="年付八折" checked={annual} onChange={() => toggle(!annual)} />
    </Stack>
  )
}
