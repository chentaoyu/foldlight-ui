import { useState } from 'react'
import {
  Badge,
  Button,
  Card,
  Drawer,
  Grid,
  Input,
  PageHeader,
  Select,
  Stack,
  Switch,
} from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const [rows, set] = useState([
    { name: '春日清单', group: '全部读者', live: false },
    { name: '限时回馈', group: '回访用户', live: true },
  ])
  const [open, toggle] = useState(false),
    [name, edit] = useState(''),
    [group, pick] = useState('全部读者')
  const invalid = rows.some((r) => r.name === name.trim())
  return (
    <main>
      <Stack>
        <PageHeader
          title="营销活动"
          description="模拟数据"
          actions={
            <Button
              onClick={() => {
                edit('')
                pick('全部读者')
                toggle(true)
              }}
            >
              新建活动
            </Button>
          }
        />
        <Grid minWidth={245}>
          {rows.map((r) => (
            <Card key={r.name}>
              <Stack>
                <Badge tone={r.live ? 'positive' : 'neutral'}>{r.live ? '已排期' : '草稿'}</Badge>
                <h2>{r.name}</h2>
                <p>{r.group}</p>
                <Switch
                  label="加入发送计划"
                  checked={r.live}
                  onChange={() => set(rows.map((x) => (x === r ? { ...r, live: !r.live } : x)))}
                />
              </Stack>
            </Card>
          ))}
        </Grid>
        <Drawer title="新建活动" open={open} onClose={() => toggle(false)}>
          <Stack>
            <Input
              label="活动名称"
              value={name}
              error={invalid ? '名称已存在' : undefined}
              onChange={(e) => edit(e.target.value)}
            />
            <Select label="收件人" value={group} onChange={(e) => pick(e.target.value)}>
              <option>全部读者</option>
              <option>回访用户</option>
            </Select>
            <Button
              disabled={!name.trim() || invalid}
              onClick={() => {
                set([{ name: name.trim(), group, live: false }, ...rows])
                toggle(false)
              }}
            >
              保存草稿
            </Button>
          </Stack>
        </Drawer>
      </Stack>
    </main>
  )
}
