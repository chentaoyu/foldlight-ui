import { useState } from 'react'
import {
  Card,
  PageHeader,
  Input,
  Stack,
  Row,
  Badge,
  Button,
  Alert,
  FileManager,
  RichTextEditor,
} from '@chentaoyu/foldlight-ui/react'
export default function Publisher() {
  const [draft, edit] = useState('本周内容摘要')
  const [title, name] = useState('编辑部周报')
  const [files, set] = useState<File[]>([])
  const [history, save] = useState<{ title: string; draft: string; files: File[] }[]>([])
  const [released, publish] = useState(false)
  function change() {
    publish(false)
  }
  return (
    <main>
      <Stack>
        <PageHeader
          title="内容发布台"
          description="本地演示 · 附件和版本不会上传，离开页面后清空"
          actions={<Badge>{released ? '已模拟发布' : '草稿'}</Badge>}
        />
        <Card>
          <Stack>
            <Input
              label="文章标题"
              value={title}
              onChange={(e) => {
                name(e.target.value)
                change()
              }}
            />
            <RichTextEditor
              value={draft}
              onChange={(v) => {
                edit(v)
                change()
              }}
            />
            <details>
              <summary>附件 · {files.length}</summary>
              <FileManager
                files={files}
                onChange={(v) => {
                  set(v)
                  change()
                }}
              />
            </details>
            <Row>
              <Button
                disabled={!title.trim() || !draft.trim() || released}
                onClick={() => {
                  save([...history, { title, draft, files }])
                  publish(true)
                }}
              >
                模拟发布
              </Button>
              {history.map((v, i) => (
                <Button
                  key={i}
                  variant="outline"
                  onClick={() => {
                    name(v.title)
                    edit(v.draft)
                    set(v.files)
                    change()
                  }}
                >
                  恢复版本 {i + 1}
                </Button>
              ))}
            </Row>
            {released && <Alert tone="positive">已保存第 {history.length} 版</Alert>}
          </Stack>
        </Card>
      </Stack>
    </main>
  )
}
