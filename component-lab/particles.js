export function createParticles({ art, dust, dlg, enabled, mode }) {
  const ratio = () => Math.min(2.5, devicePixelRatio || 1)
  let seedValue = 2147
  function rand() {
    seedValue = (seedValue * 16807) % 2147483647
    return seedValue / 2147483647
  }
  const orbit = Array.from({ length: 3200 }, () => {
    let t = rand() * 6.283,
      scatter = rand() ** 4
    return [
      t,
      (rand() - 0.5) * (11 + scatter * 94),
      (rand() - 0.5) * (14 + scatter * 65),
      rand() * 0.95 + 0.22,
      rand(),
      rand(),
    ]
  })
  let raf = 0
  function drawArt(now = performance.now()) {
    cancelAnimationFrame(raf)
    let w = art.clientWidth,
      h = art.clientHeight
    if (!w || !h) return
    let dpr = ratio(),
      s = Math.min(w / 400, h / 181),
      anim = enabled() && mode() === 0,
      phase = anim ? now / 1000 : 0
    if (art.width !== Math.round(w * dpr) || art.height !== Math.round(h * dpr)) {
      art.width = Math.round(w * dpr)
      art.height = Math.round(h * dpr)
    }
    let c = art.getContext('2d')
    c.setTransform(1, 0, 0, 1, 0, 0)
    c.clearRect(0, 0, art.width, art.height)
    c.setTransform(dpr * s, 0, 0, dpr * s, (w * dpr) / 2, (h * dpr) / 2)
    c.rotate(-0.257)
    function box(x, y, width, height, r, fill) {
      c.beginPath()
      c.roundRect(x, y, width, height, r)
      c.fillStyle = fill
      c.fill()
    }
    function ribbon(front) {
      for (let [t, x, y, r, alpha, light] of orbit) {
        let a = t + phase * 0.13,
          sin = Math.sin(a)
        if (sin >= 0 !== front) continue
        let u = Math.cos(a) * 151 + x,
          v = sin * 40 + y
        c.globalAlpha = (0.23 + 0.72 * alpha) * (0.86 + 0.14 * Math.sin(a * 9 + phase * 2))
        c.fillStyle = light > 0.8 ? '#6df4bd' : light > 0.4 ? '#14d9b6' : '#04aa98'
        c.beginPath()
        c.arc(u, v, r * 0.87, 0, Math.PI * 2)
        c.fill()
      }
      c.globalAlpha = 1
    }
    let g = c.createRadialGradient(0, 0, 5, 0, 0, 165)
    g.addColorStop(0, '#8debd657')
    g.addColorStop(1, '#c6ffef00')
    c.fillStyle = g
    c.fillRect(-175, -125, 350, 250)
    if (mode() === 0) ribbon(false)
    c.save()
    c.translate(0, anim ? Math.sin(phase * 1.35) * 2.5 : 0)
    c.transform(1, 0, -0.35, 0.96, 0, 0)
    c.shadowColor = '#0a92772b'
    c.shadowBlur = 20 * dpr * s
    c.shadowOffsetY = 10 * dpr * s
    let glass = c.createLinearGradient(-91, -20, 80, 50)
    glass.addColorStop(0, '#eafffa')
    glass.addColorStop(0.62, '#d3f5ef')
    glass.addColorStop(1, '#acf0e19c')
    box(-81, -53, 162, 110, 15, glass)
    c.shadowColor = 'transparent'
    c.lineWidth = 2
    c.strokeStyle = '#ffffffdf'
    c.stroke()
    box(-60, -27, 59, 9, 5, '#61d9c4')
    box(-60, -6, 110, 9, 5, '#ffffffcf')
    box(-60, 15, 75, 9, 5, '#ffffffde')
    c.restore()
    if (mode() === 0) {
      ribbon(true)
      for (let [x, y] of [
        [-163, -36],
        [-39, -74],
        [122, -52],
        [88, 68],
        [-133, 38],
      ]) {
        let a = 4 + Math.sin(x + phase * 2)
        c.fillStyle = '#24e4c0'
        c.beginPath()
        c.moveTo(x - a, y)
        for (let k = 1; k <= 4; k++)
          c.quadraticCurveTo(
            x,
            y,
            x - a * Math.cos((k * Math.PI) / 2),
            y - a * Math.sin((k * Math.PI) / 2),
          )
        c.fill()
      }
    }
    if (anim && !document.hidden) raf = requestAnimationFrame(drawArt)
  }
  new ResizeObserver(() => drawArt()).observe(art)
  document.addEventListener('visibilitychange', () => drawArt())
  let burstId = 0
  function stopDust() {
    cancelAnimationFrame(burstId)
    dust.hidden = true
    document.body.append(dust)
  }
  function particles(rect, enter) {
    stopDust()
    if (!enabled() || mode() !== 0) return
    if (enter) dlg.append(dust)
    dust.hidden = false
    let pad = 155,
      w = rect.width + 2 * pad,
      h = rect.height + 2 * pad,
      scale = ratio()
    dust.style.cssText =
      'width:' +
      w +
      'px;height:' +
      h +
      'px;left:' +
      (rect.left - pad) +
      'px;top:' +
      (rect.top - pad) +
      'px'
    dust.width = w * scale
    dust.height = h * scale
    let c = dust.getContext('2d')
    c.scale(scale, scale)
    let p = Array.from({ length: 850 }, () => {
      let a = rand(),
        side = rand() < 0.5 ? -1 : 1,
        b = rand() < rect.width / (rect.width + rect.height),
        x = b ? (a - 0.5) * (rect.width - 20) : (side * rect.width) / 2,
        y = b ? (side * rect.height) / 2 : (a - 0.5) * (rect.height - 20),
        angle = Math.atan2(y, x) + (rand() - 0.5) * 2,
        dist = 25 + rand() * 122
      return [
        x,
        y,
        Math.cos(angle) * dist,
        Math.sin(angle) * dist,
        rand() * 1.9 + 0.55,
        rand() * 0.24,
        rand() > 0.5 ? '#4ce7bb' : enter ? '#e3fff9' : '#00ab95',
      ]
    })
    let start = performance.now()
    function frame(now) {
      let t = (now - start) / 720
      c.clearRect(0, 0, w, h)
      if (t > 1) {
        stopDust()
        return
      }
      for (let [x, y, dx, dy, r, delay, col] of p) {
        let k = Math.min(1, Math.max(0, (t - delay) / 0.76)),
          q = enter ? (1 - k) ** 2 : k * (2 - k)
        c.fillStyle = col
        c.globalAlpha = Math.sin(k * Math.PI) ** 0.6
        c.beginPath()
        c.arc(w / 2 + x + dx * q + Math.sin(k * 6.28) * 8, h / 2 + y + dy * q, r, 0, Math.PI * 2)
        c.fill()
      }
      burstId = requestAnimationFrame(frame)
    }
    burstId = requestAnimationFrame(frame)
  }
  return { drawArt, stopDust, particles }
}
