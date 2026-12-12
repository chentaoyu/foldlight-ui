import { useState } from 'react'
import { Grid, Select } from '@chentaoyu/foldlight-ui/react'
export default function Example() {
  const [area, set] = useState('华东')
  return (
    <Grid minWidth={120}>
      <Select label="区域" value={area} onChange={(e) => set(e.target.value)}>
        <option>华东</option>
        <option>华南</option>
      </Select>
      <Select label="城市" key={area}>
        {(area === '华东' ? ['上海', '杭州'] : ['广州', '深圳']).map((v) => (
          <option key={v}>{v}</option>
        ))}
      </Select>
    </Grid>
  )
}
