import { useState } from 'react'
import {
  Badge,
  Card,
  Grid,
  KeyValues,
  PageHeader,
  RadioGroup,
  Stack,
  Switch,
} from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const [role, set] = useState('访客'),
    [limited, limit] = useState(true),
    [allowed, allow] = useState(false)
  return (
    <main>
      <Stack>
        <PageHeader title="访问策略" description="模拟数据" />
        <Grid minWidth={260}>
          <Card>
            <Stack>
              <h2>角色与范围</h2>
              <RadioGroup
                label="测试身份"
                value={role}
                onChange={set}
                options={['访客', '成员', '主管'].map((value) => ({ value, label: value }))}
              />
              <Switch label="仅主管可导出" checked={limited} onChange={() => limit(!limited)} />
              <Switch label="访客可阅读" checked={allowed} onChange={() => allow(!allowed)} />
            </Stack>
          </Card>
          <Card>
            <h2>规则预览 · {role}</h2>
            <KeyValues
              entries={['查看', '编辑', '导出'].map((label, i) => {
                const ok = role === '主管' || (role === '成员' ? i < 2 || !limited : !i && allowed)
                return [label, <Badge tone={ok ? 'positive' : 'neutral'}>{ok ? '允许' : '禁止'}</Badge>]
              })}
            />
          </Card>
        </Grid>
      </Stack>
    </main>
  )
}
