import { useState } from 'react'
import { DialogLift } from '@foldlight/ui/animation'
import { Shimmer } from '@foldlight/ui/effects'
import { Fireworks } from '@foldlight/ui/particles'
import { wallet } from '@foldlight/ui/icons'
import { Frame, choices, money, type Options } from './frame'
import {
  Grid,
  Card,
  Stack,
  Row,
  Button,
  PageHeader,
  PaymentCard,
  BudgetCard,
  InvoiceSummary,
  ActivityList,
  Progress,
  Steps,
  Input,
  RadioGroup,
  DateRange,
  Textarea,
  Checkbox,
  FileDropzone,
  PdfViewer,
  ConfirmDialog,
  Alert,
  DataTable,
  Badge,
  Accordion,
  Drawer,
  KeyValues,
} from '@foldlight/ui/react'
const base = {
  title: '杭州项目差旅',
  kind: '交通',
  amount: 480,
  date: '2026-05-12',
  end: '2026-05-13',
  note: '客户走访',
  file: '',
}
const initial = [
  base,
  {
    ...base,
    title: '展会物料',
    kind: '采购',
    amount: 2360,
    date: '2026-05-08',
    end: '2026-05-08',
    note: '海报印刷',
  },
  {
    ...base,
    title: '工作室月租',
    kind: '场地',
    amount: 6800,
    date: '2026-05-01',
    end: '2026-05-31',
    note: '五月',
  },
]
export default function Ledger({ dark }: Options) {
  const [tab, change] = useState('费用概览'),
    [bills, save] = useState(initial),
    [chosen, view] = useState<typeof base>(),
    [confirm, ask] = useState(false)
  const [title, setTitle] = useState(''),
    [amount, setAmount] = useState(''),
    [note, setNote] = useState(''),
    [kind, setKind] = useState('交通'),
    [agree, setAgree] = useState(false),
    [file, attach] = useState<File | null>(null)
  const [date, range] = useState({ start: '2026-05-15', end: '2026-05-15' })
  const total = bills.reduce((sum, r) => sum + r.amount, 0)
  const valid =
    title.trim() &&
    Number(amount) > 0 &&
    /^\d{1,7}(\.\d{1,2})?$/.test(amount) &&
    date.start &&
    date.end &&
    date.end >= date.start &&
    agree
  const submit = () => {
    if (!valid) return
    save([
      {
        title: title.trim(),
        amount: Number(amount),
        kind,
        note,
        date: date.start,
        end: date.end,
        file: file?.name || '',
      },
      ...bills,
    ])
    setTitle('')
    setAmount('')
    setAgree(false)
    setNote('')
    attach(null)
    ask(false)
    change('费用明细')
  }
  return (
    <Frame
      glyph={wallet}
      name="栖木财务"
      theme="indigo"
      dark={dark}
      active={tab}
      change={change}
      tabs={['费用概览', '申请报销', '费用明细']}
    >
      {tab === '费用概览' ? (
        <Stack>
          <PageHeader
            title="工作室预算"
            description="费用中心 · 本期报销"
            actions={<Button onClick={() => change('申请报销')}>＋ 新增申请</Button>}
          />
          <div className="pair">
            <Stack>
              <BudgetCard
                name="运营预算 · 已占用"
                spent={total}
                limit={20000}
                actions={
                  <Button variant="quiet" onClick={() => change('费用明细')}>
                    核对明细 →
                  </Button>
                }
              />
              <Card>
                <Stack>
                  <h2>最近申请</h2>
                  <ActivityList
                    items={bills.slice(0, 4).map((r) => ({
                      title: r.title,
                      detail: r.kind + ' · ' + money(r.amount),
                      time: r.date.slice(5),
                    }))}
                  />
                </Stack>
              </Card>
            </Stack>
            <Stack>
              <Shimmer key={total} duration={1250} style={{ borderRadius: 16 }}>
                <PaymentCard issuer="工作室报销卡" holder="QIMU STUDIO" last4="0326" />
              </Shimmer>
              <Card>
                <Stack>
                  <h2>已分配额度</h2>
                  <Progress
                    label="预算占用"
                    value={Math.min(total, 20000)}
                    max={20000}
                    display={money(total)}
                  />
                  <p>可用余额 {money(20000 - total)}</p>
                </Stack>
              </Card>
            </Stack>
          </div>
          <Accordion
            items={[
              {
                label: '报销需要什么材料？',
                content: '填写用途并核对金额，可附一份 PDF 票据。仅在本地预览，不会上传。',
              },
              { label: '预算不足怎么办？', content: '核对金额并调整申请，额度不足时无法提交。' },
            ]}
          />
        </Stack>
      ) : tab === '申请报销' ? (
        <Stack>
          <Steps steps={['填写申请', '核对金额', '提交记录']} current={confirm ? 1 : 0} />
          <div className="pair">
            <Card>
              <Stack>
                <Input
                  label="报销事由"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="例如，外出拜访客户"
                />
                <RadioGroup
                  label="费用类别"
                  options={choices(['交通', '采购', '场地'])}
                  value={kind}
                  onChange={setKind}
                />
                <Input
                  label="金额（元）"
                  inputMode="decimal"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  error={
                    amount && (!/^\d{1,7}(\.\d{1,2})?$/.test(amount) || Number(amount) <= 0)
                      ? '请输入正数，最多两位小数'
                      : undefined
                  }
                />
                <DateRange value={date} onChange={range} />
                <Textarea label="补充说明" value={note} onChange={(e) => setNote(e.target.value)} />
                <Checkbox
                  label="已核对金额和日期"
                  checked={agree}
                  onChange={(e) => setAgree(e.target.checked)}
                />
                {total + Number(amount) > 20000 && (
                  <Alert tone="danger">超出可用预算 {money(20000 - total)}</Alert>
                )}
                <Row>
                  <Button
                    disabled={!valid || total + Number(amount) > 20000}
                    onClick={() => ask(true)}
                  >
                    核对申请
                  </Button>
                  <Button variant="quiet" onClick={() => change('费用概览')}>
                    暂不提交
                  </Button>
                </Row>
              </Stack>
            </Card>
            <Card>
              <Stack>
                <h2>票据附件</h2>
                <FileDropzone label="选择 PDF 票据" onFile={attach} />
                {file ? (
                  <>
                    <PdfViewer file={file} title={file.name} height={320} />
                    <Button variant="outline" onClick={() => attach(null)}>
                      移除附件
                    </Button>
                  </>
                ) : (
                  <small>选填，仅在本页预览，记录中只保留文件名。</small>
                )}
              </Stack>
            </Card>
          </div>
          <ConfirmDialog
            open={confirm}
            title="确认报销"
            confirm="提交报销"
            onClose={() => ask(false)}
            onConfirm={submit}
          >
            {confirm && (
              <InvoiceSummary items={[{ name: title + ' · ' + kind, amount: Number(amount) }]} />
            )}
          </ConfirmDialog>
        </Stack>
      ) : (
        <Stack>
          <PageHeader
            title="费用明细"
            description={bills.length + ' 笔 · ' + money(total)}
            actions={<Button onClick={() => change('申请报销')}>继续报销</Button>}
          />
          {bills.length > initial.length && (
            <DialogLift>
              <Alert tone="positive">
                <Row>
                  <Fireworks loop={false} style={{ width: 90 }} />
                  已提交「{bills[0].title}」
                </Row>
              </Alert>
            </DialogLift>
          )}
          <Card>
            <DataTable
              label="申请记录"
              rows={bills}
              rowKey={(r) => bills.indexOf(r)}
              columns={[
                {
                  id: 'title',
                  header: '事由',
                  cell: (r) => (
                    <Button variant="quiet" onClick={() => view(r)}>
                      {r.title}
                    </Button>
                  ),
                },
                { id: 'kind', header: '类别', cell: (r) => <Badge>{r.kind}</Badge> },
                { id: 'amount', header: '金额', cell: (r) => money(r.amount) },
                { id: 'date', header: '日期', cell: (r) => r.date },
              ]}
            />
          </Card>
          <Drawer open={!!chosen} title="申请详情" onClose={() => view(undefined)}>
            {chosen && (
              <KeyValues
                entries={[
                  ['事由', chosen.title],
                  ['金额', money(chosen.amount)],
                  ['日期', chosen.date + ' 至 ' + chosen.end],
                  ['说明', chosen.note || '无'],
                  ['附件', chosen.file || '无'],
                ]}
              />
            )}
          </Drawer>
        </Stack>
      )}
    </Frame>
  )
}
