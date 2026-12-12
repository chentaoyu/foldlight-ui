// Offline studies of the linked motion. The artwork and interface are drawn here.
const motionReferenceFrames = {
  A31: .32, A32: .44, A33: .61, A34: .39, A35: .53,
  A36: .63, A37: .33, A38: .28, A39: .3
}
const defaultRippleOrigin = [140, 106]

const motionReferenceArt = (() => {
  const width = 360, height = 192
  const paper = '#edf0ea', card = '#f8faf6', ink = '#15291f', muted = '#4b6458'
  const forest = '#173c34', sea = '#4c807a', foam = '#e1fbec', sand = '#ccad78'
  const night = '#182842', dusk = '#405275', bone = '#bfcfc3'
  const phase = (t, from, to) => clamp((t - from) / (to - from))
  const smooth = t => t * t * (3 - 2 * t)
  const layer = (content, opacity = 1, x = 0, y = 0) =>
    '<g opacity="' + opacity + '" transform="translate(' + x + ' ' + y + ')">' + content + '</g>'
  const center = (content, y, size) =>
    text(width / 2, y, content, size, foam, 'sans-serif', 650, 'text-anchor="middle"')

  function hero(entered = 1, afterDark = false) {
    const title = afterDark ? '夜航笔记' : '海岸手记'
    const subtitle = afterDark ? '灯塔熄灭之前' : '沿着潮水的边缘'
    const copy = text(23, 110, title, 26, afterDark ? foam : ink)
      + text(24, 134, subtitle, 13, afterDark ? foam : muted)
    const arch = path('M190 164V93a72 72 0 0 1 144 0v71Q334 168 330 168H194Q190 168 190 164Z', afterDark ? dusk : sea)
    const lines = repeat(5, i => {
      const x = 195 + i * 7
      return path('M' + x + ' 163C' + (x + 8) + ' 80 ' + (317 - i * 4) + ' 75 ' + (331 - i * 6) + ' 160',
        'none', '#e1fbec50', 1.1)
    })
    return bg(afterDark ? night : paper) + text(24, 29, '栖岸出版', 12, afterDark ? foam : ink)
      + arch + lines + dot(277, 81, 10, foam) + layer(copy, entered, 0, 10 * (1 - entered))
  }

  function letterIntro(t) {
    const title = ['海', '岸', '手', '记']
    const letters = repeat(title.length, i => {
      const shown = smooth(phase(t, .06 + i * .077, .23 + i * .077))
      return layer(text(126 + i * 29, 97, title[i], 22, foam), shown, 0, 7 * (1 - shown))
    })
    const exit = smooth(phase(t, .64, 1))
    const line = rect(129, 114, 102, 2, '#e1fbec55', 1)
      + rect(129, 114, 102 * phase(t, .12, .69), 2, foam, 1)
    return hero(smooth(phase(t, .73, 1)))
      + layer(bg(forest) + letters + line, 1 - exit, 0, -18 * exit)
  }

  const covers = [
    rect(102, 23, 156, 141, sea, 9) + dot(147, 63, 16, foam)
      + path('M102 107Q172 81 258 99V146Q177 97 102 141Z', forest) + text(115, 150, '潮间带', 15, foam),
    rect(102, 23, 156, 141, sand, 9)
      + path('M106 77Q164 71 212 27H253Q218 84 106 102Z', '#9eab8b')
      + path('M151 163Q165 116 258 112V155Q258 164 249 164Z', forest) + text(115, 150, '沿沙丘', 15, night),
    rect(102, 23, 156, 141, night, 9) + dot(208, 66, 18, foam)
      + repeat(4, i => rect(113, 82 + i * 10, 132, 1, dusk)) + text(115, 150, '夜航', 15, foam)
  ]

  function layerIntro(t) {
    return hero(smooth(phase(t, .66, 1))) + repeat(covers.length, i => {
      const p = phase(t, i * .18, i * .18 + .56)
      const enter = smooth(phase(p, 0, .36)), exit = smooth(phase(p, .6, 1))
      const direction = i === 1 ? 1 : -1
      const scale = .76 + .24 * enter + .13 * exit
      const y = direction * (1 - enter) * 104 - direction * exit * 68
      const poster = '<g transform="translate(180 96) scale(' + scale + ') translate(-180 -96)">' + covers[i] + '</g>'
      return layer(poster, enter * (1 - exit), 0, y)
    })
  }

  function welcomeIntro(t) {
    const words = ['你好', 'Salut', '欢迎']
    const greetings = repeat(words.length, i => {
      const p = phase(t, i * .21, i * .21 + .24)
      const enter = phase(p, 0, .17), exit = phase(p, .82, 1)
      return layer(center('· ' + words[i], 104, 27), enter * (1 - exit), 0, 6 * (1 - enter))
    })
    const exit = smooth(phase(t, .62, 1))
    const curtain = path('M0 0H360V196Q180 243 0 196Z', forest)
    return hero(smooth(phase(t, .72, 1))) + layer(curtain + greetings, 1, 0, -250 * exit)
  }

  const cardPositions = [21, 188]
  const boneBounds = [[9, 9, 142, 60, 6], [9, 83, 95, 10, 4], [9, 105, 66, 7, 3]]

  function cardContent(i, x, y) {
    const scene = i === 0
      ? rect(0, 0, 142, 60, sea, 6) + dot(98, 20, 9, foam)
        + path('M0 41 142 9V25L0 55Z', forest)
      : rect(0, 0, 142, 60, dusk, 6) + path('M0 52Q42 4 142 31V54Q142 60 136 60H6Q0 60 0 54Z', sand)
    return layer(scene + text(0, 94, i === 0 ? '风吹过灯塔' : '穿过一片沙丘', 15, ink)
      + text(0, 116, i === 0 ? '海岸步道 · 北段' : '环线 · 南段', 12, muted), 1, x, y)
  }

  function skeletonScene(t, kind) {
    const definitions = []
    function sweep(left, span) {
      const key = 'ref-shimmer-' + ++serial
      definitions.push('<linearGradient id="' + key + '" gradientUnits="userSpaceOnUse" x1="' + left
        + '" x2="' + (left + span) + '" y1="0" y2="0" spreadMethod="pad">'
        + '<stop stop-color="' + card + '" stop-opacity="0"/><stop offset=".5" stop-color="' + card
        + '" stop-opacity=".86"/><stop offset="1" stop-color="' + card + '" stop-opacity="0"/></linearGradient>')
      return 'url(#' + key + ')'
    }
    const shared = kind === 'shared' ? sweep(-124 + 494 * phase(t, 0, .83), 124) : null
    const cards = cardPositions.map((x, i) => {
      const y = 41
      const release = kind === 'staggered' ? .40 + .405 * i : .85
      const fadeOut = smooth(phase(t, release, release + .15))
      const enter = smooth(phase(t, release + (kind === 'staggered' ? .045 : 0), Math.min(1, release + .20)))
      const bones = boneBounds.map(([dx, dy, w, h, r], j) => {
        const left = x + dx
        const top = y + dy
        let fill = shared
        if (kind === 'blocks') {
          const band = w * .48
          const travel = phase(t, j * .055, .67 + j * .055)
          fill = sweep(left - band + (w + band) * travel, band)
        }
        return rect(left, top, w, h, bone, r) + (fill ? rect(left, top, w, h, fill, r) : '')
      }).join('')
      return rect(x, y, 160, 136, card, 10)
        + layer(bones, 1 - fadeOut, 0, kind === 'staggered' ? 12 * fadeOut : 0)
        + layer(cardContent(i, x + 9, y + 9), enter, 0, kind === 'staggered' ? 12 * (1 - enter) : 0)
    }).join('')
    return '<defs>' + definitions.join('') + '</defs>' + bg(paper) + text(22, 28, '周末路线', 13, ink) + cards
  }

  function thread(y, name, snippet, color) {
    return rect(23, y, 314, 48, card, 9) + dot(48, y + 24, 13, color) + text(42, y + 28, name[0], 11, foam)
      + text(70, y + 20, name, 14, ink) + text(70, y + 36, snippet, 12, muted)
  }

  function stackTransition(t) {
    const p = smooth(t)
    const inbox = bg(paper) + text(23, 30, '消息', 16, ink)
      + thread(44, '林川', '周六去海边走走？', forest) + thread(104, '周舟', '新一期照片已整理好', night)
    const detail = bg(paper) + text(23, 30, '‹　林川', 16, ink) + rect(23, 48, 141, 32, card, 9)
      + text(35, 69, '周六去海边走走？', 13, ink) + rect(218, 96, 119, 32, forest, 9)
      + text(230, 117, '好，日出前出发。', 13, foam)
    return bg(paper) + layer(inbox, 1 - .55 * p, -90 * p) + layer(detail, 1, width * (1 - p))
  }

  function waveTransition(t) {
    const leaving = t >= .5
    const sweep = smooth(leaving ? phase(t, .53, 1) : phase(t, 0, .47))
    const bend = 148 * Math.sin(Math.PI * sweep)
    const l = leaving ? width * sweep : 0, r = leaving ? width : width * sweep
    const a = leaving ? bend : 0, b = leaving ? 0 : bend
    const trace = [
      'M', l, 0, 'L', r, 0,
      'C', r + b, 52, r - b, 132, r, height,
      'L', l, height, 'C', l - a, 132, l + a, 52, l, 0, 'Z'
    ].join(' ')
    return hero(1, leaving) + path(trace, sea)
  }

  const coastline = bg(sea) + dot(252, 55, 14, foam)
    + path('M0 142Q94 59 263 192H0Z', forest)
    + path('M229 192Q281 119 360 107V192Z', sand)
    + text(24, 164, '海岸', 16, foam)
  const nightCoast = bg(dusk) + dot(119, 52, 12, foam)
    + path('M95 192Q166 105 360 100V192Z', night)
    + path('M0 192V126Q59 123 105 192Z', forest)
    + text(24, 164, '夜航', 16, foam)

  function rippleTransition(t, [x, y]) {
    const key = 'ref-ripple-' + ++serial
    const coverage = Math.hypot(Math.max(x, width - x), Math.max(y, height - y))
    const radius = coverage * (1 - (1 - t) ** 2)
    const alpha = (1 - t) * .75
    return '<defs><clipPath id="' + key + '">' + dot(x, y, radius, 'white') + '</clipPath></defs>'
      + coastline + '<g clip-path="url(#' + key + ')">' + nightCoast + '</g>'
      + layer(dot(x, y, radius, 'none', foam, 1.6) + dot(x, y, Math.max(0, radius - 4), 'none', sea, 4), alpha)
  }

  const render = {
    A31: letterIntro, A32: layerIntro, A33: welcomeIntro,
    A34: t => skeletonScene(t, 'blocks'), A35: t => skeletonScene(t, 'shared'),
    A36: t => skeletonScene(t, 'staggered'),
    A37: stackTransition, A38: waveTransition, A39: rippleTransition
  }
  return (id, t, point = defaultRippleOrigin) => svg(render[id](t, point), 'data-demo="' + id + '"')
})()
