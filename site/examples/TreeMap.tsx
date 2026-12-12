import { TreeMap } from '@chentaoyu/foldlight-ui/react'
export default function Example() {
  return (
    <TreeMap
      label="销售额"
      data={[
        { label: '服饰', value: 120 },
        { label: '家居', value: 72 },
        { label: '图书', value: 49 },
        { label: '其他', value: 23 },
      ]}
    />
  )
}
