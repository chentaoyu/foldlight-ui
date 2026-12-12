import { useState } from 'react'
import {
  Alert,
  Button,
  Card,
  Dialog,
  PageHeader,
  Row,
  Stack,
  Switch,
} from '@chentaoyu/foldlight-ui/react'

const labels = ['导出数据', '编辑预算', '管理成员']
export default function Settings() {
  const [saved, setSaved] = useState([true, false, false])
  const [draft, setDraft] = useState(saved)
  const [open, setOpen] = useState(false)
  const [success, setSuccess] = useState(false)
  const changes = labels.flatMap((name, i) =>
    draft[i] === saved[i] ? [] : [(draft[i] ? '开启' : '关闭') + name],
  )
  return (
    <main>
      <Stack>
        <PageHeader title="团队权限" description="研究组 · 8 位成员 · 模拟数据" />
        <Card>
          <Stack>
            <details>
              <summary>继承自组织</summary>
              <Switch label="查看共享文档" disabled checked />
            </details>
            {labels.map((label, i) => (
              <Switch
                key={label}
                label={label}
                checked={draft[i]}
                onChange={() => {
                  setSuccess(false)
                  setDraft(draft.map((value, j) => (i === j ? !value : value)))
                }}
              />
            ))}
            <Row>
              <Button disabled={!changes.length} onClick={() => setOpen(true)}>
                检查变更
              </Button>
              <Button variant="outline" disabled={!changes.length} onClick={() => setDraft(saved)}>
                取消修改
              </Button>
            </Row>
            {success && <Alert tone="positive">已在当前预览保存权限</Alert>}
          </Stack>
        </Card>
        <Dialog open={open} onClose={() => setOpen(false)} title="核对权限">
          <Stack>
            <p>对 8 位成员生效</p>
            <ul>
              {changes.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <Button
              onClick={() => {
                setSaved(draft)
                setSuccess(true)
                setOpen(false)
              }}
            >
              确认保存
            </Button>
          </Stack>
        </Dialog>
      </Stack>
    </main>
  )
}
