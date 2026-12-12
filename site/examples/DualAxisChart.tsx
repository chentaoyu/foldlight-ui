import { DualAxisChart } from '@chentaoyu/foldlight-ui/react'
export default function Example() {
  return (
    <DualAxisChart
      label="运营指标"
      leftLabel="访客数"
      rightLabel="成交率 %"
      data={[54, 62, 56, 78, 84, 59].map((left, i) => ({
        label: i + 1 + ' 月',
        left,
        right: [2, 4, 3, 2, 7, 8][i],
      }))}
    />
  )
}
