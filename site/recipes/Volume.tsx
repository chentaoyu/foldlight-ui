import { useState } from 'react'
import { Stack, Segmented, BarChart } from '@chentaoyu/foldlight-ui/react'
export default function Example() {
  const [key, set] = useState('订单')
  return (
    <Stack>
      <Segmented
        label="指标"
        options={['订单', '退货'].map((value) => ({ value, label: value }))}
        value={key}
        onChange={set}
      />
      <BarChart
        label={key}
        data={['周一', '周二', '周三'].map((label, i) => ({
          label,
          value: (key === '订单' ? [24, 19, 38] : [3, 1, 2])[i],
        }))}
      />
    </Stack>
  )
}
