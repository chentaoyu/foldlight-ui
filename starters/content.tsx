import { useState } from 'react'
import {
  Alert,
  Button,
  Card,
  Grid,
  NoteEditor,
  PageHeader,
  Row,
  Stack,
  TagEditor,
} from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const [saved, save] = useState({ body: '# 每周灵感\n本周精选作品已上线。', tags: ['周刊'] })
  const [draft, set] = useState(saved),
    dirty = saved !== draft
  return (
    <main>
      <Stack>
        <PageHeader title="内容编辑" description="模拟数据" />
        <Grid minWidth={265}>
          <Card>
            <NoteEditor
              label="邮件正文"
              value={draft.body}
              onChange={(body) => set({ ...draft, body })}
            />
          </Card>
          <Card>
            <Stack>
              <h2>主题标签</h2>
              <TagEditor
                label="输入标签"
                value={draft.tags}
                onChange={(tags) => set({ ...draft, tags })}
              />
              <Alert>{dirty ? '尚未保存' : '已同步到当前预览'}</Alert>
              <Row>
                <Button disabled={!dirty || !draft.body.trim()} onClick={() => save(draft)}>
                  保存修改
                </Button>
                <Button disabled={!dirty} variant="outline" onClick={() => set(saved)}>
                  还原
                </Button>
              </Row>
            </Stack>
          </Card>
        </Grid>
      </Stack>
    </main>
  )
}
