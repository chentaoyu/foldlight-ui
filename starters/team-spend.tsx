import { useState } from 'react'
import {
  BarChart,
  BudgetCard,
  Button,
  Card,
  Dialog,
  Grid,
  Input,
  PageHeader,
  Stack,
} from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const [teams, set] = useState(
    ['设计组', '研发组', '运营组'].map((name, i) => ({
      name,
      spent: [3480, 8560, 3810][i],
      limit: [5000, 8000, 6000][i],
    })),
  )
  const [index, pick] = useState(-1),
    [limit, edit] = useState('')
  return (
    <main>
      <Stack>
        <PageHeader title="团队费用" description="模拟数据" />
        <Grid minWidth={200}>
          {teams.map((t, i) => (
            <BudgetCard
              key={t.name}
              {...t}
              actions={
                <Button
                  variant="outline"
                  onClick={() => {
                    pick(i)
                    edit(String(t.limit))
                  }}
                >
                  调整预算
                </Button>
              }
            />
          ))}
        </Grid>
        <Card>
          <h2>部门支出 · 元</h2>
          <BarChart
            label="支出"
            data={teams.map((t) => ({
              label: t.name,
              value: t.spent,
              color: t.spent > t.limit ? 'var(--vc-danger)' : undefined,
            }))}
          />
        </Card>
        <Dialog open={index >= 0} title={teams[index]?.name + ' · 预算'} onClose={() => pick(-1)}>
          <Stack>
            <Input
              type="number"
              label="新预算（元）"
              min={1}
              value={limit}
              onChange={(e) => edit(e.target.value)}
            />
            <Button
              disabled={Number(limit) <= 0 || !Number.isSafeInteger(Number(limit))}
              onClick={() => {
                set(teams.map((t, i) => (i === index ? { ...t, limit: Number(limit) } : t)))
                pick(-1)
              }}
            >
              保存预算
            </Button>
          </Stack>
        </Dialog>
      </Stack>
    </main>
  )
}
