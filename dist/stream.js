'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef } from 'react';
/** No payloads are retained. Events that predate subscription are not replayed. */
export function createFlow() {
    const listeners = new Set();
    const emit = (e) => {
        for (const fn of listeners)
            fn(e);
    };
    return {
        emit,
        subscribe(fn) {
            listeners.add(fn);
            return () => {
                listeners.delete(fn);
            };
        },
        tap(direction = 'receive') {
            return new TransformStream({
                transform(chunk, controller) {
                    controller.enqueue(chunk);
                    emit({ direction, bytes: chunk.byteLength });
                },
                flush() {
                    emit({ direction, state: 'done' });
                },
            });
        },
    };
}
export function StreamFlow({ flow, label = '数据传输', height = 120, }) {
    const ref = useRef(null), status = useRef(null);
    useEffect(() => {
        const c = ref.current, ctx = c.getContext('2d'), output = status.current;
        const media = matchMedia('(prefers-reduced-motion: reduce)');
        let frame = 0, visible = false, sent = 0, received = 0, count = 0;
        const packets = [];
        function draw(now) {
            frame = 0;
            const w = c.clientWidth, h = c.clientHeight, d = Math.min(2, devicePixelRatio);
            if (!w || !h)
                return;
            if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) {
                c.width = Math.round(w * d);
                c.height = Math.round(h * d);
            }
            ctx.setTransform(d, 0, 0, d, 0, 0);
            ctx.clearRect(0, 0, w, h);
            const y = (x, i) => h * (0.5 + Math.sin(Math.PI * x) * Math.cos(x * 6 + i * 0.32) * 0.33);
            for (let i = 0; i < 20; i++) {
                ctx.beginPath();
                for (let j = 0; j <= 64; j++)
                    ctx.lineTo((w * j) / 64, y(j / 64, i));
                ctx.lineWidth = 1;
                ctx.strokeStyle = '#84b7ff26';
                ctx.stroke();
            }
            if (media.matches || !visible || document.hidden) {
                packets.length = 0;
                return;
            }
            while (packets.length && now - packets[0].t >= 1160)
                packets.shift();
            ctx.globalCompositeOperation = 'lighter';
            for (const { t, e, line, size } of packets) {
                const p = (now - t) / 1160, reverse = e.direction === 'receive';
                const ink = e.state === 'error'
                    ? '#ff4354'
                    : e.state === 'done'
                        ? '#79ff96'
                        : reverse
                            ? '#20ded4'
                            : '#ad79ff';
                const head = p * 1.42;
                if (head > 0 && head < 1) {
                    const x = reverse ? 1 - head : head;
                    const light = ctx.createRadialGradient(x * w, y(x, line), 0, x * w, y(x, line), size * 5);
                    light.addColorStop(0, ink);
                    light.addColorStop(1, 'transparent');
                    ctx.fillStyle = light;
                    ctx.globalAlpha = 0.55;
                    ctx.fillRect(x * w - size * 5, y(x, line) - size * 5, size * 10, size * 10);
                }
                for (let i = 0; i < 42; i++) {
                    const f = p * 1.42 - i * 0.01;
                    if (f < 0 || f > 1)
                        continue;
                    const x = reverse ? 1 - f : f;
                    ctx.globalAlpha = (1 - i / 42) ** 2;
                    ctx.fillStyle = ink;
                    ctx.beginPath();
                    const next = reverse ? x + 0.011 : x - 0.011;
                    ctx.moveTo(x * w, y(x, line));
                    ctx.lineTo(next * w, y(next, line));
                    ctx.strokeStyle = ink;
                    ctx.lineWidth = size * (1 - i / 48);
                    ctx.stroke();
                }
            }
            ctx.globalAlpha = 1;
            ctx.globalCompositeOperation = 'source-over';
            if (packets.length)
                frame = requestAnimationFrame(draw);
        }
        function schedule() {
            if (!frame)
                frame = requestAnimationFrame(draw);
        }
        const unsubscribe = flow.subscribe((e) => {
            const bytes = Math.max(0, e.bytes || 0);
            if (e.direction === 'send')
                sent += bytes;
            else
                received += bytes;
            const text = e.state === 'error'
                ? '传输失败'
                : e.state === 'done'
                    ? '传输完成'
                    : e.direction === 'receive'
                        ? '← 接收'
                        : '发送 →';
            output.textContent =
                text + '　↑ ' + sent.toLocaleString() + ' B　↓ ' + received.toLocaleString() + ' B';
            if (!visible || media.matches || document.hidden)
                return;
            if (packets.length >= 96)
                packets.shift();
            packets.push({
                e,
                t: performance.now(),
                line: (count++ * 7) % 20,
                size: Math.min(6, 2 + Math.log2(1 + bytes) / 5),
            });
            schedule();
        });
        const resize = new ResizeObserver(schedule);
        resize.observe(c);
        const observer = new IntersectionObserver(([e]) => {
            visible = e.isIntersecting;
            schedule();
        });
        observer.observe(c);
        media.addEventListener('change', schedule);
        document.addEventListener('visibilitychange', schedule);
        return () => {
            unsubscribe();
            resize.disconnect();
            observer.disconnect();
            cancelAnimationFrame(frame);
            media.removeEventListener('change', schedule);
            document.removeEventListener('visibilitychange', schedule);
        };
    }, [flow]);
    return (_jsxs("div", { className: "fl-flow", "data-fl-motion": "P02", "aria-label": label, children: [_jsxs("div", { children: [_jsx("span", { children: "\u5BA2\u6237\u7AEF" }), _jsx("span", { children: "\u670D\u52A1\u5668" })] }), _jsx("canvas", { ref: ref, style: { height }, "aria-hidden": "true" }), _jsx("output", { ref: status, "aria-live": "off", children: "\u7B49\u5F85\u4F20\u8F93" })] }));
}
