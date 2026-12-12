import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useId, useRef, useState } from 'react';
import { Button, Row, Stack, Badge, Input } from './core.js';
const W = 960, H = 460, NW = 154, NH = 64;
const clamp = (v, max) => Math.min(max, Math.max(0, Math.round(v)));
// Return a stable topological order. null denotes invalid wiring or a cycle.
export function executionOrder({ nodes, edges }) {
    const incoming = new Map(nodes.map((n) => [n.id, 0]));
    const outgoing = new Map(nodes.map((n) => [n.id, new Set()]));
    if (incoming.size !== nodes.length ||
        nodes.some((n) => !n.id || !Number.isFinite(n.x) || !Number.isFinite(n.y)))
        return null;
    for (const { from, to } of edges) {
        const next = outgoing.get(from);
        if (!next || !incoming.has(to) || next.has(to))
            return null;
        next.add(to);
        incoming.set(to, incoming.get(to) + 1);
    }
    const ready = nodes.filter((n) => !incoming.get(n.id)).map((n) => n.id);
    for (const id of ready) {
        for (const to of outgoing.get(id)) {
            const count = incoming.get(to) - 1;
            incoming.set(to, count);
            if (count === 0)
                ready.push(to);
        }
    }
    return ready.length === nodes.length ? ready : null;
}
export function WorkflowCanvas({ value, onChange, label = '流程画布', }) {
    const [zoom, scale] = useState(1), [selected, pick] = useState(''), [source, link] = useState(''), [notice, tell] = useState('');
    const [position, setPosition] = useState();
    const [run, play] = useState(-1), [paused, pause] = useState(false);
    const [draft, write] = useState('');
    const drag = useRef(null);
    const frame = useRef(null);
    const marker = useId().replaceAll(':', '');
    const order = executionOrder(value);
    const { nodes, edges } = value;
    const active = nodes.find((n) => n.id === selected) ?? nodes[0];
    const start = nodes.find((n) => n.id === source);
    const current = order?.[run];
    const running = run >= 0 && run < nodes.length;
    const focus = (id) => {
        pick(id);
        tell('');
    };
    useEffect(() => {
        if (!running || paused)
            return;
        const timer = setTimeout(() => play((n) => n + 1), 950);
        return () => clearTimeout(timer);
    }, [run, running, paused]);
    useEffect(() => {
        if (!current || !frame.current)
            return;
        const el = nodes.find((n) => n.id === current);
        if (el) {
            frame.current.scrollLeft = (el.x + NW / 2) * zoom - frame.current.clientWidth / 2;
            frame.current.scrollTop = (el.y + NH / 2) * zoom - frame.current.clientHeight / 2;
        }
    }, [current, nodes, zoom]);
    useEffect(() => {
        play(-1);
        link('');
        setPosition(undefined);
        drag.current = null;
    }, [value]);
    if (!order)
        return _jsx("p", { role: "alert", children: "\u6D41\u7A0B\u6570\u636E\u65E0\u6548\uFF0C\u8BF7\u68C0\u67E5\u8282\u70B9\u548C\u8FDE\u7EBF\u3002" });
    function commit(next) {
        if (!executionOrder(next)) {
            tell('无法连接，请避免循环、重复或无效连线。');
            return;
        }
        play(-1);
        tell('');
        link('');
        onChange(next);
    }
    function move(n, x, y) {
        return { ...n, x: clamp(x, W - NW), y: clamp(y, H - NH) };
    }
    function replace(next) {
        commit({ ...value, nodes: nodes.map((n) => (n.id === next.id ? next : n)) });
    }
    function target(n) {
        if (start) {
            commit({ ...value, edges: [...edges, { from: start.id, to: n.id }] });
            return;
        }
        focus(n.id);
    }
    function changePosition(e) {
        const d = drag.current;
        if (!d || d.id !== e.pointerId)
            return;
        return move(d.node, d.node.x + (e.clientX - d.startX) / zoom, d.node.y + (e.clientY - d.startY) / zoom);
    }
    const display = nodes.map((n) => (position?.id === n.id ? position : n));
    const byId = new Map(display.map((n) => [n.id, n]));
    return (_jsxs(Stack, { children: [_jsxs(Row, { children: [_jsx(Button, { variant: "outline", "aria-label": "\u7F29\u5C0F\u753B\u5E03", disabled: zoom <= 0.5, onClick: () => scale(Math.max(0.5, zoom - 0.25)), children: "\u2212" }), _jsxs(Button, { variant: "quiet", "aria-label": "\u8FD8\u539F\u7F29\u653E", onClick: () => scale(1), children: [Math.round(zoom * 100), "%"] }), _jsx(Button, { variant: "outline", "aria-label": "\u653E\u5927\u753B\u5E03", disabled: zoom >= 1.75, onClick: () => scale(Math.min(1.75, zoom + 0.25)), children: "\uFF0B" }), _jsx(Button, { variant: "outline", onClick: () => {
                            const root = frame.current;
                            if (root) {
                                scale(Math.min(1, root.clientWidth / W));
                                root.scrollTo(0, 0);
                            }
                        }, children: "\u5168\u89C8" }), _jsx(Button, { disabled: !nodes.length, onClick: () => {
                            link('');
                            if (running)
                                pause(!paused);
                            else {
                                pause(false);
                                play(0);
                            }
                        }, children: running ? (paused ? '继续回放' : '暂停回放') : '回放流程' }), run >= 0 && (_jsx(Button, { variant: "quiet", onClick: () => play(-1), children: "\u7ED3\u675F" }))] }), _jsx("div", { role: "status", children: running
                    ? '执行中 · ' + byId.get(current)?.label
                    : run >= 0
                        ? '回放完成 · ' + nodes.length + ' 个节点'
                        : start
                            ? '从「' + start.label + '」连接，请选择目标节点'
                            : '拖动节点或用方向键移动，点击「开始连线」再选目标。' }), notice && _jsx("div", { role: "alert", children: notice }), _jsx("div", { ref: frame, className: "fl-board", role: "region", tabIndex: 0, "aria-label": label, onKeyDown: (e) => {
                    if (e.key === 'Escape') {
                        link('');
                        tell('');
                    }
                }, children: _jsx("div", { style: { width: W * zoom, height: H * zoom, position: 'relative', overflow: 'hidden' }, children: _jsxs("div", { style: {
                            transform: 'scale(' + zoom + ')',
                            transformOrigin: 'top left',
                            width: W,
                            height: H,
                            position: 'relative',
                        }, children: [_jsxs("svg", { width: W, height: H, "aria-hidden": "true", children: [_jsx("defs", { children: _jsx("marker", { id: marker, markerWidth: "7", markerHeight: "7", refX: "6", refY: "3", orient: "auto", children: _jsx("path", { fill: "var(--vc-accent)", d: "M0 0L6 3L0 6Z" }) }) }), edges.map(({ from, to }, i) => {
                                        const a = byId.get(from), b = byId.get(to);
                                        const right = b.x >= a.x;
                                        const x = a.x + (right ? NW : 0), y = a.y + NH / 2, u = b.x + (right ? -3 : NW + 3), v = b.y + NH / 2;
                                        const bend = (right ? 1 : -1) * Math.max(54, Math.abs(u - x) / 2);
                                        return (_jsx("path", { d: 'M' +
                                                x +
                                                ' ' +
                                                y +
                                                ' C' +
                                                (x + bend) +
                                                ' ' +
                                                y +
                                                ' ' +
                                                (u - bend) +
                                                ' ' +
                                                v +
                                                ' ' +
                                                u +
                                                ' ' +
                                                v, stroke: "var(--vc-accent)", strokeWidth: to === current ? 4 : 2, opacity: to === current ? 1 : 0.65, fill: "none", markerEnd: 'url(#' + marker + ')' }, i));
                                    })] }), display.map((n, i) => (_jsxs("button", { type: "button", className: "fl-flow-node", "aria-pressed": n.id === active?.id, "aria-label": n.label, "data-running": n.id === current, style: { left: n.x, top: n.y, width: NW, height: NH }, onClick: () => target(n), onKeyDown: (e) => {
                                    const delta = {
                                        ArrowRight: [1, 0],
                                        ArrowLeft: [-1, 0],
                                        ArrowDown: [0, 1],
                                        ArrowUp: [0, -1],
                                    }[e.key];
                                    if (delta) {
                                        e.preventDefault();
                                        focus(n.id);
                                        replace(move(n, n.x + delta[0] * 10, n.y + delta[1] * 10));
                                    }
                                }, onPointerDown: (e) => {
                                    if (start || !e.isPrimary || e.button !== 0)
                                        return;
                                    e.currentTarget.setPointerCapture(e.pointerId);
                                    drag.current = { id: e.pointerId, startX: e.clientX, startY: e.clientY, node: n };
                                }, onPointerMove: (e) => {
                                    const next = changePosition(e);
                                    if (next)
                                        setPosition(next);
                                }, onLostPointerCapture: (e) => {
                                    if (drag.current?.id === e.pointerId) {
                                        drag.current = null;
                                        setPosition(undefined);
                                    }
                                }, onPointerUp: (e) => {
                                    const next = changePosition(e);
                                    if (next) {
                                        drag.current = null;
                                        setPosition(undefined);
                                        if (next.x !== nodes[i].x || next.y !== nodes[i].y)
                                            replace(next);
                                    }
                                }, children: [_jsx("span", { children: String(i + 1).padStart(2, '0') }), _jsx("b", { children: n.label })] }, n.id)))] }) }) }), _jsxs(Row, { children: [_jsxs(Badge, { children: [nodes.length, " \u4E2A\u8282\u70B9 \u00B7 ", edges.length, " \u6761\u8FDE\u7EBF"] }), active && (_jsxs(_Fragment, { children: [_jsx("b", { children: active.label }), _jsx(Button, { variant: "outline", onClick: () => {
                                    tell('');
                                    link(start ? '' : active.id);
                                }, children: start ? '取消连线' : '开始连线' }), _jsx(Button, { variant: "quiet", onClick: () => {
                                    commit({
                                        nodes: nodes.filter((n) => n !== active),
                                        edges: edges.filter((e) => e.from !== active.id && e.to !== active.id),
                                    });
                                    pick('');
                                }, children: "\u5220\u9664\u8282\u70B9" })] }))] }), _jsxs(Row, { children: [_jsx(Input, { label: "\u8282\u70B9\u540D\u79F0", value: draft, maxLength: 18, onChange: (e) => write(e.target.value) }), _jsx(Button, { disabled: !draft.trim(), onClick: () => {
                            let id = nodes.length + 1;
                            while (byId.has('n' + id))
                                id++;
                            const index = Array.from({ length: 20 }, (_, i) => i).find((i) => nodes.every((n) => Math.abs(n.x - (24 + (i % 5) * 188)) >= NW ||
                                Math.abs(n.y - (24 + Math.floor(i / 5) * 110)) >= NH));
                            if (index === undefined) {
                                tell('画布没有可用位置，移动或删除节点后再试。');
                                return;
                            }
                            const added = {
                                id: 'n' + id,
                                label: draft.trim(),
                                x: 24 + (index % 5) * 188,
                                y: 24 + Math.floor(index / 5) * 110,
                            };
                            commit({ ...value, nodes: [...nodes, added] });
                            focus(added.id);
                            write('');
                            if (frame.current) {
                                frame.current.scrollLeft = added.x * zoom;
                                frame.current.scrollTop = added.y * zoom;
                            }
                        }, children: "\u6DFB\u52A0\u8282\u70B9" }), active && (_jsx(Button, { disabled: !draft.trim(), variant: "outline", onClick: () => {
                            replace({ ...active, label: draft.trim() });
                            write('');
                        }, children: "\u91CD\u547D\u540D\u6240\u9009" }))] }), _jsx(Row, { children: edges.map((e, i) => {
                    const text = byId.get(e.from).label + ' → ' + byId.get(e.to).label;
                    return (_jsxs(Button, { variant: "outline", "aria-label": '断开 ' + text, onClick: () => commit({ ...value, edges: edges.filter((_, j) => i !== j) }), children: [text, " \u00D7"] }, i));
                }) })] }));
}
