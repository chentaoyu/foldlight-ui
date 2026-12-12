import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState, useEffect, useRef } from 'react';
import { Input, Row, Grid, Select, Button, Alert, Stack } from './core.js';
import { Icon } from './workspace.js';
import { upload } from './icons.js';
export function FileDropzone({ onFile, accept = '.pdf', maxBytes = 20 * 1024 * 1024, label = '选择文件', }) {
    const [error, setError] = useState('');
    const [over, setOver] = useState(false);
    const ref = useRef(null);
    function take(files) {
        if (!files?.length)
            return;
        const f = files[0];
        const ok = accept
            .toLowerCase()
            .split(',')
            .some((raw) => {
            const a = raw.trim();
            return (!a ||
                a === '*/*' ||
                (a.startsWith('.')
                    ? f.name.toLowerCase().endsWith(a)
                    : a.endsWith('/*')
                        ? f.type.startsWith(a.slice(0, -1))
                        : a === f.type));
        });
        if (files.length !== 1)
            return setError('请一次选择一个文件');
        if (!ok)
            return setError('格式不支持，请选择 ' + accept);
        if (!f.size || f.size > maxBytes)
            return setError('文件为空或超过 ' + maxBytes / 1048576 + ' MB');
        setError('');
        onFile(f);
    }
    return (_jsxs("div", { className: "fl-drop", "data-over": over, onDragOver: (e) => {
            e.preventDefault();
            setOver(true);
        }, onDragLeave: () => setOver(false), onDrop: (e) => {
            e.preventDefault();
            setOver(false);
            take(e.dataTransfer.files);
        }, children: [_jsx("input", { hidden: true, type: "file", accept: accept, ref: ref, "aria-label": label, onChange: (e) => {
                    take(e.target.files);
                    e.target.value = '';
                } }), _jsxs(Button, { onClick: () => ref.current?.click(), children: [_jsx(Icon, { glyph: upload, size: 16 }), label] }), _jsxs("span", { className: "fl-muted", children: ["\u6216\u62D6\u5230\u8FD9\u91CC \u00B7 ", accept || '任意格式', " \u00B7 \u2264 ", maxBytes / 1048576, " MB"] }), error && _jsx(Alert, { tone: "danger", children: error })] }));
}
export function PdfViewer({ file, title = 'PDF 预览', height = 500, page, }) {
    const [entry, set] = useState(null);
    useEffect(() => {
        set(null);
        if (!file)
            return;
        const url = URL.createObjectURL(file.type === 'application/pdf' ? file : file.slice(0, file.size, 'application/pdf'));
        set({ file, url });
        return () => URL.revokeObjectURL(url);
    }, [file]);
    if (!file)
        return _jsx(Alert, { children: "\u8BF7\u9009\u62E9 PDF \u6587\u4EF6" });
    if (!entry || entry.file !== file)
        return _jsx(Alert, { children: "\u6B63\u5728\u51C6\u5907\u9884\u89C8\u2026" });
    const src = page && Number.isSafeInteger(page) && page > 0
        ? entry.url + '#page=' + page + '&zoom=page-width&navpanes=0'
        : entry.url;
    return (_jsxs(Stack, { children: [_jsxs(Row, { children: [_jsx("strong", { style: { overflowWrap: 'anywhere' }, children: title }), _jsx("a", { href: src, target: "_blank", rel: "noopener noreferrer", children: "\u65B0\u7A97\u53E3\u6253\u5F00" }), _jsx("a", { href: entry.url, download: 'name' in file ? String(file.name) : 'document.pdf', children: "\u4E0B\u8F7D PDF" })] }), _jsx("iframe", { className: "fl-pdf", src: src, title: title, height: height }, src), _jsx("span", { className: "fl-muted", children: "\u6D4F\u89C8\u5668\u65E0\u6CD5\u663E\u793A\u65F6\uFF0C\u53EF\u4E0B\u8F7D\u540E\u9605\u8BFB\u3002" })] }));
}
export function DateRange({ value, onChange, }) {
    return (_jsxs(Grid, { minWidth: 160, children: [_jsx(Input, { type: "date", label: "\u5F00\u59CB\u65E5\u671F", value: value.start, max: value.end || undefined, onChange: (e) => onChange({ ...value, start: e.target.value }) }), _jsx(Input, { type: "date", label: "\u7ED3\u675F\u65E5\u671F", value: value.end, min: value.start || undefined, error: value.start && value.end && value.start > value.end ? '结束日期不能早于开始日期' : undefined, onChange: (e) => onChange({ ...value, end: e.target.value }) })] }));
}
export function FilterBuilder({ fields, value, onChange, }) {
    const update = (rules) => onChange({ ...value, rules });
    const fresh = (id) => ({
        field: id,
        value: '',
        op: fields.find((f) => f.id === id)?.numeric ? 'gte' : 'contains',
    });
    return (_jsxs(Stack, { children: [_jsxs(Row, { children: [_jsxs(Select, { label: "\u5339\u914D\u65B9\u5F0F", value: value.mode, onChange: (e) => onChange({ ...value, mode: e.target.value }), children: [_jsx("option", { value: "all", children: "\u5168\u90E8\u6EE1\u8DB3" }), _jsx("option", { value: "any", children: "\u4EFB\u4E00\u6EE1\u8DB3" })] }), _jsx(Button, { disabled: !fields.length, variant: "outline", onClick: () => update([...value.rules, fresh(fields[0].id)]), children: "\u6DFB\u52A0\u6761\u4EF6" })] }), value.rules.map((r, i) => {
                const change = (patch) => update(value.rules.map((item, j) => (j === i ? { ...r, ...patch } : item)));
                const numeric = fields.find((f) => f.id === r.field)?.numeric;
                return (_jsxs("div", { className: "fl-rule", children: [_jsx(Select, { label: '字段 ' + (i + 1), value: r.field, onChange: (e) => change(fresh(e.target.value)), children: fields.map((f) => (_jsx("option", { value: f.id, children: f.label }, f.id))) }), _jsxs(Select, { label: '运算 ' + (i + 1), value: r.op, onChange: (e) => change({ op: e.target.value }), children: [numeric ? (_jsxs(_Fragment, { children: [_jsx("option", { value: "gte", children: "\u4E0D\u5C0F\u4E8E" }), _jsx("option", { value: "lte", children: "\u4E0D\u5927\u4E8E" })] })) : (_jsx("option", { value: "contains", children: "\u5305\u542B" })), _jsx("option", { value: "equals", children: "\u7B49\u4E8E" })] }), _jsx(Input, { label: '条件值 ' + (i + 1), value: r.value, type: numeric ? 'number' : 'text', onChange: (e) => change({ value: e.target.value }) }), _jsx(Button, { variant: "quiet", "aria-label": '移除条件 ' + (i + 1), onClick: () => update(value.rules.filter((_, j) => i !== j)), children: "\u79FB\u9664" })] }, i));
            })] }));
}
