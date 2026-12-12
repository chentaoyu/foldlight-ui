import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Badge, Button, Card, Input, Row, Stack, Alert } from './core.js';
import { PasswordInput } from './controls.js';
import { Progress } from './analytics.js';
export function Avatar({ name, src }) {
    return src ? (_jsx("img", { alt: name, src: src, className: "fl-avatar" })) : (_jsx("span", { className: "fl-avatar", role: "img", "aria-label": name, children: Array.from(name.trim()).slice(0, 2).join('') }));
}
export function ActivityList({ items, }) {
    return (_jsx("ol", { className: "fl-events", children: items.map(({ title, detail, time }, i) => (_jsxs("li", { children: [_jsxs("div", { children: [_jsx("b", { children: title }), _jsx("div", { className: "fl-muted", children: detail })] }), _jsx("small", { children: time })] }, i))) }));
}
export function KeyValues({ entries }) {
    return (_jsx("dl", { className: "fl-kv", children: entries.map(([key, value], i) => (_jsxs("div", { children: [_jsx("dt", { children: key }), _jsx("dd", { children: value })] }, i))) }));
}
export function PaymentCard({ issuer, last4, holder, frozen = false, }) {
    return (_jsxs("div", { className: "fl-bank", "data-frozen": frozen, children: [_jsx("b", { children: issuer }), _jsxs("strong", { children: ["\u2022\u2022\u2022\u2022\u3000\u2022\u2022\u2022\u2022\u3000\u2022\u2022\u2022\u2022\u3000", last4.slice(-4)] }), _jsxs(Row, { children: [holder, " \u00B7 ", frozen ? '已冻结' : '使用中'] })] }));
}
export function BudgetCard({ name, spent, limit, actions, }) {
    return (_jsx(Card, { children: _jsxs(Stack, { children: [_jsxs(Row, { children: [_jsx("b", { children: name }), _jsx(Badge, { tone: spent > limit ? 'danger' : 'positive', children: spent > limit ? '超出预算' : '预算内' })] }), _jsx(Progress, { label: "\u5DF2\u4F7F\u7528", max: limit, value: spent }), _jsxs("div", { children: ["\u00A5", spent.toLocaleString('zh-CN'), " / \u00A5", limit.toLocaleString('zh-CN')] }), actions] }) }));
}
export function InvoiceSummary({ items, currency = 'CNY', }) {
    const { format } = new Intl.NumberFormat('zh-CN', { style: 'currency', currency });
    return (_jsxs(Stack, { children: [_jsx(KeyValues, { entries: items.map((i) => [i.name, format(i.amount)]) }), _jsxs(Row, { children: [_jsx("b", { children: "\u5408\u8BA1" }), _jsx("strong", { children: format(items.reduce((s, i) => s + i.amount, 0)) })] })] }));
}
export function AuthForm({ mode, onSubmit, busy = false, error, }) {
    const [email, set] = useState('');
    return (_jsx("form", { onSubmit: (e) => {
            e.preventDefault();
            const fields = new FormData(e.currentTarget);
            onSubmit({
                email: email.trim(),
                ...(mode === 'reset' ? {} : { password: String(fields.get('password')) }),
            });
        }, children: _jsxs(Stack, { children: [_jsx(Input, { type: "email", name: "email", required: true, label: "\u90AE\u7BB1", value: email, onChange: (e) => set(e.target.value), autoComplete: "email" }), mode !== 'reset' && (_jsx(PasswordInput, { name: "password", label: "\u5BC6\u7801", autoComplete: mode === 'login' ? 'current-password' : 'new-password', minLength: mode === 'signup' ? 8 : undefined, required: true }, mode)), error && _jsx(Alert, { tone: "danger", children: error }), _jsx(Button, { type: "submit", busy: busy, children: { login: '登录', signup: '注册账号', reset: '发送重置链接' }[mode] })] }) }));
}
export function NoteEditor({ label, value, onChange, }) {
    const [preview, set] = useState(false);
    return (_jsxs(Stack, { children: [_jsxs(Row, { children: [_jsx("b", { children: label }), _jsx(Button, { variant: "outline", onClick: () => set(!preview), children: preview ? '继续编辑' : '预览正文' }), _jsxs("small", { children: [value.length, " \u5B57\u7B26"] })] }), preview ? (_jsx("div", { className: "fl-note", children: value
                    .split('\n')
                    .map((line, i) => line.startsWith('# ') ? _jsx("h3", { children: line.slice(2) }, i) : _jsx("p", { children: line || ' ' }, i)) })) : (_jsx("textarea", { className: "fl-control", "aria-label": label, rows: 6, value: value, onChange: (e) => onChange(e.target.value) }))] }));
}
