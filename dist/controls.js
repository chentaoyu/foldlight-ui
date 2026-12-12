import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { usePopup, useLayout } from './popup.js';
import { useId, useRef, useState, useCallback } from 'react';
import { Button, Dialog, Row, Stack, Input } from './core.js';
export function Checkbox({ label, ...props }) {
    return (_jsxs("label", { className: "fl-check", children: [_jsx("input", { ...props, type: "checkbox" }), label] }));
}
export function Textarea({ label, id, error, ...props }) {
    const auto = useId(), key = id ?? auto;
    return (_jsxs("div", { className: "fl-field", children: [_jsx("label", { htmlFor: key, children: label }), _jsx("textarea", { rows: 4, ...props, className: 'fl-control ' + (props.className ?? ''), id: key, "aria-invalid": error ? true : props['aria-invalid'], "aria-describedby": error ? key + '-err' : props['aria-describedby'] }), error && (_jsx("span", { id: key + '-err', role: "alert", children: error }))] }));
}
export function PasswordInput({ label, ...props }) {
    const [show, set] = useState(false);
    return (_jsxs("div", { className: "fl-pair", children: [_jsx(Input, { ...props, label: label, type: show ? 'text' : 'password' }), _jsx(Button, { variant: "outline", "aria-pressed": show, disabled: props.disabled, onClick: () => set(!show), children: show ? '隐藏' : '显示' })] }));
}
export function RadioGroup({ label, options, value, onChange }) {
    const id = useId();
    return (_jsxs("fieldset", { className: "fl-radios", children: [_jsx("legend", { children: label }), _jsx(Row, { children: options.map((o) => (_jsxs("label", { className: "fl-check", children: [_jsx("input", { type: "radio", name: id, value: o.value, checked: value === o.value, onChange: () => onChange(o.value) }), o.label] }, o.value))) })] }));
}
export function SearchField({ label, value, onChange, placeholder, }) {
    return (_jsx(Input, { label: label, type: "search", placeholder: placeholder, value: value, onChange: (e) => onChange(e.currentTarget.value) }));
}
export function RangeField({ label, min = 0, max = 100, value, onChange, step = 1, unit = '', }) {
    const id = useId();
    return (_jsxs("div", { className: "fl-field", children: [_jsxs("label", { htmlFor: id, children: [label, " \u00B7 ", value, unit] }), _jsx("input", { type: "range", min: min, max: max, step: step, value: value, "aria-valuetext": value + unit, onChange: (e) => onChange(e.target.valueAsNumber), id: id })] }));
}
export function TagEditor({ label, value, onChange, }) {
    const [draft, set] = useState('');
    const add = () => {
        const next = draft.trim();
        if (next && !value.includes(next))
            onChange([...value, next]);
        set('');
    };
    return (_jsxs(Stack, { children: [_jsxs("div", { className: "fl-pair", children: [_jsx(Input, { label: label, value: draft, onChange: (e) => set(e.target.value), onKeyDown: (e) => {
                            if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
                                e.preventDefault();
                                add();
                            }
                        } }), _jsx(Button, { variant: "outline", disabled: !draft.trim() || value.includes(draft.trim()), onClick: add, children: "\u6DFB\u52A0" })] }), _jsx(Row, { children: value.map((tag) => (_jsxs(Button, { variant: "outline", "aria-label": '移除 ' + tag, onClick: () => onChange(value.filter((t) => t !== tag)), children: [tag, " \u00D7"] }, tag))) })] }));
}
export function Drawer(props) {
    return _jsx(Dialog, { ...props, placement: "end" });
}
export function ConfirmDialog({ open, title, children, onClose, onConfirm, closeLabel, confirm = '确认', danger = false, }) {
    return (_jsx(Dialog, { open: open, title: title, onClose: onClose, closeLabel: closeLabel, children: _jsxs(Stack, { children: [children, _jsxs(Row, { children: [_jsx(Button, { variant: "outline", onClick: onClose, children: "\u53D6\u6D88" }), _jsx(Button, { variant: danger ? 'danger' : 'primary', onClick: onConfirm, children: confirm })] })] }) }));
}
export function Popover({ label, children, }) {
    const [open, set] = useState(false), root = useRef(null), trigger = useRef(null), id = useId();
    function close() {
        set(false);
        trigger.current?.focus();
    }
    const panel = useRef(null);
    const dismiss = useCallback(() => set(false), []);
    usePopup(open, trigger, panel, dismiss, 210);
    useLayout(() => {
        if (open)
            panel.current
                ?.querySelector('.fl-menu button:enabled')
                ?.focus({ preventScroll: true });
    }, [open]);
    return (_jsxs("div", { ref: root, className: "fl-pop", onKeyDown: (e) => {
            if (open && ['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) {
                const choices = Array.from(panel.current?.querySelectorAll('.fl-menu button:enabled') ?? []);
                if (choices.length) {
                    e.preventDefault();
                    const index = choices.indexOf(document.activeElement);
                    const i = e.key === 'Home'
                        ? 0
                        : e.key === 'End'
                            ? choices.length - 1
                            : (index + (e.key === 'ArrowDown' ? 1 : -1) + choices.length) % choices.length;
                    choices[i].focus();
                }
            }
            if (open && e.key === 'Escape') {
                e.stopPropagation();
                e.preventDefault();
                close();
            }
        }, children: [_jsxs(Button, { ref: trigger, variant: "outline", "aria-controls": open ? id : undefined, "aria-expanded": open, onClick: () => set(!open), children: [label, _jsx("svg", { width: "15", height: "15", viewBox: "0 0 16 16", "aria-hidden": "true", children: _jsx("path", { d: "m4 6 4 4 4-4", fill: "none", stroke: "currentColor", strokeWidth: "1.7", strokeLinecap: "round" }) })] }), open && (_jsx("div", { className: "fl-layer fl-pop-panel", id: id, ref: panel, children: typeof children === 'function' ? children(close) : children }))] }));
}
export function ActionMenu({ label, items, }) {
    return (_jsx(Popover, { label: label, children: (close) => (_jsx("div", { className: "fl-menu", role: "group", "aria-label": label, children: items.map((i) => (_jsx(Button, { variant: "quiet", disabled: i.disabled, onClick: () => {
                    close();
                    i.action();
                }, children: i.label }, i.label))) })) }));
}
export function Breadcrumbs({ items, label = '位置', }) {
    return (_jsx("nav", { "aria-label": label, className: "fl-crumbs", children: items.map(({ label, href }, i) => (_jsxs("span", { "aria-current": i === items.length - 1 ? 'page' : undefined, children: [i > 0 && _jsx("span", { "aria-hidden": "true", children: " / " }), href ? _jsx("a", { href: href, children: label }) : label] }, i))) }));
}
export function Pagination({ page, total, onChange, label = '分页', }) {
    const count = Math.max(1, Math.floor(total)), n = Math.min(count, Math.max(1, Math.floor(page)));
    return (_jsx("nav", { "aria-label": label, children: _jsxs(Row, { children: [_jsx(Button, { variant: "outline", disabled: n <= 1, onClick: () => onChange(n - 1), children: "\u4E0A\u9875" }), _jsxs("span", { "aria-live": "polite", children: [n, " / ", count] }), _jsx(Button, { variant: "outline", disabled: n >= count, onClick: () => onChange(n + 1), children: "\u4E0B\u9875" })] }) }));
}
export function Tabs({ label, items, }) {
    const id = useId(), [active, set] = useState(0), selected = items[active] ? active : 0;
    if (!items.length)
        return null;
    return (_jsxs(Stack, { children: [_jsx("div", { className: "fl-tabs", role: "tablist", "aria-label": label, children: items.map(({ label }, i) => (_jsx("button", { type: "button", role: "tab", id: id + 't' + i, "aria-selected": selected === i, "aria-controls": id + 'p' + i, tabIndex: selected === i ? 0 : -1, onClick: () => set(i), onKeyDown: (e) => {
                        const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: items.length - 1 }[e.key];
                        if (typeof next === 'number') {
                            e.preventDefault();
                            const n = (next + items.length) % items.length;
                            set(n);
                            document.getElementById(id + 't' + n)?.focus();
                        }
                    }, children: label }, i))) }), items.map(({ content }, i) => (_jsx("div", { role: "tabpanel", hidden: selected !== i, id: id + 'p' + i, "aria-labelledby": id + 't' + i, tabIndex: 0, children: content }, i)))] }));
}
export function Accordion({ items }) {
    return (_jsx("div", { className: "fl-accordion", children: items.map((i) => (_jsxs("details", { children: [_jsx("summary", { children: i.label }), i.content] }, i.label))) }));
}
export function Steps({ steps, current }) {
    return (_jsx("ol", { className: "fl-steps", children: steps.map((s, i) => (_jsxs("li", { "aria-current": i === current ? 'step' : undefined, "data-done": i < current, children: [_jsx("b", { children: i < current ? '✓' : i + 1 }), s] }, i))) }));
}
export function Toast({ children, onDismiss }) {
    return (_jsxs("div", { className: "fl-toast", children: [_jsx("div", { role: "status", children: children }), _jsx(Button, { variant: "quiet", "aria-label": "\u5173\u95ED\u63D0\u793A", onClick: onDismiss, children: "\u00D7" })] }));
}
export function Skeleton({ label = '加载中', lines = 3 }) {
    return (_jsx("div", { className: "fl-skeleton", role: "status", "aria-label": label, children: Array.from({ length: lines }, (_, i) => (_jsx("i", {}, i))) }));
}
