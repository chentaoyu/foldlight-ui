type Finding = { id: string; issue: string }
function luminance(color: string) {
  const rgb = color.match(/^rgb\((\d+), (\d+), (\d+)\)$/)
  if (!rgb) return
  return rgb.slice(1).reduce((sum, val, i) => {
    const x = Number(val) / 255
    return (
      sum + [0.2126, 0.7152, 0.0722][i] * (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)
    )
  }, 0)
}
export function inspect() {
  const root = document.querySelector<HTMLElement>('.fs-frame .fs-paper')
  if (!root) throw Error('画布尚未就绪')
  const origin = root.getBoundingClientRect()
  const findings: Finding[] = []
  const report = (id: string, issue: string) => {
    if (!findings.some((f) => id === f.id && issue === f.issue)) findings.push({ id, issue })
  }
  const siblings = new Map<Element, DOMRect[]>()
  const boxes = Array.from(root.querySelectorAll<HTMLElement>('[data-layer]'), (el) => {
    const id = el.dataset.layer!
    const r = el.getBoundingClientRect()
    const adjacent = siblings.get(el.parentElement!) || []
    if (
      adjacent.some(
        (b) =>
          Math.min(b.right, r.right) - Math.max(b.left, r.left) > 2 &&
          Math.min(b.bottom, r.bottom) - Math.max(b.top, r.top) > 2,
      )
    )
      report(id, '与同级图层重叠')
    adjacent.push(r)
    siblings.set(el.parentElement!, adjacent)
    if (
      r.right > origin.right + 1 ||
      r.left < origin.left - 1 ||
      el.scrollWidth > el.clientWidth + 1
    )
      report(id, '内容超出画布或图层')
    if (!el.textContent?.trim() && !el.querySelector('img,svg,canvas,input,button'))
      report(id, '空图层')
    if (el.querySelector('[role="alert"]')) report(id, '存在错误提示，请检查内容')
    if (el.dataset.kind === 'Button' && !el.querySelector('button')?.textContent?.trim())
      report(id, '按钮缺少名称')
    for (const text of el.querySelectorAll<HTMLElement>('span,b,strong,p,button,h1,label')) {
      if (text.closest('[data-layer]') !== el || !text.innerText?.trim() || !text.offsetWidth)
        continue
      const style = getComputedStyle(text)
      if (style.overflowX === 'hidden' && text.scrollWidth > text.clientWidth + 1)
        report(id, '文字可能被截断')
      let bg: HTMLElement | null = text
      while (bg && bg !== root && getComputedStyle(bg).backgroundColor === 'rgba(0, 0, 0, 0)')
        bg = bg.parentElement
      if (!bg) continue
      const a = luminance(style.color),
        b = luminance(getComputedStyle(bg).backgroundColor)
      if (
        a !== undefined &&
        b !== undefined &&
        (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05) <
          (parseFloat(style.fontSize) >= 24 ? 3 : 4.5)
      )
        report(id, '文字对比度偏低')
    }
    return {
      id,
      x: Math.round(r.x - origin.x),
      y: Math.round(r.y - origin.y),
      width: Math.round(r.width),
      height: Math.round(r.height),
    }
  })
  return { width: root.clientWidth, height: root.clientHeight, findings, boxes }
}
