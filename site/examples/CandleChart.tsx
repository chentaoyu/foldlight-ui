import { CandleChart } from '@chentaoyu/foldlight-ui/react'
export default function Example() {
  return (
    <CandleChart
      label="样本价格"
      data={[22, 29, 25, 23, 29, 32, 25, 30].map((open, i) => ({
        label: '周' + (i + 1),
        open,
        close: open + (i % 2 ? -3 : 4),
        low: open - 4,
        high: open + 6,
      }))}
    />
  )
}
