import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Badge, Card, EmptyState, Row, Stack, Trend } from './core.js';
const valid = (data) => data.length > 0 && data.every((d) => Number.isFinite(d.value) && d.value >= 0);
const color = (d, i) => d.color ??
    [
        'var(--vc-accent)',
        'var(--fl-series-blue)',
        'var(--fl-series-orange)',
        'var(--fl-series-purple)',
        'var(--fl-series-cyan)',
        'var(--fl-series-rose)',
    ][i % 6];
const fallback = _jsx(EmptyState, { title: "\u6682\u65E0\u6709\u6548\u6570\u636E" });
export function Progress({ value, max = 100, label, display, }) {
    if (!Number.isFinite(value) || !Number.isFinite(max) || max <= 0 || value < 0)
        return fallback;
    return (_jsxs("div", { className: "fl-meter", children: [_jsxs("div", { children: [_jsx("span", { children: label }), _jsx("b", { children: display ?? Math.round((value / max) * 100) + '%' })] }), _jsx("progress", { "aria-label": label, value: Math.min(value, max), max: max })] }));
}
export function BarChart({ data, label, format = String }) {
    if (!valid(data))
        return fallback;
    const max = Math.max(...data.map((d) => d.value)) || 1;
    return (_jsx("div", { role: "group", "aria-label": label, className: "fl-bars", children: data.map((d, i) => (_jsxs("div", { children: [_jsx("small", { children: format(d.value) }), _jsx("div", { children: _jsx("i", { style: { height: (d.value / max) * 100 + '%', background: d.color } }) }), _jsx("small", { children: d.label })] }, i))) }));
}
export function DonutChart({ data, label, format = String, center, }) {
    const sum = data.reduce((s, d) => s + d.value, 0);
    if (!valid(data) || !sum || !Number.isFinite(sum))
        return fallback;
    let start = 0;
    return (_jsxs("div", { className: "fl-donut", role: "group", "aria-label": label, children: [_jsxs("div", { children: [_jsx("svg", { "aria-hidden": "true", viewBox: "0 0 120 120", children: data.map((d, i) => {
                            const offset = start, length = (d.value / sum) * 100;
                            start += length;
                            return (_jsx("circle", { cx: "60", cy: "60", r: "51", pathLength: "100", fill: "none", stroke: color(d, i), strokeWidth: "14", strokeDasharray: length + ' 100', strokeDashoffset: -offset, transform: "rotate(-90 60 60)" }, i));
                        }) }), _jsx("b", { children: center ?? format(sum) })] }), _jsx("ul", { children: data.map((d, i) => (_jsxs("li", { children: [_jsx("i", { style: { background: color(d, i) } }), d.label, _jsx("strong", { children: format(d.value) })] }, i))) })] }));
}
export function Ranking({ data, label, format = String }) {
    if (!valid(data))
        return fallback;
    const items = [...data].sort((a, b) => b.value - a.value);
    return (_jsx("div", { role: "group", "aria-label": label, children: _jsx(Stack, { children: items.map((d, i) => (_jsx(Progress, { label: d.label, value: d.value, max: items[0].value || 1, display: format(d.value) }, i))) }) }));
}
export function Funnel({ data, label, format = String }) {
    if (!valid(data) || !data[0].value || data.some((d, i) => i > 0 && data[i - 1].value < d.value))
        return fallback;
    return (_jsx("ol", { className: "fl-funnel", "aria-label": label, children: data.map((d, i) => (_jsxs("li", { children: [_jsxs("div", { children: [_jsxs("span", { children: [d.label, " \u00B7 ", format(d.value)] }), _jsxs("b", { children: [((d.value / data[0].value) * 100).toFixed(1), "%"] })] }), _jsx("i", { style: { width: (100 * d.value) / data[0].value + '%' } })] }, i))) }));
}
export function Heatmap({ label, columns, rows, }) {
    const nums = rows.flatMap((r) => r.values.filter((x) => x !== null));
    if (!nums.length ||
        !nums.every(Number.isFinite) ||
        rows.some((r) => r.values.length !== columns.length))
        return fallback;
    const min = Math.min(0, ...nums), span = Math.max(...nums) - min || 1;
    return (_jsx("div", { className: "fl-table fl-heat", role: "region", tabIndex: 0, "aria-label": label, children: _jsxs("table", { "aria-label": label, children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("td", {}), columns.map((c, i) => (_jsx("th", { scope: "col", children: c }, i)))] }) }), _jsx("tbody", { children: rows.map((r, i) => (_jsxs("tr", { children: [_jsx("th", { scope: "row", children: r.label }), r.values.map((n, j) => (_jsx("td", { style: {
                                    background: n === null
                                        ? undefined
                                        : 'color-mix(in srgb, var(--vc-accent) ' +
                                            (5 + (30 * (n - min)) / span) +
                                            '%,var(--vc-surface))',
                                }, children: n ?? '—' }, j)))] }, i))) })] }) }));
}
export function SparkStat({ label, values, display, change, }) {
    if (!values.length ||
        !values.every(Number.isFinite) ||
        (change != null && !Number.isFinite(change)))
        return fallback;
    return (_jsxs(Card, { className: "fl-spark", children: [_jsxs(Row, { children: [_jsx("span", { className: "fl-muted", children: label }), change != null && (_jsxs(Badge, { tone: change < 0 ? 'danger' : 'positive', children: [change > 0 ? '+' : '', change, "%"] }))] }), _jsx("strong", { children: display ?? values.at(-1) }), _jsx(Trend, { label: label + ' ' + values.join('、'), values: values })] }));
}
export function Gauge({ label, value, max = 100 }) {
    if (!Number.isFinite(max) || !Number.isFinite(value) || max <= 0 || value < 0)
        return fallback;
    const pct = (value / max) * 100;
    return (_jsxs("div", { className: "fl-gauge", children: [_jsxs("svg", { viewBox: "0 0 120 68", fill: "none", "aria-hidden": "true", strokeWidth: "10", strokeLinecap: "round", children: [_jsx("path", { d: "M8 60A52 52 0 0 1 112 60", stroke: "var(--vc-rule)" }), pct > 0 && (_jsx("path", { d: "M8 60A52 52 0 0 1 112 60", pathLength: "100", stroke: "var(--vc-accent)", strokeDasharray: Math.min(pct, 100) + ' 100' }))] }), _jsxs("strong", { children: [+pct.toFixed(1), "%"] }), label] }));
}
