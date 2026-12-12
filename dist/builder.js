import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Checkbox } from './controls.js';
import { useState, useRef } from 'react';
import { Button, Card, DataTable, Input, Row, Select, Stack, Stat, Theme, Trend } from './core.js';
import { BarChart, DonutChart, Ranking, Progress } from './analytics.js';
import { Icon } from './workspace.js';
import { blocks, chartLine, chartBar, chartPie, percent, type as textGlyph, table, listFilter, undo, redo, download, upload, copy, trash2, plus, } from './icons.js';
import { themes, kinds, defaults, blockError, points, parsePage, pageCSS, pageSource, starterPage, brandVars, } from './studio.js';
const glyphs = {
    stat: blocks,
    trend: chartLine,
    bar: chartBar,
    donut: chartPie,
    progress: percent,
    text: textGlyph,
    table,
    ranking: listFilter,
};
function renderBlock(block) {
    const { title, kind, value } = block;
    const error = blockError(block);
    if (error)
        return (_jsxs(Card, { children: [_jsx("strong", { children: title }), _jsx("p", { role: "alert", children: error })] }));
    if (kind === 'stat')
        return _jsx(Stat, { label: title, value: value });
    const data = points(value);
    let body;
    switch (kind) {
        case 'text':
            body = _jsx("p", { style: { whiteSpace: 'pre-wrap' }, children: value });
            break;
        case 'trend':
            body = _jsx(Trend, { label: title, values: data.map((d) => d.value) });
            break;
        case 'progress':
            body = _jsx(Progress, { label: title, value: data[0].value });
            break;
        case 'bar':
            body = _jsx(BarChart, { label: title, data: data });
            break;
        case 'ranking':
            body = _jsx(Ranking, { label: title, data: data });
            break;
        case 'donut':
            body = _jsx(DonutChart, { label: title, data: data });
            break;
        case 'table':
            body = (_jsx(DataTable, { label: title, rows: data.map((d, id) => ({ ...d, id })), columns: [
                    { id: 'label', header: '项目', cell: (r) => r.label },
                    { id: 'value', header: '数值', cell: (r) => r.value, align: 'right' },
                ], rowKey: (r) => r.id }));
            break;
    }
    return (_jsx(Card, { children: _jsxs(Stack, { children: [kind !== 'progress' && _jsx("h2", { children: title }), body] }) }));
}
function Surface({ page, editor }) {
    return (_jsxs(Theme, { className: "fl-page", theme: page.theme, mode: page.mode, density: page.density, style: brandVars(page), children: [_jsx("h1", { children: page.title }), _jsx("div", { className: "fl-page-grid", children: page.blocks.map((block, i) => (_jsxs("div", { className: "fl-tile", "data-size": block.span, "data-selected": editor ? editor.index === i : undefined, draggable: !!editor, onDragStart: (e) => editor?.start(e, i), onDragOver: (e) => {
                        if (editor)
                            e.preventDefault();
                    }, onDrop: (e) => editor?.drop(e, i), onClick: () => editor?.select(i), children: [editor && (_jsx("button", { className: "fl-handle", type: "button", "aria-pressed": editor.index === i, "aria-label": '编辑区块 ' + (i + 1) + ' ' + block.title, onClick: () => editor.select(i), children: i + 1 })), renderBlock(block)] }, i))) })] }));
}
export function PageCanvas({ page, block }) {
    if (block !== undefined) {
        const item = page.blocks[block];
        return item ? renderBlock(item) : null;
    }
    return _jsx(Surface, { page: parsePage(page) });
}
function downloadFile(name, body) {
    const url = URL.createObjectURL(new Blob([body], { type: 'text/plain;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}
const dragType = 'application/x-foldlight-block';
const choices = Object.keys(kinds);
export function PageBuilder({ initial = starterPage, onChange, draftKey, }) {
    const [current, set] = useState(() => ({ page: parsePage(initial), index: 0 }));
    const { page, index } = current;
    const [past, back] = useState([]);
    const [future, forward] = useState([]);
    const [narrow, resize] = useState(false);
    const [preview, toggle] = useState(false);
    const [notice, tell] = useState('');
    const input = useRef(null);
    const list = page.blocks, block = list[index], full = list.length >= 36;
    const [panel, pick] = useState('field');
    const vars = brandVars(page);
    let invalid = '';
    try {
        parsePage(page);
    }
    catch (e) {
        invalid = e.message;
    }
    function apply(s) {
        set(s);
        tell('');
        let valid;
        try {
            valid = parsePage(s.page);
        }
        catch {
            return;
        }
        onChange?.(valid);
    }
    function change(patch, i = index) {
        back([...past.slice(-59), current]);
        forward([]);
        apply({ page: { ...page, ...patch }, index: i });
    }
    function edit(patch) {
        change({ blocks: list.map((b, i) => (i === index ? { ...b, ...patch } : b)) });
    }
    function travel(reverse) {
        const from = reverse ? past : future;
        if (!from.length)
            return;
        if (reverse) {
            back(past.slice(0, -1));
            forward([...future, current]);
        }
        else {
            forward(future.slice(0, -1));
            back([...past, current]);
        }
        apply(from[from.length - 1]);
    }
    function insert(item, at = list.length) {
        if (full)
            return tell('最多可放 36 个区块');
        const updated = list.slice();
        updated.splice(at, 0, { ...item });
        change({ blocks: updated }, at);
        pick('field');
    }
    function move(from, to) {
        if (!Number.isInteger(from) ||
            from < 0 ||
            from >= list.length ||
            from === to ||
            to < 0 ||
            to >= list.length)
            return;
        const updated = list.slice();
        updated.splice(to, 0, updated.splice(from, 1)[0]);
        change({ blocks: updated }, to);
    }
    function drop(e, i) {
        e.preventDefault();
        e.stopPropagation();
        const raw = e.dataTransfer.getData(dragType);
        const kind = choices.find((k) => k === raw);
        if (kind)
            insert(defaults[kind], i);
        else if (/^\d+$/.test(raw))
            move(Number(raw), Math.min(i, list.length - 1));
    }
    function draft(action) {
        if (!draftKey)
            return;
        const key = 'foldlight:page:1:' + draftKey;
        try {
            if (action === 'clear') {
                localStorage.removeItem(key);
                tell('已删除本机草稿');
                return;
            }
            if (action === 'save') {
                localStorage.setItem(key, JSON.stringify(parsePage(page)));
                tell('已保存到本机浏览器');
                return;
            }
            const raw = localStorage.getItem(key);
            if (!raw)
                return tell('本机没有已保存的草稿');
            change(parsePage(JSON.parse(raw)), 0);
            toggle(false);
            pick('field');
            tell('已恢复本机草稿');
        }
        catch {
            tell('本机存储不可用或草稿不兼容，请使用 JSON 文件');
        }
    }
    async function load(file) {
        try {
            if (file.size > 512 * 1024)
                throw Error('配置不能超过 512 KB');
            const next = parsePage(JSON.parse(await file.text()));
            change(next, 0);
            tell('已导入配置');
            toggle(false);
        }
        catch (e) {
            tell('导入失败 · ' + (e instanceof SyntaxError ? '请使用有效 JSON' : e.message));
        }
    }
    return (_jsxs("div", { className: "fl-builder", "data-narrow": narrow, children: [_jsxs(Row, { className: "fl-build-head", children: [_jsxs(Row, { children: [_jsx(Button, { variant: "outline", disabled: !past.length, onClick: () => travel(true), "aria-label": "\u64A4\u9500\u7F16\u8F91", children: _jsx(Icon, { glyph: undo, size: 16 }) }), _jsx(Button, { variant: "outline", disabled: !future.length, onClick: () => travel(false), "aria-label": "\u91CD\u505A\u7F16\u8F91", children: _jsx(Icon, { glyph: redo, size: 16 }) }), _jsx(Button, { variant: "quiet", onClick: () => toggle(!preview), children: preview ? '返回编辑' : '预览成品' })] }), _jsxs(Row, { children: [_jsx("input", { hidden: true, ref: input, type: "file", "aria-label": "\u9875\u9762\u914D\u7F6E\u6587\u4EF6", accept: ".json", onChange: (e) => {
                                    const f = e.target.files?.[0];
                                    e.target.value = '';
                                    if (f)
                                        void load(f);
                                } }), _jsxs(Button, { variant: "outline", onClick: () => input.current?.click(), children: [_jsx(Icon, { glyph: upload, size: 16 }), "\u5BFC\u5165"] }), _jsx(Button, { variant: "outline", disabled: !!invalid, onClick: () => downloadFile('page.json', JSON.stringify(parsePage(page), null, 2)), children: "\u5BFC\u51FA JSON" }), _jsx(Button, { variant: "outline", disabled: !!invalid, onClick: () => downloadFile('brand.css', pageCSS(page)), children: "\u4E3B\u9898 CSS" }), _jsxs(Button, { disabled: !!invalid, onClick: () => downloadFile('App.tsx', pageSource(page)), children: [_jsx(Icon, { glyph: download, size: 16 }), "\u4E0B\u8F7D TSX"] })] })] }), _jsxs(Row, { className: "fl-drafts", children: [draftKey && (_jsxs(_Fragment, { children: [_jsx(Button, { variant: "outline", disabled: !!invalid, onClick: () => draft('save'), children: "\u4FDD\u5B58\u8349\u7A3F" }), _jsx(Button, { variant: "quiet", onClick: () => draft('restore'), children: "\u6062\u590D\u8349\u7A3F" }), _jsx(Button, { variant: "quiet", onClick: () => draft('clear'), children: "\u6E05\u9664\u8349\u7A3F" })] })), _jsx(Button, { variant: "quiet", "aria-pressed": narrow, onClick: () => resize(!narrow), children: narrow ? '自适应画布' : '手机画布' })] }), (invalid || notice) && _jsx("p", { role: "status", children: notice || invalid }), preview ? (_jsx(Surface, { page: page })) : (_jsxs(_Fragment, { children: [_jsx("div", { className: "fl-palette", "aria-label": "\u6DFB\u52A0\u533A\u5757", children: choices.map((k) => (_jsxs(Button, { variant: "quiet", draggable: !full, disabled: full, onDragStart: (e) => e.dataTransfer.setData(dragType, k), onClick: () => insert(defaults[k]), "aria-label": '添加' + kinds[k], children: [_jsx(Icon, { glyph: glyphs[k], size: 17 }), kinds[k]] }, k))) }), _jsxs("div", { className: "fl-build-grid", children: [_jsxs("div", { className: "fl-board-pad", onDrop: (e) => drop(e, list.length), onDragOver: (e) => e.preventDefault(), children: [_jsx(Surface, { page: page, editor: {
                                            index,
                                            select: (i) => {
                                                set({ page, index: i });
                                                pick('field');
                                            },
                                            start: (e, i) => e.dataTransfer.setData(dragType, String(i)),
                                            drop,
                                        } }), _jsxs("div", { className: "fl-drop-end", children: [_jsx(Icon, { glyph: plus, size: 14 }), " \u70B9\u51FB\u4E0A\u65B9\u7EC4\u4EF6\u6216\u62D6\u5230\u8FD9\u91CC \u00B7 ", list.length, " / 36"] })] }), _jsx(Card, { className: "fl-inspector", children: _jsxs(Stack, { children: [_jsxs(Row, { children: [_jsx(Button, { variant: panel === 'field' ? 'primary' : 'quiet', onClick: () => pick('field'), children: "\u533A\u5757\u5C5E\u6027" }), _jsx(Button, { variant: panel === 'theme' ? 'primary' : 'quiet', onClick: () => pick('theme'), children: "\u9875\u9762\u4E3B\u9898" })] }), panel === 'field' ? (_jsxs(_Fragment, { children: [_jsx(Select, { label: "\u9009\u4E2D\u533A\u5757", value: index, onChange: (e) => set({ page, index: Number(e.target.value) }), children: list.map((b, i) => (_jsxs("option", { value: i, children: [i + 1, " \u00B7 ", b.title] }, i))) }), _jsx(Input, { label: "\u533A\u5757\u6807\u9898", maxLength: 80, value: block.title, onChange: (e) => edit({ title: e.target.value }) }), _jsxs("label", { className: "fl-field", children: [block.kind === 'text' || block.kind === 'stat'
                                                            ? '显示内容'
                                                            : block.kind === 'progress'
                                                                ? '进度（0–100）'
                                                                : '数列（名称:数字，逗号分隔）', _jsx("textarea", { "aria-label": "\u533A\u5757\u5185\u5BB9", rows: 3, className: "fl-control", maxLength: 2000, value: block.value, onChange: (e) => edit({ value: e.target.value }) })] }), _jsx(Select, { label: "\u5360\u7528\u5217\u6570", value: block.span, onChange: (e) => edit({ span: Number(e.target.value) }), children: [1, 2, 3].map((n) => (_jsxs("option", { value: n, children: [n, " \u5217"] }, n))) }), _jsxs(Row, { children: [_jsx(Button, { variant: "outline", disabled: !index, onClick: () => move(index, index - 1), children: "\u524D\u79FB" }), _jsx(Button, { variant: "outline", disabled: index === list.length - 1, onClick: () => move(index, index + 1), children: "\u540E\u79FB" })] }), _jsxs(Row, { children: [_jsxs(Button, { variant: "quiet", disabled: full, onClick: () => insert(block, index + 1), children: [_jsx(Icon, { glyph: copy, size: 15 }), "\u590D\u5236"] }), _jsxs(Button, { variant: "quiet", disabled: list.length === 1, onClick: () => change({ blocks: list.filter((_, i) => i !== index) }, Math.min(index, list.length - 2)), children: [_jsx(Icon, { glyph: trash2, size: 15 }), "\u5220\u9664"] })] })] })) : (_jsxs(_Fragment, { children: [_jsx(Input, { label: "\u9875\u9762\u6807\u9898", maxLength: 80, value: page.title, onChange: (e) => change({ title: e.target.value }) }), _jsx(Select, { label: "\u57FA\u7840\u4E3B\u9898", value: page.theme, onChange: (e) => change({ theme: e.target.value }), children: Object.values(themes).map((t) => (_jsx("option", { value: t.slug, children: t.name }, t.slug))) }), _jsxs(Row, { children: [_jsx(Checkbox, { label: "\u6DF1\u8272\u753B\u5E03", checked: page.mode === 'dark', onChange: (e) => change({ mode: e.target.checked ? 'dark' : 'light' }) }), _jsx(Checkbox, { label: "\u7D27\u51D1\u95F4\u8DDD", checked: page.density === 'compact', onChange: (e) => change({ density: e.target.checked ? 'compact' : 'regular' }) })] }), _jsx(Input, { label: "\u54C1\u724C\u8272", type: "color", value: vars['--vc-accent'], onChange: (e) => change({ accent: e.target.value }) }), _jsx(Input, { label: '圆角 · ' + vars['--vc-radius'], type: "range", min: 0, max: 32, value: parseInt(vars['--vc-radius']), onChange: (e) => change({ radius: Number(e.target.value) }) }), _jsx(Input, { label: '间距 · ' + vars['--vc-gap'], type: "range", min: 6, max: 36, value: parseInt(vars['--vc-gap']), onChange: (e) => change({ gap: Number(e.target.value) }) }), _jsx(Button, { variant: "outline", onClick: () => change({ accent: undefined, gap: undefined, radius: undefined }), children: "\u6062\u590D\u4E3B\u9898\u9ED8\u8BA4\u503C" })] }))] }) })] })] })), _jsxs("details", { children: [_jsx("summary", { children: "\u67E5\u770B\u9875\u9762\u4EE3\u7801\u4E0E\u914D\u7F6E\u8BF4\u660E" }), _jsx("p", { children: "\u5207\u6362\u6216\u5237\u65B0\u524D\u8BF7\u4FDD\u5B58\u3002\u672C\u673A\u8349\u7A3F\u4F1A\u8986\u76D6\u4E0A\u6B21\u4FDD\u5B58\u7684\u5185\u5BB9\uFF0C\u8BF7\u52FF\u5199\u5165\u654F\u611F\u6570\u636E\u3002\u4E0B\u8F7D JSON \u53EF\u7A0D\u540E\u6062\u590D\uFF0C\u4E0B\u8F7D TSX \u53EF\u66FF\u6362\u6298\u5149\u5DE5\u7A0B\u91CC\u7684 App.tsx\u3002\u914D\u7F6E\u53EF\u7531\u5DF2\u8FDE\u63A5 MCP \u7684\u52A9\u624B\u901A\u8FC7 compose_page \u751F\u6210\u3002" }), !invalid && _jsx("pre", { children: pageSource(page) })] })] }));
}
