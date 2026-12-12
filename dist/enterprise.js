import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useRef, useState, useId } from 'react';
import { Alert, Button, Card, DataTable, Input, Row, Stack, Select } from './core.js';
import { Checkbox } from './controls.js';
import { DataGrid } from './data-grid.js';
export function TreeView({ items, label, value, onChange, }) {
    const [open, set] = useState([]);
    const nodes = useRef(new Map());
    const visible = [];
    function collect(list, level, parent) {
        for (const item of list) {
            visible.push({ item, level, parent });
            if (item.children && open.includes(item.id))
                collect(item.children, level + 1, item.id);
        }
    }
    collect(items, 1);
    function toggle(id) {
        set(open.includes(id) ? open.filter((k) => k !== id) : [...open, id]);
    }
    const active = visible.some((v) => v.item.id === value) ? value : visible[0]?.item.id;
    function focus(id) {
        if (id !== undefined) {
            nodes.current.get(id)?.focus();
            onChange(id);
        }
    }
    return (_jsx("div", { role: "tree", "aria-label": label, className: "fl-tree", children: visible.map(({ item, level, parent }, i) => {
            const id = item.id, folder = !!item.children?.length, expanded = open.includes(id);
            return (_jsxs("div", { role: "treeitem", tabIndex: id === active ? 0 : -1, ref: (el) => {
                    if (el)
                        nodes.current.set(id, el);
                    else
                        nodes.current.delete(id);
                }, "aria-level": level, "aria-selected": id === value, "aria-expanded": folder ? expanded : undefined, "aria-label": item.label, style: { paddingInlineStart: 12 + (level - 1) * 16 }, onClick: () => {
                    focus(id);
                    if (folder)
                        toggle(id);
                }, onKeyDown: (e) => {
                    if (![
                        'ArrowUp',
                        'ArrowDown',
                        'ArrowRight',
                        'ArrowLeft',
                        'Home',
                        'End',
                        'Enter',
                        ' ',
                    ].includes(e.key))
                        return;
                    e.preventDefault();
                    switch (e.key) {
                        case 'Home':
                            focus(visible[0].item.id);
                            break;
                        case 'End':
                            focus(visible.at(-1)?.item.id);
                            break;
                        case 'ArrowUp':
                            focus(visible[i - 1]?.item.id);
                            break;
                        case 'ArrowDown':
                            focus(visible[i + 1]?.item.id);
                            break;
                        case 'ArrowRight':
                            if (folder) {
                                if (!expanded)
                                    toggle(id);
                                else
                                    focus(visible[i + 1]?.item.id);
                            }
                            break;
                        case 'ArrowLeft':
                            if (expanded)
                                toggle(id);
                            else
                                focus(parent);
                            break;
                        default:
                            focus(id);
                            if (folder)
                                toggle(id);
                    }
                }, children: [_jsx("span", { "aria-hidden": "true", children: folder ? (expanded ? '▾' : '▸') : '·' }), " ", item.label] }, id));
        }) }));
}
export function ConditionalForm({ fields, onSubmit, submitLabel = '提交', }) {
    const [values, set] = useState({});
    const [show, check] = useState(false);
    const visible = new Set();
    const active = fields.filter((f) => {
        if (f.when && (!visible.has(f.when.field) || values[f.when.field] !== f.when.equals))
            return false;
        visible.add(f.id);
        return true;
    });
    const get = (id) => (Object.hasOwn(values, id) ? values[id] : '');
    const problems = new Map(active.map((f) => {
        const v = get(f.id).trim();
        return [
            f.id,
            f.required && !v
                ? '请填写' + f.label
                : v && f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
                    ? '请检查邮箱地址'
                    : f.validate?.(v),
        ];
    }));
    const uid = useId();
    return (_jsx("form", { noValidate: true, onSubmit: (e) => {
            e.preventDefault();
            check(true);
            const first = active.find((f) => problems.get(f.id));
            if (first) {
                document.getElementById(uid + first.id)?.focus();
                return;
            }
            onSubmit(Object.fromEntries(active.map((f) => [f.id, get(f.id).trim()])));
        }, children: _jsxs(Stack, { children: [active.map((f) => {
                    const change = (v) => set({ ...values, [f.id]: v });
                    const error = show ? problems.get(f.id) : undefined;
                    return f.options ? (_jsxs("div", { children: [_jsxs(Select, { id: uid + f.id, label: f.label, value: get(f.id), required: f.required, "aria-invalid": !!error, "aria-describedby": error ? uid + f.id + 'error' : undefined, onChange: (e) => change(e.target.value), children: [_jsx("option", { value: "", children: "\u8BF7\u9009\u62E9" }), f.options.map((o) => (_jsx("option", { children: o }, o)))] }), error && (_jsx("span", { role: "alert", id: uid + f.id + 'error', children: error }))] }, f.id)) : (_jsx(Input, { id: uid + f.id, label: f.label, value: get(f.id), required: f.required, type: f.type, error: error, onChange: (e) => change(e.target.value) }, f.id));
                }), _jsx(Button, { type: "submit", children: submitLabel })] }) }));
}
export function PermissionMatrix({ roles, permissions, value, onChange, locked = [], }) {
    return (_jsx(DataTable, { label: "\u89D2\u8272\u6743\u9650", rows: permissions, rowKey: (p) => p, columns: [
            { id: 'permission', header: '权限', cell: (p) => p },
            ...roles.map((role, i) => ({
                id: String(i),
                header: role,
                cell: (p) => {
                    const allowed = value[role] ?? [];
                    return (_jsx("input", { type: "checkbox", "aria-label": role + ' · ' + p, checked: allowed.includes(p), disabled: locked.includes(role), onChange: (e) => onChange({
                            ...value,
                            [role]: e.target.checked ? [...allowed, p] : allowed.filter((v) => v !== p),
                        }) }));
                },
            })),
        ] }));
}
export function SmartTable({ label, rows, columns, rowKey, }) {
    const [query, search] = useState(''), [hidden, hide] = useState([]);
    const shown = columns.filter((c) => !hidden.includes(c.id));
    const filtered = query.trim()
        ? rows.filter((r) => shown.some((c) => String(c.value(r)).toLowerCase().includes(query.trim().toLowerCase())))
        : rows;
    return (_jsxs(Stack, { children: [_jsx(Input, { type: "search", label: '搜索' + label, value: query, onChange: (e) => search(e.target.value) }), _jsxs("details", { children: [_jsxs("summary", { children: ["\u663E\u793A\u5217 \u00B7 ", shown.length, " / ", columns.length] }), _jsx(Row, { children: columns.map((c) => (_jsx(Checkbox, { label: c.title, checked: !hidden.includes(c.id), disabled: shown.length === 1 && shown[0].id === c.id, onChange: (e) => hide(e.target.checked ? hidden.filter((id) => id !== c.id) : [...hidden, c.id]) }, c.id))) })] }), _jsxs("small", { role: "status", children: ["\u5171 ", filtered.length, " \u6761\u8BB0\u5F55"] }), _jsx(DataGrid, { label: label, rows: filtered, columns: shown, rowKey: rowKey, height: 310 }, JSON.stringify([query, hidden]))] }));
}
export function RichTextEditor({ value, onChange, label = '正文', }) {
    const input = useRef(null);
    function wrap(before, after = before) {
        const el = input.current;
        const a = el.selectionStart, b = el.selectionEnd;
        const inner = value.slice(a, b) || '文字';
        onChange(value.slice(0, a) + before + inner + after + value.slice(b));
        requestAnimationFrame(() => {
            el.focus();
            el.setSelectionRange(a + before.length, a + before.length + inner.length);
        });
    }
    return (_jsxs(Stack, { children: [_jsxs(Row, { children: [[
                        ['加粗', '**'],
                        ['斜体', '_'],
                        ['行内代码', '`'],
                    ].map(([name, token]) => (_jsx(Button, { variant: "outline", onClick: () => wrap(token), children: name }, name))), _jsx(Button, { variant: "outline", onClick: () => wrap('\n## ', '\n'), children: "\u4E8C\u7EA7\u6807\u9898" })] }), _jsxs("label", { className: "fl-field", children: [label, _jsx("textarea", { className: "fl-control fl-write", "aria-label": label, rows: 6, value: value, ref: input, onChange: (e) => onChange(e.target.value) })] }), _jsx("article", { "aria-label": "\u6392\u7248\u9884\u89C8", className: "fl-rich", children: value.split('\n').map((line, i) => {
                    const heading = line.startsWith('## ');
                    const Tag = heading ? 'h2' : 'p';
                    return (_jsx(Tag, { children: (heading ? line.slice(3) : line)
                            .split(/(\*\*[^*]+\*\*|_[^_]+_|`[^`]+`)/g)
                            .map((s, j) => j % 2 === 0 ? (s) : s.startsWith('**') ? (_jsx("strong", { children: s.slice(2, -2) }, j)) : s.startsWith('_') ? (_jsx("em", { children: s.slice(1, -1) }, j)) : (_jsx("code", { children: s.slice(1, -1) }, j))) }, i));
                }) })] }));
}
export function FileManager({ files, onChange, maxBytes = 20 * 1024 * 1024, }) {
    const [error, fail] = useState('');
    const [removed, undo] = useState();
    const [rename, set] = useState();
    function update(next) {
        if (next.some((f) => !f.name.trim() || /[\\/]/.test(f.name)))
            return fail('文件名不能为空或包含路径分隔符');
        if (new Set(next.map((f) => f.name)).size !== next.length)
            return fail('存在同名文件');
        if (next.reduce((n, f) => n + f.size, 0) > maxBytes)
            return fail('总大小超出限制');
        fail('');
        onChange(next);
        set(undefined);
        undo(undefined);
        return true;
    }
    return (_jsxs(Stack, { children: [_jsx(Input, { label: "\u6DFB\u52A0\u672C\u5730\u6587\u4EF6", type: "file", multiple: true, onChange: (e) => {
                    if (e.target.files?.length)
                        update([...files, ...Array.from(e.target.files)]);
                    e.target.value = '';
                } }), error && _jsx(Alert, { tone: "danger", children: error }), removed && (_jsx(Button, { variant: "outline", onClick: () => {
                    const copy = files.slice();
                    copy.splice(removed.at, 0, removed.file);
                    update(copy);
                }, children: "\u64A4\u9500\u79FB\u9664" })), files.map((f, i) => (_jsx(Card, { children: _jsx(Stack, { children: rename?.file === f ? (_jsxs(_Fragment, { children: [_jsx(Input, { label: "\u65B0\u6587\u4EF6\u540D", value: rename.name, onChange: (e) => set({ ...rename, name: e.target.value }) }), _jsxs(Row, { children: [_jsx(Button, { onClick: () => update(files.map((t) => t === f
                                            ? new File([t], rename.name.trim(), {
                                                type: f.type,
                                                lastModified: f.lastModified,
                                            })
                                            : t)), children: "\u4FDD\u5B58\u6587\u4EF6\u540D" }), _jsx(Button, { variant: "quiet", onClick: () => {
                                            set(undefined);
                                            fail('');
                                        }, children: "\u53D6\u6D88" })] })] })) : (_jsxs(_Fragment, { children: [_jsxs("strong", { style: { overflowWrap: 'anywhere' }, children: [f.name, " \u00B7 ", f.size, " B"] }), _jsxs(Row, { children: [_jsx(Button, { variant: "outline", onClick: () => set({ file: f, name: f.name }), children: "\u91CD\u547D\u540D" }), _jsx(Button, { variant: "quiet", onClick: () => {
                                            const url = URL.createObjectURL(f);
                                            const a = document.createElement('a');
                                            a.href = url;
                                            a.download = f.name;
                                            a.click();
                                            setTimeout(() => URL.revokeObjectURL(url), 1000);
                                        }, children: "\u4E0B\u8F7D" }), _jsx(Button, { variant: "quiet", onClick: () => {
                                            if (update(files.filter((_, j) => j !== i)))
                                                undo({ file: f, at: i });
                                        }, children: "\u79FB\u9664\u6587\u4EF6" })] })] })) }) }, f.name)))] }));
}
