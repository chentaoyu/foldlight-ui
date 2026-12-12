import { Button, Row } from '@chentaoyu/foldlight-ui/react'
export default function Example() {
  return (
    <Row>
      <Button>保存</Button>
      <Button variant="outline">预览</Button>
      <Button variant="quiet">取消</Button>
      <Button variant="danger">删除</Button>
      <Button disabled>已归档</Button>
    </Row>
  )
}
