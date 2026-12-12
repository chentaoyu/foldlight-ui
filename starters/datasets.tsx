import { useState } from 'react'
import {
  Alert,
  Button,
  Card,
  DataTable,
  Grid,
  PageHeader,
  Stack,
  Textarea,
} from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const [text, edit] = useState('年度营收,4250\n毛利率,61%')
  const [saved, save] = useState(0)
  const values = text
    .split('\n')
    .filter((s) => s.trim())
    .map((s) => s.split(',').map((v) => v.trim()))
  const bad = values.findIndex((r) => r.length !== 2 || r.some((v) => !v))
  return (
    <main>
      <Stack>
        <PageHeader title="数据集管理" description="模拟数据" />
        <Grid minWidth={260}>
          <Card>
            <Stack>
              <Textarea
                rows={7}
                label="每行一个样本，用英文逗号分隔问题和答案"
                value={text}
                onChange={(e) => {
                  edit(e.target.value)
                  save(0)
                }}
                error={bad >= 0 ? '第 ' + (bad + 1) + ' 个样本格式有误' : undefined}
              />
              <Button disabled={!values.length || bad >= 0} onClick={() => save(values.length)}>
                导入样本
              </Button>
              {saved > 0 && <Alert tone="positive">本次导入 {saved} 条</Alert>}
            </Stack>
          </Card>
          <Card>
            <h2>样本预览</h2>
            <DataTable
              label="样本"
              rows={values.map(([q, a], id) => ({ id, q, a }))}
              rowKey={(r) => r.id}
              columns={[
                { id: 'q', header: '问题', cell: (r) => r.q },
                { id: 'a', header: '答案', cell: (r) => r.a },
              ]}
            />
          </Card>
        </Grid>
      </Stack>
    </main>
  )
}
