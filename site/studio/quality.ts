import { toJpeg } from 'html-to-image'
import { flatten, pageOf, type StudioState, type ToolOp } from '@foldlight/ui/canvas'
import { inspect } from './inspect'

function paper() {
  const root = document.querySelector<HTMLElement>('.fs-frame .fs-paper')
  if (!root) throw Error('画布尚未就绪')
  return root
}
export async function capture() {
  const root = paper()
  const ratio = Math.min(1, 1280 / root.offsetWidth, 1800 / root.offsetHeight)
  const url = await toJpeg(root, {
    pixelRatio: 1,
    skipFonts: true,
    quality: 0.84,
    backgroundColor: '#fff',
    canvasWidth: Math.max(1, Math.round(root.offsetWidth * ratio)),
    canvasHeight: Math.max(1, Math.round(root.offsetHeight * ratio)),
    filter: (n) =>
      !(n instanceof Element && n.matches('input,textarea,select,iframe,video,[data-private]')),
  })
  if (!url.startsWith('data:image/jpeg;base64,') || url.length > 1650000)
    throw Error('截图生成失败或过大，请改用 inspect_canvas')
  return url.split(',')[1]
}
export function audit() {
  const root = paper()
  const old = root.getAttribute('style')
  try {
    return [375, 768, 1180].map((width) => {
      root.style.maxWidth = 'none'
      root.style.width = width + 'px'
      const { height, findings } = inspect()
      return { width: root.clientWidth, height, findings }
    })
  } finally {
    if (old === null) root.removeAttribute('style')
    else root.setAttribute('style', old)
  }
}
export function repairs(s: StudioState) {
  const issues = audit().flatMap((a) => a.findings)
  const ops: ToolOp[] = []
  for (const n of flatten(pageOf(s).children)) {
    const over = issues.some(
      (f) => f.id === n.id && ['内容超出画布或图层', '文字可能被截断'].includes(f.issue),
    )
    if (!over) continue
    if (n.width) ops.push({ action: 'update', id: n.id, patch: { width: 0 } })
    else if (n.kind === 'Grid' && (n.columns || 1) > 1)
      ops.push({ action: 'update', id: n.id, patch: { columns: 1 } })
  }
  return ops
}
