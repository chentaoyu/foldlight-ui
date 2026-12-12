import { CompareChart } from '@chentaoyu/foldlight-ui/react'
export default function Example() {
  return (
    <CompareChart
      label="季度对比"
      labels={['Q1', 'Q2', 'Q3', 'Q4']}
      series={[
        { name: '本年', values: [8, 11, 9, 14] },
        { name: '上年', values: [6, 8, 11, 10] },
      ]}
    />
  )
}
