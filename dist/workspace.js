import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { createElement, useState, useId, useRef } from 'react';
import { Button, Row } from './core.js';
import { panelLeft, x } from './icons.js';
export function Icon({ glyph, size = 20, label, stroke = 1.8, }) {
    return (_jsx("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: stroke, strokeLinecap: "round", strokeLinejoin: "round", role: label ? 'img' : undefined, "aria-label": label, "aria-hidden": label ? undefined : true, children: glyph.nodes.map(([tag, attrs], i) => createElement(tag, { ...attrs, key: i })) }));
}
export function AppShell({ brand, actions, groups, initial, }) {
    const pages = groups.flatMap((g) => g.pages);
    const first = pages.find((p) => p.id === initial) ?? pages[0];
    const [active, setActive] = useState(first?.id);
    const [opened, setOpened] = useState(first ? [first.id] : []);
    const [collapsed, setCollapsed] = useState(false);
    const nav = useId();
    if (!first)
        return null;
    const current = pages.find((p) => p.id === active) ?? first;
    const tabs = Array.from(new Set([...opened, current.id])).flatMap((id) => pages.filter((p) => p.id === id));
    function select(id) {
        setActive(id);
        setOpened(Array.from(new Set([...tabs.map((p) => p.id), id])));
    }
    function close(index) {
        const next = tabs.filter((_, i) => i !== index);
        if (!next.length)
            return;
        if (current.id === tabs[index].id)
            setActive(next[Math.max(index - 1, 0)].id);
        setOpened(next.map((p) => p.id));
    }
    return (_jsxs("div", { className: "fl-shell", children: [_jsxs(Row, { className: "fl-topbar", children: [_jsx(Button, { variant: "quiet", "aria-controls": nav, "aria-expanded": !collapsed, "aria-label": "\u5207\u6362\u4FA7\u680F", onClick: () => setCollapsed(!collapsed), children: _jsx(Icon, { glyph: panelLeft }) }), _jsx("strong", { style: { flex: 1 }, children: brand }), actions] }), _jsxs("div", { className: "fl-shell-body", "data-collapsed": collapsed, children: [_jsx("nav", { "aria-label": "\u5DE5\u4F5C\u533A\u5BFC\u822A", id: nav, hidden: collapsed, children: groups.map((g) => (_jsxs("details", { open: true, children: [_jsx("summary", { children: g.title }), g.pages.map((p) => (_jsxs(Button, { variant: "quiet", "aria-current": p.id === current.id ? 'page' : undefined, onClick: () => select(p.id), children: [p.icon && _jsx(Icon, { glyph: p.icon, size: 17 }), p.title] }, p.id)))] }, g.title))) }), _jsxs("div", { style: { minWidth: 0 }, children: [_jsx("div", { className: "fl-pages", role: "group", "aria-label": "\u5DF2\u6253\u5F00\u9875\u9762", children: tabs.map((p, i) => (_jsxs("div", { "data-current": p.id === current.id, children: [_jsx(Button, { variant: "quiet", "aria-pressed": p.id === current.id, onClick: () => select(p.id), children: p.title }), tabs.length > 1 && (_jsx(Button, { "aria-label": '关闭' + p.title, variant: "quiet", onClick: () => close(i), children: _jsx(Icon, { glyph: x, size: 14 }) }))] }, p.id))) }), tabs.map((p) => (_jsx("section", { "aria-label": p.title, hidden: p.id !== current.id, style: { padding: 'var(--vc-gap)' }, children: p.content }, p.id)))] })] })] }));
}
const clamp = (n) => Math.max(25, Math.min(75, Math.round(n)));
export function SplitPane({ left, right, initial = 58, label = '调整左右面板宽度', }) {
    const [ratio, set] = useState(() => clamp(initial));
    const box = useRef(null);
    return (_jsx("div", { className: "fl-split-host", children: _jsxs("div", { ref: box, className: "fl-split", style: {
                gridTemplateColumns: 'minmax(0,' + ratio + 'fr) 20px minmax(0,' + (100 - ratio) + 'fr)',
            }, children: [_jsx("div", { children: left }), _jsx("div", { className: "fl-divider", role: "separator", "aria-label": label, tabIndex: 0, "aria-orientation": "vertical", "aria-valuemin": 25, "aria-valuemax": 75, "aria-valuenow": ratio, onPointerDown: (e) => e.currentTarget.setPointerCapture(e.pointerId), onPointerMove: (e) => {
                        if (!e.currentTarget.hasPointerCapture(e.pointerId))
                            return;
                        const r = box.current.getBoundingClientRect();
                        set(clamp((100 * (e.clientX - r.left - 10)) / (r.width - 20)));
                    }, onKeyDown: (e) => {
                        const value = { ArrowLeft: ratio - 5, ArrowRight: ratio + 5, Home: 25, End: 75 }[e.key];
                        if (typeof value === 'number') {
                            e.preventDefault();
                            set(clamp(value));
                        }
                    } }), _jsx("div", { children: right })] }) }));
}
