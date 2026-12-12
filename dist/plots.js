import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { EmptyState, Row, Badge } from './core.js';
const empty = _jsx(EmptyState, { title: "\u6682\u65E0\u6709\u6548\u6570\u636E" });
const mint = 'var(--vc-accent)', blue = 'var(--fl-series-blue)';
const palette = [
    mint,
    blue,
    'var(--fl-series-orange)',
    'var(--fl-series-purple)',
    'var(--fl-series-cyan)',
    'var(--fl-series-rose)',
];
const number = (v) => v.toLocaleString('zh-CN', { maximumFractionDigits: 2 });
const positions = [0, 0.25, 0.5, 0.75, 1];
function useNarrow() {
    const [ref, attach] = useState(null);
    const [small, set] = useState(false);
    useEffect(() => {
        if (!ref || typeof ResizeObserver === 'undefined')
            return;
        const observer = new ResizeObserver(([entry]) => set(entry.contentRect.width < 520));
        observer.observe(ref);
        return () => observer.disconnect();
    }, [ref]);
    return [attach, small];
}
function scale(min, max) {
    const span = max - min || 1;
    return (v) => 226 - (204 * (v - min)) / span;
}
// A shared cursor allows keyboard and pointer users to inspect the same values.
function Plot({ label, labels, left, right, read, draw, }) {
    const [ref, small] = useNarrow();
    const width = small ? 350 : 720;
    const [hover, set] = useState();
    const i = Math.min(labels.length - 1, hover ?? labels.length - 1);
    if (!Number.isFinite(left[1] - left[0]) || (right && !Number.isFinite(right[1] - right[0])))
        return empty;
    const start = small ? 48 : 69, end = width - (right ? start : 18), step = (end - start) / labels.length;
    const x = (index) => start + step * (index + 0.5);
    const tick = (range, p) => number(range[1] - (range[1] - range[0]) * p);
    return (_jsxs("div", { className: "fl-plot", role: "group", "aria-label": label, children: [_jsxs(Row, { children: [_jsx(Badge, { children: labels[i] }), read(i)] }), _jsx("div", { ref: ref, className: "fl-plot-scroll", tabIndex: 0, role: "region", "aria-label": label + ' 图形', children: _jsxs("svg", { viewBox: '0 0 ' + width + ' 260', "aria-hidden": "true", onPointerMove: (e) => {
                        if (e.pointerType === 'mouse' && e.buttons === 0) {
                            const rect = e.currentTarget.getBoundingClientRect();
                            const pos = ((e.clientX - rect.left) * width) / rect.width;
                            set(Math.max(0, Math.min(labels.length - 1, Math.floor((pos - start) / step))));
                        }
                    }, children: [positions.map((p) => (_jsxs("g", { children: [_jsx("path", { d: 'M' + start + ' ' + (22 + 204 * p) + 'H' + end, stroke: "var(--vc-rule)", strokeDasharray: "3 4" }), _jsx("text", { x: start - 9, y: 26 + 204 * p, textAnchor: "end", children: tick(left, p) }), right && (_jsx("text", { x: end + 8, y: 26 + 204 * p, style: { fill: blue }, children: tick(right, p) }))] }, p))), draw(x, step), _jsx("path", { d: 'M' + x(i) + ' 14V232', stroke: "var(--vc-ink)", strokeDasharray: "3 4", opacity: ".65" }), labels.map((v, n) => n % Math.ceil(labels.length / (small ? 4 : 7)) === 0 && (_jsx("text", { x: x(n), y: "250", textAnchor: "middle", children: v }, n))), labels.map((v, n) => (_jsx("rect", { x: x(n) - step / 2, y: 10, width: step, height: 225, fill: "transparent", onClick: () => set(n) }, n)))] }) }), _jsx("input", { "aria-label": label + ' 时间点', type: "range", min: 0, max: labels.length - 1, disabled: labels.length === 1, value: i, "aria-valuetext": labels[i], onChange: (e) => set(e.target.valueAsNumber) })] }));
}
export function CandleChart({ label, data }) {
    if (!data.length ||
        data.some((d) => ![d.low, d.high, d.open, d.close].every(Number.isFinite) ||
            d.low > Math.min(d.open, d.close) ||
            d.high < Math.max(d.open, d.close)))
        return empty;
    const bottom = data.reduce((n, d) => Math.min(d.low, n), Infinity), top = data.reduce((n, d) => Math.max(d.high, n), -Infinity);
    const pad = (top - bottom) * 0.06 || 1;
    const range = [bottom - pad, top + pad], y = scale(...range);
    return (_jsx(Plot, { label: label, labels: data.map((d) => d.label), left: range, read: (i) => (_jsxs(_Fragment, { children: [_jsxs("span", { children: ["\u5F00 ", number(data[i].open)] }), _jsxs("span", { children: ["\u9AD8 ", number(data[i].high)] }), _jsxs("span", { children: ["\u4F4E ", number(data[i].low)] }), _jsxs("b", { children: ["\u6536 ", number(data[i].close)] }), _jsx(Badge, { children: data[i].close > data[i].open
                        ? '上涨'
                        : data[i].close === data[i].open
                            ? '平盘'
                            : '下跌' })] })), draw: (x, w) => data.map((d, i) => {
            const color = d.close >= d.open ? mint : 'var(--vc-danger)';
            return (_jsxs("g", { stroke: color, children: [_jsx("line", { x1: x(i), x2: x(i), y1: y(d.low), y2: y(d.high) }), _jsx("rect", { x: x(i) - w * 0.31, width: w * 0.62, y: Math.min(y(d.close), y(d.open)), height: Math.max(1, Math.abs(y(d.close) - y(d.open))), fill: color, rx: "1" })] }, i));
        }) }));
}
export function DualAxisChart({ label, data, leftLabel, rightLabel, }) {
    if (!data.length || data.some((d) => ![d.left, d.right].every(Number.isFinite)))
        return empty;
    function bounds(key) {
        const a = data.map((d) => d[key]), min = a.reduce((n, x) => Math.min(x, n), 0), max = a.reduce((n, x) => Math.max(x, n), 0);
        return [min, min === max ? 1 : max];
    }
    const l = bounds('left'), r = bounds('right'), y = scale(...l), z = scale(...r);
    return (_jsx(Plot, { label: label, labels: data.map((d) => d.label), left: l, right: r, read: (i) => (_jsxs(_Fragment, { children: [_jsxs("span", { children: ["\u25AE \u5DE6 \u00B7 ", leftLabel, " ", number(data[i].left)] }), _jsxs("b", { children: ["\u25CF \u53F3 \u00B7 ", rightLabel, " ", number(data[i].right)] })] })), draw: (x, w) => (_jsxs(_Fragment, { children: [data.map((d, i) => (_jsx("rect", { x: x(i) - w * 0.3, y: Math.min(y(0), y(d.left)), width: w * 0.6, height: Math.abs(y(d.left) - y(0)), rx: "3", fill: mint, opacity: ".65" }, i))), _jsx("polyline", { points: data.map((d, i) => [x(i), z(d.right)].join(',')).join(' '), stroke: blue, strokeWidth: "3", fill: "none" }), data.map((d, i) => (_jsx("circle", { cx: x(i), cy: z(d.right), r: 4.5, fill: blue, stroke: "var(--vc-surface)", strokeWidth: 2 }, i)))] })) }));
}
export function SankeyChart({ label, data }) {
    const [ref, small] = useNarrow();
    const width = small ? 360 : 720, margin = small ? 90 : 145;
    const [selected, choose] = useState(0);
    const total = data.reduce((s, d) => s + d.value, 0);
    if (!total || !Number.isFinite(total) || data.some((d) => d.value <= 0 || !d.from || !d.to))
        return empty;
    const names = (field) => Array.from(new Set(data.map((d) => d[field])));
    const from = names('from'), to = names('to'), gap = 20;
    const max = Math.max(from.length, to.length), height = Math.max(270, max * 52), unit = (height - gap * (max - 1)) / total;
    function nodes(side, labels) {
        let y = 10 + (gap * (max - labels.length)) / 2;
        return labels.map((name, i) => {
            const value = data.reduce((s, d) => s + (d[side] === name ? d.value : 0), 0);
            const h = value * unit;
            const node = {
                name,
                value,
                y,
                h,
                cursor: y,
                x: side === 'from' ? margin : width - margin - 10,
                fill: side === 'from' ? palette[i % palette.length] : blue,
            };
            y += h + gap;
            return node;
        });
    }
    const a = nodes('from', from), b = nodes('to', to);
    const active = Math.min(data.length - 1, selected);
    return (_jsxs("div", { className: "fl-plot", children: [_jsx("div", { ref: ref, className: "fl-plot-scroll", role: "region", "aria-label": label, tabIndex: 0, children: _jsxs("svg", { "aria-hidden": "true", viewBox: '0 0 ' + width + ' ' + (height + 20), children: [data.map((d, i) => {
                            const left = a[from.indexOf(d.from)], right = b[to.indexOf(d.to)], w = d.value * unit;
                            const y = left.cursor + w / 2, z = right.cursor + w / 2;
                            left.cursor += w;
                            right.cursor += w;
                            return (_jsx("path", { d: 'M' +
                                    (margin + 10) +
                                    ' ' +
                                    y +
                                    ' C' +
                                    width / 2 +
                                    ' ' +
                                    y +
                                    ' ' +
                                    width / 2 +
                                    ' ' +
                                    z +
                                    ' ' +
                                    (width - margin - 10) +
                                    ' ' +
                                    z, stroke: left.fill, strokeWidth: w, opacity: active === i ? 0.82 : 0.25, fill: "none", onClick: () => choose(i), style: { cursor: 'pointer' } }, i));
                        }), [...a, ...b].map(({ name, x, y, h, fill, value }, i) => (_jsxs("g", { children: [_jsx("rect", { x: x, y: y, width: "10", height: h, rx: "3", fill: fill }), _jsxs("text", { x: x === margin ? x - 6 : x + 16, y: y + h / 2 + 4, textAnchor: x === margin ? 'end' : 'start', children: [name, " \u00B7 ", number(value)] })] }, i)))] }) }), _jsx(Row, { children: data.map((d, i) => (_jsxs("button", { className: "fl-route", type: "button", "aria-pressed": active === i, onClick: () => choose(i), children: [d.from, " \u2192 ", d.to, " \u00B7 ", number(d.value)] }, i))) })] }));
}
function layout(items, x = 0, y = 0, w = 100, h = 100) {
    if (items.length === 1)
        return [{ item: items[0], x, y, w, h }];
    const total = items.reduce((s, d) => s + d.value, 0);
    let cut = 1, sum = items[0].value;
    while (cut < items.length - 1 && sum < total / 2) {
        sum += items[cut++].value;
    }
    const t = sum / total;
    const a = items.slice(0, cut), b = items.slice(cut);
    return w * 1.7 >= h
        ? [...layout(a, x, y, w * t, h), ...layout(b, x + w * t, y, w * (1 - t), h)]
        : [...layout(a, x, y, w, h * t), ...layout(b, x, y + h * t, w, h * (1 - t))];
}
export function TreeMap({ label, data }) {
    const [index, set] = useState(0);
    const total = data.reduce((s, d) => s + d.value, 0);
    if (!total || !Number.isFinite(total) || data.some((d) => d.value <= 0))
        return empty;
    const tiles = layout([...data].sort((a, b) => b.value - a.value));
    const active = Math.min(index, tiles.length - 1), item = tiles[active].item;
    return (_jsxs("div", { role: "group", "aria-label": label, children: [_jsx("div", { className: "fl-tiles", children: tiles.map(({ item, x, y, w, h }, i) => (_jsxs("button", { type: "button", "aria-label": item.label + ' ' + item.value, title: item.label + ' ' + item.value, "aria-pressed": active === i, onClick: () => set(i), style: {
                        left: x + '%',
                        top: y + '%',
                        width: w + '%',
                        height: h + '%',
                        background: 'color-mix(in srgb, ' +
                            (item.color ?? palette[i % palette.length]) +
                            ' 32%, var(--vc-surface))',
                    }, children: [_jsx("b", { children: item.label }), _jsx("span", { children: number(item.value) })] }, i))) }), _jsxs("p", { "aria-live": "polite", children: [item.label, " \u00B7 ", number(item.value), " \u00B7 \u5360 ", ((100 * item.value) / total).toFixed(1), "%"] })] }));
}
export function NetworkGraph({ label, nodes, edges, }) {
    const [ref, small] = useNarrow();
    const width = small ? 400 : 720, half = small ? 47 : 62;
    const [id, pick] = useState('');
    const ids = new Set(nodes.map((n) => n.id));
    if (!nodes.length ||
        ids.size !== nodes.length ||
        edges.some((e) => !ids.has(e.from) || !ids.has(e.to) || e.from === e.to))
        return empty;
    const active = nodes.find((n) => n.id === id) ?? nodes[0];
    const others = nodes.filter((n) => n !== active);
    const neighbors = others.filter((n) => edges.some((e) => (e.from === active.id && e.to === n.id) || (e.to === active.id && e.from === n.id)));
    const points = [
        { ...active, x: width / 2, y: 156 },
        ...others.map((n, i) => ({
            ...n,
            x: width / 2 + (small ? 145 : 245) * Math.cos((i * 2 * Math.PI) / others.length),
            y: 156 + 119 * Math.sin((i * 2 * Math.PI) / others.length),
        })),
    ];
    const map = new Map(points.map((n) => [n.id, n]));
    return (_jsxs("div", { className: "fl-plot", role: "group", "aria-label": label, children: [_jsx("div", { ref: ref, className: "fl-plot-scroll", tabIndex: 0, children: _jsxs("svg", { viewBox: '0 0 ' + width + ' 312', "aria-hidden": "true", children: [edges.map((e, i) => {
                            const a = map.get(e.from), b = map.get(e.to);
                            return (_jsx("line", { x1: a.x, x2: b.x, y1: a.y, y2: b.y, stroke: a === points[0] || b === points[0] ? mint : 'var(--vc-rule)', strokeWidth: "2" }, i));
                        }), points.map(({ x, y, id, label }, i) => (_jsxs("g", { onClick: () => pick(id), style: { cursor: 'pointer' }, children: [_jsx("rect", { x: x - half, y: y - 21, width: half * 2, height: 42, rx: 21, fill: i ? 'var(--vc-surface)' : mint, stroke: mint }), _jsx("text", { x: x, y: y + 5, textAnchor: "middle", style: { fill: i ? 'var(--vc-ink)' : 'var(--vc-on-accent)', fontSize: 15 }, children: label })] }, id)))] }) }), _jsx(Row, { children: nodes.map((n) => (_jsx("button", { type: "button", className: "fl-route", onClick: () => pick(n.id), "aria-pressed": active.id === n.id, children: n.label }, n.id))) }), _jsxs("p", { "aria-live": "polite", children: [active.label, " \u00B7 \u76F4\u8FDE ", neighbors.length, " \u4E2A\u8282\u70B9\u3000", neighbors.map((n) => n.label).join('、')] })] }));
}
