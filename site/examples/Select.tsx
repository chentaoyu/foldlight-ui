import { Select, Grid } from '@chentaoyu/foldlight-ui/react'
export default function Example() {
  return (
    <Grid>
      <Select label="区域" defaultValue="华南">
        <optgroup label="国内">
          <option>华东</option>
          <option>华南</option>
          <option>华北</option>
          <option disabled>西北 · 暂无服务</option>
        </optgroup>
        <optgroup label="海外">
          <option>亚太</option>
          <option>欧洲</option>
        </optgroup>
      </Select>
      <Select label="关注指标" multiple defaultValue={['营收', '毛利']}>
        <option>营收</option>
        <option>毛利</option>
        <option>现金流</option>
      </Select>
      <Select label="数据源" disabled>
        <option>只读样本</option>
      </Select>
    </Grid>
  )
}
