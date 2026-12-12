// Standalone Canvas 2D studies. Coordinates are in a 480 x 256 scene.
const particleDemo = (() => {
  const W = 480,
    H = 256,
    { sin, cos, sqrt, abs, PI, pow, floor, min, max, hypot } = Math,
    TAU = 2 * PI
  const marks = {},
    durations = [0, 32, 12, 10, 16, 18, 5, 1.55, 0.65, 1.55, 1.45]
  const sample = [0, 0.12, 0.18, 0.26, 0.33, 0.3, 0.26, 0.32, 0.42, 0.8, 0.35]
  let seed = 813
  const rand = () => (seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296
  const seeds = Array.from({ length: 2700 }, () => [rand(), rand(), rand(), rand(), rand()])
  const norm = (x) => max(0, min(1, x)),
    smooth = (x) => norm(x) ** 2 * (3 - 2 * norm(x))
  function pixels(n) {
    if (marks[n]) return marks[n]
    const d = document.createElement('canvas')
    d.width = W
    d.height = H
    const g = d.getContext('2d', { willReadFrequently: true })
    if (n === 9) {
      g.fillStyle = '#fff'
      g.font = '900 106px system-ui'
      g.textAlign = 'center'
      g.textBaseline = 'middle'
      g.fillText('折 光', 240, 136)
    } else {
      g.beginPath()
      g.arc(251, 128, 110, 0, TAU)
      g.clip()
      g.fillStyle = '#ffdf9d'
      g.fillRect(0, 0, W, H)
      g.beginPath()
      g.fillStyle = '#f9684a'
      g.arc(272, 83, 42, 0, TAU)
      g.fill()
      for (const [y, h, c] of [
        [126, 78, '#f0a25e'],
        [140, 100, '#4e9185'],
        [160, 36, '#174f5b'],
        [191, 65, '#092b46'],
      ]) {
        g.fillStyle = c
        g.beginPath()
        g.moveTo(100, y)
        g.bezierCurveTo(190, y + h, 300, y - h, 372, y)
        g.lineTo(372, 256)
        g.lineTo(100, 256)
        g.fill()
      }
    }
    const image = g.getImageData(0, 0, W, H).data,
      arr = []
    const step = n === 9 ? 3 : 5
    for (let y = 5; y < H; y += step)
      for (let x = 5; x < W; x += step) {
        const pos = 4 * (y * W + x)
        if (image[pos + 3] > 115)
          arr.push([x, y, 'rgb(' + image.slice(pos, pos + 3).join(',') + ')'])
      }
    return (marks[n] = arr)
  }
  const flight = (q) => [235 + 151 * sin(q * TAU), 121 - 64 * sin(2 * q * TAU + 0.3)]
  function paint(canvas, n, t, low = false, cursor = null, track = [], palette = sceneColors(), amount = 1) {
    const g = canvas.getContext('2d')
    if (!g) return
    const a = t * TAU,
      inc = low ? 2 : 1
    const box = (x, y, w, h, c, alpha = 1) => {
      g.globalAlpha = norm(alpha)
      g.fillStyle = c
      g.fillRect(x, y, w, h)
    }
    const dot = (x, y, r, c, alpha = 1) => {
      if (r < 0.15 || alpha <= 0) return
      g.globalAlpha = norm(alpha)
      g.fillStyle = c
      g.beginPath()
      g.arc(x, y, r, 0, TAU)
      g.fill()
    }
    const mist = (x, y, r, c, alpha) => {
      const grad = g.createRadialGradient(x, y, 0, x, y, r)
      grad.addColorStop(0, c)
      grad.addColorStop(1, c + '00')
      box(x - r, y - r, r * 2, r * 2, grad, alpha)
    }
    const line = (x, y, X, Y, c, alpha, w = 0.65) => {
      g.strokeStyle = c
      g.globalAlpha = norm(alpha)
      g.lineWidth = w
      g.beginPath()
      g.moveTo(x, y)
      g.lineTo(X, Y)
      g.stroke()
    }
    const spark = (x, y, r, c, alpha = 1) => {
      line(x - r, y, x + r, y, c, alpha * 0.78, 1)
      line(x, y - r * 1.65, x, y + r * 1.65, c, alpha, 1)
      dot(x, y, r * 0.26, '#fff', alpha)
    }
    const each = (N, fn) => {
      for (let i = 0; i < Math.min(seeds.length, Math.ceil(N * amount)); i += inc) fn(...seeds[i], i)
    }
    const { ink: white, sun: gold, accent: mint, sky, haze, surface, muted } = palette
    g.save()
    g.scale(canvas.width / W, canvas.height / H)
    box(0, 0, W, H, haze)
    if (n === 1 || n === 7 || n === 9) {
      mist(149, 137, 226, sky, 0.39)
      mist(289, 83, 183, sky, 0.42)
      each(148, (x, y, z, h) => dot(x * W, y * H, 0.35 + z, white, 0.35 + h * 0.6))
    }
    switch (n) {
      case 1: {
        g.translate(240, 125)
        g.rotate(-0.3)
        mist(0, 0, 100, mint, 0.42)
        each(1800, (x, y, z, h, k, i) => {
          const r = 250 * pow(x, 1.36),
            q = y > 0.76 ? z * TAU + a : (floor(z * 3) * TAU) / 3 + 5.2 * x + 1.15 * (h + k - 1) + a
          const X = r * cos(q),
            Y = 0.43 * r * sin(q) + 8 * (z - y)
          const c = r < 35 ? white : r < 85 ? gold : i % 3 ? sky : mint
          dot(X, Y, 0.4 + k * k * 1.2, c, 0.95 - 0.34 * x)
          if (i % 119 === 0) spark(X, Y, 4, c)
        })
        mist(0, 0, 32, gold, 0.85)
        mist(0, 0, 18, white, 0.95)
        spark(0, 0, 8, white)
        break
      }
      case 2: {
        mist(138, 145, 133, mint, 0.64)
        mist(353, 104, 138, gold, 0.36)
        each(1500, (x, y, z, h, k) => {
          const X = 540 * ((x + t * (k > 0.5 ? 1 : 2)) % 1) - 30
          const curve = (v) =>
            119 +
            47 * sin(v / 86 + 0.4 * cos(a)) +
            55 * sin(5.2 * y + v / 98 + 0.48 * sin(a)) +
            (z - h) * y * 31
          const Y = curve(X),
            c = y > 0.66 ? gold : y > 0.26 ? mint : sky
          line(X - 5, curve(X - 5), X, Y, c, 0.34 + k * 0.45, 0.55 + h)
          if (z > 0.8) dot(X, Y, k * 1.4, white)
        })
        break
      }
      case 3: {
        mist(352, 129, 215, mint, 0.57)
        for (let z = 0; z <= 28; z += inc)
          for (let i = -42; i <= 42; i += 1 / amount) {
            const X = 240 + i * (6 + 0.25 * z)
            if (X < 0 || X > W) continue
            const Y =
              72 +
              4.25 * z +
              31 * sin(i * 0.13 + 0.13 * z + a) +
              14 * cos(z * 0.28 - 0.26 * i - 2 * a)
            dot(X, Y, 0.8 + z * 0.039, [gold, mint, sky, sky][floor(z / 8)], 0.51 + 0.016 * z)
          }
        break
      }
      case 4: {
        mist(289, 133, 199, mint, 0.48)
        mist(70, 204, 168, mint, 0.34)
        each(132, (x, y, z, h, k) => {
          const X = x * 500 - 10 + 13 * sin(a + 8 * z),
            Y = y * 280 - 12 + 18 * cos(a + 7 * k),
            c = k > 0.38 ? mint : sky
          const alpha = 0.68 + 0.29 * cos(a + 7 * h)
          if (h > 0.9) dot(X, Y, 8 + 10 * z, c, 0.09)
          else {
            if (z > 0.48) mist(X, Y, 8 + z * 14, c, alpha * 0.54)
            dot(X, Y, 1 + 2 * z, c, alpha)
            if (z > 0.83) dot(X, Y, 1.35, white, alpha)
          }
        })
        break
      }
      case 5: {
        const [X, Y] = cursor || flight(t),
          points = []
        mist(X, Y, 175, sky, 0.6)
        each(90, (x, y, z, h, k) => {
          let dx = x * 500 + 20 * sin(a + k * 9) - X,
            dy = y * 250 + 16 * cos(a + z * 9) - Y
          const pull = 1 - 0.46 * norm(1 - hypot(dx, dy) / 172)
          points.push([X + dx * pull, Y + dy * pull, z])
        })
        points.forEach(([x, y, z], i) => {
          const near = norm(1 - hypot(x - X, y - Y) / 84)
          for (let j = 0; j < i; j++) {
            const [u, v] = points[j],
              f = norm(1 - hypot(x - u, y - v) / (low ? 112 : 84))
            if (f) line(x, y, u, v, sky, f * 0.82, 1)
          }
          if (near) line(x, y, X, Y, mint, near, 0.9)
          dot(x, y, 0.88 + 2 * z, near ? mint : sky)
        })
        spark(X, Y, 7, white)
        break
      }
      case 6: {
        const point = (p) =>
          track.length
            ? track[min(track.length - 1, floor((1 - p) * (track.length - 1)))]
            : flight(t - p * 0.29)
        const [X, Y] = point(0)
        mist(X, Y, 111, gold, 0.45)
        each(600, (x, y, z, h, k) => {
          const [u, v] = point(x),
            width = x * 35 + 7,
            c = x > 0.5 ? sky : x > 0.13 ? gold : gold
          dot(
            u + (y - h) * width,
            v + (z - k) * width,
            (0.62 + 2.1 * h) * (1 - 0.45 * x),
            c,
            1 - x * x,
          )
          if (k > 0.974) spark(u + (y - h) * width, v + (z - k) * width, 4, white, 1 - x)
        })
        mist(X, Y, 24, gold, 0.86)
        spark(X, Y, 10, white)
        break
      }
      case 7: {
        const [X, Y] = cursor || [240, 108]
        const f = 1 - (1 - t) ** 3,
          prev = 1 - (1 - max(0, t - 0.085)) ** 3
        mist(X, Y, 159, gold, 0.36 * (1 - t))
        each(230, (x, y, z, h, k) => {
          const r = 55 + 119 * y,
            q = TAU * x,
            dx = r * cos(q),
            dy = r * sin(q),
            c = k > 0.65 ? gold : k > 0.3 ? gold : sky
          const u = X + dx * f,
            v = Y + dy * f + 80 * t * t,
            alpha = norm((1 - t) * 1.54)
          line(
            X + dx * prev,
            Y + dy * prev + 80 * max(0, t - 0.085) ** 2,
            u,
            v,
            c,
            alpha * 0.77,
            0.8 + z,
          )
          dot(u, v, 1.1 + z, c, alpha)
          if (h > 0.9) spark(u, v, 4, white, alpha)
        })
        if (t === 0 || t === 1) spark(X, Y, 7, gold)
        break
      }
      case 8: {
        const f = smooth(min(t * 3, 1)),
          radius = 42 + sin(f * PI) * 8
        dot(240, 128, radius, surface)
        g.beginPath()
        g.moveTo(240, 148)
        g.bezierCurveTo(192, 117, 226, 99, 240, 118)
        g.bezierCurveTo(254, 99, 288, 117, 240, 148)
        g.fillStyle = t ? mint : muted
        g.fill()
        if (t > 0 && t < 1)
          each(44, (x, y, z, h, k, i) => {
            const r = 35 + (32 + 48 * y) * (1 - (1 - t) ** 3),
              q = x * TAU
            const u = 240 + cos(q) * r,
              v = 128 + sin(q) * r,
              c = k > 0.5 ? mint : gold
            if (i % 3 === 0) spark(u, v, 5, c, norm((1 - t) * 2))
            else dot(u, v, 1 + 2 * h, c, norm((1 - t) * 2))
          })
        break
      }
      case 9:
      case 10: {
        const arr = pixels(n)
        arr.forEach(([x, y, c], i) => {
          const [u, v, h, j] = seeds[i % seeds.length]
          if (n === 9) {
            const free = 1 - smooth(t * 1.8 - (x - 115) / 360 - h * 0.12)
            if ((low && i % 2 && free > 0.05) || (amount < 1 && u > amount)) return
            dot(
              x + free * (u - 0.35) * 336,
              y + free * (v - 0.5) * 227,
              (1.48 - 0.55 * free) * Math.max(1, amount),
              j > 0.75 ? gold : j > 0.65 ? sky : white,
              0.99 - 0.44 * free,
            )
          } else {
            const free = smooth(2 * t - (x - 140) / 270 - h * 0.14)
            if ((low && i % 2 && free > 0.05) || (amount < 1 && u > amount)) return
            const size = (5.3 - 3.9 * free) * Math.max(1, amount)
            box(
              x - free * (38 + 130 * u),
              y + free * (v - 0.5) * 150,
              size,
              size,
              c,
              1 - free * free,
            )
          }
        })
        if (n === 10 && t > 0.84) {
          g.globalAlpha = smooth((t - 0.84) / 0.16)
          g.fillStyle = white
          g.textAlign = 'center'
          g.font = '600 24px ' + palette.font
          g.fillText('折光 · 山海', 240, 139)
        }
        break
      }
    }
    g.restore()
  }
  return { paint, durations, sample }
})()
