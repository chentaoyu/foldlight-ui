'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useLayoutEffect, useRef, useState } from 'react';
// Sample geometry only. Never serialize the DOM or read form values or cross-origin pixels.
function surface(el, w, h, accent) {
    const rect = el.getBoundingClientRect();
    const pts = [];
    const step = Math.max(4, Math.sqrt((w * h) / 2600));
    let seed = 21413;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    function dot(x, y, c, hit) {
        const a = rnd() * Math.PI * 2, r = (0.1 + rnd() * 0.65) * Math.min(440, Math.max(w, h));
        pts.push({
            hit,
            x,
            y,
            c,
            dx: Math.cos(a) * r,
            dy: Math.sin(a) * r,
            size: 1 + rnd() * 2,
            delay: 0.22 * rnd() + (0.2 * x) / w,
        });
    }
    // Paint visible glyphs into a bounded mask, preserving their actual line positions.
    const mask = document.createElement('canvas');
    const ratio = Math.min(1, 1350 / w, 900 / h);
    mask.width = Math.ceil(w * ratio);
    mask.height = Math.ceil(h * ratio);
    const ctx = mask.getContext('2d', { willReadFrequently: true });
    if (ctx) {
        ctx.scale(ratio, ratio);
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        const range = document.createRange();
        let budget = 1600;
        while (budget > 0 && walker.nextNode()) {
            const n = walker.currentNode, p = n.parentElement;
            if (!p || !n.textContent?.trim() || p.closest('script,style,textarea,svg,[hidden]'))
                continue;
            const css = getComputedStyle(p);
            if (css.visibility === 'hidden')
                continue;
            ctx.font = css.fontWeight + ' ' + css.fontSize + ' ' + css.fontFamily;
            ctx.textBaseline = 'middle';
            let i = 0;
            for (const char of n.textContent) {
                if (--budget < 0)
                    break;
                range.setStart(n, i);
                i += char.length;
                range.setEnd(n, i);
                const r = range.getBoundingClientRect();
                if (r.width)
                    ctx.fillText(char, r.left - rect.left, r.top - rect.top + r.height / 2);
            }
        }
        const pixels = ctx.getImageData(0, 0, mask.width, mask.height).data;
        for (let y = 0; y < mask.height; y += 2)
            for (let x = 0; x < mask.width; x += 2) {
                if (pixels[(y * mask.width + x) * 4 + 3] > 62 && pts.length < 2400)
                    dot(x / ratio, y / ratio, accent, true);
            }
    }
    for (const child of Array.from(el.querySelectorAll('button,input,[data-layer],svg,canvas,img,.fl-card')).slice(0, 65)) {
        const b = child.getBoundingClientRect();
        if (!b.width || !b.height)
            continue;
        for (let i = 0; i < Math.min(150, (b.width + b.height) / step); i++) {
            const x = b.x - rect.x + b.width * rnd(), y = b.y - rect.y + b.height * (i % 2);
            if (x >= 0 && y >= 0 && x < w && y < h)
                dot(x, y, i % 3 ? accent : '#2acbc9', false);
        }
    }
    for (let y = 0; y < h; y += step)
        for (let x = 0; x < w; x += step)
            if (rnd() > 0.64 || x === 0 || y === 0)
                dot(x, y, rnd() > 0.6 ? accent : '#5faaff', false);
    return pts;
}
const clamp = (v) => Math.max(0, Math.min(1, v));
/** Keep the outgoing tree mounted until exit completes. Only the most recent scene enters. */
export function Transition({ open = true, scene = 0, effect: requested = 'particles', duration = 580, color, children, onExited, className, style, }) {
    const [active, set] = useState(open ? scene : null);
    const body = useRef(null), canvas = useRef(null);
    const previous = useRef(children), progress = useRef(0), notify = useRef(onExited);
    const entering = open && active === scene;
    const lastEffect = useRef(requested);
    const effect = entering ? requested : lastEffect.current;
    useLayoutEffect(() => {
        notify.current = onExited;
        if (entering) {
            previous.current = children;
            lastEffect.current = requested;
        }
    });
    useLayoutEffect(() => {
        if (active === null) {
            if (open)
                set(scene);
            else
                notify.current?.();
            return;
        }
        const el = body.current, c = canvas.current, media = matchMedia('(prefers-reduced-motion: reduce)');
        const start = progress.current, end = entering ? 1 : 0;
        let frame = 0;
        function reset() {
            el.style.opacity = '';
            el.style.transform = '';
            el.style.clipPath = '';
            c.hidden = true;
            c.width = c.height = 1;
        }
        function finish() {
            cancelAnimationFrame(frame);
            progress.current = end;
            reset();
            if (!entering)
                set(open ? scene : null);
        }
        const box = el.getBoundingClientRect(), w = box.width, h = box.height;
        if (effect === 'none' ||
            start === end ||
            !w ||
            !h ||
            media.matches ||
            document.hidden ||
            !(duration > 0)) {
            finish();
            return;
        }
        const ctx = c.getContext('2d');
        if (!ctx) {
            finish();
            return;
        }
        const ink = color || getComputedStyle(el).getPropertyValue('--vc-accent').trim() || '#8366fc';
        const pts = effect === 'particles' ? surface(el, w, h, ink) : [];
        const dpr = Math.min(2, devicePixelRatio, 1800 / w, 1250 / h);
        c.width = Math.ceil(w * dpr);
        c.height = Math.ceil(h * dpr);
        c.hidden = false;
        ctx.scale(dpr, dpr);
        const t0 = performance.now();
        const span = Math.min(duration, 4000) * Math.abs(end - start) * (entering ? 1 : 0.76);
        const tick = (now) => {
            const t = clamp((now - t0) / span);
            if (t >= 1) {
                finish();
                return;
            }
            const p = (progress.current = start + (end - start) * t);
            ctx.clearRect(0, 0, w, h);
            if (effect === 'particles') {
                el.style.opacity = String(clamp((p - 0.52) / 0.43));
                el.style.transform = 'scale(' + (1 - 0.045 * (1 - p)) + ')';
                for (const a of pts) {
                    const f = clamp((p - a.delay) / 0.58), k = (1 - f) ** 2;
                    const x = a.x + k * a.dx + Math.sin(k * 6) * 16, y = a.y + k * a.dy;
                    ctx.globalAlpha = clamp(f * 5) * clamp((1 - p) * 4) * (a.hit ? 1 : 0.68);
                    ctx.fillStyle = a.c;
                    ctx.fillRect(x, y, a.size, a.size);
                }
            }
            else if (effect === 'wave') {
                const x = w * (1 - (1 - p) ** 2);
                el.style.clipPath = 'inset(0 ' + (w - x) + 'px 0 0)';
                const g = ctx.createLinearGradient(x - 40, 0, x + 4, 0);
                g.addColorStop(0, 'transparent');
                g.addColorStop(0.91, ink);
                g.addColorStop(1, 'transparent');
                ctx.fillStyle = g;
                ctx.fillRect(x - 40, 0, 44, h);
            }
            else {
                el.style.transform = 'perspective(1200px) rotateX(' + (1 - p) ** 2 * 65 + 'deg)';
                el.style.opacity = String(p);
            }
            frame = requestAnimationFrame(tick);
        };
        tick(t0);
        media.addEventListener('change', finish);
        document.addEventListener('visibilitychange', finish);
        return () => {
            cancelAnimationFrame(frame);
            reset();
            media.removeEventListener('change', finish);
            document.removeEventListener('visibilitychange', finish);
        };
    }, [active, scene, entering, open, effect, duration, color]);
    if (active === null)
        return null;
    return (_jsxs("div", { className: className, style: { position: 'relative', minWidth: 0, ...style }, "data-fl-transition": effect, "data-phase": entering ? 'in' : 'out', children: [_jsx("div", { ref: body, inert: !entering || undefined, children: entering ? children : previous.current }, active), _jsx("canvas", { ref: canvas, hidden: true, "aria-hidden": "true", style: {
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    pointerEvents: 'none',
                    zIndex: 1,
                } })] }));
}
