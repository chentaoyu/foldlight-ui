import { useState } from 'react'
import { Grid, Input, Select } from '@foldlight/ui/react'

export default function Example(titleProps: { disabled?: boolean; error?: string } = {}) {
  const [name, setName] = useState('')
  return (
    <Grid>
      <Input {...titleProps} label="标题" placeholder="填写标题" />
      <Input
        label="项目名称"
        value={name}
        onChange={(e) => setName(e.target.value)}
        error={name.length > 12 ? '请缩短至 12 个字以内' : undefined}
      />
      <Select label="项目类型">
        <option>工作台</option>
        <option>品牌首页</option>
        <option>数据中台</option>
        <option>知识库</option>
        <option disabled>移动应用 · 暂未开放</option>
      </Select>
    </Grid>
  )
}
