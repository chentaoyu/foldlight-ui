import { sceneColors } from './scene.js';
export const motionReferenceFrames = {
    A15: 0.57,
    A03: 0.29,
    A04: 0.37,
    A11: 0.52,
    A17: 0.58,
    A23: 0.64,
    A30: 0.62,
    A31: 0.65,
    A32: 0.46,
    A33: 0.58,
    A34: 0.38,
    A35: 0.52,
    A36: 0.62,
    A37: 0.41,
    A38: 0.46,
    A39: 0.32,
};
const clamp = (n) => Math.min(1, Math.max(0, n));
const ease = (n) => 1 - (1 - clamp(n)) ** 3;
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
// Static SVG primitives use the same color roles and corner radii as the live controls.
export function motionArt(id, t, point, c = sceneColors()) {
    const { ink, muted, accent, on, field, surface, soft, line, sky, mint, sun, deep } = c;
    const r = c.radius, n = Number(id.slice(1)), p = ease(t * 1.28), q = clamp(t), s = Math.sin(q * Math.PI);
    const rect = (x, y, w, h, fill = surface, rx = r, o = 1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" opacity="${o}"/>`;
    const dot = (x, y, d, fill = accent, o = 1) => `<circle cx="${x}" cy="${y}" r="${d}" fill="${fill}" opacity="${o}"/>`;
    const text = (x, y, str, size = 14, color = ink, weight = 600) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${color}">${str}</text>`;
    const path = (d, color = accent, w = 2) => `<path d="${d}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
    const move = (art, x = 0, y = 0, o = 1) => `<g transform="translate(${x} ${y})" opacity="${clamp(o)}">${art}</g>`;
    const zoom = (art, z) => `<g transform="translate(180 96) scale(${z}) translate(-180 -96)">${art}</g>`;
    const box = (x, y, w, h) => rect(x, y + 4, w, h, deep, c.panel, 0.06) + rect(x, y, w, h, surface, c.panel);
    const bars = (x, y, w) => rect(x, y, w, 6, line, 3) + rect(x, y + 14, w * 0.68, 6, field, 3);
    const hills = (x, y, w, h, off = 0) => move(`<svg width="${w}" height="${h}" viewBox="0 0 180 96" preserveAspectRatio="none">${rect(0, 0, 180, 96, soft, 0)}${dot(132 - off * 5, 29, 17, sun)}<path fill="${mint}" d="M0 60Q50 ${4 + off * 12} 96 53T180 31V96H0Z"/><path fill="${accent}" d="M0 49Q60 ${102 - off * 17} 130 62T180 59V96H0Z"/><path fill="${deep}" d="M0 80Q80 ${50 + off * 14} 180 88V96H0Z"/></svg>`, x, y);
    const thumb = (x, y) => move(rect(0, 0, 40, 40, soft) +
        dot(26, 13, 6, sun) +
        path('M5 30L15 20L23 28L28 23L35 30', accent, 3), x, y);
    const info = (title = '项目概览') => box(54, 42, 252, 108) + text(74, 74, title, 17) + bars(74, 94, 199);
    const panel = () => box(60, 69, 240, 54);
    const check = path('M91 96l4 4 8-9', on, 2.5);
    const save = rect(204, 108, 66, 29, accent) + text(224, 127, '保存', 13, on);
    const dialog = () => box(72, 43, 216, 109) +
        text(91, 73, '保存这次修改？', 16) +
        text(91, 94, '更新后将同步到工作区', 12, muted, 450) +
        text(156, 127, '取消', 13, muted) +
        save;
    const loader = (x, y, w) => rect(x, y, w, 7, field, 4) + rect(x, y, w * q, 7, accent, 4);
    const page = (title) => box(48, 25, 264, 142) +
        thumb(66, 44) +
        text(120, 60, title, 16) +
        text(120, 79, '折光设计团队', 11, muted) +
        bars(68, 105, 210) +
        rect(68, 133, 165, 6, field, 3);
    let a = '';
    switch (n) {
        case 1:
            a = text(111, 101, '查看项目详情  ↗', 17, accent) + rect(111, 110, 138 * p, 2.5, accent, 1);
            break;
        case 2:
            a =
                panel() +
                    dot(97, 96, 17, soft) +
                    dot(97, 96, 7, accent) +
                    text(128, 101, '本周精选', 16) +
                    dot(265, 96, 24 * s, accent, 0.09) +
                    text(254 + p * 4, 104 - p * 3, '↗', 20, accent);
            break;
        case 3:
            a = zoom(rect(105, 71, 150, 50, accent) + text(140, 102, '创建项目  ＋', 16, on), 1 - 0.09 * Math.sin(q * 2 * Math.PI) * Math.exp(-q * 1.9));
            break;
        case 4: {
            const [x, y] = point ?? [180, 96];
            a =
                rect(95, 70, 170, 52, accent) +
                    `<svg x="95" y="70" width="170" height="52" style="overflow:hidden">${dot(Math.max(9, Math.min(161, x - 95)), Math.max(9, Math.min(43, y - 70)), 170 * q, on, 0.36 * (1 - q))}</svg>` +
                    text(148, 102, '确认选择', 16, on);
            break;
        }
        case 5:
            a =
                box(40, 54, 280, 84) +
                    rect(48, 62, 264, 68, accent, r + 6, 0.1 * p) +
                    rect(54, 68, 252, 56, surface) +
                    dot(80, 95, 9, muted) +
                    dot(80, 95, 7, field) +
                    path('M87 102l5 5', muted) +
                    text(104, 101, '搜索文档', 15, muted, 450) +
                    rect(173, 85, 2, 21, accent, 1, p);
            break;
        case 6:
            a =
                box(53, 55, 254, 82) +
                    text(75, 102 - p * 19, '电子邮箱', 16 - 4 * p, p > 0.4 ? accent : muted) +
                    move(text(75, 112, 'team@foldlight.dev', 16, ink, 480), 0, 0, p);
            break;
        case 7:
        case 8:
            a =
                panel() +
                    rect(85, 84, 24, 24, line, n === 7 ? 6 : 12) +
                    rect(85, 84, 24, 24, accent, n === 7 ? 6 : 12, p) +
                    text(125, 102, n === 7 ? '收藏这个项目' : '按日期排序', 16) +
                    (n === 7
                        ? `<g stroke-dasharray="20" stroke-dashoffset="${20 * (1 - p)}">${check}</g>`
                        : dot(97, 96, 5 * p, on));
            break;
        case 9:
        case 10:
            a =
                rect(91, 15, 178, 37, accent) +
                    text(107, 39, '筛选项目', 14, on) +
                    path('M238 31l5 5 5-5', on) +
                    move(box(91, 59, 178, 114) +
                        rect(97, 98, 166, 36, soft) +
                        text(110, 84, '全部项目') +
                        text(110, 121, '我的收藏', 14, accent) +
                        path('M236 115l4 4 8-8') +
                        text(110, 157, '最近浏览'), n === 10 ? 50 * (1 - p) : 0, n === 9 ? -16 * (1 - p) : 0, p);
            break;
        case 11:
        case 12:
            a =
                info() +
                    rect(0, 0, 360, 192, deep, 0, 0.29 * p) +
                    (n === 11
                        ? zoom(move(dialog(), 0, 0, p), 0.86 + 0.14 * p)
                        : move(dialog(), 0, 39 + 150 * (1 - p), p));
            break;
        case 13:
        case 14:
            a =
                move(info(), n === 14 ? -300 * p : 0, 0, 1 - p) +
                    move(page('项目详情'), n === 14 ? 300 * (1 - p) : 0, 0, p);
            break;
        case 15:
            a =
                info('浅色模式') +
                    dot(265, 63, 340 * q, deep) +
                    move(text(69, 109, '深色模式', 23, '#ffffff') +
                        dot(266, 92, 21, mint) +
                        dot(274, 84, 19, deep), 0, 0, (q - 0.53) * 6);
            break;
        case 16:
            a =
                box(54, 66 - 24 * p, 252, 60 + 48 * p) +
                    text(75, 102 - 24 * p, '高级设置', 16) +
                    path(`M263 ${92 - 16 * p}l7 ${7 - 14 * p} 7 ${-7 + 14 * p}`) +
                    move(text(75, 122, '自动保存', 14, muted) +
                        rect(240, 106, 42, 24, accent, 12) +
                        dot(270, 118, 9, on), 0, 0, p);
            break;
        case 17:
        case 30:
            a =
                box(51, 46, 258, 100) +
                    text(72, 87, n === 17 ? '阅读进度' : '正在上传', 17) +
                    text(231, 87, Math.round(100 * q) + '%', 16, accent) +
                    loader(72, 109, 216);
            break;
        case 18:
            a =
                move(repeat(8, (i) => rect(60, 75 + i * 19, i % 3 === 2 ? 178 : 240, 7, line, 4)), 0, -q * 105) +
                    rect(0, 0, 360, 73 - 26 * p, surface, 0) +
                    text(40, 46 - 17 * p, '项目概览', 21 - 6 * p) +
                    dot(314, 37 - 14 * p, 8, accent);
            break;
        case 19:
            a = hills(0, 0, 360, 192, 2 * q - 1);
            break;
        case 20:
        case 21:
            a =
                move(page('项目概览'), 0, n === 20 ? 36 * (1 - p) : 0, p) +
                    (n === 21 ? move(info(''), 0, 0, 1 - p) : '');
            break;
        case 22:
            a = repeat(3, (i) => {
                const u = ease(2 * q - i * 0.34);
                return move(box(65, 18, 230, 43) +
                    dot(91, 40, 7, [accent, sky, sun][i]) +
                    text(112, 45, ['设计规范', '基础控件', '交互动效'][i]) +
                    text(263, 45, '›', 18, muted), 0, i * 54 + 15 * (1 - u), u);
            });
            break;
        case 23:
            a =
                box(35, 23, 290, 146) +
                    text(56, 54, '访问趋势', 15) +
                    repeat(3, (i) => rect(55, 81 + i * 30, 250, 1, field, 0)) +
                    `<path fill="none" stroke="${accent}" stroke-width="3" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1 - p}" d="M56 142L96 107L121 126L164 72L199 96L232 83L248 93L285 56L303 63"/>`;
            break;
        case 24:
            a =
                rect(0, 0, 360, 192, deep, 0) +
                    repeat(60, (i) => rect((i % 10) * 36, Math.floor(i / 10) * 32, 36.3, 32.3, accent, 0, clamp(q * 16 - (i % 10) - Math.floor(i / 10)))) +
                    text(114, 105, 'Foldlight', 30, on);
            break;
        case 25:
            a = move(page('我的工作区'), 0, 32 * (1 - p), p);
            break;
        case 26:
            a = info() + loader(54, 35, 252) + text(214, 74, '正在打开', 12, accent);
            break;
        case 27:
            a =
                panel() +
                    text(126, 102, '正在同步文件', 16) +
                    `<g transform="rotate(${q * 720} 96 96)">${path('M96 82a14 14 0 1 1-13 9', accent, 3)}</g>`;
            break;
        case 28:
            a =
                rect(146, 42, 173, 45, accent) +
                    text(164, 70, '帮我找一下周报', 16, on) +
                    rect(41, 104, 175, 45, surface) +
                    repeat(3, (i) => dot(67 + i * 14, 127 - 4 * Math.sin(q * 12 - i), 4, accent)) +
                    text(118, 133, '正在查找', 14, muted);
            break;
        case 29:
            a =
                info('') +
                    rect(74, 66, 93, 11, line, 4) +
                    repeat(8, (i) => rect(57 + ((q * 280 + i * 5) % 240), 54, 5, 84, surface, 0, 0.12 * Math.min(i, 8 - i)));
            break;
        case 31:
            a = repeat(4, (i) => {
                const u = ease(q * 2.5 - i * 0.41);
                return move(text(86 + i * 49, 107, '折光设计'[i], 31, accent), 0, 12 * (1 - u), u);
            });
            break;
        case 32:
            a =
                move(hills(0, 0, 360, 192, 1), 0, 0, 0.52) +
                    move(box(93, 23, 174, 146) + hills(101, 31, 158, 98, -1) + text(110, 153, '海岸手记', 15), 25 * (1 - p), 0, p);
            break;
        case 33:
            a = hills(0, 0, 360, 192) + dot(180, -340, 755 - 418 * q, deep);
            break;
        case 35: {
            // One highlight travels continuously across the gap between both cards.
            const sheen = repeat(12, (j) => rect(-60 + q * 380 + j * 5, 0, 5, 71, surface, 0, 0.1 * Math.min(j, 12 - j)));
            a = repeat(2, (i) => move(box(20, 26, 152, 140) +
                rect(30, 36, 132, 71, line, 5) +
                bars(33, 123, 120) +
                `<svg x="30" y="36" width="132" height="71" style="overflow:hidden">${move(sheen, -168 * i)}</svg>`, 168 * i));
            break;
        }
        case 34:
        case 36:
            a = repeat(2, (i) => {
                const u = clamp(q * 2 - i * 0.74);
                return move(box(20, 26, 152, 140) +
                    rect(30, 36, 132, 71, line, 5) +
                    bars(33, 123, 120) +
                    (n === 36
                        ? move(hills(30, 36, 132, 71) +
                            rect(32, 116, 124, 38, surface, 0) +
                            text(36, 139, i ? '日落时分' : '海岸手记'), 0, 0, u)
                        : repeat(9, (j) => rect(32 + ((q * 260 + i * 65 + j * 5) % 130), 36, 5, 71, surface, 0, 0.13 * Math.min(j, 9 - j)))), i * 168);
            });
            break;
        case 37:
            a = move(page('未读消息'), -180 * p, 0, 1 - p) + move(page('设计讨论'), 360 * (1 - p), 0, p);
            break;
        case 38:
            a =
                hills(0, 0, 360, 192) +
                    `<path fill="${deep}" transform="translate(0 ${230 - 283 * q})" d="M0 0Q90 -55 180 0T360 0V256H0Z"/>`;
            break;
        case 39: {
            const [x, y] = point ?? [160, 108];
            a =
                hills(0, 0, 360, 192) +
                    repeat(3, (i) => `<circle cx="${x}" cy="${y}" r="${Math.max(0, 210 * q - i * 31)}" stroke="#fff" stroke-width="${2 + i}" opacity="${1 - q}" fill="none"/>`);
            break;
        }
        default:
            throw new RangeError('Unknown illustration ' + id);
    }
    return `<svg class="art" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 192" width="100%" style="display:block;font-family:${c.font.replaceAll('"', "'")}" aria-hidden="true">${rect(0, 0, 360, 192, c.haze, 0)}${a}</svg>`;
}
