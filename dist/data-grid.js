import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useMemo, useRef, useEffect } from 'react';
import { EmptyState } from './core.js';
const size = 44, overscan = 4;
/** Fixed-height rows. Keep edits in the parent so filtering never changes row identity. */
export function DataGrid({ rows, columns, rowKey, onEdit, label, height = 400, frozen = 1, }) {
    const viewport = useRef(null);
    const [top, scroll] = useState(0);
    const [sort, order] = useState();
    const [editing, edit] = useState();
    const [error, warn] = useState('');
    const sorted = useMemo(() => {
        const column = columns.find((c) => c.id === sort?.id);
        if (!sort || !column)
            return rows;
        const collator = new Intl.Collator('zh-CN', { numeric: true });
        return [...rows].sort((a, b) => {
            const x = column.value(a), y = column.value(b);
            const cmp = typeof x === 'number' && typeof y === 'number' ? x - y : collator.compare(String(x), String(y));
            return sort.direction === 'ascending' ? cmp : -cmp;
        });
    }, [rows, columns, sort]);
    const grouped = columns.some((c) => c.group);
    const heading = grouped ? 2 : 1;
    const h = Math.max(160, height);
    const count = Math.ceil(h / size) + 2 * overscan;
    const first = Math.min(Math.max(0, sorted.length - count), Math.max(0, Math.floor(top / size) - overscan - heading));
    const last = Math.min(first + count, sorted.length);
    useEffect(() => {
        if (editing && !sorted.slice(first, last).some((r) => rowKey(r) === editing.key)) {
            edit(undefined);
            warn('');
        }
    }, [editing, sorted, first, last, rowKey]);
    const widths = columns.map((c) => Math.max(c.width ?? 148, 88));
    const offsets = [];
    let width = 0;
    for (const w of widths) {
        offsets.push(width);
        width += w;
    }
    const groups = [];
    columns.forEach((c, i) => {
        const prev = groups.at(-1);
        if (prev && prev.title === (c.group ?? '') && i !== frozen)
            prev.span++;
        else
            groups.push({ start: i, title: c.group ?? '', span: 1 });
    });
    const pin = (i) => (i < frozen ? { left: offsets[i] } : undefined);
    function reset() {
        if (viewport.current)
            viewport.current.scrollTop = 0;
        scroll(0);
        edit(undefined);
        warn('');
    }
    useEffect(reset, [rows.length]);
    if (!columns.length)
        return _jsx(EmptyState, { title: "\u672A\u914D\u7F6E\u8868\u683C\u5217" });
    function gap(n) {
        return (n > 0 && (_jsx("tr", { "aria-hidden": "true", children: _jsx("td", { colSpan: columns.length, style: { height: size * n, padding: 0, border: 0 } }) })));
    }
    function finish(el) {
        edit(undefined);
        warn('');
        const cell = el.closest('td');
        requestAnimationFrame(() => cell?.querySelector('button')?.focus({ preventScroll: true }));
    }
    return (_jsxs("div", { children: [_jsxs("div", { ref: viewport, className: "fl-data-grid", role: "region", "aria-label": label, tabIndex: 0, style: { maxHeight: h }, onScroll: (e) => scroll(e.currentTarget.scrollTop), children: [_jsxs("table", { "aria-label": label, "aria-rowcount": sorted.length + heading, style: { width }, children: [_jsx("colgroup", { children: columns.map((c, i) => (_jsx("col", { style: { width: widths[i] } }, c.id))) }), _jsxs("thead", { children: [grouped && (_jsx("tr", { children: groups.map((g) => (_jsx("th", { "data-frozen": g.start < frozen, style: pin(g.start), colSpan: g.span, scope: "colgroup", children: g.title }, g.start))) })), _jsx("tr", { children: columns.map((c, i) => {
                                            const dir = sort?.id === c.id ? sort.direction : undefined;
                                            return (_jsx("th", { "data-frozen": i < frozen, style: { ...pin(i), textAlign: c.align }, "aria-sort": dir ?? 'none', scope: "col", children: _jsxs("button", { type: "button", onClick: () => {
                                                        reset();
                                                        order(dir === 'descending'
                                                            ? undefined
                                                            : { id: c.id, direction: dir ? 'descending' : 'ascending' });
                                                    }, children: [c.title, ' ', _jsx("span", { "aria-hidden": "true", children: dir === 'descending' ? '↓' : dir ? '↑' : '↕' })] }) }, c.id));
                                        }) })] }), _jsxs("tbody", { children: [gap(first), sorted.slice(first, last).map((row, j) => {
                                        const key = rowKey(row);
                                        return (_jsx("tr", { "aria-rowindex": first + j + heading + 1, children: columns.map((c, i) => {
                                                const data = c.value(row);
                                                const shown = c.render ? c.render(row) : data;
                                                const name = c.title + ' · ' + String(key);
                                                return (_jsx("td", { "data-frozen": i < frozen, style: { ...pin(i), textAlign: c.align }, title: String(data), children: c.editable && onEdit ? (editing?.id === c.id && editing.key === key ? (_jsx("input", { autoFocus: true, "aria-label": name, "aria-invalid": !!error, value: editing.text, onFocus: (e) => e.target.select(), onChange: (e) => {
                                                            warn('');
                                                            edit({ ...editing, text: e.target.value });
                                                        }, onBlur: () => {
                                                            edit(undefined);
                                                            warn('');
                                                        }, onKeyDown: (e) => {
                                                            if (e.nativeEvent.isComposing)
                                                                return;
                                                            if (e.key === 'Escape') {
                                                                e.preventDefault();
                                                                finish(e.currentTarget);
                                                            }
                                                            if (e.key === 'Enter') {
                                                                e.preventDefault();
                                                                const message = c.validate?.(editing.text, row);
                                                                if (message) {
                                                                    warn(message);
                                                                    return;
                                                                }
                                                                if (String(data) !== editing.text)
                                                                    onEdit({ row, column: c.id, value: editing.text });
                                                                finish(e.currentTarget);
                                                            }
                                                        } })) : (_jsxs("button", { type: "button", "aria-label": '编辑 ' + name, onClick: () => {
                                                            warn('');
                                                            edit({ id: c.id, key, text: String(data) });
                                                        }, children: [shown, " ", _jsx("span", { "aria-hidden": "true", children: "\u270E" })] }))) : (_jsx("div", { children: shown })) }, c.id));
                                            }) }, key));
                                    }), gap(sorted.length - last)] })] }), !rows.length && _jsx(EmptyState, { title: "\u6CA1\u6709\u5339\u914D\u8BB0\u5F55" })] }), error && (_jsx("p", { role: "alert", style: { color: 'var(--vc-danger)' }, children: error }))] }));
}
