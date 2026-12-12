import { useState } from 'react'
import {
  Button,
  Card,
  Input,
  PageHeader,
  Popover,
  Row,
  Stack,
  Switch,
  Toast,
} from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const [prefs, set] = useState([true, true, false]),
    [time, edit] = useState('09:00')
  const [saved, save] = useState(false)
  return (
    <main>
      <Stack>
        <PageHeader title="通知偏好" description="模拟数据" />
        <Card>
          <Stack>
            <Row className="spread">
              <h2>订阅事件</h2>
              <Popover label="通知说明">按本地时间汇总所选事件。此处不会实际投递。</Popover>
            </Row>
            {['每日摘要', '审批结果', '费用超限'].map((label, i) => (
              <Switch
                key={label}
                label={label}
                checked={prefs[i]}
                onChange={() => {
                  set(prefs.map((p, j) => (i === j ? !p : p)))
                  save(false)
                }}
              />
            ))}
            <Input
              type="time"
              label="汇总时间"
              value={time}
              onChange={(e) => {
                edit(e.target.value)
                save(false)
              }}
            />
            <Button disabled={!time} onClick={() => save(true)}>
              保存偏好
            </Button>
            {saved && (
              <Toast onDismiss={() => save(false)}>
                {prefs.some(Boolean)
                  ? time + ' 汇总 ' + prefs.filter(Boolean).length + ' 类事件'
                  : '已关闭所有通知'}
              </Toast>
            )}
          </Stack>
        </Card>
      </Stack>
    </main>
  )
}
