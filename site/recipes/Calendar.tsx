import { Grid, Input } from '@chentaoyu/foldlight-ui/react'
export default function Example() {
  return (
    <Grid minWidth={140}>
      <Input label="发布日期" type="date" defaultValue="2026-12-18" />
      <Input label="时间" type="time" defaultValue="09:30" />
    </Grid>
  )
}
