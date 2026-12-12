import { useState } from 'react'
import { Button, Card, Dialog, Grid, Row, Stack, Trend } from '@chentaoyu/foldlight-ui/react'

export default function Landing() {
  const [open, setOpen] = useState(false)
  return (
    <main className="landing">
      <Row className="spread">
        <strong>Fieldnote / 田野笔记</strong>
        <a href="#features">了解功能 ↓</a>
      </Row>
      <section>
        <Stack>
          <h1>
            把一周的变化，
            <br />
            写进一页简报。
          </h1>
          <p>从散落的观察记录中整理趋势，给每个结论附上来源，和同事一起复核。</p>
          <Row>
            <Button onClick={() => setOpen(true)}>查看简报示例</Button>
          </Row>
        </Stack>
      </section>
      <Grid id="features">
        {[
          ['收集', '按项目保存原始记录与出处。'],
          ['对照', '选择周期，比较样本里的变化。'],
          ['复核', '带着证据回看每条结论。'],
        ].map(([title, text]) => (
          <Card key={title}>
            <h2>{title}</h2>
            <p>{text}</p>
          </Card>
        ))}
      </Grid>
      <Dialog title="本周观察 · 模拟数据" open={open} onClose={() => setOpen(false)}>
        <p>本周新增 42 份观察，周五最多，共 10 份。</p>
        <Trend label="每日新增 3、6、4、7、10、5、7 份" values={[3, 6, 4, 7, 10, 5, 7]} />
      </Dialog>
    </main>
  )
}
