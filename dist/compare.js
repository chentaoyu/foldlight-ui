import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { EmptyState, Row, Stack } from './core.js';
const colors = [
    'var(--vc-accent)',
    'var(--fl-series-orange)',
    'var(--fl-series-purple)',
    'var(--fl-series-blue)',
];
export function CompareChart({ label, labels, series, format = String, }) {
    const [cursor, set] = useState();
    if (!labels.length ||
        !series.length ||
        series.some((s) => s.values.length !== labels.length || !s.values.every(Number.isFinite)))
        return _jsx(EmptyState, { title: "\u6682\u65E0\u6709\u6548\u6570\u636E" });
    let high = -Infinity, low = Infinity;
    for (const s of series)
        for (const n of s.values) {
            high = Math.max(high, n);
            low = Math.min(low, n);
        }
    if (!Number.isFinite(high - low))
        return _jsx(EmptyState, { title: "\u6682\u65E0\u6709\u6548\u6570\u636E" });
    const n = labels.length;
    const index = Math.min(cursor ?? n - 1, n - 1);
    const x = (i) => (n === 1 ? 300 : (i / (n - 1)) * 600);
    const y = (value) => (high === low ? 100 : 184 - ((value - low) / (high - low)) * 168);
    const point = (pos) => set(Math.max(0, Math.min(n - 1, Math.round(pos * (n - 1)))));
    return (_jsxs(Stack, { children: [_jsxs(Row, { children: [_jsx("strong", { children: labels[index] }), series.map((s, i) => (_jsxs("span", { children: [_jsxs("span", { "aria-hidden": "true", style: { color: s.color ?? colors[i % 4] }, children: ["\u25CF", ' '] }), s.name, "\u3000", format(s.values[index])] }, i)))] }), _jsxs("div", { className: "fl-compare", children: [_jsx("small", { children: format(high) }), _jsxs("svg", { role: "img", "aria-label": label, viewBox: "0 0 600 200", preserveAspectRatio: "none", onPointerMove: (e) => {
                            const r = e.currentTarget.getBoundingClientRect();
                            point((e.clientX - r.left) / r.width);
                        }, onClick: (e) => {
                            const r = e.currentTarget.getBoundingClientRect();
                            point((e.clientX - r.left) / r.width);
                        }, children: [_jsx("path", { d: "M0 16H600 M0 58H600 M0 100H600 M0 142H600 M0 184H600", fill: "none", stroke: "var(--vc-rule)", strokeDasharray: "4 5" }), low < 0 && high > 0 && (_jsx("line", { x1: 0, x2: 600, y1: y(0), y2: y(0), stroke: "var(--vc-muted)" })), _jsx("line", { x1: x(index), x2: x(index), y1: 0, y2: 200, stroke: "var(--vc-muted)", strokeDasharray: "4 3" }), series.map((s, i) => (_jsxs("g", { stroke: s.color ?? colors[i % 4], children: [_jsx("polyline", { points: s.values.map((v, j) => x(j) + ',' + y(v)).join(' '), strokeWidth: 2.5, strokeDasharray: i % 2 ? '7 4' : undefined, fill: "none", vectorEffect: "non-scaling-stroke" }), _jsx("circle", { cx: x(index), cy: y(s.values[index]), r: 5, strokeWidth: 3, fill: "var(--vc-surface)" })] }, i)))] }), _jsx("small", { children: format(low) })] }), _jsx("input", { type: "range", min: 0, max: n - 1, value: index, onChange: (e) => set(Number(e.target.value)), "aria-label": label + '时间点', "aria-valuetext": labels[index] + ' ' + series.map((s) => s.name + format(s.values[index])).join(' '), style: { width: '100%', margin: 0 } }), _jsxs(Row, { style: { justifyContent: 'space-between' }, children: [_jsx("small", { children: labels[0] }), _jsx("small", { children: labels[n - 1] })] })] }));
}
