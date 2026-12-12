import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Transition } from './transition.js';
import { Picker } from './pickers.js';
import { forwardRef, useLayoutEffect, useId, useRef } from 'react';
import { themeId } from './index.js';
const cx = (...names) => names.filter(Boolean).join(' ');
export function Theme({ theme, mode = 'light', density = 'regular', className, ...props }) {
    return (_jsx("div", { ...props, className: cx('fl', className), "data-theme": themeId(theme), "data-mode": mode, "data-density": density }));
}
export function Stack({ className, ...props }) {
    return _jsx("div", { ...props, className: cx('fl-stack', className) });
}
export function Row({ className, ...props }) {
    return _jsx("div", { ...props, className: cx('fl-row', className) });
}
export function Grid({ minWidth = 230, style, className, ...props }) {
    return (_jsx("div", { ...props, className: cx('fl-grid', className), style: { '--fl-min': minWidth + 'px', ...style } }));
}
export function Card({ className, ...props }) {
    return _jsx("div", { ...props, className: cx('fl-card', className) });
}
export function PageHeader({ title, description, actions, }) {
    return (_jsxs("div", { className: "fl-header", children: [_jsxs("div", { children: [_jsx("h1", { children: title }), description && _jsx("div", { className: "fl-muted", children: description })] }), actions] }));
}
export const Button = forwardRef(function Button({ variant = 'primary', type = 'button', className, busy, disabled, children, ...props }, ref) {
    return (_jsx("button", { ...props, ref: ref, type: type, className: cx('fl-button', className), "data-variant": variant, "aria-busy": busy, disabled: busy || disabled, children: children }));
});
export function Badge({ tone = 'neutral', className, ...props }) {
    return _jsx("span", { ...props, className: cx('fl-badge', className), "data-tone": tone });
}
export function Alert({ tone = 'neutral', className, ...props }) {
    return (_jsx("div", { role: tone === 'danger' ? 'alert' : 'status', ...props, className: cx('fl-alert', className), "data-tone": tone }));
}
export function Stat({ label, value, note, }) {
    return (_jsxs(Card, { className: "fl-stat", children: [_jsx("div", { className: "fl-muted", children: label }), _jsx("strong", { children: value }), note] }));
}
export const Input = forwardRef(function Input({ label, error, id, className, 'aria-describedby': description, ...props }, ref) {
    const generated = useId();
    const inputId = id ?? generated;
    if (['color', 'time', 'date', 'file'].includes(props.type ?? ''))
        return (_jsx(Picker, { ...props, className: className, ref: ref, id: inputId, error: error, "aria-describedby": description, label: label }));
    return (_jsxs("div", { className: "fl-field", children: [label != null && _jsx("label", { htmlFor: inputId, children: label }), _jsx("input", { ...props, id: inputId, ref: ref, className: cx('fl-control', className), "aria-invalid": error ? true : props['aria-invalid'], "aria-describedby": cx(description, error ? inputId + '-error' : undefined) || undefined }), error && (_jsx("span", { role: "alert", id: inputId + '-error', children: error }))] }));
});
export { Select } from './select.js';
export function Switch({ label, ...props }) {
    return (_jsxs("label", { className: "fl-switch", children: [_jsx("input", { ...props, type: "checkbox", role: "switch" }), label] }));
}
export function Segmented({ label, options, value, onChange, }) {
    return (_jsx("div", { role: "group", "aria-label": label, className: "fl-segmented", children: options.map((item) => (_jsx(Button, { variant: "quiet", "aria-pressed": item.value === value, onClick: () => onChange(item.value), children: item.label }, item.value))) }));
}
export function EmptyState({ title, action }) {
    return (_jsxs("div", { className: "fl-empty", children: [_jsx("div", { children: title }), action] }));
}
export function DataTable({ label, columns, rows, rowKey, empty = '暂无数据', }) {
    return (_jsxs("div", { className: "fl-table", role: "region", "aria-label": label, tabIndex: 0, children: [_jsxs("table", { "aria-label": label, children: [_jsx("thead", { children: _jsx("tr", { children: columns.map((col) => (_jsx("th", { scope: "col", style: { textAlign: col.align }, children: col.header }, col.id))) }) }), _jsx("tbody", { children: rows.map((row) => (_jsx("tr", { children: columns.map((col) => (_jsx("td", { style: { textAlign: col.align }, children: col.cell(row) }, col.id))) }, rowKey(row)))) })] }), !rows.length && _jsx(EmptyState, { title: empty })] }));
}
export function Dialog({ open, title, onClose, children, closeLabel = '关闭', placement = 'center', transition, }) {
    const ref = useRef(null);
    const titleId = useId();
    useLayoutEffect(() => {
        const node = ref.current;
        if (open && !node.open)
            node.showModal();
        if (!open && node.open && !transition)
            node.close();
    }, [open, transition]);
    const content = (_jsxs(_Fragment, { children: [_jsxs("div", { className: "fl-header", children: [_jsx("h2", { id: titleId, children: title }), _jsx(Button, { variant: "quiet", "aria-label": closeLabel, onClick: onClose, children: "\u00D7" })] }), children] }));
    return (_jsx("dialog", { ref: ref, className: "fl-dialog", "data-transition": transition, "data-placement": placement, "aria-labelledby": titleId, onCancel: (event) => {
            event.preventDefault();
            onClose();
        }, onClose: (event) => {
            if (open && !event.currentTarget.open)
                onClose();
        }, children: transition ? (_jsx(Transition, { open: open, effect: transition, onExited: () => {
                if (!open)
                    ref.current?.close();
            }, children: _jsx("div", { className: "fl-dialog-panel", children: content }) })) : (content) }));
}
export function Trend({ values, label }) {
    const id = 'fl-' + useId().replaceAll(':', '');
    if (!values.length || !values.every(Number.isFinite))
        return _jsx(EmptyState, { title: "\u6682\u65E0\u6709\u6548\u6570\u636E" });
    let min = values[0], max = min;
    for (const n of values) {
        min = Math.min(min, n);
        max = Math.max(max, n);
    }
    const points = values.map((n, i) => [
        (i * 600) / Math.max(1, values.length - 1),
        min === max ? 80 : 150 - (140 * (n - min)) / (max - min),
    ]);
    const line = points.map((point) => point.join(',')).join(' ');
    return (_jsxs("svg", { className: "fl-trend", role: "img", "aria-label": label, viewBox: "0 0 600 160", preserveAspectRatio: "none", children: [_jsx("defs", { children: _jsxs("linearGradient", { id: id, x1: "0", y1: "0", x2: "0", y2: "1", children: [_jsx("stop", { stopColor: "currentColor", stopOpacity: ".26" }), _jsx("stop", { offset: "1", stopColor: "currentColor", stopOpacity: "0" })] }) }), _jsx("path", { d: "M0 10H600M0 80H600M0 150H600", stroke: "var(--vc-rule)", strokeDasharray: "4 6" }), values.length === 1 ? (_jsx("circle", { cx: "300", cy: "80", r: "5", fill: "currentColor" })) : (_jsxs(_Fragment, { children: [_jsx("polygon", { points: `0,160 ${line} 600,160`, fill: `url(#${id})` }), _jsx("polyline", { points: line, fill: "none", stroke: "currentColor", strokeWidth: "3", strokeLinejoin: "round", vectorEffect: "non-scaling-stroke" })] }))] }));
}
