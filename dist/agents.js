import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useId } from 'react';
import { Button, Badge, Row } from './core.js';
import { Icon } from './workspace.js';
import { send } from './icons.js';
export function ChatComposer({ onSend, busy = false, label = '消息', }) {
    const [text, set] = useState('');
    const id = useId();
    return (_jsxs("form", { className: "fl-composer", onSubmit: (e) => {
            e.preventDefault();
            if (!busy && text.trim()) {
                onSend(text.trim());
                set('');
            }
        }, children: [_jsx("label", { htmlFor: id, children: label }), _jsx("textarea", { id: id, className: "fl-control", rows: 3, placeholder: "\u8F93\u5165\u6D88\u606F\u2026", value: text, onChange: (e) => set(e.target.value), onKeyDown: (e) => {
                    if (e.key === 'Enter' && !e.nativeEvent.isComposing && (e.metaKey || e.ctrlKey))
                        e.currentTarget.form?.requestSubmit();
                } }), _jsxs(Row, { className: "spread", children: [_jsx("span", { className: "fl-muted", children: "\u2318 / Ctrl + Enter" }), _jsxs(Button, { type: "submit", disabled: busy || !text.trim(), children: [_jsx(Icon, { glyph: send, size: 16 }), "\u53D1\u9001"] })] })] }));
}
export function MessageList({ messages }) {
    return (_jsx("div", { className: "fl-chat", role: "log", "aria-label": "\u4F1A\u8BDD", children: messages.map((m) => (_jsxs("div", { "data-mine": !!m.mine, children: [_jsx("strong", { children: m.author }), _jsx("div", { children: m.body })] }, m.id))) }));
}
export function AgentTimeline({ events }) {
    return (_jsx("ol", { className: "fl-activity", "aria-label": "\u4EFB\u52A1\u8FDB\u5EA6", "aria-live": "polite", children: events.map((e) => (_jsxs("li", { "data-state": e.status, children: [_jsxs(Row, { children: [_jsx("strong", { children: e.agent }), _jsx(Badge, { tone: e.status === 'error' ? 'danger' : e.status === 'done' ? 'positive' : 'neutral', children: { waiting: '等待', running: '进行中', done: '完成', error: '失败' }[e.status] })] }), _jsx("div", { children: e.task }), e.detail && (_jsxs("details", { children: [_jsx("summary", { children: "\u67E5\u770B\u8BB0\u5F55" }), e.detail] }))] }, e.id))) }));
}
