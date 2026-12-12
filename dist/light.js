import { sceneColors } from './scene.js';
// Procedural scenes use a 600 by 360 coordinate system and periodic time.
const { sin, cos, PI } = Math, tau = 2 * PI;
export function drawLight(canvas, id, t, low, cursor, colors = sceneColors(), amount = 1) {
    const c = canvas.getContext('2d');
    const a = t * tau;
    c.save();
    c.scale(canvas.width / 600, canvas.height / 360);
    const glow = (x, y, r, color) => {
        const g = c.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, color);
        g.addColorStop(1, color.slice(0, 7) + '00');
        c.fillStyle = g;
        c.fillRect(x - r, y - r, r * 2, r * 2);
    };
    const pixel = (x, y, size, color, opacity = 1) => {
        c.globalAlpha = opacity;
        c.fillStyle = color;
        c.fillRect(x - size / 2, y - size / 2, size, size);
    };
    const dx = cursor ? (cursor[0] - 0.5) * 75 : 0, dy = cursor ? (cursor[1] - 0.5) * 55 : 0;
    if (id === 'silk' || id === 'aurora') {
        const silk = id === 'silk';
        const palette = silk
            ? [colors.sky, colors.accent, colors.deep, colors.sun, colors.mint]
            : [colors.deep, colors.sky, colors.accent, colors.mint, colors.soft];
        const bg = c.createLinearGradient(20, 220, 535, 42);
        palette.forEach((s, i) => bg.addColorStop(i / 4, s));
        c.fillStyle = bg;
        c.fillRect(0, 0, 600, 360);
        glow(306 + dx, 340, 310, silk ? colors.sky : colors.deep);
        for (let j = 0; j < 7; j++) {
            const y = (x) => 117 + j * 21 + sin(x * 0.0105 + a + j * 0.56) * 64 + sin(x * 0.019 - a + j * 0.25) * 29 + dy;
            const line = (k) => {
                c.beginPath();
                for (let x = -2; x < 606; x += 4)
                    c.lineTo(x, y(x) + k * (110 + 55 * cos(x * 0.013 + a)));
            };
            line(0);
            c.lineTo(605, 360);
            c.lineTo(-2, 360);
            c.closePath();
            const g = c.createLinearGradient(0, 55 + j * 28, 0, 322 + j * 12);
            g.addColorStop(0, palette[(j + 3) % 5] + 'd8');
            g.addColorStop(0.8, palette[j % 5] + '65');
            g.addColorStop(1, '#ffffff00');
            c.fillStyle = g;
            c.fill();
            c.globalCompositeOperation = 'screen';
            for (let k = 0; k <= (low ? 8 : 24); k++) {
                line(k / (low ? 31 : 92));
                c.lineWidth = k === 0 ? 1.4 : low ? 5 : 2;
                c.strokeStyle =
                    k === 0 ? '#fff9' : 'rgba(255,194,220,' + 0.19 * (1 - k / (low ? 9 : 25)) ** 2 + ')';
                c.stroke();
            }
            c.globalCompositeOperation = 'source-over';
        }
    }
    else {
        const atom = id === 'atom', ocean = id === 'ocean', tunnel = id === 'warp';
        const tint = atom ? colors.sky : ocean ? colors.sky : colors.accent;
        c.fillStyle = colors.haze;
        c.fillRect(0, 0, 600, 360);
        c.globalCompositeOperation = colors.dark ? 'lighter' : 'source-over';
        glow(300, 180, 275, tint + '19');
        for (let i = 1; i <= 190; i++) {
            const x = (i * 223.63) % 600, y = (i * i * 43.31) % 360, r = 1.4 + sin(i + a * 2);
            if (i % 7 === 0)
                glow(x, y, r * 5, tint + '35');
            pixel(x, y, r, tint, 0.46 + 0.32 * sin(i + a));
            c.globalAlpha = 1;
        }
        c.translate(300 + dx, 180 + dy);
        if (atom) {
            glow(0, 0, 89, colors.sky);
            glow(0, 0, 40, colors.accent);
            c.strokeStyle = colors.ink;
            c.lineWidth = 1.5;
            for (const r of [13, 25]) {
                c.beginPath();
                c.arc(0, 0, r, 0, tau);
                if (r === 13) {
                    c.fillStyle = 'white';
                    c.fill();
                }
                else
                    c.stroke();
            }
            for (let j = 0; j < 3; j++) {
                c.save();
                c.rotate(0.26 + j * 1.04 + 0.1 * sin(a));
                const w = [218, 158, 202][j], h = 66;
                for (let i = 0; i < 180 * amount; i++) {
                    const u = (i / (180 * amount)) * tau + a + j, color = [colors.accent, colors.sky, colors.sun][j];
                    const x = w * cos(u), y = h * sin(u);
                    pixel(x, y, 2.3 + cos(u - a), color, 0.86);
                    c.globalAlpha = 1;
                    if (i === 0) {
                        glow(x, y, 32, color);
                        pixel(x, y, 6, '#ffffff');
                    }
                }
                c.restore();
            }
        }
        else if (tunnel) {
            for (let i = 0; i < 1400 * amount; i++) {
                const u = i * 2.399 + a, r = 15 + 390 * ((i / (1400 * amount) + t) % 1) ** 3;
                pixel(r * cos(u) * 1.5, r * sin(u), 1 + r / 115, i % 3 ? colors.accent : colors.sky, 0.2 + r / 560);
            }
        }
        else if (ocean) {
            for (let i = -30; i < 31; i += low ? 2 : 1)
                for (let j = -80; j <= 80; j += 1 / amount) {
                    const x = j * 5, y = i * 3.5 + 46 * sin(x * 0.018 + a + i * 0.045) + 28 * cos(i * 0.14 - x * 0.01 + a);
                    pixel(x, y, 2.2, tint, 0.6 + 0.35 * cos(i * 0.12 + a));
                }
        }
        else {
            c.rotate(-0.37);
            for (let i = -32; i <= 32; i += low ? 2 : 1) {
                const lat = i * 0.047;
                for (let j = 0; j < 132 * amount; j++) {
                    const u = (j * tau) / (132 * amount) + a + i * 0.013;
                    const v = lat + 0.15 * cos(u * 3 + a) * cos(lat);
                    const x = cos(v) * sin(u), y = sin(v), z = cos(v) * cos(u);
                    const s = 159 / (1 - 0.22 * z);
                    const edge = Math.abs(z) < 0.2;
                    pixel(x * s, y * s, (edge ? 2.1 : 1.25) + 0.72 * z, tint, z < 0 ? 0.27 : 0.87);
                }
            }
            for (let i = 0; i < 1900 * amount; i += low ? 2 : 1) {
                const u = i * 0.017 + a, v = 0.25 * sin(u * 3 + a) + 0.082 * sin(i * 63.4);
                const x = 162 * sin(u) * cos(v), y = 162 * sin(v);
                pixel(x, y, 1.75, tint, 0.7);
                if (i % 18 === 0) {
                    c.globalAlpha = 1;
                    glow(x, y, 20, tint + '25');
                }
            }
        }
    }
    c.restore();
}
