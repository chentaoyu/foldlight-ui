import { useId as ba, useRef as ct, createElement as ya, useEffect as va, useLayoutEffect as Ma } from "react";
const xa = { name: "house", label: "首页", category: "导航", nodes: [["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" }], ["path", { d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" }]] }, wa = { name: "menu", label: "菜单", category: "导航", nodes: [["path", { d: "M4 5h16" }], ["path", { d: "M4 12h16" }], ["path", { d: "M4 19h16" }]] }, ka = { name: "panel-left", label: "侧栏", category: "导航", nodes: [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M9 3v18" }]] }, Aa = { name: "panels-top-left", label: "标签", category: "导航", nodes: [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M3 9h18" }], ["path", { d: "M9 21V9" }]] }, Ca = { name: "layout-dashboard", label: "看板", category: "导航", nodes: [["rect", { width: "7", height: "9", x: "3", y: "3", rx: "1" }], ["rect", { width: "7", height: "5", x: "14", y: "3", rx: "1" }], ["rect", { width: "7", height: "9", x: "14", y: "12", rx: "1" }], ["rect", { width: "7", height: "5", x: "3", y: "16", rx: "1" }]] }, Sa = { name: "layout-grid", label: "网格", category: "导航", nodes: [["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1" }], ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1" }], ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1" }], ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1" }]] }, Ha = { name: "arrow-left", label: "返回", category: "导航", nodes: [["path", { d: "m12 19-7-7 7-7" }], ["path", { d: "M19 12H5" }]] }, La = { name: "arrow-right", label: "前进", category: "导航", nodes: [["path", { d: "M5 12h14" }], ["path", { d: "m12 5 7 7-7 7" }]] }, Ea = { name: "chevron-down", label: "展开", category: "导航", nodes: [["path", { d: "m6 9 6 6 6-6" }]] }, Ta = { name: "chevron-right", label: "下级", category: "导航", nodes: [["path", { d: "m9 18 6-6-6-6" }]] }, Ia = { name: "external-link", label: "外链", category: "导航", nodes: [["path", { d: "M15 3h6v6" }], ["path", { d: "M10 14 21 3" }], ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" }]] }, Oa = { name: "compass", label: "指南针", category: "导航", nodes: [["path", { d: "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" }], ["circle", { cx: "12", cy: "12", r: "10" }]] }, Da = { name: "map", label: "地图", category: "导航", nodes: [["path", { d: "M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" }], ["path", { d: "M15 5.764v15" }], ["path", { d: "M9 3.236v15" }]] }, za = { name: "map-pin", label: "位置", category: "导航", nodes: [["path", { d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" }], ["circle", { cx: "12", cy: "10", r: "3" }]] }, Ra = { name: "globe", label: "全球", category: "导航", nodes: [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" }], ["path", { d: "M2 12h20" }]] }, Va = { name: "link", label: "链接", category: "导航", nodes: [["path", { d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" }], ["path", { d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" }]] }, qa = { name: "search", label: "搜索", category: "操作", nodes: [["path", { d: "m21 21-4.34-4.34" }], ["circle", { cx: "11", cy: "11", r: "8" }]] }, Na = { name: "sliders-horizontal", label: "调整", category: "操作", nodes: [["path", { d: "M10 5H3" }], ["path", { d: "M12 19H3" }], ["path", { d: "M14 3v4" }], ["path", { d: "M16 17v4" }], ["path", { d: "M21 12h-9" }], ["path", { d: "M21 19h-5" }], ["path", { d: "M21 5h-7" }], ["path", { d: "M8 10v4" }], ["path", { d: "M8 12H3" }]] }, ja = { name: "settings", label: "设置", category: "操作", nodes: [["path", { d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" }], ["circle", { cx: "12", cy: "12", r: "3" }]] }, Fa = { name: "list-filter", label: "筛选", category: "操作", nodes: [["path", { d: "M2 5h20" }], ["path", { d: "M6 12h12" }], ["path", { d: "M9 19h6" }]] }, Pa = { name: "plus", label: "新增", category: "操作", nodes: [["path", { d: "M5 12h14" }], ["path", { d: "M12 5v14" }]] }, Za = { name: "minus", label: "减少", category: "操作", nodes: [["path", { d: "M5 12h14" }]] }, Ba = { name: "x", label: "关闭", category: "操作", nodes: [["path", { d: "M18 6 6 18" }], ["path", { d: "m6 6 12 12" }]] }, Wa = { name: "check", label: "确认", category: "操作", nodes: [["path", { d: "M20 6 9 17l-5-5" }]] }, Ua = { name: "copy", label: "复制", category: "操作", nodes: [["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2" }], ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" }]] }, Ya = { name: "pencil", label: "编辑", category: "操作", nodes: [["path", { d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" }], ["path", { d: "m15 5 4 4" }]] }, Ga = { name: "trash-2", label: "删除", category: "操作", nodes: [["path", { d: "M10 11v6" }], ["path", { d: "M14 11v6" }], ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" }], ["path", { d: "M3 6h18" }], ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" }]] }, $a = { name: "save", label: "保存", category: "操作", nodes: [["path", { d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" }], ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" }], ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7" }]] }, Xa = { name: "refresh-cw", label: "刷新", category: "操作", nodes: [["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" }], ["path", { d: "M21 3v5h-5" }], ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" }], ["path", { d: "M8 16H3v5" }]] }, _a = { name: "undo", label: "撤销", category: "操作", nodes: [["path", { d: "M3 7v6h6" }], ["path", { d: "M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13" }]] }, Ja = { name: "redo", label: "重做", category: "操作", nodes: [["path", { d: "M21 7v6h-6" }], ["path", { d: "M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7" }]] }, Ka = { name: "ellipsis", label: "更多", category: "操作", nodes: [["circle", { cx: "12", cy: "12", r: "1" }], ["circle", { cx: "19", cy: "12", r: "1" }], ["circle", { cx: "5", cy: "12", r: "1" }]] }, Qa = { name: "file", label: "文件", category: "文件", nodes: [["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }]] }, en = { name: "file-text", label: "文档", category: "文件", nodes: [["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "M10 9H8" }], ["path", { d: "M16 13H8" }], ["path", { d: "M16 17H8" }]] }, tn = { name: "file-spreadsheet", label: "表格", category: "文件", nodes: [["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "M8 13h2" }], ["path", { d: "M14 13h2" }], ["path", { d: "M8 17h2" }], ["path", { d: "M14 17h2" }]] }, an = { name: "file-code", label: "代码", category: "文件", nodes: [["path", { d: "M10 12.5 8 15l2 2.5" }], ["path", { d: "m14 12.5 2 2.5-2 2.5" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z" }]] }, nn = { name: "files", label: "多文档", category: "文件", nodes: [["path", { d: "M15 2a2 2 0 0 1 1.414.586l4 4A2 2 0 0 1 21 8v7a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" }], ["path", { d: "M15 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1" }]] }, ln = { name: "folder", label: "文件夹", category: "文件", nodes: [["path", { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" }]] }, on = { name: "folder-open", label: "打开", category: "文件", nodes: [["path", { d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" }]] }, rn = { name: "archive", label: "归档", category: "文件", nodes: [["rect", { width: "20", height: "5", x: "2", y: "3", rx: "1" }], ["path", { d: "M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" }], ["path", { d: "M10 12h4" }]] }, sn = { name: "paperclip", label: "附件", category: "文件", nodes: [["path", { d: "m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551" }]] }, cn = { name: "download", label: "下载", category: "文件", nodes: [["path", { d: "M12 15V3" }], ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }], ["path", { d: "m7 10 5 5 5-5" }]] }, dn = { name: "upload", label: "上传", category: "文件", nodes: [["path", { d: "M12 3v12" }], ["path", { d: "m17 8-5-5-5 5" }], ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }]] }, hn = { name: "printer", label: "打印", category: "文件", nodes: [["path", { d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" }], ["path", { d: "M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" }], ["rect", { x: "6", y: "14", width: "12", height: "8", rx: "1" }]] }, un = { name: "scan", label: "扫描", category: "文件", nodes: [["path", { d: "M3 7V5a2 2 0 0 1 2-2h2" }], ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2" }], ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2" }], ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2" }]] }, pn = { name: "image", label: "图片", category: "文件", nodes: [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2" }], ["circle", { cx: "9", cy: "9", r: "2" }], ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" }]] }, fn = { name: "book-open", label: "书籍", category: "文件", nodes: [["path", { d: "M12 7v14" }], ["path", { d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" }]] }, mn = { name: "bookmark", label: "书签", category: "文件", nodes: [["path", { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" }]] }, gn = { name: "database", label: "数据库", category: "数据", nodes: [["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3" }], ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5" }], ["path", { d: "M3 12A9 3 0 0 0 21 12" }]] }, bn = { name: "table", label: "表格", category: "数据", nodes: [["path", { d: "M12 3v18" }], ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M3 9h18" }], ["path", { d: "M3 15h18" }]] }, yn = { name: "chart-line", label: "折线图", category: "数据", nodes: [["path", { d: "M3 3v16a2 2 0 0 0 2 2h16" }], ["path", { d: "m19 9-5 5-4-4-3 3" }]] }, vn = { name: "chart-bar", label: "条形图", category: "数据", nodes: [["path", { d: "M3 3v16a2 2 0 0 0 2 2h16" }], ["path", { d: "M7 16h8" }], ["path", { d: "M7 11h12" }], ["path", { d: "M7 6h3" }]] }, Mn = { name: "chart-pie", label: "饼图", category: "数据", nodes: [["path", { d: "M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z" }], ["path", { d: "M21.21 15.89A10 10 0 1 1 8 2.83" }]] }, xn = { name: "chart-candlestick", label: "蜡烛图", category: "数据", nodes: [["path", { d: "M9 5v4" }], ["rect", { width: "4", height: "6", x: "7", y: "9", rx: "1" }], ["path", { d: "M9 15v2" }], ["path", { d: "M17 3v2" }], ["rect", { width: "4", height: "8", x: "15", y: "5", rx: "1" }], ["path", { d: "M17 13v3" }], ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16" }]] }, wn = { name: "trending-up", label: "上涨", category: "数据", nodes: [["path", { d: "M16 7h6v6" }], ["path", { d: "m22 7-8.5 8.5-5-5L2 17" }]] }, kn = { name: "trending-down", label: "下跌", category: "数据", nodes: [["path", { d: "M16 17h6v-6" }], ["path", { d: "m22 17-8.5-8.5-5 5L2 7" }]] }, An = { name: "activity", label: "活动", category: "数据", nodes: [["path", { d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" }]] }, Cn = { name: "percent", label: "百分比", category: "数据", nodes: [["line", { x1: "19", x2: "5", y1: "5", y2: "19" }], ["circle", { cx: "6.5", cy: "6.5", r: "2.5" }], ["circle", { cx: "17.5", cy: "17.5", r: "2.5" }]] }, Sn = { name: "calculator", label: "计算器", category: "数据", nodes: [["rect", { width: "16", height: "20", x: "4", y: "2", rx: "2" }], ["line", { x1: "8", x2: "16", y1: "6", y2: "6" }], ["line", { x1: "16", x2: "16", y1: "14", y2: "18" }], ["path", { d: "M16 10h.01" }], ["path", { d: "M12 10h.01" }], ["path", { d: "M8 10h.01" }], ["path", { d: "M12 14h.01" }], ["path", { d: "M8 14h.01" }], ["path", { d: "M12 18h.01" }], ["path", { d: "M8 18h.01" }]] }, Hn = { name: "wallet", label: "钱包", category: "数据", nodes: [["path", { d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" }], ["path", { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" }]] }, Ln = { name: "credit-card", label: "支付", category: "数据", nodes: [["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2" }], ["line", { x1: "2", x2: "22", y1: "10", y2: "10" }]] }, En = { name: "receipt", label: "收据", category: "数据", nodes: [["path", { d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" }], ["path", { d: "M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" }], ["path", { d: "M12 17.5v-11" }]] }, Tn = { name: "shopping-cart", label: "购物车", category: "数据", nodes: [["circle", { cx: "8", cy: "21", r: "1" }], ["circle", { cx: "19", cy: "21", r: "1" }], ["path", { d: "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" }]] }, In = { name: "package", label: "包裹", category: "数据", nodes: [["path", { d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" }], ["path", { d: "M12 22V12" }], ["polyline", { points: "3.29 7 12 12 20.71 7" }], ["path", { d: "m7.5 4.27 9 5.15" }]] }, On = { name: "user", label: "用户", category: "协作", nodes: [["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" }], ["circle", { cx: "12", cy: "7", r: "4" }]] }, Dn = { name: "users", label: "团队", category: "协作", nodes: [["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }], ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744" }], ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87" }], ["circle", { cx: "9", cy: "7", r: "4" }]] }, zn = { name: "user-plus", label: "邀请", category: "协作", nodes: [["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }], ["circle", { cx: "9", cy: "7", r: "4" }], ["line", { x1: "19", x2: "19", y1: "8", y2: "14" }], ["line", { x1: "22", x2: "16", y1: "11", y2: "11" }]] }, Rn = { name: "contact", label: "联系人", category: "协作", nodes: [["path", { d: "M16 2v2" }], ["path", { d: "M7 22v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" }], ["path", { d: "M8 2v2" }], ["circle", { cx: "12", cy: "11", r: "3" }], ["rect", { x: "3", y: "4", width: "18", height: "18", rx: "2" }]] }, Vn = { name: "mail", label: "邮件", category: "协作", nodes: [["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" }], ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2" }]] }, qn = { name: "inbox", label: "收件箱", category: "协作", nodes: [["polyline", { points: "22 12 16 12 14 15 10 15 8 12 2 12" }], ["path", { d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" }]] }, Nn = { name: "send", label: "发送", category: "协作", nodes: [["path", { d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" }], ["path", { d: "m21.854 2.147-10.94 10.939" }]] }, jn = { name: "message-square", label: "消息", category: "协作", nodes: [["path", { d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" }]] }, Fn = { name: "messages-square", label: "聊天", category: "协作", nodes: [["path", { d: "M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" }], ["path", { d: "M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1" }]] }, Pn = { name: "bell", label: "通知", category: "协作", nodes: [["path", { d: "M10.268 21a2 2 0 0 0 3.464 0" }], ["path", { d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" }]] }, Zn = { name: "calendar", label: "日期", category: "协作", nodes: [["path", { d: "M8 2v4" }], ["path", { d: "M16 2v4" }], ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2" }], ["path", { d: "M3 10h18" }]] }, Bn = { name: "clock", label: "时间", category: "协作", nodes: [["path", { d: "M12 6v6l4 2" }], ["circle", { cx: "12", cy: "12", r: "10" }]] }, Wn = { name: "share-2", label: "分享", category: "协作", nodes: [["circle", { cx: "18", cy: "5", r: "3" }], ["circle", { cx: "6", cy: "12", r: "3" }], ["circle", { cx: "18", cy: "19", r: "3" }], ["line", { x1: "8.59", x2: "15.42", y1: "13.51", y2: "17.49" }], ["line", { x1: "15.41", x2: "8.59", y1: "6.51", y2: "10.49" }]] }, Un = { name: "phone", label: "电话", category: "协作", nodes: [["path", { d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" }]] }, Yn = { name: "video", label: "视频", category: "协作", nodes: [["path", { d: "m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" }], ["rect", { x: "2", y: "6", width: "14", height: "12", rx: "2" }]] }, Gn = { name: "at-sign", label: "提及", category: "协作", nodes: [["circle", { cx: "12", cy: "12", r: "4" }], ["path", { d: "M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" }]] }, $n = { name: "bot", label: "机器人", category: "智能", nodes: [["path", { d: "M12 8V4H8" }], ["rect", { width: "16", height: "12", x: "4", y: "8", rx: "2" }], ["path", { d: "M2 14h2" }], ["path", { d: "M20 14h2" }], ["path", { d: "M15 13v2" }], ["path", { d: "M9 13v2" }]] }, Xn = { name: "brain", label: "智能", category: "智能", nodes: [["path", { d: "M12 18V5" }], ["path", { d: "M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4" }], ["path", { d: "M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5" }], ["path", { d: "M17.997 5.125a4 4 0 0 1 2.526 5.77" }], ["path", { d: "M18 18a4 4 0 0 0 2-7.464" }], ["path", { d: "M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517" }], ["path", { d: "M6 18a4 4 0 0 1-2-7.464" }], ["path", { d: "M6.003 5.125a4 4 0 0 0-2.526 5.77" }]] }, _n = { name: "sparkles", label: "生成", category: "智能", nodes: [["path", { d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" }], ["path", { d: "M20 2v4" }], ["path", { d: "M22 4h-4" }], ["circle", { cx: "4", cy: "20", r: "2" }]] }, Jn = { name: "workflow", label: "流程", category: "智能", nodes: [["rect", { width: "8", height: "8", x: "3", y: "3", rx: "2" }], ["path", { d: "M7 11v4a2 2 0 0 0 2 2h4" }], ["rect", { width: "8", height: "8", x: "13", y: "13", rx: "2" }]] }, Kn = { name: "network", label: "网络", category: "智能", nodes: [["rect", { x: "16", y: "16", width: "6", height: "6", rx: "1" }], ["rect", { x: "2", y: "16", width: "6", height: "6", rx: "1" }], ["rect", { x: "9", y: "2", width: "6", height: "6", rx: "1" }], ["path", { d: "M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" }], ["path", { d: "M12 12V8" }]] }, Qn = { name: "git-branch", label: "分支", category: "智能", nodes: [["line", { x1: "6", x2: "6", y1: "3", y2: "15" }], ["circle", { cx: "18", cy: "6", r: "3" }], ["circle", { cx: "6", cy: "18", r: "3" }], ["path", { d: "M18 9a9 9 0 0 1-9 9" }]] }, el = { name: "cpu", label: "芯片", category: "智能", nodes: [["path", { d: "M12 20v2" }], ["path", { d: "M12 2v2" }], ["path", { d: "M17 20v2" }], ["path", { d: "M17 2v2" }], ["path", { d: "M2 12h2" }], ["path", { d: "M2 17h2" }], ["path", { d: "M2 7h2" }], ["path", { d: "M20 12h2" }], ["path", { d: "M20 17h2" }], ["path", { d: "M20 7h2" }], ["path", { d: "M7 20v2" }], ["path", { d: "M7 2v2" }], ["rect", { x: "4", y: "4", width: "16", height: "16", rx: "2" }], ["rect", { x: "8", y: "8", width: "8", height: "8", rx: "1" }]] }, tl = { name: "server", label: "服务", category: "智能", nodes: [["rect", { width: "20", height: "8", x: "2", y: "2", rx: "2", ry: "2" }], ["rect", { width: "20", height: "8", x: "2", y: "14", rx: "2", ry: "2" }], ["line", { x1: "6", x2: "6.01", y1: "6", y2: "6" }], ["line", { x1: "6", x2: "6.01", y1: "18", y2: "18" }]] }, al = { name: "cloud", label: "云端", category: "智能", nodes: [["path", { d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" }]] }, nl = { name: "terminal", label: "终端", category: "智能", nodes: [["path", { d: "M12 19h8" }], ["path", { d: "m4 17 6-6-6-6" }]] }, ll = { name: "code", label: "编程", category: "智能", nodes: [["path", { d: "m16 18 6-6-6-6" }], ["path", { d: "m8 6-6 6 6 6" }]] }, ol = { name: "braces", label: "数据", category: "智能", nodes: [["path", { d: "M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1" }], ["path", { d: "M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1" }]] }, rl = { name: "blocks", label: "组件", category: "智能", nodes: [["path", { d: "M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2" }], ["rect", { x: "14", y: "2", width: "8", height: "8", rx: "1" }]] }, sl = { name: "layers", label: "图层", category: "智能", nodes: [["path", { d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" }], ["path", { d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" }], ["path", { d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" }]] }, il = { name: "wrench", label: "工具", category: "智能", nodes: [["path", { d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z" }]] }, cl = { name: "zap", label: "闪电", category: "智能", nodes: [["path", { d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" }]] }, dl = { name: "info", label: "信息", category: "状态", nodes: [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "M12 16v-4" }], ["path", { d: "M12 8h.01" }]] }, hl = { name: "circle-check", label: "完成", category: "状态", nodes: [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "m9 12 2 2 4-4" }]] }, ul = { name: "triangle-alert", label: "警告", category: "状态", nodes: [["path", { d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" }], ["path", { d: "M12 9v4" }], ["path", { d: "M12 17h.01" }]] }, pl = { name: "circle-x", label: "失败", category: "状态", nodes: [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "m15 9-6 6" }], ["path", { d: "m9 9 6 6" }]] }, fl = { name: "circle-question-mark", label: "帮助", category: "状态", nodes: [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" }], ["path", { d: "M12 17h.01" }]] }, ml = { name: "loader", label: "加载", category: "状态", nodes: [["path", { d: "M12 2v4" }], ["path", { d: "m16.2 7.8 2.9-2.9" }], ["path", { d: "M18 12h4" }], ["path", { d: "m16.2 16.2 2.9 2.9" }], ["path", { d: "M12 18v4" }], ["path", { d: "m4.9 19.1 2.9-2.9" }], ["path", { d: "M2 12h4" }], ["path", { d: "m4.9 4.9 2.9 2.9" }]] }, gl = { name: "lock", label: "锁定", category: "状态", nodes: [["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2" }], ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4" }]] }, bl = { name: "lock-open", label: "解锁", category: "状态", nodes: [["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2" }], ["path", { d: "M7 11V7a5 5 0 0 1 9.9-1" }]] }, yl = { name: "shield", label: "安全", category: "状态", nodes: [["path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }]] }, vl = { name: "key", label: "密钥", category: "状态", nodes: [["path", { d: "m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4" }], ["path", { d: "m21 2-9.6 9.6" }], ["circle", { cx: "7.5", cy: "15.5", r: "5.5" }]] }, Ml = { name: "eye", label: "显示", category: "状态", nodes: [["path", { d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" }], ["circle", { cx: "12", cy: "12", r: "3" }]] }, xl = { name: "eye-off", label: "隐藏", category: "状态", nodes: [["path", { d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" }], ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242" }], ["path", { d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" }], ["path", { d: "m2 2 20 20" }]] }, wl = { name: "heart", label: "喜欢", category: "状态", nodes: [["path", { d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" }]] }, kl = { name: "star", label: "收藏", category: "状态", nodes: [["path", { d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" }]] }, Al = { name: "flag", label: "标记", category: "状态", nodes: [["path", { d: "M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528" }]] }, Cl = { name: "badge-check", label: "认证", category: "状态", nodes: [["path", { d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" }], ["path", { d: "m9 12 2 2 4-4" }]] }, Sl = { name: "sun", label: "浅色", category: "界面", nodes: [["circle", { cx: "12", cy: "12", r: "4" }], ["path", { d: "M12 2v2" }], ["path", { d: "M12 20v2" }], ["path", { d: "m4.93 4.93 1.41 1.41" }], ["path", { d: "m17.66 17.66 1.41 1.41" }], ["path", { d: "M2 12h2" }], ["path", { d: "M20 12h2" }], ["path", { d: "m6.34 17.66-1.41 1.41" }], ["path", { d: "m19.07 4.93-1.41 1.41" }]] }, Hl = { name: "moon", label: "深色", category: "界面", nodes: [["path", { d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" }]] }, Ll = { name: "palette", label: "调色", category: "界面", nodes: [["path", { d: "M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" }], ["circle", { cx: "13.5", cy: "6.5", r: ".5", fill: "currentColor" }], ["circle", { cx: "17.5", cy: "10.5", r: ".5", fill: "currentColor" }], ["circle", { cx: "6.5", cy: "12.5", r: ".5", fill: "currentColor" }], ["circle", { cx: "8.5", cy: "7.5", r: ".5", fill: "currentColor" }]] }, El = { name: "type", label: "文字", category: "界面", nodes: [["path", { d: "M12 4v16" }], ["path", { d: "M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2" }], ["path", { d: "M9 20h6" }]] }, Tl = { name: "paintbrush", label: "画笔", category: "界面", nodes: [["path", { d: "m14.622 17.897-10.68-2.913" }], ["path", { d: "M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0z" }], ["path", { d: "M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15" }]] }, Il = { name: "mouse-pointer", label: "指针", category: "界面", nodes: [["path", { d: "M12.586 12.586 19 19" }], ["path", { d: "M3.688 3.037a.497.497 0 0 0-.651.651l6.5 15.999a.501.501 0 0 0 .947-.062l1.569-6.083a2 2 0 0 1 1.448-1.479l6.124-1.579a.5.5 0 0 0 .063-.947z" }]] }, Ol = { name: "move", label: "移动", category: "界面", nodes: [["path", { d: "M12 2v20" }], ["path", { d: "m15 19-3 3-3-3" }], ["path", { d: "m19 9 3 3-3 3" }], ["path", { d: "M2 12h20" }], ["path", { d: "m5 9-3 3 3 3" }], ["path", { d: "m9 5 3-3 3 3" }]] }, Dl = { name: "maximize", label: "放大", category: "界面", nodes: [["path", { d: "M8 3H5a2 2 0 0 0-2 2v3" }], ["path", { d: "M21 8V5a2 2 0 0 0-2-2h-3" }], ["path", { d: "M3 16v3a2 2 0 0 0 2 2h3" }], ["path", { d: "M16 21h3a2 2 0 0 0 2-2v-3" }]] }, zl = { name: "minimize", label: "缩小", category: "界面", nodes: [["path", { d: "M8 3v3a2 2 0 0 1-2 2H3" }], ["path", { d: "M21 8h-3a2 2 0 0 1-2-2V3" }], ["path", { d: "M3 16h3a2 2 0 0 1 2 2v3" }], ["path", { d: "M16 21v-3a2 2 0 0 1 2-2h3" }]] }, Rl = { name: "monitor", label: "桌面", category: "界面", nodes: [["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2" }], ["line", { x1: "8", x2: "16", y1: "21", y2: "21" }], ["line", { x1: "12", x2: "12", y1: "17", y2: "21" }]] }, Vl = { name: "smartphone", label: "手机", category: "界面", nodes: [["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2" }], ["path", { d: "M12 18h.01" }]] }, ql = { name: "play", label: "播放", category: "界面", nodes: [["path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" }]] }, Nl = { name: "pause", label: "暂停", category: "界面", nodes: [["rect", { x: "14", y: "3", width: "5", height: "18", rx: "1" }], ["rect", { x: "5", y: "3", width: "5", height: "18", rx: "1" }]] }, jl = { name: "square", label: "停止", category: "界面", nodes: [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }]] }, Fl = { name: "volume-2", label: "音量", category: "界面", nodes: [["path", { d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" }], ["path", { d: "M16 9a5 5 0 0 1 0 6" }], ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728" }]] }, Pl = { name: "mic", label: "话筒", category: "界面", nodes: [["path", { d: "M12 19v3" }], ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2" }], ["rect", { x: "9", y: "2", width: "6", height: "13", rx: "3" }]] }, Zl = { name: "bold", label: "粗体", category: "排版", nodes: [["path", { d: "M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8" }]] }, Bl = { name: "italic", label: "斜体", category: "排版", nodes: [["line", { x1: "19", x2: "10", y1: "4", y2: "4" }], ["line", { x1: "14", x2: "5", y1: "20", y2: "20" }], ["line", { x1: "15", x2: "9", y1: "4", y2: "20" }]] }, Wl = { name: "underline", label: "下划线", category: "排版", nodes: [["path", { d: "M6 4v6a6 6 0 0 0 12 0V4" }], ["line", { x1: "4", x2: "20", y1: "20", y2: "20" }]] }, Ul = { name: "strikethrough", label: "删除线", category: "排版", nodes: [["path", { d: "M16 4H9a3 3 0 0 0-2.83 4" }], ["path", { d: "M14 12a4 4 0 0 1 0 8H6" }], ["line", { x1: "4", x2: "20", y1: "12", y2: "12" }]] }, Yl = { name: "heading", label: "标题", category: "排版", nodes: [["path", { d: "M6 12h12" }], ["path", { d: "M6 20V4" }], ["path", { d: "M18 20V4" }]] }, Gl = { name: "heading-1", label: "一级标题", category: "排版", nodes: [["path", { d: "M4 12h8" }], ["path", { d: "M4 18V6" }], ["path", { d: "M12 18V6" }], ["path", { d: "m17 12 3-2v8" }]] }, $l = { name: "heading-2", label: "二级标题", category: "排版", nodes: [["path", { d: "M4 12h8" }], ["path", { d: "M4 18V6" }], ["path", { d: "M12 18V6" }], ["path", { d: "M21 18h-4c0-4 4-3 4-6 0-1.5-2-2.5-4-1" }]] }, Xl = { name: "list", label: "列表", category: "排版", nodes: [["path", { d: "M3 5h.01" }], ["path", { d: "M3 12h.01" }], ["path", { d: "M3 19h.01" }], ["path", { d: "M8 5h13" }], ["path", { d: "M8 12h13" }], ["path", { d: "M8 19h13" }]] }, _l = { name: "list-ordered", label: "有序列表", category: "排版", nodes: [["path", { d: "M11 5h10" }], ["path", { d: "M11 12h10" }], ["path", { d: "M11 19h10" }], ["path", { d: "M4 4h1v5" }], ["path", { d: "M4 9h2" }], ["path", { d: "M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02" }]] }, Jl = { name: "list-checks", label: "清单", category: "排版", nodes: [["path", { d: "M13 5h8" }], ["path", { d: "M13 12h8" }], ["path", { d: "M13 19h8" }], ["path", { d: "m3 17 2 2 4-4" }], ["path", { d: "m3 7 2 2 4-4" }]] }, Kl = { name: "pilcrow", label: "段落", category: "排版", nodes: [["path", { d: "M13 4v16" }], ["path", { d: "M17 4v16" }], ["path", { d: "M19 4H9.5a4.5 4.5 0 0 0 0 9H13" }]] }, Ql = { name: "quote", label: "引用", category: "排版", nodes: [["path", { d: "M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" }], ["path", { d: "M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" }]] }, eo = { name: "superscript", label: "上标", category: "排版", nodes: [["path", { d: "m4 19 8-8" }], ["path", { d: "m12 19-8-8" }], ["path", { d: "M20 12h-4c0-1.5.442-2 1.5-2.5S20 8.334 20 7.002c0-.472-.17-.93-.484-1.29a2.105 2.105 0 0 0-2.617-.436c-.42.239-.738.614-.899 1.06" }]] }, to = { name: "subscript", label: "下标", category: "排版", nodes: [["path", { d: "m4 5 8 8" }], ["path", { d: "m12 5-8 8" }], ["path", { d: "M20 19h-4c0-1.5.44-2 1.5-2.5S20 15.33 20 14c0-.47-.17-.93-.48-1.29a2.11 2.11 0 0 0-2.62-.44c-.42.24-.74.62-.9 1.07" }]] }, ao = { name: "baseline", label: "基线", category: "排版", nodes: [["path", { d: "M4 20h16" }], ["path", { d: "m6 16 6-12 6 12" }], ["path", { d: "M8 12h8" }]] }, no = { name: "case-sensitive", label: "大小写", category: "排版", nodes: [["path", { d: "m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16" }], ["path", { d: "M22 9v7" }], ["path", { d: "M3.304 13h6.392" }], ["circle", { cx: "18.5", cy: "12.5", r: "3.5" }]] }, lo = { name: "laptop", label: "笔记本", category: "设备", nodes: [["path", { d: "M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z" }], ["path", { d: "M20.054 15.987H3.946" }]] }, oo = { name: "tablet", label: "平板", category: "设备", nodes: [["rect", { width: "16", height: "20", x: "4", y: "2", rx: "2", ry: "2" }], ["line", { x1: "12", x2: "12.01", y1: "18", y2: "18" }]] }, ro = { name: "keyboard", label: "键盘", category: "设备", nodes: [["path", { d: "M10 8h.01" }], ["path", { d: "M12 12h.01" }], ["path", { d: "M14 8h.01" }], ["path", { d: "M16 12h.01" }], ["path", { d: "M18 8h.01" }], ["path", { d: "M6 8h.01" }], ["path", { d: "M7 16h10" }], ["path", { d: "M8 12h.01" }], ["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2" }]] }, so = { name: "mouse", label: "鼠标", category: "设备", nodes: [["rect", { x: "5", y: "2", width: "14", height: "20", rx: "7" }], ["path", { d: "M12 6v4" }]] }, io = { name: "headphones", label: "耳机", category: "设备", nodes: [["path", { d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" }]] }, co = { name: "speaker", label: "扬声器", category: "设备", nodes: [["rect", { width: "16", height: "20", x: "4", y: "2", rx: "2" }], ["path", { d: "M12 6h.01" }], ["circle", { cx: "12", cy: "14", r: "4" }], ["path", { d: "M12 14h.01" }]] }, ho = { name: "watch", label: "手表", category: "设备", nodes: [["path", { d: "M12 10v2.2l1.6 1" }], ["path", { d: "m16.13 7.66-.81-4.05a2 2 0 0 0-2-1.61h-2.68a2 2 0 0 0-2 1.61l-.78 4.05" }], ["path", { d: "m7.88 16.36.8 4a2 2 0 0 0 2 1.61h2.72a2 2 0 0 0 2-1.61l.81-4.05" }], ["circle", { cx: "12", cy: "12", r: "6" }]] }, uo = { name: "camera", label: "相机", category: "设备", nodes: [["path", { d: "M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" }], ["circle", { cx: "12", cy: "13", r: "3" }]] }, po = { name: "webcam", label: "摄像头", category: "设备", nodes: [["circle", { cx: "12", cy: "10", r: "8" }], ["circle", { cx: "12", cy: "10", r: "3" }], ["path", { d: "M7 22h10" }], ["path", { d: "M12 22v-4" }]] }, fo = { name: "router", label: "路由", category: "设备", nodes: [["rect", { width: "20", height: "8", x: "2", y: "14", rx: "2" }], ["path", { d: "M6.01 18H6" }], ["path", { d: "M10.01 18H10" }], ["path", { d: "M15 10v4" }], ["path", { d: "M17.84 7.17a4 4 0 0 0-5.66 0" }], ["path", { d: "M20.66 4.34a8 8 0 0 0-11.31 0" }]] }, mo = { name: "hard-drive", label: "硬盘", category: "设备", nodes: [["line", { x1: "22", x2: "2", y1: "12", y2: "12" }], ["path", { d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" }], ["line", { x1: "6", x2: "6.01", y1: "16", y2: "16" }], ["line", { x1: "10", x2: "10.01", y1: "16", y2: "16" }]] }, go = { name: "usb", label: "接口", category: "设备", nodes: [["circle", { cx: "10", cy: "7", r: "1" }], ["circle", { cx: "4", cy: "20", r: "1" }], ["path", { d: "M4.7 19.3 19 5" }], ["path", { d: "m21 3-3 1 2 2Z" }], ["path", { d: "M9.26 7.68 5 12l2 5" }], ["path", { d: "m10 14 5 2 3.5-3.5" }], ["path", { d: "m18 12 1-1 1 1-1 1Z" }]] }, bo = { name: "bluetooth", label: "蓝牙", category: "设备", nodes: [["path", { d: "m7 7 10 10-5 5V2l5 5L7 17" }]] }, yo = { name: "wifi", label: "无线", category: "设备", nodes: [["path", { d: "M12 20h.01" }], ["path", { d: "M2 8.82a15 15 0 0 1 20 0" }], ["path", { d: "M5 12.859a10 10 0 0 1 14 0" }], ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0" }]] }, vo = { name: "battery", label: "电池", category: "设备", nodes: [["path", { d: "M 22 14 L 22 10" }], ["rect", { x: "2", y: "6", width: "16", height: "12", rx: "2" }]] }, Mo = { name: "battery-charging", label: "充电", category: "设备", nodes: [["path", { d: "m11 7-3 5h4l-3 5" }], ["path", { d: "M14.856 6H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.935" }], ["path", { d: "M22 14v-4" }], ["path", { d: "M5.14 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2.936" }]] }, xo = { name: "landmark", label: "银行", category: "财务", nodes: [["path", { d: "M10 18v-7" }], ["path", { d: "M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z" }], ["path", { d: "M14 18v-7" }], ["path", { d: "M18 18v-7" }], ["path", { d: "M3 22h18" }], ["path", { d: "M6 18v-7" }]] }, wo = { name: "banknote", label: "纸币", category: "财务", nodes: [["rect", { width: "20", height: "12", x: "2", y: "6", rx: "2" }], ["circle", { cx: "12", cy: "12", r: "2" }], ["path", { d: "M6 12h.01M18 12h.01" }]] }, ko = { name: "coins", label: "硬币", category: "财务", nodes: [["circle", { cx: "8", cy: "8", r: "6" }], ["path", { d: "M18.09 10.37A6 6 0 1 1 10.34 18" }], ["path", { d: "M7 6h1v4" }], ["path", { d: "m16.71 13.88.7.71-2.82 2.82" }]] }, Ao = { name: "piggy-bank", label: "储蓄", category: "财务", nodes: [["path", { d: "M11 17h3v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a3.16 3.16 0 0 0 2-2h1a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-1a5 5 0 0 0-2-4V3a4 4 0 0 0-3.2 1.6l-.3.4H11a6 6 0 0 0-6 6v1a5 5 0 0 0 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1z" }], ["path", { d: "M16 10h.01" }], ["path", { d: "M2 8v1a2 2 0 0 0 2 2h1" }]] }, Co = { name: "dollar-sign", label: "美元", category: "财务", nodes: [["line", { x1: "12", x2: "12", y1: "2", y2: "22" }], ["path", { d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" }]] }, So = { name: "euro", label: "欧元", category: "财务", nodes: [["path", { d: "M4 10h12" }], ["path", { d: "M4 14h9" }], ["path", { d: "M19 6a7.7 7.7 0 0 0-5.2-2A7.9 7.9 0 0 0 6 12c0 4.4 3.5 8 7.8 8 2 0 3.8-.8 5.2-2" }]] }, Ho = { name: "japanese-yen", label: "日元", category: "财务", nodes: [["path", { d: "M12 9.5V21m0-11.5L6 3m6 6.5L18 3" }], ["path", { d: "M6 15h12" }], ["path", { d: "M6 11h12" }]] }, Lo = { name: "bitcoin", label: "比特币", category: "财务", nodes: [["path", { d: "M11.767 19.089c4.924.868 6.14-6.025 1.216-6.894m-1.216 6.894L5.86 18.047m5.908 1.042-.347 1.97m1.563-8.864c4.924.869 6.14-6.025 1.215-6.893m-1.215 6.893-3.94-.694m5.155-6.2L8.29 4.26m5.908 1.042.348-1.97M7.48 20.364l3.126-17.727" }]] }, Eo = { name: "currency", label: "货币", category: "财务", nodes: [["circle", { cx: "12", cy: "12", r: "8" }], ["line", { x1: "3", x2: "6", y1: "3", y2: "6" }], ["line", { x1: "21", x2: "18", y1: "3", y2: "6" }], ["line", { x1: "3", x2: "6", y1: "21", y2: "18" }], ["line", { x1: "21", x2: "18", y1: "21", y2: "18" }]] }, To = { name: "scale", label: "天平", category: "财务", nodes: [["path", { d: "m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" }], ["path", { d: "m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" }], ["path", { d: "M7 21h10" }], ["path", { d: "M12 3v18" }], ["path", { d: "M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" }]] }, Io = { name: "briefcase", label: "商务", category: "财务", nodes: [["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" }], ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2" }]] }, Oo = { name: "building", label: "楼宇", category: "财务", nodes: [["path", { d: "M12 10h.01" }], ["path", { d: "M12 14h.01" }], ["path", { d: "M12 6h.01" }], ["path", { d: "M16 10h.01" }], ["path", { d: "M16 14h.01" }], ["path", { d: "M16 6h.01" }], ["path", { d: "M8 10h.01" }], ["path", { d: "M8 14h.01" }], ["path", { d: "M8 6h.01" }], ["path", { d: "M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3" }], ["rect", { x: "4", y: "2", width: "16", height: "20", rx: "2" }]] }, Do = { name: "factory", label: "工厂", category: "财务", nodes: [["path", { d: "M12 16h.01" }], ["path", { d: "M16 16h.01" }], ["path", { d: "M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z" }], ["path", { d: "M8 16h.01" }]] }, zo = { name: "store", label: "店铺", category: "财务", nodes: [["path", { d: "M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5" }], ["path", { d: "M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244" }], ["path", { d: "M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05" }]] }, Ro = { name: "tag", label: "标签", category: "财务", nodes: [["path", { d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" }], ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor" }]] }, Vo = { name: "barcode", label: "条码", category: "财务", nodes: [["path", { d: "M3 5v14" }], ["path", { d: "M8 5v14" }], ["path", { d: "M12 5v14" }], ["path", { d: "M17 5v14" }], ["path", { d: "M21 5v14" }]] }, qo = { name: "calendar-days", label: "日历", category: "日程", nodes: [["path", { d: "M8 2v4" }], ["path", { d: "M16 2v4" }], ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2" }], ["path", { d: "M3 10h18" }], ["path", { d: "M8 14h.01" }], ["path", { d: "M12 14h.01" }], ["path", { d: "M16 14h.01" }], ["path", { d: "M8 18h.01" }], ["path", { d: "M12 18h.01" }], ["path", { d: "M16 18h.01" }]] }, No = { name: "calendar-check", label: "日程确认", category: "日程", nodes: [["path", { d: "M8 2v4" }], ["path", { d: "M16 2v4" }], ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2" }], ["path", { d: "M3 10h18" }], ["path", { d: "m9 16 2 2 4-4" }]] }, jo = { name: "calendar-clock", label: "预约", category: "日程", nodes: [["path", { d: "M16 14v2.2l1.6 1" }], ["path", { d: "M16 2v4" }], ["path", { d: "M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5" }], ["path", { d: "M3 10h5" }], ["path", { d: "M8 2v4" }], ["circle", { cx: "16", cy: "16", r: "6" }]] }, Fo = { name: "calendar-plus", label: "添加日程", category: "日程", nodes: [["path", { d: "M16 19h6" }], ["path", { d: "M16 2v4" }], ["path", { d: "M19 16v6" }], ["path", { d: "M21 12.598V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.5" }], ["path", { d: "M3 10h18" }], ["path", { d: "M8 2v4" }]] }, Po = { name: "calendar-minus", label: "移除日程", category: "日程", nodes: [["path", { d: "M16 19h6" }], ["path", { d: "M16 2v4" }], ["path", { d: "M21 15V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.5" }], ["path", { d: "M3 10h18" }], ["path", { d: "M8 2v4" }]] }, Zo = { name: "calendar-range", label: "日期范围", category: "日程", nodes: [["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2" }], ["path", { d: "M16 2v4" }], ["path", { d: "M3 10h18" }], ["path", { d: "M8 2v4" }], ["path", { d: "M17 14h-6" }], ["path", { d: "M13 18H7" }], ["path", { d: "M7 14h.01" }], ["path", { d: "M17 18h.01" }]] }, Bo = { name: "alarm-clock", label: "闹钟", category: "日程", nodes: [["circle", { cx: "12", cy: "13", r: "8" }], ["path", { d: "M12 9v4l2 2" }], ["path", { d: "M5 3 2 6" }], ["path", { d: "m22 6-3-3" }], ["path", { d: "M6.38 18.7 4 21" }], ["path", { d: "M17.64 18.67 20 21" }]] }, Wo = { name: "timer", label: "计时", category: "日程", nodes: [["line", { x1: "10", x2: "14", y1: "2", y2: "2" }], ["line", { x1: "12", x2: "15", y1: "14", y2: "11" }], ["circle", { cx: "12", cy: "14", r: "8" }]] }, Uo = { name: "hourglass", label: "沙漏", category: "日程", nodes: [["path", { d: "M5 22h14" }], ["path", { d: "M5 2h14" }], ["path", { d: "M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" }], ["path", { d: "M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" }]] }, Yo = { name: "history", label: "历史", category: "日程", nodes: [["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }], ["path", { d: "M3 3v5h5" }], ["path", { d: "M12 7v5l4 2" }]] }, Go = { name: "clock-3", label: "三点", category: "日程", nodes: [["path", { d: "M12 6v6h4" }], ["circle", { cx: "12", cy: "12", r: "10" }]] }, $o = { name: "clock-6", label: "六点", category: "日程", nodes: [["path", { d: "M12 6v10" }], ["circle", { cx: "12", cy: "12", r: "10" }]] }, Xo = { name: "sunrise", label: "日出", category: "日程", nodes: [["path", { d: "M12 2v8" }], ["path", { d: "m4.93 10.93 1.41 1.41" }], ["path", { d: "M2 18h2" }], ["path", { d: "M20 18h2" }], ["path", { d: "m19.07 10.93-1.41 1.41" }], ["path", { d: "M22 22H2" }], ["path", { d: "m8 6 4-4 4 4" }], ["path", { d: "M16 18a4 4 0 0 0-8 0" }]] }, _o = { name: "sunset", label: "日落", category: "日程", nodes: [["path", { d: "M12 10V2" }], ["path", { d: "m4.93 10.93 1.41 1.41" }], ["path", { d: "M2 18h2" }], ["path", { d: "M20 18h2" }], ["path", { d: "m19.07 10.93-1.41 1.41" }], ["path", { d: "M22 22H2" }], ["path", { d: "m16 6-4 4-4-4" }], ["path", { d: "M16 18a4 4 0 0 0-8 0" }]] }, Jo = { name: "repeat", label: "重复", category: "日程", nodes: [["path", { d: "m17 2 4 4-4 4" }], ["path", { d: "M3 11v-1a4 4 0 0 1 4-4h14" }], ["path", { d: "m7 22-4-4 4-4" }], ["path", { d: "M21 13v1a4 4 0 0 1-4 4H3" }]] }, Ko = { name: "milestone", label: "里程碑", category: "日程", nodes: [["path", { d: "M12 13v8" }], ["path", { d: "M12 3v3" }], ["path", { d: "M4 6a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h13a2 2 0 0 0 1.152-.365l3.424-2.317a1 1 0 0 0 0-1.635l-3.424-2.318A2 2 0 0 0 17 6z" }]] }, Qo = { name: "columns-2", label: "双列", category: "编排", nodes: [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M12 3v18" }]] }, er = { name: "rows-2", label: "双行", category: "编排", nodes: [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M3 12h18" }]] }, tr = { name: "layout-template", label: "模板", category: "编排", nodes: [["rect", { width: "18", height: "7", x: "3", y: "3", rx: "1" }], ["rect", { width: "9", height: "7", x: "3", y: "14", rx: "1" }], ["rect", { width: "5", height: "7", x: "16", y: "14", rx: "1" }]] }, ar = { name: "layout-list", label: "列表布局", category: "编排", nodes: [["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1" }], ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1" }], ["path", { d: "M14 4h7" }], ["path", { d: "M14 9h7" }], ["path", { d: "M14 15h7" }], ["path", { d: "M14 20h7" }]] }, nr = { name: "panel-right", label: "右栏", category: "编排", nodes: [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M15 3v18" }]] }, lr = { name: "panel-top", label: "顶栏", category: "编排", nodes: [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M3 9h18" }]] }, or = { name: "panel-bottom", label: "底栏", category: "编排", nodes: [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M3 15h18" }]] }, rr = { name: "grip-vertical", label: "拖动", category: "编排", nodes: [["circle", { cx: "9", cy: "12", r: "1" }], ["circle", { cx: "9", cy: "5", r: "1" }], ["circle", { cx: "9", cy: "19", r: "1" }], ["circle", { cx: "15", cy: "12", r: "1" }], ["circle", { cx: "15", cy: "5", r: "1" }], ["circle", { cx: "15", cy: "19", r: "1" }]] }, sr = { name: "move-horizontal", label: "水平移动", category: "编排", nodes: [["path", { d: "m18 8 4 4-4 4" }], ["path", { d: "M2 12h20" }], ["path", { d: "m6 8-4 4 4 4" }]] }, ir = { name: "move-vertical", label: "垂直移动", category: "编排", nodes: [["path", { d: "M12 2v20" }], ["path", { d: "m8 18 4 4 4-4" }], ["path", { d: "m8 6 4-4 4 4" }]] }, cr = { name: "rotate-cw", label: "顺时针", category: "编排", nodes: [["path", { d: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" }], ["path", { d: "M21 3v5h-5" }]] }, dr = { name: "rotate-ccw", label: "逆时针", category: "编排", nodes: [["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }], ["path", { d: "M3 3v5h5" }]] }, hr = { name: "crop", label: "裁剪", category: "编排", nodes: [["path", { d: "M6 2v14a2 2 0 0 0 2 2h14" }], ["path", { d: "M18 22V8a2 2 0 0 0-2-2H2" }]] }, ur = { name: "scissors", label: "剪切", category: "编排", nodes: [["circle", { cx: "6", cy: "6", r: "3" }], ["path", { d: "M8.12 8.12 12 12" }], ["path", { d: "M20 4 8.12 15.88" }], ["circle", { cx: "6", cy: "18", r: "3" }], ["path", { d: "M14.8 14.8 20 20" }]] }, pr = { name: "clipboard", label: "粘贴板", category: "编排", nodes: [["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1" }], ["path", { d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" }]] }, fr = { name: "clipboard-check", label: "验收", category: "编排", nodes: [["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1" }], ["path", { d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" }], ["path", { d: "m9 14 2 2 4-4" }]] }, mr = { name: "car", label: "汽车", category: "出行", nodes: [["path", { d: "M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" }], ["circle", { cx: "7", cy: "17", r: "2" }], ["path", { d: "M9 17h6" }], ["circle", { cx: "17", cy: "17", r: "2" }]] }, gr = { name: "train-front", label: "火车", category: "出行", nodes: [["path", { d: "M8 3.1V7a4 4 0 0 0 8 0V3.1" }], ["path", { d: "m9 15-1-1" }], ["path", { d: "m15 15 1-1" }], ["path", { d: "M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z" }], ["path", { d: "m8 19-2 3" }], ["path", { d: "m16 19 2 3" }]] }, br = { name: "bus", label: "公交", category: "出行", nodes: [["path", { d: "M8 6v6" }], ["path", { d: "M15 6v6" }], ["path", { d: "M2 12h19.6" }], ["path", { d: "M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3" }], ["circle", { cx: "7", cy: "18", r: "2" }], ["path", { d: "M9 18h5" }], ["circle", { cx: "16", cy: "18", r: "2" }]] }, yr = { name: "bike", label: "自行车", category: "出行", nodes: [["circle", { cx: "18.5", cy: "17.5", r: "3.5" }], ["circle", { cx: "5.5", cy: "17.5", r: "3.5" }], ["circle", { cx: "15", cy: "5", r: "1" }], ["path", { d: "M12 17.5V14l-3-3 4-3 2 3h2" }]] }, vr = { name: "ship", label: "船舶", category: "出行", nodes: [["path", { d: "M12 10.189V14" }], ["path", { d: "M12 2v3" }], ["path", { d: "M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6" }], ["path", { d: "M19.38 20A11.6 11.6 0 0 0 21 14l-8.188-3.639a2 2 0 0 0-1.624 0L3 14a11.6 11.6 0 0 0 2.81 7.76" }], ["path", { d: "M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" }]] }, Mr = { name: "plane", label: "飞机", category: "出行", nodes: [["path", { d: "M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" }]] }, xr = { name: "truck", label: "运输", category: "出行", nodes: [["path", { d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" }], ["path", { d: "M15 18H9" }], ["path", { d: "M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" }], ["circle", { cx: "17", cy: "18", r: "2" }], ["circle", { cx: "7", cy: "18", r: "2" }]] }, wr = { name: "route", label: "路线", category: "出行", nodes: [["circle", { cx: "6", cy: "19", r: "3" }], ["path", { d: "M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" }], ["circle", { cx: "18", cy: "5", r: "3" }]] }, kr = { name: "signpost", label: "路标", category: "出行", nodes: [["path", { d: "M12 13v8" }], ["path", { d: "M12 3v3" }], ["path", { d: "M18 6a2 2 0 0 1 1.387.56l2.307 2.22a1 1 0 0 1 0 1.44l-2.307 2.22A2 2 0 0 1 18 13H6a2 2 0 0 1-1.387-.56l-2.306-2.22a1 1 0 0 1 0-1.44l2.306-2.22A2 2 0 0 1 6 6z" }]] }, Ar = { name: "navigation", label: "导航定位", category: "出行", nodes: [["polygon", { points: "3 11 22 2 13 21 11 13 3 11" }]] }, Cr = { name: "tent", label: "帐篷", category: "出行", nodes: [["path", { d: "M3.5 21 14 3" }], ["path", { d: "M20.5 21 10 3" }], ["path", { d: "M15.5 21 12 15l-3.5 6" }], ["path", { d: "M2 21h20" }]] }, Sr = { name: "hotel", label: "酒店", category: "出行", nodes: [["path", { d: "M10 22v-6.57" }], ["path", { d: "M12 11h.01" }], ["path", { d: "M12 7h.01" }], ["path", { d: "M14 15.43V22" }], ["path", { d: "M15 16a5 5 0 0 0-6 0" }], ["path", { d: "M16 11h.01" }], ["path", { d: "M16 7h.01" }], ["path", { d: "M8 11h.01" }], ["path", { d: "M8 7h.01" }], ["rect", { x: "4", y: "2", width: "16", height: "20", rx: "2" }]] }, Hr = { name: "luggage", label: "行李", category: "出行", nodes: [["path", { d: "M6 20a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2" }], ["path", { d: "M8 18V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v14" }], ["path", { d: "M10 20h4" }], ["circle", { cx: "16", cy: "20", r: "2" }], ["circle", { cx: "8", cy: "20", r: "2" }]] }, Lr = { name: "backpack", label: "双肩包", category: "出行", nodes: [["path", { d: "M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" }], ["path", { d: "M8 10h8" }], ["path", { d: "M8 18h8" }], ["path", { d: "M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6" }], ["path", { d: "M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" }]] }, Er = { name: "fuel", label: "燃油", category: "出行", nodes: [["path", { d: "M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5" }], ["path", { d: "M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16" }], ["path", { d: "M2 21h13" }], ["path", { d: "M3 9h11" }]] }, Tr = { name: "parking-meter", label: "停车", category: "出行", nodes: [["path", { d: "M11 15h2" }], ["path", { d: "M12 12v3" }], ["path", { d: "M12 19v3" }], ["path", { d: "M15.282 19a1 1 0 0 0 .948-.68l2.37-6.988a7 7 0 1 0-13.2 0l2.37 6.988a1 1 0 0 0 .948.68z" }], ["path", { d: "M9 9a3 3 0 1 1 6 0" }]] }, Ir = { name: "film", label: "影片", category: "媒体", nodes: [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M7 3v18" }], ["path", { d: "M3 7.5h4" }], ["path", { d: "M3 12h18" }], ["path", { d: "M3 16.5h4" }], ["path", { d: "M17 3v18" }], ["path", { d: "M17 7.5h4" }], ["path", { d: "M17 16.5h4" }]] }, Or = { name: "clapperboard", label: "场记板", category: "媒体", nodes: [["path", { d: "M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z" }], ["path", { d: "m6.2 5.3 3.1 3.9" }], ["path", { d: "m12.4 3.4 3.1 4" }], ["path", { d: "M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" }]] }, Dr = { name: "music", label: "音乐", category: "媒体", nodes: [["path", { d: "M9 18V5l12-2v13" }], ["circle", { cx: "6", cy: "18", r: "3" }], ["circle", { cx: "18", cy: "16", r: "3" }]] }, zr = { name: "radio", label: "广播", category: "媒体", nodes: [["path", { d: "M16.247 7.761a6 6 0 0 1 0 8.478" }], ["path", { d: "M19.075 4.933a10 10 0 0 1 0 14.134" }], ["path", { d: "M4.925 19.067a10 10 0 0 1 0-14.134" }], ["path", { d: "M7.753 16.239a6 6 0 0 1 0-8.478" }], ["circle", { cx: "12", cy: "12", r: "2" }]] }, Rr = { name: "podcast", label: "播客", category: "媒体", nodes: [["path", { d: "M13 17a1 1 0 1 0-2 0l.5 4.5a0.5 0.5 0 0 0 1 0z", fill: "currentColor" }], ["path", { d: "M16.85 18.58a9 9 0 1 0-9.7 0" }], ["path", { d: "M8 14a5 5 0 1 1 8 0" }], ["circle", { cx: "12", cy: "11", r: "1", fill: "currentColor" }]] }, Vr = { name: "audio-lines", label: "声波", category: "媒体", nodes: [["path", { d: "M2 10v3" }], ["path", { d: "M6 6v11" }], ["path", { d: "M10 3v18" }], ["path", { d: "M14 8v7" }], ["path", { d: "M18 5v13" }], ["path", { d: "M22 10v3" }]] }, qr = { name: "disc", label: "光盘", category: "媒体", nodes: [["circle", { cx: "12", cy: "12", r: "10" }], ["circle", { cx: "12", cy: "12", r: "2" }]] }, Nr = { name: "fast-forward", label: "快进", category: "媒体", nodes: [["path", { d: "M12 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 12 18z" }], ["path", { d: "M2 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 2 18z" }]] }, jr = { name: "rewind", label: "快退", category: "媒体", nodes: [["path", { d: "M12 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 12 18z" }], ["path", { d: "M22 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 22 18z" }]] }, Fr = { name: "skip-back", label: "上一首", category: "媒体", nodes: [["path", { d: "M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z" }], ["path", { d: "M3 20V4" }]] }, Pr = { name: "skip-forward", label: "下一首", category: "媒体", nodes: [["path", { d: "M21 4v16" }], ["path", { d: "M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z" }]] }, Zr = { name: "volume-x", label: "静音", category: "媒体", nodes: [["path", { d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" }], ["line", { x1: "22", x2: "16", y1: "9", y2: "15" }], ["line", { x1: "16", x2: "22", y1: "9", y2: "15" }]] }, Br = { name: "mic-off", label: "关闭话筒", category: "媒体", nodes: [["path", { d: "M12 19v3" }], ["path", { d: "M15 9.34V5a3 3 0 0 0-5.68-1.33" }], ["path", { d: "M16.95 16.95A7 7 0 0 1 5 12v-2" }], ["path", { d: "M18.89 13.23A7 7 0 0 0 19 12v-2" }], ["path", { d: "m2 2 20 20" }], ["path", { d: "M9 9v3a3 3 0 0 0 5.12 2.12" }]] }, Wr = { name: "video-off", label: "关闭视频", category: "媒体", nodes: [["path", { d: "M10.66 6H14a2 2 0 0 1 2 2v2.5l5.248-3.062A.5.5 0 0 1 22 7.87v8.196" }], ["path", { d: "M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2" }], ["path", { d: "m2 2 20 20" }]] }, Ur = { name: "aperture", label: "光圈", category: "媒体", nodes: [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "m14.31 8 5.74 9.94" }], ["path", { d: "M9.69 8h11.48" }], ["path", { d: "m7.38 12 5.74-9.94" }], ["path", { d: "M9.69 16 3.95 6.06" }], ["path", { d: "M14.31 16H2.83" }], ["path", { d: "m16.62 12-5.74 9.94" }]] }, Yr = { name: "gallery-horizontal", label: "相册", category: "媒体", nodes: [["path", { d: "M2 3v18" }], ["rect", { width: "12", height: "18", x: "6", y: "3", rx: "2" }], ["path", { d: "M22 3v18" }]] }, Gr = { name: "tree-pine", label: "松树", category: "自然", nodes: [["path", { d: "m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7H17Z" }], ["path", { d: "M12 22v-3" }]] }, $r = { name: "trees", label: "森林", category: "自然", nodes: [["path", { d: "M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z" }], ["path", { d: "M7 16v6" }], ["path", { d: "M13 19v3" }], ["path", { d: "M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5" }]] }, Xr = { name: "leaf", label: "叶子", category: "自然", nodes: [["path", { d: "M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" }], ["path", { d: "M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" }]] }, _r = { name: "flower", label: "花朵", category: "自然", nodes: [["circle", { cx: "12", cy: "12", r: "3" }], ["path", { d: "M12 16.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 1 1 12 7.5a4.5 4.5 0 1 1 4.5 4.5 4.5 4.5 0 1 1-4.5 4.5" }], ["path", { d: "M12 7.5V9" }], ["path", { d: "M7.5 12H9" }], ["path", { d: "M16.5 12H15" }], ["path", { d: "M12 16.5V15" }], ["path", { d: "m8 8 1.88 1.88" }], ["path", { d: "M14.12 9.88 16 8" }], ["path", { d: "m8 16 1.88-1.88" }], ["path", { d: "M14.12 14.12 16 16" }]] }, Jr = { name: "sprout", label: "发芽", category: "自然", nodes: [["path", { d: "M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3" }], ["path", { d: "M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4" }], ["path", { d: "M5 21h14" }]] }, Kr = { name: "mountain", label: "山峰", category: "自然", nodes: [["path", { d: "m8 3 4 8 5-5 5 15H2L8 3z" }]] }, Qr = { name: "waves", label: "海浪", category: "自然", nodes: [["path", { d: "M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" }], ["path", { d: "M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" }], ["path", { d: "M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" }]] }, es = { name: "wind", label: "风", category: "自然", nodes: [["path", { d: "M12.8 19.6A2 2 0 1 0 14 16H2" }], ["path", { d: "M17.5 8a2.5 2.5 0 1 1 2 4H2" }], ["path", { d: "M9.8 4.4A2 2 0 1 1 11 8H2" }]] }, ts = { name: "snowflake", label: "雪花", category: "自然", nodes: [["path", { d: "m10 20-1.25-2.5L6 18" }], ["path", { d: "M10 4 8.75 6.5 6 6" }], ["path", { d: "m14 20 1.25-2.5L18 18" }], ["path", { d: "m14 4 1.25 2.5L18 6" }], ["path", { d: "m17 21-3-6h-4" }], ["path", { d: "m17 3-3 6 1.5 3" }], ["path", { d: "M2 12h6.5L10 9" }], ["path", { d: "m20 10-1.5 2 1.5 2" }], ["path", { d: "M22 12h-6.5L14 15" }], ["path", { d: "m4 10 1.5 2L4 14" }], ["path", { d: "m7 21 3-6-1.5-3" }], ["path", { d: "m7 3 3 6h4" }]] }, as = { name: "cloud-rain", label: "雨", category: "自然", nodes: [["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" }], ["path", { d: "M16 14v6" }], ["path", { d: "M8 14v6" }], ["path", { d: "M12 16v6" }]] }, ns = { name: "cloud-sun", label: "多云", category: "自然", nodes: [["path", { d: "M12 2v2" }], ["path", { d: "m4.93 4.93 1.41 1.41" }], ["path", { d: "M20 12h2" }], ["path", { d: "m19.07 4.93-1.41 1.41" }], ["path", { d: "M15.947 12.65a4 4 0 0 0-5.925-4.128" }], ["path", { d: "M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z" }]] }, ls = { name: "cloud-lightning", label: "雷电", category: "自然", nodes: [["path", { d: "M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973" }], ["path", { d: "m13 12-3 5h4l-3 5" }]] }, os = { name: "umbrella", label: "雨伞", category: "自然", nodes: [["path", { d: "M12 13v7a2 2 0 0 0 4 0" }], ["path", { d: "M12 2v2" }], ["path", { d: "M20.992 13a1 1 0 0 0 .97-1.274 10.284 10.284 0 0 0-19.923 0A1 1 0 0 0 3 13z" }]] }, rs = { name: "thermometer", label: "温度", category: "自然", nodes: [["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z" }]] }, ss = { name: "droplets", label: "水滴", category: "自然", nodes: [["path", { d: "M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z" }], ["path", { d: "M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97" }]] }, is = { name: "flame", label: "火焰", category: "自然", nodes: [["path", { d: "M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4" }]] }, cs = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  activity: An,
  alarmClock: Bo,
  aperture: Ur,
  archive: rn,
  arrowLeft: Ha,
  arrowRight: La,
  atSign: Gn,
  audioLines: Vr,
  backpack: Lr,
  badgeCheck: Cl,
  banknote: wo,
  barcode: Vo,
  baseline: ao,
  battery: vo,
  batteryCharging: Mo,
  bell: Pn,
  bike: yr,
  bitcoin: Lo,
  blocks: rl,
  bluetooth: bo,
  bold: Zl,
  bookOpen: fn,
  bookmark: mn,
  bot: $n,
  braces: ol,
  brain: Xn,
  briefcase: Io,
  building: Oo,
  bus: br,
  calculator: Sn,
  calendar: Zn,
  calendarCheck: No,
  calendarClock: jo,
  calendarDays: qo,
  calendarMinus: Po,
  calendarPlus: Fo,
  calendarRange: Zo,
  camera: uo,
  car: mr,
  caseSensitive: no,
  chartBar: vn,
  chartCandlestick: xn,
  chartLine: yn,
  chartPie: Mn,
  check: Wa,
  chevronDown: Ea,
  chevronRight: Ta,
  circleCheck: hl,
  circleQuestionMark: fl,
  circleX: pl,
  clapperboard: Or,
  clipboard: pr,
  clipboardCheck: fr,
  clock: Bn,
  clock3: Go,
  clock6: $o,
  cloud: al,
  cloudLightning: ls,
  cloudRain: as,
  cloudSun: ns,
  code: ll,
  coins: ko,
  columns2: Qo,
  compass: Oa,
  contact: Rn,
  copy: Ua,
  cpu: el,
  creditCard: Ln,
  crop: hr,
  currency: Eo,
  database: gn,
  disc: qr,
  dollarSign: Co,
  download: cn,
  droplets: ss,
  ellipsis: Ka,
  euro: So,
  externalLink: Ia,
  eye: Ml,
  eyeOff: xl,
  factory: Do,
  fastForward: Nr,
  file: Qa,
  fileCode: an,
  fileSpreadsheet: tn,
  fileText: en,
  files: nn,
  film: Ir,
  flag: Al,
  flame: is,
  flower: _r,
  folder: ln,
  folderOpen: on,
  fuel: Er,
  galleryHorizontal: Yr,
  gitBranch: Qn,
  globe: Ra,
  gripVertical: rr,
  hardDrive: mo,
  heading: Yl,
  heading1: Gl,
  heading2: $l,
  headphones: io,
  heart: wl,
  history: Yo,
  hotel: Sr,
  hourglass: Uo,
  house: xa,
  image: pn,
  inbox: qn,
  info: dl,
  italic: Bl,
  japaneseYen: Ho,
  key: vl,
  keyboard: ro,
  landmark: xo,
  laptop: lo,
  layers: sl,
  layoutDashboard: Ca,
  layoutGrid: Sa,
  layoutList: ar,
  layoutTemplate: tr,
  leaf: Xr,
  link: Va,
  list: Xl,
  listChecks: Jl,
  listFilter: Fa,
  listOrdered: _l,
  loader: ml,
  lock: gl,
  lockOpen: bl,
  luggage: Hr,
  mail: Vn,
  map: Da,
  mapPin: za,
  maximize: Dl,
  menu: wa,
  messageSquare: jn,
  messagesSquare: Fn,
  mic: Pl,
  micOff: Br,
  milestone: Ko,
  minimize: zl,
  minus: Za,
  monitor: Rl,
  moon: Hl,
  mountain: Kr,
  mouse: so,
  mousePointer: Il,
  move: Ol,
  moveHorizontal: sr,
  moveVertical: ir,
  music: Dr,
  navigation: Ar,
  network: Kn,
  packageIcon: In,
  paintbrush: Tl,
  palette: Ll,
  panelBottom: or,
  panelLeft: ka,
  panelRight: nr,
  panelTop: lr,
  panelsTopLeft: Aa,
  paperclip: sn,
  parkingMeter: Tr,
  pause: Nl,
  pencil: Ya,
  percent: Cn,
  phone: Un,
  piggyBank: Ao,
  pilcrow: Kl,
  plane: Mr,
  play: ql,
  plus: Pa,
  podcast: Rr,
  printer: hn,
  quote: Ql,
  radio: zr,
  receipt: En,
  redo: Ja,
  refreshCw: Xa,
  repeat: Jo,
  rewind: jr,
  rotateCcw: dr,
  rotateCw: cr,
  route: wr,
  router: fo,
  rows2: er,
  save: $a,
  scale: To,
  scan: un,
  scissors: ur,
  search: qa,
  send: Nn,
  server: tl,
  settings: ja,
  share2: Wn,
  shield: yl,
  ship: vr,
  shoppingCart: Tn,
  signpost: kr,
  skipBack: Fr,
  skipForward: Pr,
  slidersHorizontal: Na,
  smartphone: Vl,
  snowflake: ts,
  sparkles: _n,
  speaker: co,
  sprout: Jr,
  square: jl,
  star: kl,
  store: zo,
  strikethrough: Ul,
  subscript: to,
  sun: Sl,
  sunrise: Xo,
  sunset: _o,
  superscript: eo,
  table: bn,
  tablet: oo,
  tag: Ro,
  tent: Cr,
  terminal: nl,
  thermometer: rs,
  timer: Wo,
  trainFront: gr,
  trash2: Ga,
  treePine: Gr,
  trees: $r,
  trendingDown: kn,
  trendingUp: wn,
  triangleAlert: ul,
  truck: xr,
  type: El,
  umbrella: os,
  underline: Wl,
  undo: _a,
  upload: dn,
  usb: go,
  user: On,
  userPlus: zn,
  users: Dn,
  video: Yn,
  videoOff: Wr,
  volume2: Fl,
  volumeX: Zr,
  wallet: Hn,
  watch: ho,
  waves: Qr,
  webcam: po,
  wifi: yo,
  wind: es,
  workflow: Jn,
  wrench: il,
  x: Ba,
  zap: cl
}, Symbol.toStringTag, { value: "Module" })), ds = `ISC License

Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2023 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2025.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The MIT License (MIT) (for portions derived from Feather)

Copyright (c) 2013-2023 Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
`, be = "M3 6l3-3h14q1 0 1 1v16q0 1-1 1H4q-1 0-1-1Z", Ce = "M2 9l3-3h15q2 0 2 2v8q0 2-2 2H4q-2 0-2-2Z", et = "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Z", hs = [
  ["button", "按钮", Ce, "M9 12h6M12 9v6"],
  ["button-group", "按钮组", Ce + "M9 6v12", "M15 6v12"],
  [
    "icon",
    "图标",
    "M3 7l4-4h4v8H3ZM3 15h8v6H3ZM15 15h6v6h-6Z",
    "M18 2l1.4 3.6L23 7l-3.6 1.4L18 12l-1.4-3.6L13 7l3.6-1.4Z"
  ],
  ["link", "链接", "M10 7l2-2a5 5 0 0 1 7 7l-2 2M14 17l-2 2a5 5 0 0 1-7-7l2-2", "M8 16l8-8"],
  ["typography", "文字排版", "M3 19 9 4l6 15M5 14h8", "M15 9h7M18.5 9v10"],
  ["container", "页面容器", be, "M8 7H7v10h1M16 7h1v10h-1"],
  ["app-shell", "应用框架", be + "M3 9h18", "M9 9v12"],
  ["stack", "弹性排列", "M3 5l2-2h16v4H3ZM3 17h18v4H3Z", "M3 10h18v4H3Z"],
  ["grid", "栅格", "M3 6l3-3h4v7H3ZM3 14h7v7H3ZM14 3h7v7h-7Z", "M14 14h7v7h-7Z"],
  ["divider", "分割线", "M6 5h12M6 19h12", "M2 12h7l3-3 3 3h7"],
  ["split-pane", "分割面板", be, "M12 3v18M9 11v2M15 11v2"],
  ["scroll-area", "滚动区域", "M14 4H6L3 7v13h11M20 3v18", "M17 9v5M7 9h5M7 13h3"],
  ["menu", "导航菜单", "M9 5h12M9 12h12M9 19h12", "M3 6l2-2M3 13l2-2M3 20l2-2"],
  ["dropdown", "下拉菜单", "M3 6l2-2h15v5H3ZM6 14h8M6 19h6", "M16 15l3 3 3-3"],
  ["tabs", "标签页", "M3 10h18v10H3ZM14 5h6", "M3 10V7l3-3h5v6"],
  ["breadcrumb", "面包屑", "M2 12h4M10 12h4M18 12h4", "M9 8l-3 8M17 8l-3 8"],
  ["pagination", "分页", "M5 9l-3 3 3 3M19 9l3 3-3 3", "M9 7h6v10H9z"],
  ["steps", "步骤条", "M2 10h4v4H2ZM6 12h4M14 12h4M18 10h4v4h-4Z", "M10 9l2-2 2 2v6h-4Z"],
  ["segmented", "分段选择", Ce, "M5 11l2-2h4v6H5ZM16 10v4"],
  ["anchor", "锚点", "M9 5a3 3 0 1 1 6 0 3 3 0 0 1-6 0M12 8v13M7 12h10", "M3 15l2 3 7 3 7-3 2-3"],
  ["form", "表单", be + "M10 8h7M10 13h7M10 17h4", "M6 9l1-1M6 14l1-1M6 18l1-1"],
  ["input", "输入框", Ce, "M7 10l2-2v8M7 16h4M13 12h4"],
  ["textarea", "多行输入", be + "M7 8h10M7 12h6", "M15 18l3-3"],
  [
    "number-input",
    "数字输入",
    Ce + "M6 10h7M6 14h7M9 8l-2 8M12 8l-2 8",
    "M16 11l1.5-2 1.5 2M16 14l1.5 2 1.5-2"
  ],
  [
    "auto-complete",
    "自动补全",
    "M13 5H5L2 8v8q0 2 2 2h16V12M6 11h5M6 14h3",
    "M18 2l1.4 3.6L23 7l-3.6 1.4L18 12l-1.4-3.6L13 7l3.6-1.4Z"
  ],
  ["select", "选择器", Ce + "M6 10h5M6 14h3", "M14 11l2.5 2.5L19 11"],
  ["cascader", "级联选择", "M3 6l3-3h5v18H3zM14 7h7v12h-7", "M6 9l2 2-2 2M16 11h2M16 15h2"],
  ["tree-select", "树形选择", "M4 3v15h5M4 8h7M8 8v5h4", "M14 15l3 3 5-6"],
  ["radio", "单选框", et, "M9 11l2-2h4v6H9Z"],
  ["checkbox", "复选框", be, "M7 12l3 3 7-7"],
  [
    "switch",
    "开关",
    "M8 5h8a7 7 0 1 1 0 14H8A7 7 0 0 1 8 5Z",
    "M12 12a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0"
  ],
  ["slider", "滑动选择", "M2 12h8M18 12h4", "M10 10l2-2h6v8h-8Z"],
  ["date-picker", "日期选择", be + "M3 9h18M8 2v3M16 2v3", "M12 13h5v4h-5Z"],
  ["time-picker", "时间选择", et, "M12 6v6l4 3"],
  [
    "color-picker",
    "颜色选择",
    "M4 14 15 3l6 6-11 11-7 1ZM12 6l6 6",
    "M7 16l2-2M19 16l-2 3a2 2 0 0 0 4 0Z"
  ],
  ["upload", "文件上传", "M3 12v8h18v-8", "M12 15V3M7 8l5-5 5 5"],
  ["tag-input", "标签输入", Ce, "M5 10h4l2 2-2 2H5ZM14 12h5M16.5 9.5v5"],
  ["rating", "评分", "M12 2l3 6.5 7 1-5 5 1 7-6-3.5-6 3.5 1-7-5-5 7-1Z", "M10 12l2-2v4"],
  ["avatar", "头像", et, "M9 10a3 3 0 1 1 6 0 3 3 0 0 1-6 0M6 18q6-8 12 0"],
  ["badge", "徽标", "M11 5H6L3 8v13h16V13", "M14 6a4 4 0 1 1 8 0 4 4 0 0 1-8 0"],
  ["tag", "标签", "M3 6l3-3h7l9 9-10 10-9-9Z", "M7 9l2-2M11 15l4-4"],
  ["card", "卡片", be + "M7 13h10M7 17h6", "M3 9h18"],
  ["image", "图片", be, "M3 17l6-6 4 4 3-3 5 5M14 8h1"],
  ["list", "列表", "M10 5h11M10 12h9M10 19h11", "M3 4h3v3H3ZM3 11h3v3H3ZM3 18h3v3H3Z"],
  ["table", "表格", be + "M3 15h18M10 9v12", "M3 9h18"],
  ["tree", "树形控件", "M5 4v15h4M5 7h6M11 7v6h4", "M15 5h5v4h-5ZM14 17h5v4h-5Z"],
  ["accordion", "折叠面板", be + "M3 10h18M7 14h10M7 17h6", "M15 6l1.5 1.5L18 6"],
  ["descriptions", "描述列表", "M12 5h9M12 12h9M12 19h9", "M3 5h4M3 12h4M3 19h4"],
  ["statistic", "统计数值", "M3 20v-5M9 20v-9M15 20v-6M21 20V9", "M3 10l6-6 6 5 6-6M16 3h5v5"],
  ["empty", "空状态", "M3 12l4-5h10l4 5v8H3ZM3 12h5l2 3h4l2-3h5", "M8 3h8"],
  ["dialog", "对话框", "M3 7l3-3h15v14H11l-5 4v-4H3Z", "M7 10h.2M12 10h.2M17 10h.2"],
  ["drawer", "抽屉", be + "M15 3v18", "M6 12h6M9 9l3 3-3 3"],
  ["popover", "气泡卡片", "M3 6l3-3h15v12h-6l-3 3-3-3H3ZM10 22h4", "M7 8h10M7 11h6"],
  ["tooltip", "文字提示", "M3 8l3-3h15v11h-6l-3 4-3-4H3Z", "M8 9h8M12 9v4"],
  ["alert", "警告提示", "M12 3l10 17H2Z", "M12 9v4M12 16v.2"],
  ["toast", "全局消息", Ce + "M13 12h5", "M5 12l2 2 3-4"],
  ["spinner", "加载指示", "M21 12a9 9 0 1 1-9-9", "M16 4l4 4h-4"],
  ["progress", "进度条", "M2 12l2-3h18v6H2Z", "M6 12h8"],
  ["skeleton", "骨架屏", "M3 6l2-2h4v6H3ZM3 15h18M3 20h12", "M13 5h8M13 9h5"],
  ["result", "结果提示", et, "M7 12l3 3 7-7"]
], us = hs.map(([e, t, a, o]) => ({
  name: "ui-" + e,
  label: t,
  category: "折光组件",
  line: a,
  accent: o
})), st = [...us, ...Object.values(cs)], ps = new Map(st.map((e) => [e.name, e])), re = (e) => String(e).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
function He(e, { size: t = 20, tone: a = "currentColor", accent: o = a, exported: n = !1 } = {}) {
  const r = ps.get(e);
  if (!r) return "";
  const i = r.nodes ? r.nodes.map(
    ([s, c], d) => "<" + s + " " + Object.entries(c).map(([u, p]) => u + '="' + re(p) + '"').join(" ") + (d > 0 ? ' stroke="' + re(o) + '"' : "") + "/>"
  ).join("") : '<path d="' + r.line + '"/><path stroke="' + re(o) + '" d="' + r.accent + '"/>', l = n && r.nodes ? "<metadata>" + re(ds) + "</metadata>" : "";
  return '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" width="' + re(t) + '" height="' + t + '" viewBox="0 0 24 24" fill="none" stroke="' + re(a) + '" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + l + i + "</svg>";
}
const H = (e, t, a) => ({
  title: e,
  value: t,
  help: a || "设置" + e + "的显示内容。"
}), A = (e, t, a, o) => ({
  ...H(e, t, o || "选择" + e + "。"),
  options: Array.isArray(a) ? Object.fromEntries(a.map((n) => [n, n])) : a
}), w = (e, t = !0, a) => A(e, t, { true: "是", false: "否" }, a || "开启或关闭「" + e + "」。"), ie = w("禁用", !1), nt = A("语义", "success", {
  success: "成功",
  info: "提示",
  warning: "警告",
  danger: "错误"
}), E = (e, t, a) => ({
  props: e,
  samples: Object.entries(t),
  render: a
}), ce = (e, t, a, o = t) => Number.isFinite(Number(e)) && String(e).trim() !== "" ? Math.min(a, Math.max(t, +e)) : o, le = (e) => e.split(/[,，]/).map((t) => t.trim()).filter(Boolean), we = (e) => H("选项", e, "用逗号分隔多个选项。");
function b(e, t = {}, ...a) {
  const o = document.createElement(e);
  for (const [n, r] of Object.entries(t))
    r != null && (n === "class" ? o.className = r : n === "style" ? Object.assign(o.style, r) : n.startsWith("on") || n === "disabled" || n === "checked" || n === "hidden" || n === "readOnly" || n === "value" || n === "indeterminate" ? o[n] = r : o.setAttribute(n, String(r)));
  return o.append(...a.flat().filter((n) => n != null && n !== !1)), o;
}
const D = (e, ...t) => b("div", { class: e }, ...t), _ = (...e) => D("fl-row", ...e), R = (...e) => D("fl-col", ...e), j = (e) => b("small", { class: "fl-note" }, e);
function V(e, t) {
  const a = b("span", { class: "fl-g", "aria-hidden": !0 }), o = { "chevron-left": "chevron-right", "chevron-up": "chevron-down" }[e];
  return a.innerHTML = He(o || e, t), o && (a.style.transform = "rotate(180deg)"), a;
}
const k = (e, t, a = {}) => b("button", { type: "button", class: "fl-button", onclick: t, ...a }, e), ue = (e, t, a, o = {}) => k(V(e), a, { "aria-label": t, title: t, ...o }), pe = (e, t, a, o = {}) => b("input", { class: "fl-control", "aria-label": e, value: t, oninput: a, ...o }), fs = A("间距", "12", ["4", "8", "12", "20"], "相邻内容之间的像素间距。"), Be = A("方向", "row", { row: "横向", column: "纵向" }), G = (e) => H("当前值", e, "编辑或操作左侧控件，数值同步更新。");
function Te(e, t, a = !0) {
  return e.addEventListener("keydown", (o) => {
    const n = Array.from(e.querySelectorAll(t)).filter(
      (s) => !s.disabled && !s.hidden
    ), r = n.indexOf(o.target);
    if (r < 0) return;
    const i = {
      Home: 0,
      End: n.length - 1,
      ArrowRight: r + 1,
      ArrowDown: r + 1,
      ArrowLeft: r - 1,
      ArrowUp: r - 1
    }[o.key];
    if (i == null) return;
    o.preventDefault();
    const l = n[(i + n.length) % n.length];
    l.focus(), a && l.click();
  }), e;
}
function dt(e) {
  return V(
    { success: "circle-check", info: "info", warning: "triangle-alert", danger: "circle-x" }[e]
  );
}
const Xe = globalThis.matchMedia?.("(prefers-reduced-motion: reduce)") ?? {
  matches: !1
}, Oe = ["ripple", "sweep", "particles"], De = (e) => Xe.matches ? "none" : typeof e == "function" ? e() : e, ea = (e) => e.id?.startsWith("foldlight:");
function _e(e) {
  for (const t of e.getAnimations({ subtree: !0 })) ea(t) && t.cancel();
}
function fe(e, t, a, o, n = 400, r = 0) {
  if (!e?.isConnected || !Oe.includes(t) || Xe.matches) return;
  for (const l of e.getAnimations()) ea(l) && l.cancel();
  const i = e.animate(o, {
    duration: n,
    delay: r,
    fill: "backwards",
    easing: ["thumb", "track", "fill"].includes(a) ? "ease-in-out" : t === "ripple" ? "cubic-bezier(.17,.72,.3,1)" : "cubic-bezier(.25,.76,.26,1)"
  });
  return i.id = "foldlight:" + t + ":" + a, i;
}
function F(e, t, a = "content", o = 0, n = 0, r = 0) {
  const i = De(t);
  if (!e || !Oe.includes(i)) return;
  const l = a === "selection" || a === "tab" || a === "link", s = n || (l ? -16 : 0), c = r || (l ? 0 : a === "value" ? 12 : 9), d = (u, p) => u + "px " + p + "px";
  return i === "ripple" ? fe(
    e,
    i,
    a,
    [
      { scale: a === "mark" ? ".32" : ".84", translate: d(n, r) },
      { scale: "1.055", translate: d(-n * 0.05, -r * 0.05), offset: 0.62 },
      { scale: "1", translate: "0px 0px" }
    ],
    380,
    Math.min(o, 6) * 18
  ) : i === "sweep" ? fe(
    e,
    i,
    a,
    [
      { translate: d(s, c), opacity: 0.28 },
      { translate: "0px 0px", opacity: 1 }
    ],
    330,
    Math.min(o, 6) * 32
  ) : fe(
    e,
    i,
    a,
    [
      {
        scale: ".74",
        opacity: 0.08,
        filter: "blur(3px)",
        translate: d((o % 2 ? 1 : -1) * 10, 6)
      },
      { scale: "1", opacity: 1, filter: "blur(0px)", translate: "0px 0px" }
    ],
    405,
    Math.min(o, 6) * 58
  );
}
const ms = (e) => e && e.getClientRects().length > 0;
function Ae(e, t, a, o, n = 10) {
  const r = Array.from(e.querySelectorAll(t)).filter(ms).slice(0, n);
  return r.forEach((i, l) => F(i, a, o, l)), r.length;
}
function Mt(e, t) {
  const a = De(t);
  if (!e || !Oe.includes(a)) return;
  const o = ":scope > svg, :scope > span, :scope > .fl-g";
  if (a === "ripple") {
    fe(
      e,
      a,
      "press",
      [{ scale: ".89 .87" }, { scale: "1.045 1.055", offset: 0.58 }, { scale: "1" }],
      380
    );
    const n = e.querySelector("svg");
    n && fe(n, a, "icon", [{ rotate: "-22deg" }, { rotate: "9deg" }, { rotate: "0deg" }], 390);
  } else a === "sweep" ? (fe(
    e,
    a,
    "press",
    [{ translate: "0px 3px" }, { translate: "0px -3px" }, { translate: "0px 0px" }],
    340
  ), Ae(e, o, a, "link")) : Ae(e, o, a, "label") || F(e, a, "press");
}
function xt(e, t) {
  const a = De(t);
  if (!e || !Oe.includes(a)) return;
  const o = e.matches("input,textarea") ? e : e.querySelector("input,textarea"), n = e.closest(".demo-field")?.querySelector(".demo-label") || e.closest(".panel")?.querySelector("label");
  n && e.closest(".demo-field,#i") && F(n, a, "label");
  const r = e.querySelector(":scope > svg");
  if (r && fe(
    r,
    a,
    "prefix",
    a === "ripple" ? [{ scale: ".6" }, { scale: "1.22" }, { scale: "1" }] : a === "sweep" ? [
      { translate: "-9px 0px", opacity: 0.1 },
      { translate: "0px 0px", opacity: 1 }
    ] : [
      { rotate: "-55deg", scale: ".4" },
      { rotate: "0deg", scale: "1" }
    ],
    360
  ), Ae(e, ".count,.fl-affix,.small-icon", a, "value"), o) {
    const i = getComputedStyle(o).backgroundColor, l = getComputedStyle(o).textIndent;
    fe(
      o,
      a,
      "focus",
      a === "ripple" ? [{ textIndent: "0px" }, { textIndent: "7px" }, { textIndent: l }] : a === "sweep" ? [
        { textIndent: "14px", opacity: 0.5 },
        { textIndent: l, opacity: 1 }
      ] : [
        { backgroundColor: "#9decd8", letterSpacing: "1.8px" },
        { backgroundColor: i, letterSpacing: "0px" }
      ],
      385
    );
  }
}
function ta(e, t, a = !1, o) {
  const n = De(t), r = e.querySelector(".fl-thumb");
  if (!r || !Oe.includes(n)) return;
  const i = e.getAttribute("aria-checked") === "true", l = i ? 1 : 0, s = (g, h = 1) => ({
    transform: "translateX(" + 1.12 * g + "rem) scaleX(" + h + ")"
  }), c = s(1 - l), d = n === "ripple" ? [s(l + (i ? 0.1 : -0.1), 0.86), s(l)] : n === "sweep" ? [s(0.5, 1.57), s(l)] : [s(0.42, 0.35), s(0.58, 0.45), s(l, 1.18), s(l)];
  fe(
    r,
    n,
    "thumb",
    [
      ...a ? [s(l)] : [],
      o && !a ? { transform: o.transform } : c,
      ...d
    ],
    a ? 740 : 360
  );
  const u = e.querySelector(".fl-track"), p = i ? "#08675e" : "#a5b7b8", f = i ? "#a5b7b8" : "#08675e";
  fe(
    u,
    n,
    "track",
    a ? [{ backgroundColor: p }, { backgroundColor: f }, { backgroundColor: p }] : [{ backgroundColor: o?.backgroundColor ?? f }, { backgroundColor: p }],
    a ? 740 : 360
  );
}
function aa(e, t, a = 0, o = 450) {
  if (!e) return;
  const n = De(t), r = parseFloat(e.style.width) || 0, i = a === r ? 0 : a, l = (d) => ({ width: d + "%" }), s = i + (r - i) * 0.55, c = n === "particles" ? [l(i), l(s), l(s), l(r)] : n === "ripple" ? [l(i), l(Math.min(100, Math.max(0, r + (r - i) * 0.08))), l(r)] : [l(i), l(r)];
  fe(e, n, "fill", c, o);
}
function Ye(e, t) {
  const a = De(t);
  if (!Oe.includes(a) || !e?.isConnected) return;
  if (e.matches("button")) return Mt(e, a);
  if (e.matches(".field")) return xt(e, a);
  if (e.matches("tr"))
    return Ae(e, "td:last-child span,td:last-child small", a, "value");
  const o = e.matches(".fl-drawer"), n = o ? e.matches(".bottom") ? "0 100%" : e.matches(".left") ? "-100% 0" : "100% 0" : "0 16px", r = o ? a === "ripple" ? [
    { translate: n },
    {
      translate: e.matches(".bottom") ? "0 -7px" : e.matches(".left") ? "7px 0" : "-7px 0",
      offset: 0.7
    },
    { translate: "0 0" }
  ] : a === "sweep" ? [{ translate: n }, { translate: "0 0" }] : [
    { opacity: 0, scale: ".96" },
    { opacity: 1, scale: "1" }
  ] : a === "ripple" ? [{ scale: ".78", opacity: 0.2 }, { scale: "1.035", opacity: 1 }, { scale: "1" }] : a === "sweep" ? [
    { translate: n, opacity: 0 },
    { translate: "0 0", opacity: 1 }
  ] : [
    { opacity: 0.25, scale: ".94" },
    { opacity: 1, scale: "1" }
  ];
  fe(e, a, "enter", r, o ? 360 : 295);
  const i = e.matches(".choices") ? "[role=option]" : o ? ":scope > .fl-col > *" : ":scope > *";
  (a === "particles" || e.matches(".choices")) && Ae(e, i, a, "item", 7);
}
const Ze = /* @__PURE__ */ new WeakMap();
function Ge(e) {
  Ze.delete(e), _e(e);
}
function lt(e, t, a) {
  if (Ze.has(e)) return;
  const o = De(t);
  if (!Oe.includes(o)) {
    a();
    return;
  }
  _e(e);
  const n = e.matches(".fl-drawer") ? e.matches(".bottom") ? "0 100%" : e.matches(".left") ? "-100% 0" : "100% 0" : "0 12px", r = fe(
    e,
    o,
    "exit",
    [
      { opacity: 1, scale: "1", translate: "0 0" },
      {
        opacity: 0,
        scale: e.matches(".fl-drawer") || o === "sweep" ? "1" : ".85",
        translate: n
      }
    ],
    180
  );
  if (!r) return a();
  Ze.set(e, r);
  const i = () => {
    Ze.get(e) === r && (Ze.delete(e), a());
  };
  r.finished.then(i, i);
}
const gs = {
  Icon: ".fl-symbol svg",
  Link: "a svg",
  Typography: ".fl-type",
  Container: ".fl-block",
  AppShell: ".fl-side,.fl-block",
  Stack: ".fl-block",
  Grid: ".fl-block",
  Divider: ".fl-line",
  SplitPane: ".fl-handle svg,.fl-block",
  ScrollArea: "[aria-pressed=true]",
  Menu: "[aria-current=page],[aria-expanded] svg",
  Dropdown: ".choice-button > *",
  Breadcrumb: ".fl-link,[aria-current]",
  Pagination: "[aria-current],small",
  Steps: "[aria-current=step] svg,small",
  Anchor: "[aria-current=location],.fl-anchor .fl-block",
  Form: "form label input",
  Textarea: "textarea,small",
  NumberInput: "[role=spinbutton]",
  AutoComplete: "[role=option],input",
  Select: ".choice-button > *",
  Cascader: ".choice-button span,small",
  TreeSelect: ".fl-choice .fl-mark",
  Radio: "input:checked + .fl-mark",
  Checkbox: "input:checked + .fl-mark",
  Slider: "small",
  DatePicker: ".fl-calendar [aria-pressed=true],.fl-between strong",
  TimePicker: ".choice-button span,small",
  ColorPicker: ".fl-color,[aria-pressed=true]",
  Upload: ".fl-drop > button svg,.fl-drop [role=status]",
  TagInput: ".fl-row button,input",
  Rating: ".lit svg",
  Avatar: ".fl-avatar",
  Badge: ".fl-badge",
  Tag: ".fl-tag",
  Card: ".fl-paper strong,.fl-paper small,.fl-paper button",
  Image: ".fl-image > *",
  List: "li",
  Table: "tbody .jump,tbody td:last-child span,tbody td.placeholder",
  Tree: ".fl-branch button,[role=treeitem] svg",
  Accordion: "button[aria-expanded=true] + div,[aria-expanded] svg",
  Descriptions: ".fl-dl dd",
  Statistic: ".fl-figure",
  Empty: ".fl-center > *",
  Dialog: ".mini-dialog > *",
  Drawer: "button,small",
  Popover: "button svg",
  Tooltip: "button svg",
  Alert: ".fl-alert > .fl-g,.fl-alert b",
  Toast: "button,small",
  Spinner: ".fl-block",
  Skeleton: ".fl-loading span,.fl-loading .fl-block",
  Result: ".fl-center > *"
}, na = ".fl-group button:is([aria-checked=true],[aria-selected=true],[aria-pressed=true])";
function bs(e) {
  return {
    rect: e.querySelector(na)?.getBoundingClientRect(),
    progress: e.querySelector("[role=progressbar]")?.getAttribute("aria-valuenow"),
    score: e.querySelectorAll(".fl-rating .lit").length,
    panels: [...e.querySelectorAll("[aria-expanded=true]")].map(
      (a) => a.getAttribute("aria-controls")
    )
  };
}
function ys(e, t, a) {
  const o = e.querySelector(na) || e.querySelector(".fl-group button");
  if (!o) return;
  const n = o.getBoundingClientRect(), r = a?.rect ? a.rect.x - n.x : -12, i = a?.rect ? a.rect.y - n.y : 0;
  F(
    o,
    t,
    "selection",
    0,
    Math.sign(r) * Math.min(14, Math.abs(r)),
    Math.sign(i) * Math.min(10, Math.abs(i))
  );
  const l = e.querySelector("[role=tabpanel]:not([hidden])");
  l && F(l, t, "tab", 1, Math.sign(r || 1) * 20, 0);
}
function qe(e, t = !1, a) {
  const o = e.dataset.effect, n = e.dataset.component;
  if (t && _e(e), Xe.matches || o === "none") return;
  if (t) {
    const c = e.getBoundingClientRect(), d = document.querySelector(".jumps")?.getBoundingClientRect().bottom || 0, u = c.top + c.height / 2;
    (u < d + 28 || u > innerHeight - 28) && e.closest("main").scrollBy({ top: u - (d + innerHeight) / 2, behavior: "instant" });
  }
  const r = (c) => e.querySelector(c);
  if (n === "Switch") return ta(r("[role=switch]"), o, !a);
  if (n === "Button") return Mt(r(".sample-button"), o);
  if (n === "Input") return xt(r(".field"), o);
  if (["ButtonGroup", "Segmented", "Tabs"].includes(n) && r(".fl-group button"))
    return ys(e, o, a);
  if (n === "Progress") {
    const c = r(".fl-bar span");
    !r(".waiting") && parseFloat(c.style.width) > 0 ? aa(c, o, Number(a?.progress || 0)) : F(r("small"), o, "value");
    return;
  }
  if (n === "Rating" && a) {
    const c = e.querySelectorAll("[role=radio] svg"), d = e.querySelectorAll(".lit").length, u = Math.min(d, a.score), p = Math.max(d, a.score);
    if (u !== p) {
      for (let f = u; f < p; f++) F(c[f], o, "mark", f - u);
      return;
    }
  }
  if (n === "Accordion") {
    for (const c of e.querySelectorAll("[aria-expanded]")) {
      const d = c.nextElementSibling;
      if (!(a && a.panels.includes(d.id) === !d.hidden) && (F(c.querySelector("svg"), o, "mark"), !d.hidden)) {
        const u = d.scrollHeight;
        fe(
          d,
          o,
          "expand",
          [
            { height: "0px", opacity: 0.2 },
            ...o === "ripple" ? [{ height: u + 5 + "px", opacity: 1, offset: 0.7 }] : [],
            { height: u + "px", opacity: 1 }
          ],
          310
        ), o === "particles" && Ae(d, "span", o, "label");
      }
    }
    if (a) return;
  }
  const i = ["Statistic", "NumberInput", "Slider", "Badge", "Table"].includes(n) ? "value" : ["Radio", "Checkbox", "Rating", "Icon", "DatePicker", "TreeSelect"].includes(n) ? "mark" : n === "Link" ? "link" : "content";
  if (r(".ix-demo")) return Ae(e, ".ix-part", o, "selection");
  const l = gs[n];
  if (l && Ae(e, l, o, i)) return;
  const s = r(
    ".fl-demo button,.fl-demo input,.fl-demo small,.fl-demo li,.fl-demo > :first-child"
  );
  s && F(s, o, i);
}
function vs(e) {
  const t = e.dataset.component, a = () => e.dataset.effect;
  [
    "Icon",
    "Link",
    "Typography",
    "Container",
    "AppShell",
    "Stack",
    "Grid",
    "Divider",
    "Avatar",
    "Badge",
    "Tag",
    "Card",
    "Image",
    "Descriptions",
    "Empty",
    "Skeleton",
    "Breadcrumb",
    "Result",
    "Alert"
  ].includes(t) && e.addEventListener("pointerover", (n) => {
    const r = n.target.closest(".fl-demo > *");
    r && !r.contains(n.relatedTarget) && n.pointerType !== "touch" && qe(e);
  }), e.addEventListener("focusin", (n) => {
    const r = n.target;
    r.matches("input:not([type=checkbox],[type=radio],[type=range],[type=file]),textarea") && xt(r.closest(".field") || r, a);
  }), e.addEventListener("input", (n) => {
    if (n.isComposing) return;
    (n.target.type === "range" || t === "Textarea") && F(e.querySelector("small"), a, "value"), t === "ColorPicker" && F(e.querySelector(".fl-color"), a, "value");
  }), e.addEventListener("change", (n) => {
    const r = n.target;
    if (r.matches("[type=checkbox],[type=radio]")) {
      const i = r.isConnected ? r : e.querySelector("input:focus"), l = i?.nextElementSibling;
      F(l, a, "mark"), i?.type === "checkbox" && i.closest(".fl-choice")?.textContent === "全选" && Ae(e, ".fl-row .fl-mark", a, "mark");
    }
  }), e.addEventListener("click", (n) => {
    if (n.target.closest(".ix-demo") || !n.target.isConnected || n.target.closest(":disabled,[aria-disabled=true]")) return;
    const r = n.target.closest("button,a");
    if (r)
      return t === "Switch" || t === "Table" || t === "Dialog" || r.matches(".choice-button") ? void 0 : t === "ColorPicker" ? F(e.querySelector(".fl-color"), a, "value") : t === "Link" ? qe(e) : Mt(r, a);
    n.target.closest("input,textarea,label,.fl-handle") || n.target.closest(".fl-demo > *, .mini-dialog") && qe(e);
  });
}
const oe = (e, t, a) => Math.min(a, Math.max(t, e)), ne = (e) => Math.round(e) + "px", St = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1]
};
function xe(e, t) {
  e.addEventListener("keydown", (a) => {
    Object.hasOwn(St, a.key) && (a.preventDefault(), t(...St[a.key], a));
  });
}
function de(e, t, a, o, n, r, i, l) {
  return {
    name: e,
    title: t,
    glyph: a,
    hint: o,
    usage: n,
    props: r,
    interaction: !0,
    samples: [[t + "体验", {}], l],
    render(s) {
      const c = D("ix-board"), d = b("output", { class: "ix-status", "aria-live": "off" }), u = (h) => {
        d.textContent = h;
      }, p = (h) => F(h.querySelector(".ix-part") || h, s.fx, "selection"), f = D("ix-tools"), g = D("ix-demo", c, D("ix-foot", d, f));
      return i({ ...s, board: c, report: u, pulse: p, tools: f }), g;
    }
  };
}
const he = (e, t, a = {}) => k(e, t, { class: "ix-action", ...a }), wt = (e, t, a = "") => k([V(e), b("span", { class: "ix-part" }, t)], null, { class: "ix-tile " + a });
function ot(e, t, a) {
  e.style.left = ne(t), e.style.top = ne(a);
}
function Le(e, t) {
  const a = e.getBoundingClientRect();
  return { x: t.clientX - a.left, y: t.clientY - a.top };
}
function it(e, t, a) {
  const o = new ResizeObserver(a);
  o.observe(e), t(() => o.disconnect()), queueMicrotask(() => {
    e.isConnected && a();
  });
}
function ge(e, t, { start: a, move: o, end: n, cancel: r }, i = "none") {
  let l;
  e.style.touchAction = i;
  const s = (u) => [u.clientX - l.clientX, u.clientY - l.clientY, u];
  function c(u, p) {
    if (!l || u && u.pointerId !== l.pointerId) return;
    const f = l.pointerId, g = u ? s(u) : [];
    l = null, e.classList.remove("ix-active"), document.removeEventListener("keydown", d, !0), e.hasPointerCapture(f) && e.releasePointerCapture(f), p ? r?.() : n?.(...g);
  }
  function d(u) {
    u.key === "Escape" && (u.preventDefault(), c(null, !0));
  }
  e.onpointerdown = (u) => {
    l || !u.isPrimary || u.button !== 0 || a?.(u) === !1 || (l = u, e.setPointerCapture(u.pointerId), e.classList.add("ix-active"), document.addEventListener("keydown", d, !0));
  }, e.onpointermove = (u) => {
    l?.pointerId === u.pointerId && o?.(...s(u));
  }, e.onpointerup = (u) => c(u, !1), e.onlostpointercapture = e.onpointercancel = (u) => c(u, !0), t(() => c(null, !0));
}
function la({ board: e, p: t, extra: a, cleanup: o, pulse: n, report: r, tools: i }, l = !1) {
  const s = wt(l ? "layout-grid" : "move", t.label || "移动", "ix-floating"), c = a.pos ??= [0.28, 0.36];
  let d, u, p;
  const f = Number(t.grid), g = D("ix-guides");
  l && (e.classList.toggle("ix-snap-grid", t.mode === "grid"), e.style.setProperty("--snap", ne(f)), t.mode === "center" && e.append(g)), e.append(s);
  function h() {
    u = Math.max(0, e.clientWidth - s.offsetWidth), p = Math.max(0, e.clientHeight - s.offsetHeight), ot(s, c[0] * u, c[1] * p), r("X " + Math.round(c[0] * u) + "   Y " + Math.round(c[1] * p));
  }
  function x(m, y) {
    function M(C, T) {
      let q = C;
      if (l) {
        const B = t.mode === "center" ? T / 2 : Math.round(C / f) * f;
        Math.abs(C - B) <= +t.threshold && (q = B);
      }
      return oe(q, 0, T) / Math.max(T, 1);
    }
    c[0] = t.axis === "y" ? d[0] : M(d[0] * u + m, u), c[1] = t.axis === "x" ? d[1] : M(d[1] * p + y, p), h(), l && g.classList.toggle("hot", c.includes(0.5));
  }
  it(e, o, h);
  const v = () => {
    d = c.slice();
  };
  ge(s, o, {
    start: v,
    move: x,
    end: (m, y) => {
      x(m, y), n(s);
    },
    cancel: () => {
      c.splice(0, 2, ...d), h();
    }
  }), xe(s, (m, y, M) => {
    v();
    const C = l && t.mode === "grid" ? f : M.shiftKey ? 1 : 10;
    x(m * C, y * C);
  }), i.append(
    he("居中", () => {
      c[0] = c[1] = 0.5, h(), n(s);
    })
  );
}
const Ms = de(
  "Draggable",
  "拖动",
  "move",
  "拖动卡片或用方向键移动",
  "限制移动方向。方向键移动 10 像素，按住 Shift 微调，拖动时按 Esc 还原。",
  {
    label: H("卡片文字", "移动我"),
    axis: A("拖动方向", "both", { both: "自由", x: "仅横向", y: "仅纵向" })
  },
  (e) => la(e),
  ["横向滑轨", { axis: "x", label: "左右移动" }]
);
function xs({ board: e, p: t, extra: a, cleanup: o, report: n, pulse: r, tools: i }) {
  const l = wt("file-text", "周报", "ix-floating"), s = ["待处理", "已归档"].map((f) => D("ix-zone", b("span", {}, f)));
  e.append(D("ix-zones", s), l);
  let c;
  a.sent ??= !1;
  const d = () => {
    const f = s[+a.sent];
    ot(
      l,
      f.offsetLeft + (f.offsetWidth - l.offsetWidth) / 2,
      f.offsetTop + (f.offsetHeight - l.offsetHeight) / 2 + 10
    ), s.forEach((g) => g.classList.remove("over", "blocked")), n(a.sent ? "归档完成" : "等待归档");
  };
  function u(f) {
    const g = f && !t.accept;
    g || (a.sent = f), d(), g && n("已拒绝 · 无权限"), r(l);
  }
  it(e, o, d);
  function p(f, g) {
    ot(
      l,
      oe(c[0] + f, 0, e.clientWidth - l.offsetWidth),
      oe(c[1] + g, 0, e.clientHeight - l.offsetHeight)
    );
    const h = l.offsetLeft + l.offsetWidth / 2, x = l.offsetTop + l.offsetHeight / 2;
    s.forEach((v, m) => {
      const y = h >= v.offsetLeft && h <= v.offsetLeft + v.offsetWidth && x >= v.offsetTop && x <= v.offsetTop + v.offsetHeight;
      v.classList.toggle("over", y), v.classList.toggle("blocked", y && m === 1 && !t.accept);
    });
  }
  ge(l, o, {
    start: () => {
      c = [l.offsetLeft, l.offsetTop];
    },
    move: p,
    end: (f, g) => {
      p(f, g);
      const h = s.findIndex((x) => x.classList.contains("over"));
      h < 0 ? d() : u(!!h);
    },
    cancel: d
  }), xe(l, (f) => {
    f && u(f > 0);
  }), l.onclick = (f) => {
    f.detail || u(!a.sent);
  }, i.append(
    he("移回", () => u(!1)),
    he("归档", () => u(!0))
  );
}
const ws = de(
  "Droppable",
  "放置",
  "inbox",
  "把周报从待处理拖到已归档",
  "松开时按卡片中心判断目标。拒收会回到起点。可按左右键或回车移动。",
  { accept: w("允许归档") },
  xs,
  ["拒绝接收", { accept: !1 }]
);
function ks({ board: e, p: t, cleanup: a, report: o, update: n, pulse: r, fx: i }) {
  const l = D("ix-sort"), s = ["设计", "开发", "测试", "发布"];
  let c = [
    ...new Set(
      t.order.split(/[,，]/).map((m) => m.trim()).filter(Boolean)
    )
  ].slice(0, 6);
  c.length < 2 && (c = s);
  const d = c.map(
    (m, y) => k(
      [V("grip-vertical"), b("span", { class: "ix-part" }, m), b("small", {}, "0" + (y + 1))],
      null,
      { class: "ix-item" }
    )
  );
  l.append(...d), e.append(l);
  const u = () => o(c.join(" → "));
  u();
  const p = /* @__PURE__ */ new Map();
  let f;
  const g = (m) => m.getBoundingClientRect().top;
  function h(m) {
    p.get(m)?.cancel(), p.delete(m);
  }
  function x(m, y) {
    const M = d.filter((B) => B !== f), C = i() !== "none" && l.isConnected, T = C && M.map(g);
    if (M.forEach(h), m(), !C) return;
    const q = M.map(g);
    M.forEach((B, I) => {
      const J = T[I] - q[I];
      if (Math.abs(J) < 0.5) return;
      const U = B.animate(
        {
          transform: ["translateY(" + J + "px)", "translateY(0)"],
          zIndex: B === y ? ["1", "1"] : ["0", "0"]
        },
        { duration: 220, easing: "cubic-bezier(.22,.75,.25,1)" }
      );
      p.set(B, U), U.onfinish = () => {
        p.get(B) === U && p.delete(B);
      };
    });
  }
  function v(m, y) {
    const M = d[m];
    f = null, x(() => {
      d.forEach((C) => C.style.removeProperty("translate")), m !== y && (c.splice(y, 0, ...c.splice(m, 1)), d.splice(y, 0, ...d.splice(m, 1)), l.insertBefore(M, d[y + 1] ?? null), d.forEach((C, T) => C.lastChild.textContent = "0" + (T + 1)), n("order", c.join(",")));
    }, M), m !== y && (M.focus({ preventScroll: !0 }), r(M)), u();
  }
  for (const m of d) {
    let B = function(I, J) {
      const U = q(J);
      m.style.translate = "0 " + ne(U);
      const S = y + Math.round(U / C);
      M !== S && (M = S, x(() => {
        d.forEach((Z, Y) => {
          if (Z === m) return;
          const O = Y > y && Y <= M ? -C : Y < y && Y >= M ? C : 0;
          Z.style.translate = "0 " + ne(O);
        });
      }), o("第 " + (y + 1) + " 位 → 第 " + (M + 1) + " 位"));
    }, y, M, C, T;
    const q = (I) => oe(I + T, (+t.lockFirst - y) * C, (d.length - 1 - y) * C);
    m.disabled = t.lockFirst && m === d[0], ge(m, a, {
      start: () => {
        if (m.disabled || f) return !1;
        f = m, y = M = d.indexOf(m), C = d[1].offsetTop - d[0].offsetTop;
        const I = g(m);
        h(m), T = I - g(m), m.style.translate = "0 " + ne(T);
      },
      move: B,
      end: (I, J) => v(y, J ? y + Math.round(q(J) / C) : y),
      cancel: () => v(y, y)
    }), xe(m, (I, J) => {
      if (f) return;
      const U = d.indexOf(m);
      v(U, oe(U + J, +t.lockFirst, d.length - 1));
    });
  }
  a(() => d.forEach(h));
}
const As = de(
  "Sortable",
  "拖拽排序",
  "list-ordered",
  "拖动任意一行，或按 ↑ ↓ 换位",
  "拖动时相邻行自动让位，松手落位，按 Esc 恢复。排序结果同步到 order。使用逗号分隔 2 至 6 个不同名称，少于两项时回退到默认列表。",
  {
    order: H("排列顺序", "设计,开发,测试,发布"),
    lockFirst: w("固定首项", !1)
  },
  ks,
  ["锁定首项", { order: "收件箱,待办,跟进,归档", lockFirst: !0 }]
);
function Cs({ board: e, p: t, extra: a, cleanup: o, report: n, tools: r }) {
  const i = k(V("maximize"), null, { class: "ix-corner", "aria-label": "调整尺寸" }), l = D("ix-resize", b("strong", { class: "ix-part" }, "画板"), i);
  e.append(l);
  let s;
  const c = a.dims ??= [148, 94];
  function d(p, f) {
    const g = Math.max(90, e.clientWidth - 32), h = Math.max(66, e.clientHeight - 32), x = oe(
      p,
      ce(t.minWidth, 90, Math.min(180, g)),
      t.ratio ? Math.min(g, h * 1.5) : g
    ), v = t.ratio ? x / 1.5 : oe(f, 66, h);
    l.style.width = ne(x), l.style.height = ne(v), c.splice(0, 2, x, v), n(Math.round(x) + " × " + Math.round(v) + " px");
  }
  it(e, o, () => d(...c));
  const u = (p, f) => d(s[0] + (t.ratio && Math.abs(f) > Math.abs(p) ? f * 1.5 : p), s[1] + f);
  ge(i, o, {
    start: () => {
      s = c.slice();
    },
    move: u,
    end: u,
    cancel: () => d(...s)
  }), xe(i, (p, f) => {
    s = c.slice(), u(p * 8, f * 8);
  }), r.append(he("最大化", () => d(1e3, 1e3)));
}
const Ss = de(
  "Resizable",
  "调整尺寸",
  "maximize",
  "拖动右下角调整画板大小",
  "支持方向键调节。锁定比例时宽高为 3 比 2，最大尺寸受预览容器约束。",
  { minWidth: A("最小宽度", "96", ["96", "120", "150"]), ratio: w("锁定比例", !1) },
  Cs,
  ["等比调整", { ratio: !0 }]
), Hs = [Ms, ws, As, Ss];
function oa({ board: e, report: t, extra: a, p: o, tools: n, cleanup: r }, i) {
  const l = D(
    "ix-world",
    ...[
      ["database", "数据源"],
      ["workflow", "处理"],
      ["cloud", "存储"]
    ].map(([p, f]) => D("ix-tile", V(p), b("span", { class: "ix-part" }, f)))
  );
  e.append(l), e.classList.add("ix-viewport"), e.tabIndex = 0, e.setAttribute("aria-label", i ? "缩放画布" : "平移画布");
  const s = a.view ??= { x: 0, y: 0, k: 1 };
  function c() {
    s.x = oe(s.x, -280, 280), s.y = oe(s.y, -140, 140), l.style.transform = "translate(" + ne(s.x) + "," + ne(s.y) + ") scale(" + s.k + ")", e.style.backgroundPosition = "calc(50% + " + ne(s.x) + ") calc(50% + " + ne(s.y) + ")", e.style.backgroundSize = ne(18 * s.k) + " " + ne(18 * s.k), t(
      i ? Math.round(s.k * 100) + "%" : "X " + Math.round(s.x) + "   Y " + Math.round(s.y)
    );
  }
  function d(p, f = 0, g = 0) {
    const h = oe(p, 0.5, +o.max);
    s.x = f - (f - s.x) * h / s.k, s.y = g - (g - s.y) * h / s.k, s.k = h, c();
  }
  const u = he("复位", () => {
    Object.assign(s, { x: 0, y: 0, k: 1 }), c();
  });
  if (i) {
    const p = /* @__PURE__ */ new Map();
    let f;
    const g = () => {
      const [h, x] = [...p.values()];
      return Math.hypot(h.x - x.x, h.y - x.y);
    };
    e.style.touchAction = "none", e.onpointerdown = (h) => {
      h.button !== 0 || p.size >= 2 || (e.setPointerCapture(h.pointerId), p.set(h.pointerId, Le(e, h)), p.size === 2 && (f = { dist: Math.max(1, g()), scale: s.k }));
    }, e.onpointermove = (h) => {
      if (p.has(h.pointerId) && (p.set(h.pointerId, Le(e, h)), p.size === 2)) {
        const [x, v] = [...p.values()];
        d(
          f.scale * g() / f.dist,
          (x.x + v.x - e.clientWidth) / 2,
          (x.y + v.y - e.clientHeight) / 2
        );
      }
    }, e.onpointercancel = e.onpointerup = e.onlostpointercapture = (h) => p.delete(h.pointerId), e.addEventListener(
      "wheel",
      (h) => {
        const x = oe(s.k * Math.exp(-h.deltaY * (h.deltaMode ? 0.08 : 2e-3)), 0.5, +o.max);
        if (!o.wheel || x === s.k) return;
        h.preventDefault();
        const v = Le(e, h);
        d(x, v.x - e.clientWidth / 2, v.y - e.clientHeight / 2);
      },
      { passive: !1 }
    ), n.append(
      he("−", () => d(s.k - 0.25), { "aria-label": "缩小" }),
      u,
      he("+", () => d(s.k + 0.25), { "aria-label": "放大" })
    ), xe(e, (h, x) => d(s.k + (h - x) * 0.25)), d(s.k);
  } else {
    let p;
    const f = (g, h) => {
      s.x = p.x + g * +o.speed, s.y = p.y + (o.horizontal ? 0 : h * +o.speed), c();
    };
    ge(e, r, {
      start: () => {
        p = { ...s };
      },
      move: f,
      end: f,
      cancel: () => {
        Object.assign(s, p), c();
      }
    }), xe(e, (g, h) => {
      p = { ...s }, f(g * 16, h * 16);
    }), n.append(u), c();
  }
}
const Ls = de(
  "Pannable",
  "平移",
  "map",
  "按住空白处移动整张画布",
  "画布中的节点一起平移。方向键移动，复位返回原点。",
  { speed: A("移动倍率", "1", ["0.5", "1", "1.5"]), horizontal: w("仅横向", !1) },
  (e) => oa(e, !1),
  ["横向平移", { horizontal: !0 }]
), Es = de(
  "Zoomable",
  "缩放",
  "search",
  "滚动滚轮、双指捏合或点加减",
  "缩放中心跟随指针或双指中点。方向键以画布中心缩放，最小比例为 50%。",
  { max: A("最大倍率", "3", ["2", "3", "4"]), wheel: w("滚轮缩放") },
  (e) => oa(e, !0),
  ["仅双指与按键", { wheel: !1, max: "2" }]
);
function Ts({ board: e, p: t, cleanup: a, report: o, extra: n, tools: r }) {
  const i = wt("rotate-cw", "旋转", "ix-turn"), l = D("ix-dial", i);
  e.append(l);
  function s(f) {
    n.angle = (Math.round(f / +t.step) * +t.step % 360 + 360) % 360, l.style.rotate = n.angle + "deg", o(n.angle + "°");
  }
  let c, d;
  const u = (f) => {
    const g = e.getBoundingClientRect();
    return Math.atan2(f.clientY - g.top - g.height / 2, f.clientX - g.left - g.width / 2) * 180 / Math.PI;
  }, p = (f, g, h) => s(c + u(h) - d);
  ge(i, a, {
    start: (f) => {
      c = n.angle, d = u(f);
    },
    move: p,
    end: p,
    cancel: () => s(c)
  }), xe(i, (f, g) => s(n.angle + (f - g) * +t.step)), i.onclick = (f) => {
    f.detail || s(n.angle + 90);
  }, r.append(
    he("−90°", () => s(n.angle - 90)),
    he("+90°", () => s(n.angle + 90))
  ), s(n.angle ?? 30);
}
const Is = de(
  "Rotatable",
  "旋转",
  "rotate-cw",
  "拖动卡片边缘绕中心旋转",
  "按方向键逐步旋转，步长控制角度吸附。",
  { step: A("角度步长", "1", ["1", "15", "45", "90"]) },
  Ts,
  ["角度吸附", { step: "45" }]
), Os = de(
  "Snap",
  "吸附",
  "layout-grid",
  "拖动卡片靠近网格或中心线",
  "卡片左上角接近网格交点时按轴吸附。对齐模式使用画布的水平和垂直中心线。",
  {
    label: H("卡片文字", "对齐"),
    mode: A("吸附方式", "grid", { grid: "网格", center: "中心线" }),
    grid: A("网格间距", "32", ["24", "32", "48"]),
    threshold: A("吸附距离", "10", ["4", "10", "16"])
  },
  (e) => la(e, !0),
  ["中心线对齐", { mode: "center" }]
), Ds = [Ls, Es, Is, Os];
function Ht({ board: e, p: t, report: a, extra: o, cleanup: n, pulse: r, tools: i }, l) {
  const s = o.chosen ??= new Set(l ? [] : [0]);
  let c = 0;
  if (t.single && s.size > 1) {
    const [v] = s;
    s.clear(), s.add(v);
  }
  const d = ["file", "image", "book-open", "folder", "archive", "files"].map((v, m) => {
    const y = k(
      [V(v), b("span", { class: "ix-part" }, "0" + (m + 1))],
      (M) => {
        if (!(M.detail && f)) {
          if (t.single && s.clear(), M.shiftKey && !t.single)
            for (let C = Math.min(m, c); C <= Math.max(m, c); C++) s.add(C);
          else {
            const C = s.has(m);
            !t.multiple && !M.metaKey && !M.ctrlKey && s.clear(), C && !t.single ? s.delete(m) : s.add(m), c = m;
          }
          x(), r(y);
        }
      },
      { class: "ix-cell", "aria-label": "选择项目 " + (m + 1) }
    );
    return xe(y, (M, C) => d[oe(m + M + 3 * C, 0, 5)].focus()), y;
  }), u = D("ix-cells", d), p = D("ix-marquee");
  p.hidden = !0, e.append(u, p);
  let f = !1, g, h;
  function x() {
    d.forEach((v, m) => v.setAttribute("aria-pressed", s.has(m))), a("已选 " + s.size + " / 6");
  }
  if (l) {
    let m = function() {
      p.hidden = !0, s.clear(), h.forEach((y) => s.add(y)), x();
    };
    const v = (y, M, C) => {
      const T = Le(e, C);
      if (!f && Math.hypot(T.x - g.x, T.y - g.y) < 4) return;
      f = !0;
      const q = oe(T.x, 0, e.clientWidth), B = oe(T.y, 0, e.clientHeight);
      p.hidden = !1, Object.assign(p.style, {
        left: ne(Math.min(g.x, q)),
        top: ne(Math.min(g.y, B)),
        width: ne(Math.abs(q - g.x)),
        height: ne(Math.abs(B - g.y))
      });
      const I = p.getBoundingClientRect();
      d.forEach((J, U) => {
        const S = J.getBoundingClientRect();
        (t.rule === "touch" ? S.left < I.right && S.right > I.left && S.top < I.bottom && S.bottom > I.top : S.left >= I.left && S.right <= I.right && S.top >= I.top && S.bottom <= I.bottom) || (C.shiftKey || t.append) && h.has(U) ? s.add(U) : s.delete(U);
      }), x();
    };
    ge(e, n, {
      start: (y) => {
        if (f = !1, g = Le(e, y), h = new Set(s), y.target.closest("button")) return !1;
      },
      move: v,
      end: (...y) => {
        v(...y), p.hidden = !0, !f && !t.append && s.clear(), x();
      },
      cancel: m
    }), d.forEach(
      (y) => ge(y, n, {
        start: (M) => {
          f = !1, g = Le(e, M), h = new Set(s);
        },
        move: v,
        end: (...M) => {
          v(...M), p.hidden = !0;
        },
        cancel: m
      })
    );
  }
  t.single || i.append(
    he("全选", () => {
      d.forEach((v, m) => s.add(m)), x();
    })
  ), i.append(
    he("清空", () => {
      s.clear(), x();
    })
  ), x();
}
const zs = [
  de(
    "Selectable",
    "点选",
    "list-checks",
    "点选项目，按 Shift 连选一段",
    "Ctrl 或 ⌘ 点选可独立切换，Shift 扩展选区。方向键切换焦点，空格选择。",
    {
      single: w("单选模式", !1),
      multiple: w("点击多选", !0, "关闭后按 Ctrl 或 ⌘ 追加。单选优先。")
    },
    (e) => Ht(e, !1),
    ["单选模式", { single: !0 }]
  ),
  de(
    "Marquee",
    "框选",
    "crop",
    "按住并画框，划过多张卡片",
    "从任意方向开始拖动，按 Shift 追加，按 Esc 取消。触屏可直接拖动或点选。",
    {
      rule: A("命中条件", "touch", { touch: "相交", contain: "完全包含" }),
      append: w("保留选择", !1),
      multiple: w("点击多选")
    },
    (e) => Ht(e, !0),
    ["完整包围", { rule: "contain" }]
  )
], Lt = A("线型", "curve", { straight: "直线", elbow: "折线", curve: "贝塞尔曲线" }), ht = w("流动指示", !0, "沿路径显示数据流向，系统减少动态效果时静止。"), Rs = { left: [0, 0.5], right: [1, 0.5], top: [0.5, 0], bottom: [0.5, 1] };
function Et(e, t, a, o) {
  const n = (e.x + t.x) / 2, r = o === "top" || o === "bottom", i = o === "top" || o === "left" ? -1 : 1, l = Math.max(26, Math.abs(t.x - e.x) * 0.48), s = "M " + e.x + " " + e.y, c = t.x + " " + t.y;
  return a === "straight" ? s + " L " + c : a === "elbow" ? s + " H " + n + " V " + t.y + " H " + t.x : s + " C " + (e.x + (r ? 0 : i * l)) + " " + (e.y + (r ? i * 52 : 0)) + ", " + (t.x - l) + " " + t.y + ", " + c;
}
function Tt(e) {
  const t = document.createElementNS(e.namespaceURI, "path");
  return e.append(t), t;
}
function ut({ board: e, p: t, cleanup: a, extra: o, report: n, pulse: r, tools: i, update: l, connections: s }, c) {
  const d = c === "port", u = c === "connect", p = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  p.setAttribute("class", "ix-wires"), p.setAttribute("aria-hidden", "true"), e.append(p);
  const f = u ? t.nodes ?? ["采集", "清洗", "存储"] : ["输入", "输出"], g = o.coords ??= u ? [
    [0.06, 0.5],
    [0.94, 0.16],
    [0.94, 0.84]
  ] : [
    [0.08, 0.28],
    [0.92, 0.72]
  ], h = o.edges ??= new Set(u ? [] : [1]);
  if (!t.multi && h.size > 1) {
    const [N] = h;
    h.clear(), h.add(N);
  }
  const x = k("", null, { class: "ix-port", "aria-label": "输出端 · 开始连线" });
  let v = !1, m = null, y = -1, M = !1;
  const C = [];
  let T = !1;
  const q = f.map((N, W) => {
    const z = k(
      [V(["database", "workflow", "cloud"][W]), b("span", { class: "ix-part" }, N)],
      null,
      { class: "ix-entity", "aria-label": "移动" + N + "节点" }
    ), P = D("ix-node", z);
    if (!W && d)
      for (const [Q, ke] of Object.entries({
        top: "上",
        bottom: "下",
        left: "左",
        right: "右"
      })) {
        const Ee = k(
          "",
          () => {
            l("side", Q), S(), n("出口 · " + ke);
          },
          { class: "ix-port", "data-side": Q, "aria-label": ke + "侧出口" }
        );
        C.push(Ee), P.append(Ee);
      }
    else {
      const Q = W ? k("", null, { class: "ix-port", "aria-label": "连接到" + N }) : x;
      Q.dataset.side = W ? "left" : "right", u ? W && (Q.onclick = () => Y(W)) : (Q.disabled = !0, Q.removeAttribute("aria-label"), Q.setAttribute("aria-hidden", !0)), C.push(Q), P.append(Q);
    }
    e.append(P);
    let K;
    function ae(Q, ke) {
      const [Ee, Je] = J(P);
      Math.hypot(Q, ke) > 3 && (T = !0), g[W] = [oe(K[0] + Q / Ee, 0, 1), oe(K[1] + ke / Je, 0, 1)], S();
    }
    return ge(z, a, {
      start: () => {
        T = !1, K = g[W];
      },
      move: ae,
      end: ae,
      cancel: () => {
        g[W] = K, S();
      }
    }), xe(z, (Q, ke) => {
      K = g[W], ae(Q * 8, ke * 8);
    }), P;
  }), B = f.slice(1).map(() => Tt(p)), I = Tt(p);
  I.classList.add("draft");
  function J(N) {
    return [
      Math.max(1, e.clientWidth - N.offsetWidth - 32),
      Math.max(1, e.clientHeight - N.offsetHeight - 32)
    ];
  }
  function U(N, W) {
    const [z, P] = Rs[W];
    return { x: N.offsetLeft + N.offsetWidth * z, y: N.offsetTop + N.offsetHeight * P };
  }
  function S() {
    const N = t.side || "right";
    if (d)
      for (const z of C.slice(0, 4))
        z.setAttribute("aria-pressed", z.dataset.side === N);
    q.forEach((z, P) => {
      const [K, ae] = J(z);
      ot(z, 16 + g[P][0] * K, 16 + g[P][1] * ae), z.classList.toggle("linked", h.has(P)), z.classList.toggle("pending", P === 0 ? v : y === P), u && C[P].setAttribute("aria-pressed", P === 0 ? v : h.has(P));
    });
    const W = U(q[0], N);
    B.forEach((z, P) => {
      const K = P + 1, ae = h.has(K) ? Et(W, U(q[K], "left"), t.type, N) : "";
      z.setAttribute("d", ae), z.classList.toggle("flow", t.flow && !!ae);
    }), I.setAttribute("d", m ? Et(W, m, t.type, N) : "");
  }
  function Z() {
    n(
      u ? h.size ? "已连接 " + h.size + " 个节点" : "等待连线" : d ? "点选出口 · 拖动节点" : "输入 → 输出"
    );
  }
  function Y(N) {
    N && (h.has(N) ? h.delete(N) : (t.multi || h.clear(), h.add(N)), v = !1, m = null, y = -1, S(), Z(), s?.([...h]), r(q[N]));
  }
  function O() {
    v = !1, m = null, y = -1, S(), Z();
  }
  if (u) {
    let W = function(z, P, K) {
      Math.hypot(z, P) < 4 && !M || (M = !0, v = !0, y = N(K), m = y > 0 ? U(q[y], "left") : Le(e, K), S());
    };
    const N = (z) => q.findIndex((P, K) => {
      if (!K) return !1;
      const ae = P.getBoundingClientRect();
      return z.clientX >= ae.left - 16 && z.clientX <= ae.right + 10 && z.clientY >= ae.top - 10 && z.clientY <= ae.bottom + 10;
    });
    ge(x, a, {
      start: () => {
        M = !1;
      },
      move: W,
      end: (z, P, K) => {
        if (W(z, P, K), M) {
          const ae = N(K);
          ae > 0 ? Y(ae) : (O(), n("未命中输入端"));
        } else
          v = !v, S(), v ? n("请选择目标") : Z();
      },
      cancel: O
    }), x.onclick = (z) => {
      z.detail || (v = !v, S(), v ? (n("请选择目标"), C[1].focus({ preventScroll: !0 })) : Z());
    }, e.onkeydown = (z) => {
      z.key === "Escape" && (O(), x.focus({ preventScroll: !0 }));
    }, q.slice(1).forEach((z, P) => {
      z.firstChild.onclick = () => {
        v && !T && Y(P + 1);
      };
    }), i.append(
      he("断开全部", () => {
        h.clear(), s?.([]), O();
      })
    );
  } else d || i.append(
    he("切换线型", () => {
      l("type", { curve: "elbow", elbow: "straight", straight: "curve" }[t.type]), S();
    })
  );
  it(e, a, S), Z();
}
const Vs = [
  de(
    "Port",
    "连接端口",
    "git-branch",
    "点选输入节点四周的小圆点",
    "调整出线方向。端口位置随节点移动，方向键可微调节点。",
    {
      side: A("出口位置", "right", { left: "左", right: "右", top: "上", bottom: "下" }),
      flow: ht
    },
    (e) => ut(e, "port"),
    ["下侧出线", { side: "bottom" }]
  ),
  de(
    "Connector",
    "连接线",
    "route",
    "拖动任一节点，看连线跟随",
    "移动节点会实时计算路径。试试不同线型和流动指示。",
    { type: Lt, flow: ht },
    (e) => ut(e, "line"),
    ["直角折线", { type: "elbow", flow: !1 }]
  ),
  de(
    "Connectable",
    "节点连接",
    "workflow",
    "从采集右侧圆点拖到清洗或存储",
    "拖至目标或依次点选两端。再次连接同一目标可断开，按 Esc 取消。支持键盘聚焦端口并回车。",
    { type: Lt, multi: w("允许多条连接"), flow: ht },
    (e) => ut(e, "connect"),
    ["单一目标", { multi: !1, type: "straight" }]
  )
];
function qs({ board: e, tools: t, p: a, report: o, pulse: n, extra: r, cleanup: i }) {
  const l = k([V("mail"), b("span", { class: "ix-part" }, "项目邀请")], null, {
    class: "ix-message"
  }), s = D("ix-swipe", b("span", {}, "已读"), b("span", {}, "归档"), l);
  e.append(s);
  function c(u) {
    const p = s.clientWidth * 0.65;
    l.style.translate = ne(oe(u, -p, p)) + " 0", s.classList.toggle("left", u < 0), o(Math.abs(u) >= +a.distance ? u < 0 ? "松开归档" : "松开标为已读" : "左右滑动");
  }
  function d(u) {
    l.style.translate = "0 0", Math.abs(u) >= +a.distance && (r.state = u < 0 ? "已归档" : "已读", n(l)), o(r.state || "未读"), l.querySelector(".ix-part").textContent = r.state ? "项目邀请 · " + r.state : "项目邀请";
  }
  ge(l, i, { move: c, end: d, cancel: () => d(0) }, "pan-y"), xe(l, (u) => d(u * 100)), t.append(
    he("标为已读", () => d(100)),
    he("归档", () => d(-100))
  ), d(0);
}
function Ns({ board: e, p: t, extra: a, tools: o, cleanup: n, report: r, pulse: i }) {
  const l = b("span", { class: "ix-part" }, "按住确认"), s = k([V("timer"), l], null, { class: "ix-hold" }), c = D("ix-ring", s);
  e.append(c);
  let d, u, p, f = !1, g = !1;
  a.count ??= 0;
  function h() {
    f = !1, clearTimeout(d), cancelAnimationFrame(u), l.textContent = "按住确认", c.style.setProperty("--angle", "0deg"), r("已确认 " + a.count + " 次");
  }
  function x() {
    if (f) return !1;
    f = !0, g = !1, p = performance.now(), r("保持按住");
    function y() {
      const M = Math.min((performance.now() - p) / +t.ms, 1);
      c.style.setProperty("--angle", M * 360 + "deg"), l.textContent = Math.round(M * 100) + "%", M < 1 && (u = requestAnimationFrame(y));
    }
    y(), d = setTimeout(() => {
      g = !0, a.count++, cancelAnimationFrame(u), c.style.setProperty("--angle", "360deg"), l.textContent = "确认成功", r("已确认 " + a.count + " 次"), i(s);
    }, +t.ms);
  }
  function v() {
    f && (h(), g || r("已取消"));
  }
  ge(s, n, {
    start: x,
    move: (y, M) => {
      Math.hypot(y, M) > 18 && v();
    },
    end: v,
    cancel: v
  }), s.oncontextmenu = (y) => y.preventDefault(), s.onkeydown = (y) => {
    y.key === "Escape" && v(), [" ", "Enter"].includes(y.key) && (y.preventDefault(), y.repeat || x());
  }, s.onkeyup = (y) => {
    [" ", "Enter"].includes(y.key) && v();
  }, s.onblur = v;
  const m = () => {
    document.hidden && v();
  };
  document.addEventListener("visibilitychange", m), n(() => {
    h(), document.removeEventListener("visibilitychange", m);
  }), o.append(
    he("清零", () => {
      a.count = 0, h();
    })
  ), h();
}
function js({ board: e, p: t, report: a, cleanup: o }) {
  const n = D("ix-light", V("sparkles"), b("strong", { class: "ix-part" }, "极光 / Aurora"));
  n.setAttribute("tabindex", "0"), n.setAttribute("aria-label", "极光感应卡，使用方向键移动光源"), e.append(n);
  let r = 50, i = 50;
  function l(c, d) {
    r = oe(c, 0, 100), i = oe(d, 0, 100), n.style.setProperty("--lx", r + "%"), n.style.setProperty("--ly", i + "%");
    const u = t.tilt && e.closest(".stage")?.dataset.effect !== "none" ? 0.18 : 0;
    n.style.transform = "perspective(480px) rotateY(" + (r - 50) * u + "deg) rotateX(" + (50 - i) * u + "deg)", a("X " + Math.round(r) + "%   Y " + Math.round(i) + "%");
  }
  function s(c) {
    const d = Le(e, c);
    l(
      50 + (d.x - e.clientWidth / 2) * 100 / n.offsetWidth,
      50 + (d.y - e.clientHeight / 2) * 100 / n.offsetHeight
    );
  }
  n.addEventListener("pointermove", s), n.onpointerleave = n.onblur = () => l(50, 50), ge(n, o, { start: s, end: () => l(50, 50), cancel: () => l(50, 50) }), xe(n, (c, d) => l(r + c * 10, i + d * 10)), n.style.setProperty("--glow", t.hue), l(50, 50);
}
const Fs = [
  de(
    "Swipeable",
    "滑动",
    "move-horizontal",
    "左滑归档，右滑标为已读",
    "拖动超过阈值再松开即可执行。方向键或下方操作也能完成。",
    { distance: A("滑动阈值", "60", ["32", "60", "96"]) },
    qs,
    ["短距离滑动", { distance: "32" }]
  ),
  de(
    "LongPress",
    "长按",
    "timer",
    "按住圆钮，等待进度走满",
    "按住鼠标、手指、空格或回车。提前松开或移开超过 18 像素取消，每次只触发一次。",
    { ms: A("长按毫秒", "700", ["400", "700", "1200", "1800"]) },
    Ns,
    ["长时间确认", { ms: "1800" }]
  ),
  de(
    "Hoverable",
    "悬浮感应",
    "sparkles",
    "移动指针或用手指划过卡面",
    "光源跟随鼠标、手指和方向键。减少动态效果时停用倾斜。",
    {
      tilt: w("透视倾斜"),
      hue: A("光晕颜色", "#58fbd7", { "#58fbd7": "薄荷", "#bba1ff": "紫藤", "#ffc774": "琥珀" })
    },
    js,
    ["平面光照", { tilt: !1, hue: "#bba1ff" }]
  )
], Ps = [
  [
    "通用",
    [
      ["Button", "按钮", "支持文字、图标和加载态，提交中防止重复触发。"],
      ["ButtonGroup", "按钮组", "相邻操作可分组，窄屏不截断关键操作。"],
      ["Icon", "图标", "装饰图标忽略朗读，纯图标操作有可读名称。"],
      ["Link", "链接", "示例始终在新标签页打开目标组件，支持复制链接地址和键盘访问。"],
      ["Typography", "文字排版", "区分标题、正文和说明，截断后能读到全文。"]
    ]
  ],
  [
    "布局",
    [
      ["Container", "页面容器", "控制内容最大宽度与页边距，详情与列表共用。"],
      ["AppShell", "应用框架", "支持顶栏、侧栏及组合布局，窄屏可收起。"],
      ["Stack", "弹性排列", "横排与竖排使用统一间距，支持换行和对齐。"],
      ["Grid", "栅格", "可按最小列宽重排，长内容不撑破容器。"],
      ["Divider", "分割线", "支持横向与纵向，区分装饰和语义分隔。"],
      ["SplitPane", "分割面板", "支持拖动和键盘调整，限制最小可用宽度。"],
      ["ScrollArea", "滚动区域", "键盘可滚动，焦点移到不可见项时自动显露。"]
    ]
  ],
  [
    "导航",
    [
      ["Menu", "导航菜单", "父子高亮与当前地址对应，折叠后保留选中项。"],
      ["Dropdown", "下拉菜单", "选择后执行命令，取消后焦点回到触发按钮。"],
      ["Tabs", "标签页", "支持方向键与禁用项，面板和标签一一对应。"],
      ["Breadcrumb", "面包屑", "父级可返回，末项说明当前位置。"],
      ["Pagination", "分页", "总数变化时纠正页码，保留筛选与排序。"],
      ["Steps", "步骤条", "可区分当前、完成、失败和未开始。"],
      ["Segmented", "分段选择", "在一组互斥模式中切换，键盘可操作。"],
      ["Anchor", "锚点导航", "仅定位页内章节，标题不被固定顶栏遮挡。"]
    ]
  ],
  [
    "数据录入",
    [
      ["Form", "表单", "统一字段校验、提交、重置与首次错误定位。"],
      ["Input", "输入框", "支持前后缀、清除、字数和错误说明，兼容中文输入。"],
      ["Textarea", "多行输入", "多行编辑可调整高度，超限后保留原文。"],
      ["NumberInput", "数字输入", "处理小数、步长、负数与上下限，允许编辑中间态。"],
      ["AutoComplete", "自动补全", "可输入自由文本，延迟返回的旧结果不能覆盖新查询。"],
      ["Select", "下拉选择", "区分单选、多选、搜索、空结果及禁用项，保存选值。"],
      ["Cascader", "级联选择", "上级改变后清除失效下级，展示完整路径。"],
      ["TreeSelect", "树形选择", "支持展开、搜索和父子选择策略，区分半选。"],
      ["Radio", "单选框", "在一组互斥值中用方向键选择，提交唯一值。"],
      ["Checkbox", "多选框", "支持独立选择、全选和半选。"],
      ["Switch", "开关", "状态即时可辨，保存失败时回退并解释原因。"],
      ["Slider", "滑动选择", "支持键盘步进与单位显示，说明当前可选范围。"],
      ["DatePicker", "日期选择", "支持单日、区间和不可选日期，跨月选择不丢起点。"],
      ["TimePicker", "时间选择", "限制可选时段与步长，处理跨午夜的范围。"],
      ["ColorPicker", "颜色选择", "色板与色值输入同步，非法值不覆盖上次有效值。"],
      ["Upload", "文件上传", "选择、拖放、进度、取消、失败重试分开验证。"],
      ["TagInput", "标签输入", "支持添加、去重、删除，中文输入未完成时不提交。"],
      ["Rating", "评分", "可用键盘选择分值，朗读当前分数与上限。"]
    ]
  ],
  [
    "数据展示",
    [
      ["Avatar", "头像", "图片失败后使用名称缩写或占位图。"],
      ["Badge", "徽标", "数量溢出可折叠，重要状态有文字说明。"],
      ["Tag", "标签", "支持分类与可关闭标签，移除后焦点位置可预测。"],
      ["Card", "卡片", "标题、内容和操作区可组合，避免交互元素相互嵌套。"],
      ["Image", "图片", "预留宽高，提供替代文本、加载及异常占位。"],
      ["List", "列表", "支持稳定条目标识、空状态与条目操作。"],
      ["Table", "表格", "表头关联数据单元格，窄屏横向滚动限定在表内。"],
      ["Tree", "树形控件", "支持展开、收起与键盘遍历，节点身份稳定。"],
      ["Accordion", "折叠面板", "单开与多开可切换，标题标明展开状态。"],
      ["Descriptions", "描述列表", "名称与值一一对应，长值换行且可复制。"],
      ["Statistic", "统计数值", "区分零值与缺失值，支持精度、单位与数值变化。"],
      ["Empty", "空状态", "区分首次使用、无搜索结果和无权限，给出下一步。"]
    ]
  ],
  [
    "浮层",
    [
      ["Dialog", "对话框", "模态时约束焦点，关闭后还焦，快速开关不残留遮罩。"],
      ["Drawer", "抽屉", "支持不同方向与宽度，明确是否阻止背景操作。"],
      ["Popover", "气泡卡片", "靠近窗口边缘时自动翻转，内容可交互。"],
      ["Tooltip", "文字提示", "悬停和键盘聚焦均可读，内容不承载按钮或表单。"]
    ]
  ],
  [
    "反馈",
    [
      ["Alert", "警告提示", "说明风险与处理办法，重要信息不靠颜色表达。"],
      ["Toast", "全局消息", "支持去重、暂停和关闭，不抢走输入焦点。"],
      ["Spinner", "加载指示", "明确正在加载的区域，结束后同步清除忙碌状态。"],
      ["Progress", "进度条", "区分可量化与未知进度，完成以实际任务结果为准。"],
      ["Skeleton", "骨架屏", "预留接近真实内容的空间，减少布局跳动。"],
      ["Result", "结果提示", "作为可嵌入的结果区，提供成功、失败和恢复操作。"]
    ]
  ]
], Zs = { Button: "b", Input: "i", Select: "s", Dialog: "d", Table: "t", Icon: "icons" }, ra = (e) => e.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase(), Bs = (e) => Zs[e] || ra(e), Ws = [
  ["拖拽", Hs],
  ["画布", Ds],
  ["选择", zs],
  ["连接", Vs],
  ["手势", Fs]
], Us = Object.fromEntries(
  Ws.flatMap(([, e]) => e.map((t) => [ra(t.name), t]))
), $ = (e, t, a = "") => {
  const o = document.createElement(e);
  return o.className = t, o.innerHTML = a, o;
};
async function yt(e, t) {
  try {
    await navigator.clipboard.writeText(e), t("已复制到剪贴板");
  } catch {
    const a = $("textarea", "");
    a.value = e, document.body.append(a), a.select();
    const o = document.execCommand("copy");
    a.remove(), o ? t("已复制到剪贴板") : window.prompt("请手动复制", e);
  }
}
let ve = () => {
}, We, Ys;
const It = (e) => {
  (!e?.contains || We && e.contains(We)) && ve();
};
function Gs(e, t, a) {
  if (e === "effect" && a === "none") return "无效果";
  const o = (n) => Object.hasOwn(t.options, n) ? t.options[n] : String(n);
  return t.multi ? a.length ? a.map(o).join("、") : "未选择" : o(a);
}
function $e(e, t, a, o, {
  preview: n = !1,
  maxCount: r = 0,
  search: i = e === "icon",
  effect: l,
  disabled: s = !1,
  placeholder: c = "选择颜色"
} = {}) {
  const d = $("button", "choice-button");
  d.setAttribute("aria-label", t.title), d.setAttribute("aria-haspopup", "listbox"), d.setAttribute("aria-expanded", "false"), d.disabled = s;
  const u = (g) => e === "icon" ? He(g) : t.custom ? "" : t.multi || n ? '<i class="chip ' + re(g) + '"></i>' : "";
  function p() {
    const g = a(), h = n && !g.length ? c : Gs(e, t, g);
    d.innerHTML = u(t.multi ? g[0] : g) + "<span>" + re(e === "icon" ? h.split(" · ")[0] : h) + "</span>" + He("chevron-down"), d.title = h, d.setAttribute("aria-label", t.title + "，" + h);
  }
  p();
  function f() {
    if (d.getAttribute("aria-expanded") === "true") {
      ve(!0);
      return;
    }
    ve(), We = d;
    const g = d.closest(".fl-ui") ? $("div", "fl-ui") : null, h = g ? $("div", "choices") : Ys ??= $("div", "choices");
    h.id = "choices", g?.append(h), document.body.append(g ?? h);
    const x = () => {
      We === d && B();
    };
    window.addEventListener("scroll", x, !0), window.addEventListener("resize", x), window.visualViewport?.addEventListener("resize", x);
    const v = Object.keys(t.options);
    let m = String(t.multi ? a()[0] : a()), y = [];
    const M = $("div", "choice-list");
    M.setAttribute("role", "listbox"), M.id = "choice-list", M.setAttribute("aria-label", t.title), M.tabIndex = -1, t.multi && M.setAttribute("aria-multiselectable", "true");
    const C = $("input", "choice-search");
    C.placeholder = e === "icon" ? "搜索图标或英文标识" : "搜索选项", C.setAttribute("aria-label", C.placeholder), C.setAttribute("role", "combobox"), C.setAttribute("aria-expanded", "true"), C.setAttribute("aria-controls", M.id);
    const T = i ? C : M;
    h.replaceChildren(...i ? [C, M] : [M]), d.setAttribute("aria-expanded", "true"), d.setAttribute("aria-controls", M.id), h.hidden = !1, h.dataset.effect = Xe.matches ? "none" : typeof l == "function" ? l() : l ?? d.closest(".stage")?.dataset.effect ?? "none";
    function q(S) {
      !h.contains(S.target) && !d.contains(S.target) && ve();
    }
    document.addEventListener("pointerdown", q), document.addEventListener("focusin", q), ve = (S = !1) => {
      document.removeEventListener("pointerdown", q), document.removeEventListener("focusin", q), _e(h), h.hidden = !0, d.setAttribute("aria-expanded", "false"), d.removeAttribute("aria-controls"), g?.remove(), We = null, window.removeEventListener("scroll", x, !0), window.removeEventListener("resize", x), window.visualViewport?.removeEventListener("resize", x), ve = () => {
      }, S && d.focus({ preventScroll: !0 });
    };
    const B = () => {
      if (!d.isConnected) return ve();
      let S = d.getBoundingClientRect(), Z = window.visualViewport, Y = Z?.height || innerHeight, O = Z?.width || innerWidth, N = Z?.offsetTop || 0, W = S.top - N - 12, z = Y + N - S.bottom - 12;
      if (S.bottom < N || S.top > Y + N) return ve();
      const P = z < Math.min(M.scrollHeight + 60, 290) && W > z;
      h.style.width = Math.min(Math.max(S.width, e === "icon" ? 250 : 175), O - 20) + "px", h.style.maxHeight = Math.max(80, Math.min(330, P ? W : z)) + "px", h.style.left = Math.max(10, Math.min(S.left, O - h.offsetWidth - 10)) + "px", h.style.top = (P ? S.top - h.offsetHeight - 6 : S.bottom + 6) + "px";
    };
    function I(S) {
      M.querySelector(".over")?.classList.remove("over"), m = S;
      let Z = M.querySelector('[data-value="' + CSS.escape(String(S)) + '"]');
      if (!Z) {
        T.removeAttribute("aria-activedescendant");
        return;
      }
      Z.classList.add("over"), T.setAttribute("aria-activedescendant", Z.id);
      let Y = Z.offsetTop;
      Y < M.scrollTop && (M.scrollTop = Y), Y + Z.offsetHeight > M.clientHeight + M.scrollTop && (M.scrollTop = Y + Z.offsetHeight - M.clientHeight);
    }
    function J() {
      const S = v.filter(
        (O) => (O + " " + t.options[O]).toLowerCase().includes(C.value.trim().toLowerCase())
      ), Z = typeof r == "function" ? r() : r, Y = (O) => !t.custom && O === "gray" || t.multi && Z > 0 && a().length >= Z && !a().includes(O);
      y = S.filter((O) => !Y(O)), M.innerHTML = S.map((O, N) => {
        let W = t.multi ? a().includes(O) : String(a()) === O;
        return '<div id="choice-' + N + '" role="option" data-value="' + re(O) + '" aria-disabled="' + Y(O) + '" aria-selected="' + W + '">' + u(O) + "<span>" + re(t.options[O]) + "</span>" + (W ? He("check") : O === "gray" ? "<small>禁用</small>" : Y(O) ? "<small>已达上限</small>" : "") + "</div>";
      }).join("") || '<p role="status">没有匹配项</p>', B(), I(y.includes(m) ? m : y[0]);
    }
    function U(S) {
      if (y.includes(S)) {
        if (t.multi) {
          const Z = a(), Y = Z.includes(S) ? Z.filter((O) => O !== S) : [...Z, S];
          o(Y), p(), d.isConnected ? (m = S, J(), T.focus({ preventScroll: !0 })) : ve();
        } else
          ve(!0), o(typeof a() == "boolean" ? S === "true" : S), p();
        d.isConnected && (n || d.closest(".stage")) && (F(d.querySelector("span"), h.dataset.effect, "selection"), F(d.querySelector(".chip"), h.dataset.effect, "mark"));
      }
    }
    C.oninput = J, M.onpointerdown = (S) => {
      S.pointerType === "mouse" && S.preventDefault();
    }, M.onclick = (S) => U(S.target.closest("[role=option]")?.dataset.value), T.onkeydown = (S) => {
      S.isComposing || (["ArrowUp", "ArrowDown"].includes(S.key) && (S.preventDefault(), y.length && I(
        y[(y.indexOf(m) + (S.key === "ArrowDown" ? 1 : -1) + y.length) % y.length]
      )), (S.key === "Enter" || !i && S.key === " ") && (S.preventDefault(), U(m)), S.key === "Escape" && (S.preventDefault(), ve(!0)), S.key === "Tab" && ve(!0));
    }, J(), e !== "effect" && Ye(h, h.dataset.effect), T.focus({ preventScroll: !0 });
  }
  return d.onclick = f, d.onkeydown = (g) => {
    ["ArrowDown", "ArrowUp"].includes(g.key) && (g.preventDefault(), f());
  }, { btn: d, sync: p };
}
const ze = (e) => D("fl-block", e), $s = we("设计,开发,测试"), pt = fs, Xs = {
  ButtonGroup: E(
    {
      items: we("日,周,月"),
      active: G("周"),
      multiple: w("允许多选", !1, "再次点击取消，多个选中值以逗号分隔。单选时只保留首项。"),
      axis: Be,
      disabled: ie
    },
    {
      横排按钮组: {},
      纵排按钮组: { axis: "column", items: "设计,开发,测试", multiple: !0, active: "设计,开发" }
    },
    ({ p: e, set: t, update: a }) => {
      const o = [...new Set(le(e.items))], n = new Set(
        le(e.active).filter((l) => o.includes(l)).slice(0, e.multiple ? void 0 : 1)
      );
      e.active !== [...n].join(",") && a("active", [...n].join(","));
      function r(l) {
        if (!e.multiple) return t("active", l);
        n.has(l) ? n.delete(l) : n.add(l), t("active", [...n].join(","));
      }
      const i = b(
        "div",
        {
          class: "fl-group",
          role: "group",
          "aria-label": "按钮组",
          style: { flexDirection: e.axis }
        },
        o.map(
          (l) => k(l, () => r(l), { "aria-pressed": n.has(l), disabled: e.disabled })
        )
      );
      return Te(i, "button", !e.multiple);
    }
  ),
  Icon: E(
    {
      icon: A(
        "图标",
        "ui-icon",
        Object.fromEntries(st.map((e) => [e.name, e.label + " · " + e.name])),
        "从图标库中按中英文名称查找。"
      ),
      size: A("像素尺寸", "32", ["16", "24", "32", "48"]),
      duo: w("双色"),
      rotate: A("旋转角度", "0", ["0", "90", "180", "270"], "按顺时针旋转，尺寸不变。"),
      mirror: w("水平镜像", !1, "先水平翻转再旋转，可复用同一个方向图标。"),
      label: H("可读名称", "折光", "留空表示装饰图标，不向读屏器播报。")
    },
    {
      双色图标: {},
      单色图标: { icon: "ui-grid", duo: !1, label: "网格" },
      装饰图标: { icon: "arrow-right", rotate: "90", label: "", size: "24" }
    },
    ({ p: e }) => {
      const t = V(e.icon, { size: +e.size, accent: e.duo ? "#08967d" : "currentColor" });
      return t.classList.add("fl-symbol"), t.style.transform = "rotate(" + e.rotate + "deg) scaleX(" + (e.mirror ? -1 : 1) + ")", e.label && (t.removeAttribute("aria-hidden"), t.setAttribute("role", "img"), t.setAttribute("aria-label", e.label)), t;
    }
  ),
  Link: E(
    {
      label: H("文字", "查看按钮"),
      to: A("目标组件", "b", { b: "按钮", i: "输入框", icons: "图标库", t: "表格" }),
      underline: w("下划线"),
      copyable: w("复制地址", !0, "复制包含当前站点和目标路由的完整链接。")
    },
    {
      下划线链接: {},
      文字链接: { label: "浏览图标", to: "icons", underline: !1, copyable: !1 }
    },
    ({ p: e, tell: t }) => {
      const a = b(
        "a",
        {
          class: "fl-link",
          href: e.href ?? "#/" + e.to,
          target: "_blank",
          title: "在新标签页打开",
          rel: "noopener",
          style: { textDecoration: e.underline ? "underline" : "none" }
        },
        e.label || "打开",
        V("external-link")
      );
      return _(a, e.copyable && ue("copy", "复制链接地址", () => yt(a.href, t)));
    }
  ),
  Typography: E(
    {
      text: H("内容", "细节决定体验"),
      kind: A("层级", "heading", { heading: "标题", body: "正文", muted: "说明" }),
      ellipsis: w("单行截断", !1),
      keyword: H("高亮词", "", "区分大小写，标记所有匹配的原文，空值关闭。"),
      copyable: w("复制全文", !1, "即使处于截断状态，复制的也是完整原文。")
    },
    {
      标题: {},
      正文: {
        kind: "body",
        text: "用统一的留白和字重建立阅读层次。",
        keyword: "留白",
        copyable: !0
      },
      截断说明: {
        kind: "muted",
        text: "说明文字过长时可以展开，阅读原始内容后再收起。",
        ellipsis: !0
      }
    },
    ({ p: e, extra: t, refresh: a, tell: o }) => {
      const n = b(
        e.kind === "heading" ? "h3" : "p",
        { class: "fl-type " + e.kind + (e.ellipsis && !t.full ? " clip" : ""), title: e.text },
        e.keyword ? e.text.split(e.keyword).flatMap((r, i) => i ? [b("mark", {}, e.keyword), r] : [r]) : e.text
      );
      return R(
        n,
        _(
          e.copyable && k("复制全文", () => yt(e.text, o)),
          e.ellipsis && k(
            t.full ? "收起" : "展开全文",
            () => {
              t.full = !t.full, a();
            },
            { "aria-expanded": !!t.full }
          )
        )
      );
    }
  ),
  Container: E(
    {
      width: A("最大宽度", "240", ["140", "200", "240", "360"]),
      fluid: w("流式宽度", !1, "忽略最大宽度，始终铺满预览区域。"),
      gutter: w("水平内边距", !0, "关闭后内容贴近容器左右边缘，保留上下间距。"),
      gap: pt,
      align: A("对齐", "center", { start: "起始", center: "居中", end: "末端" }),
      label: H("内容", "主内容区")
    },
    { 居中容器: {}, 左对齐容器: { width: "140", align: "start" } },
    ({ p: e }) => b(
      "div",
      {
        class: "fl-box",
        style: {
          width: "100%",
          maxWidth: e.fluid ? "100%" : e.width + "px",
          padding: e.gap + "px " + (e.gutter ? e.gap + "px" : "0"),
          marginInlineStart: e.align === "start" ? "0" : "auto",
          marginInlineEnd: e.align === "end" ? "0" : "auto"
        }
      },
      ze(e.label)
    )
  ),
  AppShell: E(
    {
      layout: A("布局", "both", { both: "顶栏与侧栏", top: "仅顶栏", side: "仅侧栏" }),
      collapsed: w("折叠侧栏", !1),
      side: A(
        "侧栏位置",
        "left",
        { left: "左侧", right: "右侧" },
        "在带侧栏的布局中改变目录位置，折叠状态保持。"
      ),
      title: H("标题", "工作空间")
    },
    { 组合框架: {}, 顶部框架: { layout: "top" }, 侧栏框架: { layout: "side", side: "right" } },
    ({ p: e, set: t }) => D(
      "fl-shell",
      e.layout !== "side" && D("fl-bar", V("ui-app-shell"), e.title),
      D(
        "fl-flex fl-side-" + e.side,
        e.layout !== "top" && D(
          "fl-side",
          ue(
            "panel-left",
            e.collapsed ? "展开" : "折叠",
            () => t("collapsed", !e.collapsed),
            { "aria-expanded": !e.collapsed }
          ),
          !e.collapsed && "目录"
        ),
        ze("内容区")
      )
    )
  ),
  Stack: E(
    {
      items: $s,
      axis: Be,
      gap: pt,
      reverse: w("逆序排列", !1, "保留原始项目内容，按相反的次序展示。"),
      grow: w("均分剩余空间", !1, "横排项目自动分配剩余宽度，纵排拉伸到同一宽度。"),
      align: A("排列", "center", { start: "起始", center: "居中", end: "末端" })
    },
    { 横向排列: {}, 纵向排列: { axis: "column", align: "start", grow: !0 } },
    ({ p: e }) => b(
      "div",
      {
        class: "fl-flex" + (e.grow ? " fl-grow" : ""),
        style: {
          flexDirection: e.axis,
          gap: e.gap + "px",
          justifyContent: e.align,
          alignItems: e.align,
          flexWrap: "wrap"
        }
      },
      (e.reverse ? le(e.items).reverse() : le(e.items)).map(ze)
    )
  ),
  Grid: E(
    {
      items: we("01,02,03,04,05,06"),
      gap: pt,
      min: A("最小列宽", "72", ["50", "72", "100", "140"]),
      span: A(
        "首项跨列",
        "1",
        { 1: "单列", all: "整行" },
        "整行从第一条网格线延伸到最后一条，列数随宽度变化。"
      )
    },
    { 自适应栅格: {}, 宽列栅格: { min: "100", gap: "8", span: "all" } },
    ({ p: e }) => b(
      "div",
      {
        class: e.span === "all" ? "fl-grid-lead" : "",
        style: {
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(min(100%," + e.min + "px),1fr))",
          gap: e.gap + "px",
          width: "100%"
        }
      },
      le(e.items).map(ze)
    )
  ),
  Divider: E(
    {
      axis: Be,
      decorative: w("仅作装饰", !1),
      dashed: w("虚线", !1),
      label: H("分隔文字", "", "水平分割线可插入文字。仅作装饰时隐藏。"),
      position: A(
        "文字位置",
        "center",
        { start: "起始", center: "居中", end: "末端" },
        "控制两侧线条的相对长度。"
      )
    },
    { 水平分割: { label: "下一步" }, 垂直分割: { axis: "column", dashed: !0 } },
    ({ p: e }) => b(
      "div",
      {
        class: "fl-flex",
        style: {
          flexDirection: e.axis === "row" ? "column" : "row",
          alignItems: "center",
          gap: "12px"
        }
      },
      "上一个",
      e.label && !e.decorative && e.axis === "row" ? b(
        "div",
        { class: "fl-labeled-line", role: "separator", "aria-label": e.label },
        b("div", {
          class: "fl-line row",
          style: {
            flexGrow: e.position === "start" ? 1 : 4,
            borderStyle: e.dashed ? "dashed" : "solid"
          }
        }),
        b("span", {}, e.label),
        b("div", {
          class: "fl-line row",
          style: {
            flexGrow: e.position === "end" ? 1 : 4,
            borderStyle: e.dashed ? "dashed" : "solid"
          }
        })
      ) : b("div", {
        class: "fl-line " + e.axis,
        role: e.decorative ? "presentation" : "separator",
        "aria-orientation": e.decorative ? null : e.axis === "row" ? "horizontal" : "vertical",
        style: { borderStyle: e.dashed ? "dashed" : "solid" }
      }),
      "下一个"
    )
  ),
  SplitPane: E(
    {
      ratio: H("左侧占比", "40", "百分比，限制在最小占比与其补数之间。"),
      min: A("最小占比", "20", ["15", "20", "30"]),
      snap: A(
        "中线吸附",
        "3",
        ["0", "3", "5", "10"],
        "拖动时在指定百分比内自动吸附至等分。0 关闭。双击或按回车可直接等分。"
      ),
      disabled: ie
    },
    { 左右拖动: {}, 等分锁定: { ratio: "50", disabled: !0 } },
    ({ p: e, update: t, fx: a }) => {
      const o = D("fl-split"), n = b(
        "div",
        {
          class: "fl-handle",
          role: "separator",
          tabindex: e.disabled ? -1 : 0,
          "aria-label": "调整左右宽度",
          "aria-orientation": "vertical",
          "aria-disabled": e.disabled,
          "aria-valuemin": e.min,
          "aria-valuemax": 100 - e.min
        },
        V("grip-vertical")
      ), r = ze(""), i = ze("");
      o.append(r, n, i);
      function l(s) {
        const c = Math.round(ce(s, +e.min, 100 - e.min, 50));
        r.textContent = c + "%", i.textContent = 100 - c + "%", o.style.gridTemplateColumns = c + "fr 22px " + (100 - c) + "fr", n.setAttribute("aria-valuenow", c), t("ratio", String(c));
      }
      if (l(e.ratio), !e.disabled) {
        n.title = "双击或按回车等分", n.ondblclick = () => l(50), n.onkeydown = (c) => {
          const d = {
            Enter: 50,
            ArrowLeft: +e.ratio - 2,
            ArrowRight: +e.ratio + 2,
            Home: +e.min,
            End: 100 - e.min
          }[c.key];
          d != null && (c.preventDefault(), l(d));
        };
        const s = () => {
          F(n.querySelector("svg"), a, "mark"), F(r, a, "value"), F(i, a, "value", 1);
        };
        n.onlostpointercapture = s, n.onkeyup = s, n.onpointerdown = (c) => n.setPointerCapture(c.pointerId), n.onpointermove = (c) => {
          if (n.hasPointerCapture(c.pointerId)) {
            const d = o.getBoundingClientRect(), u = (c.clientX - d.left - 11) / (d.width - 22) * 100;
            l(Math.abs(u - 50) <= +e.snap ? 50 : u);
          }
        };
      }
      return o;
    }
  ),
  ScrollArea: E(
    {
      axis: A("滚动方向", "column", { column: "纵向", row: "横向" }),
      count: A("项目数", "8", ["6", "8", "12"]),
      shortcuts: w(
        "首尾定位",
        !0,
        "点击首项或末项，在滚动区内定位、选中并聚焦，不影响页面位置。"
      ),
      active: G("1")
    },
    { 纵向滚动: {}, 横向滚动: { axis: "row" } },
    ({ p: e, update: t }) => {
      const a = String(Math.floor(ce(e.active, 1, +e.count)));
      a !== e.active && t("active", a);
      const o = b("div", {
        class: "fl-scroll " + e.axis,
        tabindex: 0,
        role: "region",
        "aria-label": "可滚动列表"
      });
      for (let r = 1; r <= +e.count; r++) {
        const i = k(
          "条目 " + r,
          () => {
            t("active", String(r));
            for (const l of o.children) l.setAttribute("aria-pressed", l === i);
          },
          { "aria-pressed": +e.active === r }
        );
        o.append(i);
      }
      const n = (r, i = !1) => {
        const l = o.children[r];
        !l || !o.isConnected || (i && (l.click(), l.focus({ preventScroll: !0 })), o.scrollTo({
          top: l.offsetTop - (o.clientHeight - l.offsetHeight) / 2,
          left: l.offsetLeft - (o.clientWidth - l.offsetWidth) / 2,
          behavior: "instant"
        }));
      };
      return requestAnimationFrame(() => n(+e.active - 1)), R(
        Te(o, "button", !1),
        e.shortcuts && _(
          k("首项", () => n(0, !0)),
          k("末项", () => n(+e.count - 1, !0))
        )
      );
    }
  )
}, Ot = we("介绍,属性,示例"), Dt = ["5", "10", "20", "50"], tt = { b: "按钮", i: "输入框", s: "选择器", t: "表格" };
function zt({ p: e, set: t, host: a, update: o }, n) {
  const r = [...new Set(le(e.items))];
  if (!r.length) return j("请添加选项");
  let i = r.indexOf(e.active);
  const l = e.blockLast && r.length > 1 ? r.length - 1 : -1;
  (i === l || i === -1) && (i = 0, o("active", r[i]));
  const s = a.closest("section").id, c = b("div", {
    class: "fl-group " + (n ? "fl-tabs" : e.layout === "column" ? "fl-stacked" : e.layout === "even" ? "fl-even" : ""),
    role: n ? "tablist" : "radiogroup",
    "aria-label": n ? "切换标签" : "分段选择"
  });
  r.forEach(
    (p, f) => c.append(
      k(p, () => t("active", p), {
        role: n ? "tab" : "radio",
        id: s + "-tab-" + f,
        tabindex: i === f ? 0 : -1,
        disabled: f === l,
        [n ? "aria-selected" : "aria-checked"]: i === f,
        "aria-controls": n ? s + "-content-" + f : null
      })
    )
  ), Te(c, "button");
  const d = n && e.closable && r.length > (l < 0 ? 1 : 2);
  function u() {
    if (!d) return;
    r.splice(i, 1);
    const p = Math.min(i, r.length - (l < 0 ? 1 : 2));
    o("active", r[p]), t("items", r.join(",")), a.querySelector("[aria-selected=true]")?.focus({ preventScroll: !0 });
  }
  return d && c.addEventListener("keydown", (p) => {
    p.key === "Delete" && p.target.getAttribute("aria-selected") === "true" && (p.preventDefault(), u());
  }), n ? R(
    c,
    r.map(
      (p, f) => b(
        "div",
        {
          id: s + "-content-" + f,
          role: "tabpanel",
          "aria-labelledby": s + "-tab-" + f,
          hidden: f !== i,
          tabindex: 0,
          class: "fl-block"
        },
        p + " · " + (f + 1) + " / " + r.length
      )
    ),
    d && _(k("关闭当前标签", u, { "aria-keyshortcuts": "Delete" }))
  ) : c;
}
const _s = {
  Menu: E(
    {
      label: H("父级名称", "基础组件"),
      active: A("当前页面", "b", tt),
      expanded: w("展开菜单"),
      filterable: w(
        "筛选子菜单",
        !0,
        "输入子菜单名称，回车选择首个匹配项，Esc 清空。折叠时保留筛选。"
      )
    },
    { 展开菜单: {}, 折叠菜单: { expanded: !1, active: "i" } },
    ({ p: e, set: t, extra: a }) => {
      const o = e.targets ?? tt, n = Object.entries(o).map(
        ([c, d]) => k(d, () => t("active", c), { "aria-current": e.active === c ? "page" : null })
      ), r = Te(D("fl-menu", n), "button", !1), i = j("没有匹配的页面"), l = pe("筛选子菜单", a.filter || "", s, { placeholder: "筛选子菜单" });
      function s() {
        a.filter = l.value;
        for (const c of n)
          c.hidden = e.filterable && !c.textContent.includes(a.filter.trim());
        i.hidden = n.some((c) => !c.hidden);
      }
      return l.onkeydown = (c) => {
        if (c.isComposing) return;
        c.key === "Escape" && (l.value = "", s());
        const d = n.find((u) => !u.hidden);
        c.key === "Enter" && d?.click(), c.key === "ArrowDown" && d?.focus();
      }, s(), R(
        k(
          [V(e.expanded ? "chevron-down" : "chevron-right"), e.label, j(o[e.active])],
          () => t("expanded", !e.expanded),
          { "aria-expanded": e.expanded }
        ),
        e.expanded && e.filterable && l,
        e.expanded && r,
        e.expanded && i,
        b(
          "a",
          { class: "fl-link", href: "#/" + encodeURIComponent(e.active) },
          "打开" + o[e.active],
          V("arrow-right")
        )
      );
    }
  ),
  Dropdown: E(
    {
      label: H("按钮文字", "更多操作"),
      disabled: ie,
      search: w("可搜索", !1),
      confirmArchive: w("归档确认", !0, "选择归档后需再次确认。取消时不会执行操作。")
    },
    { 操作菜单: {}, 搜索菜单: { search: !0 } },
    ({ p: e, tell: t, extra: a, fx: o }) => {
      const n = { edit: "编辑", duplicate: "创建副本", archive: "归档" }, r = j(a.result || "请选择操作");
      r.setAttribute("role", "status");
      function i(p) {
        c.remove(), a.result = r.textContent = "已执行「" + n[p] + "」", t(r.textContent);
      }
      const l = k("确认归档", () => {
        i("archive"), d.focus({ preventScroll: !0 });
      });
      function s() {
        c.remove(), r.textContent = a.result || "请选择操作", d.focus({ preventScroll: !0 });
      }
      const c = _(k("取消", s), l);
      c.onkeydown = (p) => {
        p.key === "Escape" && s();
      };
      const { btn: d } = $e(
        "action",
        { title: e.label, options: n },
        () => e.label,
        (p) => {
          p === "archive" && e.confirmArchive ? (r.textContent = "确定要归档吗？", u.append(c), c.firstChild.focus({ preventScroll: !0 })) : i(p);
        },
        {
          search: e.search,
          disabled: e.disabled,
          effect: o
        }
      ), u = R(d, r);
      return u;
    }
  ),
  Tabs: E(
    {
      items: Ot,
      active: G("介绍"),
      blockLast: w("禁用末项", !1),
      closable: w(
        "关闭标签",
        !0,
        "关闭当前项后选中相邻可用项，至少保留一个可用标签。焦点在标签上时也可按 Delete。"
      )
    },
    { 基本标签: {}, 禁用末项: { active: "属性", blockLast: !0 } },
    (e) => zt(e, !0)
  ),
  Breadcrumb: E(
    {
      current: A("当前位置", "i", tt),
      collapsed: w("折叠中间层", !1, "隐藏父级目录。点击省略号展开完整路径。"),
      separator: A("分隔符", "slash", { slash: "斜线", arrow: "右箭头" })
    },
    { 斜线分隔: {}, 箭头分隔: { separator: "arrow", current: "t", collapsed: !0 } },
    ({ p: e, set: t }) => e.crumbs?.length ? b(
      "nav",
      { class: "fl-row", "aria-label": "面包屑" },
      ...e.crumbs.flatMap(({ label: a, href: o }, n) => [
        n > 0 && (e.separator === "slash" ? "/" : V("chevron-right")),
        n === e.crumbs.length - 1 ? b("span", { "aria-current": "page" }, a) : b("a", { href: o, class: "fl-link" }, a)
      ])
    ) : b(
      "nav",
      { class: "fl-row", "aria-label": "面包屑" },
      b("a", { class: "fl-link", href: "#/all" }, "总览"),
      e.separator === "slash" ? "/" : V("chevron-right"),
      e.collapsed ? k("…", () => t("collapsed", !1), { "aria-label": "展开完整路径" }) : b("a", { class: "fl-link", href: "#/directory" }, "组件目录"),
      e.separator === "slash" ? "/" : V("chevron-right"),
      b("span", { "aria-current": "page" }, tt[e.current])
    )
  ),
  Pagination: E(
    {
      total: H("条目数", "86", "输入 0 到 99999 的整数。"),
      size: A("每页条数", "10", Dt),
      page: G("1"),
      compact: w("简洁模式", !1),
      showQuickJumper: w(
        "快速跳页",
        !0,
        "输入目标页，回车或点击跳转。超出范围时定位到最近有效页。"
      ),
      showSizeChanger: w(
        "切换每页条数",
        !0,
        "从分页器切换每页容量后，保留原页面第一条记录所在的页。"
      )
    },
    {
      数字分页: { page: "3" },
      简洁分页: { compact: !0, showQuickJumper: !1, showSizeChanger: !1 }
    },
    ({ p: e, set: t, update: a }) => {
      const o = Math.floor(ce(e.total, 0, 99999)), n = Math.max(1, Math.ceil(o / e.size)), r = Math.floor(ce(e.page, 1, n));
      String(r) !== e.page && a("page", String(r));
      const i = (u) => t("page", String(u)), l = $e(
        "size",
        {
          title: "每页条数",
          options: Object.fromEntries(Dt.map((u) => [u, u + " 条 / 页"]))
        },
        () => e.size,
        (u) => {
          a("page", String(1 + Math.floor((r - 1) * +e.size / +u))), t("size", u);
        },
        { disabled: !o }
      ), s = pe("目标页", String(r), null, {
        inputmode: "numeric",
        disabled: n === 1
      });
      function c() {
        const u = s.value.trim();
        if (!/^\d+$/.test(u)) {
          s.value = String(r), s.select();
          return;
        }
        i(Math.max(1, Math.min(n, +u)));
      }
      s.onkeydown = (u) => {
        u.isComposing || (u.key === "Enter" && c(), u.key === "Escape" && (s.value = String(r)));
      };
      const d = Math.max(1, Math.min(r - 1, n - 2));
      return R(
        _(
          ue("arrow-left", "上一页", () => i(r - 1), { disabled: r === 1 }),
          e.compact ? r + " / " + n : Array.from(
            { length: Math.min(3, n) },
            (u, p) => k(String(d + p), () => i(p + d), {
              "aria-current": p + d === r ? "page" : null
            })
          ),
          ue("arrow-right", "下一页", () => i(r + 1), { disabled: r === n })
        ),
        j("共 " + o + " 条 · 第 " + r + " / " + n + " 页"),
        D(
          "fl-row fl-page-tools",
          e.showSizeChanger && l.btn,
          e.showQuickJumper && s,
          e.showQuickJumper && k("跳转", c, { disabled: n === 1 })
        )
      );
    }
  ),
  Steps: E(
    {
      items: we("选择,确认,完成"),
      step: G("2"),
      failed: w("当前步失败", !1),
      linear: w("按顺序推进", !0, "仅允许进入下一步或返回已完成步骤。失败时须先重试。")
    },
    { 步骤进度: {}, 失败恢复: { failed: !0 } },
    ({ p: e, set: t, update: a }) => {
      const o = le(e.items);
      if (!o.length) return j("请添加步骤");
      const n = ce(Math.floor(e.step), 1, o.length);
      return e.step !== String(n) && a("step", String(n)), R(
        _(
          o.map(
            (r, i) => k(
              [
                V(
                  i + 1 < n ? "circle-check" : n === i + 1 && e.failed ? "circle-x" : "ui-radio"
                ),
                r
              ],
              () => t("step", String(i + 1)),
              {
                disabled: e.linear && (e.failed ? i + 1 !== n : i + 1 > n + 1),
                "aria-current": i + 1 === n ? "step" : null,
                "aria-label": r + (i + 1 < n ? " 已完成" : i + 1 === n ? e.failed ? " 失败" : " 当前" : " 待处理")
              }
            )
          )
        ),
        e.failed ? k("重试当前步骤", () => t("failed", !1)) : j("第 " + n + " 步")
      );
    }
  ),
  Segmented: E(
    {
      items: we("日,周,月"),
      active: G("周"),
      blockLast: w("禁用末项", !1),
      layout: A(
        "分段布局",
        "auto",
        { auto: "适应内容", even: "均分整行", column: "纵向排列" },
        "均分模式在窄屏自动换行。纵向也支持上下键选择。"
      )
    },
    { 时间范围: {}, 显示模式: { items: "列表,卡片", active: "列表", layout: "even" } },
    (e) => zt(e, !1)
  ),
  Anchor: E(
    {
      items: Ot,
      active: G("介绍"),
      axis: Be,
      snap: w(
        "章节吸附",
        !0,
        "手动滚动停止后对齐最近的章节，当前章节同步高亮。方向键可切换锚点。"
      )
    },
    { 水平锚点: {}, 垂直锚点: { axis: "column" } },
    ({ p: e, update: t, fx: a }) => {
      const o = le(e.items), n = b("div", {
        class: "fl-anchor" + (e.snap ? " fl-snap" : ""),
        tabindex: 0,
        "aria-label": "章节",
        role: "region"
      }), r = b("nav", { class: "fl-row", style: { flexDirection: e.axis } }), i = (l) => {
        o[l] && (t("active", o[l]), Array.from(r.children).forEach(
          (s, c) => s.setAttribute("aria-current", c === l ? "location" : "false")
        ));
      };
      return o.forEach((l, s) => {
        const c = D("fl-block", l + " · " + (s + 1));
        n.append(c), r.append(
          k(l, () => {
            n.scrollTo({
              top: c.offsetTop,
              behavior: a() === "none" ? "instant" : "smooth"
            }), i(s);
          })
        );
      }), n.onscroll = () => i(Math.round(n.scrollTop / n.clientHeight)), requestAnimationFrame(() => {
        if (n.isConnected) {
          const l = Math.max(0, o.indexOf(e.active));
          n.scrollTop = n.children[l]?.offsetTop || 0, i(l);
        }
      }), R(Te(r, "button"), n);
    }
  )
}, Rt = we("设计,开发,测试"), Re = {
  浙江: ["杭州", "宁波", "温州"],
  江苏: ["南京", "苏州", "无锡"],
  广东: ["广州", "深圳", "珠海"]
}, Js = {
  杭州: ["西湖区", "上城区"],
  宁波: ["海曙区", "鄞州区"],
  温州: ["鹿城区", "龙湾区"],
  南京: ["玄武区", "鼓楼区"],
  苏州: ["姑苏区", "吴中区"],
  无锡: ["锡山区", "滨湖区"],
  广州: ["越秀区", "天河区"],
  深圳: ["南山区", "福田区"],
  珠海: ["香洲区", "金湾区"]
}, Se = (e) => Array.from(new Set(le(e))), je = (e, t) => b("label", { class: "fl-col" }, e, t);
function Fe(e, t, a, o, n, r = {}) {
  return b(
    "label",
    { class: "fl-choice" },
    b("input", { type: e, name: t, checked: o, onchange: n, ...r }),
    b("span", { class: "fl-mark" }, V(e === "radio" ? "ui-radio" : "check")),
    a
  );
}
const Ks = {
  Form: E(
    {
      label: H("字段名称", "用户名"),
      min: A("最短长度", "2", ["2", "4", "6"]),
      email: w("填写邮箱"),
      validateOn: A(
        "校验时机",
        "blur",
        { submit: "提交时", blur: "离开字段时", input: "输入时" },
        "始终在提交时检查全部字段，其他时机只检查当前输入，中文选字结束后再检查。"
      )
    },
    { 基本表单: {}, 单字段表单: { email: !1, min: "4" } },
    ({ p: e, extra: t }) => {
      const a = pe(e.label, t.user || "", (l) => t.user = l.target.value), o = pe("邮箱", t.mail || "", (l) => t.mail = l.target.value, {
        type: "email"
      }), n = b("div", { role: "status" }), r = b(
        "form",
        { class: "fl-col", novalidate: "" },
        je(e.label, a),
        e.email && je("邮箱", o),
        _(k("提交", null, { type: "submit" }), k("重置", null, { type: "reset" })),
        n
      );
      function i(l) {
        const s = l === a ? Array.from(a.value.trim()).length < +e.min ? e.label + "至少 " + e.min + " 个字" : "" : !o.value || !o.validity.valid ? "请填写有效邮箱" : "";
        return l.setAttribute("aria-invalid", !!s), s;
      }
      for (const l of [a, o]) {
        let s = function(c) {
          c.isComposing || (e.validateOn === "input" || l.getAttribute("aria-invalid") === "true" ? n.textContent = i(l) : n.textContent = "");
        };
        l.addEventListener("input", s), l.oncompositionend = s, l.onblur = () => {
          e.validateOn === "blur" && (n.textContent = i(l));
        };
      }
      return r.onsubmit = (l) => {
        l.preventDefault();
        const s = i(a), c = e.email && i(o);
        (s || c) && (s ? a : o).focus(), n.textContent = s || c || "校验通过", F(n, r.closest(".stage")?.dataset.effect, "status");
      }, r.onreset = () => {
        t.user = t.mail = a.value = o.value = "", n.textContent = "", [a, o].forEach((l) => l.removeAttribute("aria-invalid")), a.focus();
      }, r;
    }
  ),
  Textarea: E(
    {
      label: H("标签", "说明"),
      value: G(""),
      limit: A("字数上限", "80", ["20", "80", "200"]),
      rows: A("行数", "3", ["2", "3", "5"]),
      autoSize: w("自动增高", !0, "从设定行数开始，随输入增高至八行，之后在框内滚动。"),
      disabled: ie
    },
    {
      多行输入: {},
      超限提示: { value: "这段输入保留完整原文，并在超过上限后给出提示。", limit: "20" }
    },
    ({ p: e, update: t, cleanup: a }) => {
      const o = b("textarea", {
        class: "fl-control",
        rows: e.rows,
        value: e.value,
        disabled: e.disabled,
        placeholder: "请输入内容"
      }), n = j("");
      function r() {
        !e.autoSize || !o.isConnected || (o.style.height = "auto", o.style.height = Math.max(o.clientHeight, o.scrollHeight) + "px");
      }
      if (e.autoSize) {
        Object.assign(o.style, {
          lineHeight: "1.5",
          maxHeight: "calc(12em + 1.1rem)",
          resize: "none"
        });
        let l, s;
        const c = new ResizeObserver(() => {
          l !== o.offsetWidth && (l = o.offsetWidth, cancelAnimationFrame(s), s = requestAnimationFrame(r));
        });
        c.observe(o), a(() => {
          c.disconnect(), cancelAnimationFrame(s);
        });
      }
      function i() {
        r();
        let l = [...o.value].length;
        o.setAttribute("aria-invalid", l > +e.limit), n.textContent = l + "/" + e.limit + (l > +e.limit ? " · 请缩短内容" : ""), t("value", o.value);
      }
      return o.oncompositionend = i, o.oninput = (l) => {
        l.isComposing || i();
      }, i(), R(je(e.label, o), n);
    }
  ),
  NumberInput: E(
    {
      value: G("3"),
      min: H("最小值", "-10"),
      max: H("最大值", "10"),
      step: A("步长", "1", ["0.1", "0.5", "1", "5"]),
      digits: A(
        "小数位数",
        "auto",
        { auto: "自动", 1: "至少一位", 2: "至少两位", 3: "至少三位" },
        "确认后补足小数位，保留更高精度。Home、End 快速设置最小或最大值。"
      ),
      disabled: ie
    },
    { 整数步进: {}, 小数步进: { step: "0.1", value: "-1.2", digits: "2" } },
    ({ p: e, update: t }) => {
      const a = ce(e.min, -1e8, 1e8), o = ce(e.max, a, 1e8), n = +e.step, r = pe("数值", e.value, () => {
      }, {
        role: "spinbutton",
        inputmode: "decimal",
        disabled: e.disabled,
        "aria-valuemin": a,
        "aria-valuemax": o
      });
      function i(l = 0) {
        const s = ce(
          Math.round((ce(r.value, a, o, 0) + l * n) * 1e8) / 1e8,
          a,
          o
        );
        l && F(r, r.closest(".stage")?.dataset.effect, "value", 0, 0, l * 9), r.value = e.digits === "auto" ? String(s) : s.toLocaleString("en-US", {
          useGrouping: !1,
          minimumFractionDigits: +e.digits,
          maximumFractionDigits: 8
        }), r.setAttribute("aria-valuenow", s), t("value", String(s));
      }
      return r.onblur = () => i(), r.oninput = () => {
        r.value.trim() && Number.isFinite(+r.value) && r.setAttribute("aria-valuenow", ce(r.value, a, o));
      }, r.onkeydown = (l) => {
        l.isComposing || (["Home", "End"].includes(l.key) && (l.preventDefault(), r.value = String(l.key === "Home" ? a : o), i()), ["ArrowUp", "ArrowDown", "Enter"].includes(l.key) && (l.preventDefault(), i(l.key === "Enter" ? 0 : l.key === "ArrowUp" ? 1 : -1)));
      }, i(), R(
        D(
          "fl-number",
          ue("minus", "减少", () => i(-1), { disabled: e.disabled }),
          r,
          ue("plus", "增加", () => i(1), { disabled: e.disabled })
        ),
        j(a + " ~ " + o + " · 步长 " + n)
      );
    }
  ),
  AutoComplete: E(
    {
      items: we("杭州,上海,深圳,广州,长沙,厦门"),
      value: G(""),
      slow: w("模拟延迟", !1),
      match: A(
        "匹配方式",
        "includes",
        { includes: "包含关键词", startsWith: "开头匹配" },
        "忽略大小写和关键词两端空白，未匹配时也可输入自由文本。"
      ),
      limit: A("建议上限", "5", ["3", "5", "10"], "限制同时展示的去重建议数量。"),
      disabled: ie
    },
    { 自由输入: {}, 延迟建议: { slow: !0, match: "startsWith" } },
    ({ p: e, update: t, cleanup: a, host: o }) => {
      const n = b("div", {
        id: o.closest("section").id + "-matches",
        role: "listbox",
        class: "fl-col",
        hidden: !0,
        "aria-label": "建议列表"
      }), r = j("");
      r.setAttribute("role", "status");
      let i, l = -1, s = [];
      const c = pe("城市", e.value, () => {
      }, {
        role: "combobox",
        "aria-autocomplete": "list",
        "aria-expanded": !1,
        "aria-controls": n.id,
        placeholder: "输入城市或自定义内容",
        disabled: e.disabled
      });
      function d() {
        clearTimeout(i), n.hidden = !0, r.textContent = "", s = [], c.setAttribute("aria-expanded", !1), c.removeAttribute("aria-activedescendant");
      }
      function u(f) {
        c.value = f, t("value", f), d();
      }
      function p() {
        d(), l = -1;
        const f = c.value;
        t("value", f), i = setTimeout(
          () => {
            if (s = Se(e.items).filter((g) => g.toLowerCase()[e.match](f.trim().toLowerCase())).slice(0, +e.limit), !s.length) {
              r.textContent = "无匹配建议，可保留当前输入";
              return;
            }
            n.hidden = !1, c.setAttribute("aria-expanded", !0), n.replaceChildren(
              ...s.map(
                (g, h) => k(g, () => u(g), {
                  role: "option",
                  id: n.id + "-" + h,
                  tabindex: -1,
                  onmousedown: (x) => x.preventDefault()
                })
              )
            ), Array.from(n.children).slice(0, 10).forEach(
              (g, h) => F(g, c.closest(".stage")?.dataset.effect, "option", h)
            );
          },
          e.slow ? 350 : 0
        );
      }
      return c.oncompositionstart = d, c.oninput = (f) => {
        f.isComposing || p();
      }, c.oncompositionend = p, c.onfocus = p, c.onblur = d, c.onkeydown = (f) => {
        f.isComposing || (f.key === "Escape" && d(), s.length && (f.key === "Enter" && l >= 0 && u(s[l]), f.key.startsWith("Arrow") && ["ArrowUp", "ArrowDown"].includes(f.key) && (f.preventDefault(), l = l < 0 && f.key === "ArrowUp" ? s.length - 1 : (l + (f.key === "ArrowUp" ? -1 : 1) + s.length) % s.length, Array.from(n.children).forEach(
          (g, h) => g.setAttribute("aria-selected", h === l)
        ), c.setAttribute("aria-activedescendant", n.children[l].id))));
      }, a(d), R(c, n, r);
    }
  ),
  Cascader: E(
    {
      province: A("省份", "浙江", Object.keys(Re)),
      city: H("城市", "杭州", "省份切换时清除不匹配的城市。"),
      thirdLevel: w("显示区县", !0, "开启省市区三级联动，先选择城市再选区县。"),
      district: H("区县", "西湖区", "城市切换时清除不匹配的区县。"),
      search: w("允许搜索", !1)
    },
    { 省市联动: {}, 搜索选择: { province: "江苏", city: "苏州", search: !0, thirdLevel: !1 } },
    ({ p: e, set: t, update: a }) => {
      const o = Re[e.province];
      o.includes(e.city) || a("city", "");
      const n = e.thirdLevel && e.city ? Js[e.city] : [];
      n.includes(e.district) || a("district", "");
      const r = (i, l, s) => $e(
        s,
        { title: i, options: Object.fromEntries(l.map((c) => [c, c])) },
        () => e[s] || "请选择" + i,
        (c) => t(s, c),
        { search: e.search, disabled: !l.length }
      ).btn;
      return R(
        r("省份", Object.keys(Re), "province"),
        r("城市", o, "city"),
        e.thirdLevel && r("区县", n, "district"),
        j(
          [
            e.province,
            e.city || "请选择城市",
            ...e.thirdLevel && e.city ? [e.district || "请选择区县"] : []
          ].join(" / ")
        )
      );
    }
  ),
  TreeSelect: E(
    {
      strategy: A("选择策略", "cascade", { cascade: "父子联动", independent: "独立选择" }),
      value: G("杭州"),
      search: w("允许搜索"),
      bulk: w("批量操作", !0, "选中当前匹配的城市，保留其他选择。清空会移除全部选择。")
    },
    { 父子联动: {}, 独立选择: { strategy: "independent", value: "浙江,杭州" } },
    ({ p: e, extra: t, update: a }) => {
      const o = R(), n = j(""), r = Object.values(Re).flat();
      e.strategy === "independent" && r.push(...Object.keys(Re));
      const i = new Set(le(e.value).filter((f) => r.includes(f))), l = () => a("value", [...i].join(","));
      l();
      let s = [];
      const c = k("选择匹配城市", () => {
        for (const f of s) i.add(f);
        l(), p();
      }), d = k("清空", () => {
        i.clear(), l(), p();
      });
      t.fold ??= {};
      const u = pe("搜索城市", "", () => p(), { placeholder: "搜索省份或城市" });
      function p() {
        o.replaceChildren(), s = [];
        const f = u.value.trim(), g = e.strategy === "cascade";
        for (const [h, x] of Object.entries(Re)) {
          const v = x.filter((T) => T.includes(f) || h.includes(f));
          if (!v.length) continue;
          s.push(...v);
          const m = x.filter((T) => i.has(T)).length, y = g ? m === x.length : i.has(h), M = !!f || !(t.fold[h] ?? h !== "浙江"), C = (T, q) => (B) => {
            for (const I of q)
              B.target.checked ? i.add(I) : i.delete(I);
            a("value", [...i].join(",")), p(), o.querySelector('[data-city="' + T + '"]')?.focus({ preventScroll: !0 });
          };
          o.append(
            _(
              ue(
                M ? "chevron-down" : "chevron-right",
                h,
                () => {
                  t.fold[h] = M, p(), o.querySelector('[aria-label="' + h + '"]').focus({ preventScroll: !0 });
                },
                { "aria-expanded": M }
              ),
              Fe("checkbox", "", h, y, C(h, g ? x : [h]), {
                indeterminate: g && !!m && !y,
                "data-city": h
              })
            )
          ), M && o.append(
            D(
              "fl-indent",
              v.map(
                (T) => Fe("checkbox", "", T, i.has(T), C(T, [T]), { "data-city": T })
              )
            )
          );
        }
        c.disabled = !s.length || s.every((h) => i.has(h)), d.disabled = !i.size, o.children.length || o.append(j("无匹配项")), n.textContent = "已选 " + ([...i].join("、") || "无");
      }
      return p(), R(e.search && u, e.bulk && _(c, d), o, n);
    }
  ),
  Radio: E(
    {
      items: Rt,
      value: G("设计"),
      axis: Be,
      blocked: H("禁用选项", "测试", "以逗号分隔，当前选项失效时顺移至首个可用项。"),
      disabled: ie
    },
    { 横向单选: {}, 纵向单选: { axis: "column", value: "开发" } },
    ({ p: e, host: t, update: a }) => {
      const o = Se(e.items), n = Se(e.blocked), r = o.filter((i) => !n.includes(i));
      return r.includes(e.value) || a("value", r[0] || ""), b(
        "div",
        {
          role: "radiogroup",
          "aria-label": "选择分组",
          class: "fl-row",
          style: { flexDirection: e.axis }
        },
        o.map(
          (i) => Fe("radio", t.closest("section").id, i, i === e.value, () => a("value", i), {
            disabled: e.disabled || n.includes(i),
            value: i
          })
        )
      );
    }
  ),
  Checkbox: E(
    {
      items: Rt,
      value: G("开发"),
      all: w("显示全选"),
      limit: A(
        "最多选择",
        "0",
        { 0: "不限", 1: "一项", 2: "两项", 3: "三项" },
        "达到上限后，只能取消已有选择。全选超过上限时禁用。"
      ),
      disabled: ie
    },
    { 独立多选: { all: !1, limit: "2" }, 全选与半选: {} },
    ({ p: e, update: t }) => {
      const a = Se(e.items), o = +e.limit || a.length, n = j(""), r = Se(e.value).filter((c) => a.includes(c)).slice(0, o), i = a.map(
        (c) => Fe("checkbox", "", c, r.includes(c), s, { disabled: e.disabled })
      ), l = Fe(
        "checkbox",
        "",
        "全选",
        !1,
        (c) => {
          for (const d of i) d.firstChild.checked = c.target.checked;
          s();
        },
        { disabled: e.disabled }
      );
      function s() {
        const c = a.filter((d, u) => i[u].firstChild.checked);
        l.firstChild.disabled = e.disabled || !a.length || o < a.length, n.textContent = +e.limit ? "已选 " + c.length + " / " + o + " 项" : "";
        for (const d of i)
          d.firstChild.disabled = e.disabled || !d.firstChild.checked && c.length >= o;
        l.firstChild.checked = !!a.length && c.length === a.length, l.firstChild.indeterminate = c.length > 0 && c.length < a.length, t("value", c.join(","));
      }
      return s(), R(e.all && l, _(i), n);
    }
  ),
  Switch: E(
    {
      label: H("标签", "自动保存"),
      checked: w("开启"),
      confirm: w("切换确认", !1, "先确认再变更，取消时保留原状态。"),
      fail: w("模拟失败", !1),
      disabled: ie
    },
    { 基础开关: {}, 失败回退: { fail: !0, checked: !1 } },
    ({ p: e, update: t, cleanup: a, fx: o }) => {
      let n;
      const r = j(""), i = b("span", { class: "fl-thumb" });
      function l() {
        const p = {
          transform: getComputedStyle(i).transform,
          backgroundColor: getComputedStyle(i.parentElement).backgroundColor
        };
        t("checked", !e.checked), c.setAttribute("aria-checked", e.checked), ta(c, o, !1, p);
      }
      const s = _(), c = k(
        [D("fl-track", i), e.label],
        () => {
          if (!c.hasAttribute("aria-busy")) {
            if (!e.confirm) return u();
            r.textContent = "确认" + (e.checked ? "关闭" : "开启") + e.label + "？", s.replaceChildren(
              k("确认", () => {
                d(), u();
              }),
              k("取消", d)
            ), s.firstChild.focus({ preventScroll: !0 });
          }
        },
        { class: "fl-switch", role: "switch", "aria-checked": e.checked, disabled: e.disabled }
      );
      function d() {
        s.replaceChildren(), r.textContent = "", c.focus({ preventScroll: !0 });
      }
      function u() {
        l(), e.fail && (c.setAttribute("aria-busy", !0), r.textContent = "正在保存…", n = setTimeout(() => {
          l(), r.textContent = "保存失败，已恢复原状态", F(r, o, "error"), c.removeAttribute("aria-busy");
        }, 650));
      }
      return a(() => {
        clearTimeout(n), c.hasAttribute("aria-busy") && t("checked", !e.checked);
      }), R(c, r, s);
    }
  ),
  Slider: E(
    {
      value: G("65"),
      max: A("最大值", "100", ["10", "100", "200"]),
      step: A("步长", "5", ["1", "5", "10"]),
      unit: H("单位", "%"),
      range: w("区间选择", !1, "启用上下限两条滑轨，低值不能越过高值。"),
      upper: H("区间上限", "80", "开启区间时设定第二个滑块，按步长吸附。"),
      disabled: ie
    },
    { 连续调整: { step: "1" }, 分段调整: { step: "10", unit: " px", value: "40", range: !0 } },
    ({ p: e, update: t }) => {
      const a = j(""), o = (l, s) => {
        const c = pe(l, "", () => i(c), {
          type: "range",
          min: 0,
          max: e.max,
          step: e.step,
          disabled: e.disabled,
          class: "fl-slider"
        });
        return c.value = ce(s, 0, +e.max), c;
      }, n = o(e.range ? "调整下限" : "调整数值", e.value), r = o("调整上限", e.upper);
      function i(l) {
        e.range && (+r.value < +n.value && (l === n ? n.value = r.value : r.value = n.value), r.setAttribute("aria-valuetext", r.value + e.unit), t("upper", r.value)), t("value", n.value), n.setAttribute("aria-valuetext", n.value + e.unit), a.textContent = n.value + e.unit + (e.range ? " – " + r.value + e.unit : " · 0 – " + e.max + e.unit);
      }
      return i(), e.range ? R(je("下限", n), je("上限", r), a) : R(n, a);
    }
  ),
  Rating: E(
    {
      value: G("3"),
      max: A("满分", "5", ["3", "5", "7"]),
      allowClear: w("允许清零", !0, "撤销评分后清空选中，按方向键可重新评分。"),
      disabled: ie
    },
    { 五星评分: {}, 只读评分: { disabled: !0, value: "4" } },
    ({ p: e, update: t, set: a }) => {
      const o = Math.floor(ce(e.value, e.allowClear ? 0 : 1, +e.max));
      String(o) !== e.value && t("value", String(o));
      const n = b("div", {
        class: "fl-row fl-rating",
        role: "radiogroup",
        "aria-label": "评分，满分 " + e.max
      });
      for (let r = 1; r <= +e.max; r++)
        n.append(
          k(V("star"), () => a("value", String(r)), {
            class: r <= o ? "lit" : "",
            role: "radio",
            "aria-label": r + " 分",
            "aria-checked": r === o,
            tabindex: r === (o || 1) ? 0 : -1,
            disabled: e.disabled
          })
        );
      return R(
        Te(n, "button"),
        _(
          j(o ? o + " / " + e.max : "未评分"),
          e.allowClear && k(
            "清除评分",
            () => {
              const r = n.closest(".stage");
              a("value", "0"), r.querySelector("[role=radio]")?.focus({ preventScroll: !0 });
            },
            { disabled: e.disabled || !o }
          )
        )
      );
    }
  ),
  TagInput: E(
    {
      value: G("折光,极光"),
      placeholder: H("占位文字", "输入后按回车"),
      batch: w("批量粘贴", !0, "粘贴多行、逗号或分号分隔的文本时直接拆分去重。"),
      disabled: ie
    },
    { 录入标签: {}, 空标签: { value: "" } },
    ({ p: e, update: t }) => {
      const a = _(), o = j(""), n = pe("新标签", "", () => {
      }, {
        disabled: e.disabled,
        placeholder: e.placeholder
      });
      function r() {
        const l = Se(e.value);
        a.replaceChildren(
          ...l.map(
            (s, c) => k(
              [s, V("x")],
              () => {
                l.splice(c, 1), t("value", l.join(",")), r(), (a.children[c] || n).focus(), F(
                  a.children[c] || a.lastElementChild,
                  n.closest(".stage")?.dataset.effect,
                  "mark"
                );
              },
              { "aria-label": "删除 " + s, disabled: e.disabled }
            )
          )
        );
      }
      n.onkeydown = (l) => {
        l.key !== "Enter" || l.isComposing || l.keyCode === 229 || (l.preventDefault(), i(n.value));
      }, n.onpaste = (l) => {
        const s = l.clipboardData?.getData("text/plain");
        !e.batch || !s || !/[\r\n,，;；]/.test(s) || (l.preventDefault(), i(
          n.value.slice(0, n.selectionStart) + s.replace(/[\r\n;；]/g, ",") + n.value.slice(n.selectionEnd)
        ));
      };
      function i(l) {
        const s = Se(e.value + "," + l);
        if (s.length === Se(e.value).length) {
          o.textContent = "请输入不重复的标签";
          return;
        }
        t("value", s.join(",")), r(), F(a.lastElementChild, n.closest(".stage")?.dataset.effect, "mark"), n.value = "", o.textContent = "";
      }
      return r(), R(a, n, o);
    }
  )
}, rt = (e) => String(e).padStart(2, "0"), Ve = (e) => e.toISOString().slice(0, 10), Vt = (e) => /^\d{4}-\d\d-\d\d$/.test(e) && e >= "1000-01-01" && Number.isFinite(Date.parse(e)) && Ve(new Date(e)) === e, qt = (e) => rt(Math.floor(e / 60) % 24) + ":" + rt(e % 60), Nt = (e) => +e.slice(0, 2) * 60 + Number(e.slice(3)), Qs = {
  DatePicker: E(
    {
      value: G("2026-12-13"),
      range: w("选择区间", !1, "起止日期用逗号分隔。"),
      weekdays: w("禁选周末", !1),
      shortcuts: w(
        "快捷日期",
        !0,
        "按本地日期选择今天或近七天，禁选周末时向前取最近可选工作日。"
      ),
      disabled: ie
    },
    { 选择日期: {}, 跨月区间: { range: !0, value: "2026-12-29,2027-01-05", weekdays: !0 } },
    ({ p: e, update: t, fx: a }) => {
      const o = D("fl-calendar"), n = b("strong", { "aria-live": "polite" }), r = j(""), i = (h) => Vt(h) && (!e.weekdays || ![0, 6].includes(new Date(h).getUTCDay()));
      let l = le(e.value).filter(i).sort().slice(0, e.range ? 2 : 1), s = (l[0] || Ve(/* @__PURE__ */ new Date())).slice(0, 7);
      o.onkeydown = (h) => {
        const x = h.target.dataset.day, v = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[h.key];
        if (!x || !v) return;
        h.preventDefault();
        const m = new Date(x);
        if (m.setUTCDate(m.getUTCDate() + v), e.weekdays)
          for (; [0, 6].includes(m.getUTCDay()); ) m.setUTCDate(m.getUTCDate() + Math.sign(v));
        const y = Ve(m);
        i(y) && (s = y.slice(0, 7), p(y));
      };
      const c = ue("chevron-left", "上个月", () => u(-1)), d = ue("chevron-right", "下个月", () => u(1));
      function u(h) {
        const x = /* @__PURE__ */ new Date(s + "-01");
        x.setUTCMonth(x.getUTCMonth() + h), s = Ve(x).slice(0, 7), p(), F(n, a, "month"), F(o, a, "month", 0, h * 20, 0);
      }
      function p(h) {
        n.textContent = s.replace("-", " 年 ") + " 月", c.disabled = e.disabled || s === "1000-01", d.disabled = e.disabled || s === "9999-12", o.replaceChildren(...Array.from("一二三四五六日", j));
        const x = /* @__PURE__ */ new Date(s + "-01");
        for (let y = 0; y < (x.getUTCDay() + 6) % 7; y++) o.append(b("span"));
        for (let y = 1; y <= 31; y++) {
          const M = s + "-" + rt(y);
          if (!Vt(M)) break;
          const C = k(
            y,
            () => {
              l = e.range && l.length === 1 ? [l[0], M].sort() : [M], t("value", l.join(",")), p(M);
            },
            {
              class: M > l[0] && M < l[1] ? "between" : "",
              "data-day": M,
              "aria-label": y + " 日，" + s,
              "aria-pressed": l.includes(M),
              disabled: e.disabled || !i(M)
            }
          );
          o.append(C), M === h && (C.focus({ preventScroll: !0 }), F(C, a, "mark"));
        }
        const v = Array.from(o.querySelectorAll("button:not(:disabled)")), m = v.find((y) => y.dataset.day === h) || v.find((y) => l.includes(y.dataset.day)) || v[0];
        for (const y of v) y.tabIndex = y === m ? 0 : -1;
        r.textContent = e.value && l.join(",") !== le(e.value).join(",") ? "请输入有效可选日期 YYYY-MM-DD" : l.join(" 至 ") + (l.length === 1 && e.range ? " · 请选择结束日期" : "") || "请选择日期";
      }
      p();
      const f = k(
        e.range ? "近七天" : e.weekdays ? "最近工作日" : "今天",
        () => {
          const h = /* @__PURE__ */ new Date(), x = new Date(Date.UTC(h.getFullYear(), h.getMonth(), h.getDate())), v = [];
          for (let m = 0; m < 7; m++)
            i(Ve(x)) && v.push(Ve(x)), x.setUTCDate(x.getUTCDate() - 1);
          l = e.range ? [v.at(-1), v[0]] : [v[0]], t("value", l.join(",")), s = v[0].slice(0, 7), p(v[0]);
        },
        { disabled: e.disabled }
      ), g = k(
        "清空日期",
        () => {
          l = [], t("value", ""), p();
        },
        { disabled: e.disabled }
      );
      return R(
        D("fl-between", c, n, d),
        o,
        r,
        e.shortcuts && _(f, g)
      );
    }
  ),
  TimePicker: E(
    {
      start: H("开始时刻", "09:00", "24 小时制 HH:mm。"),
      end: H("结束时刻", "18:00", "早于起点时自动延伸到次日。"),
      step: A("间隔分钟", "30", ["5", "15", "30", "60"]),
      value: G("10:00"),
      hour12: w("十二小时制", !1, "显示上午和下午，保存值仍为 24 小时制，跨午夜显示次日。"),
      disabled: ie
    },
    {
      工作时间: { hour12: !0 },
      跨午夜: { start: "22:00", end: "02:00", value: "00:30", step: "15" }
    },
    ({ p: e, update: t, fx: a }) => {
      if (![e.start, e.end].every((s) => /^([01]\d|2[0-3]):[0-5]\d$/.test(s)))
        return j("请输入 00:00 至 23:59 的时刻");
      const o = Nt(e.start), n = Nt(e.end) + (e.end < e.start ? 1440 : 0), r = (s) => {
        const c = Math.floor(s / 60) % 24;
        return e.hour12 ? (c < 12 ? "上午 " : "下午 ") + (c % 12 || 12) + ":" + rt(s % 60) : qt(s);
      }, i = {};
      for (let s = o; s <= n; s += +e.step)
        i[qt(s)] = (s >= 1440 ? "次日 " : "") + r(s);
      const l = $e(
        "time",
        { title: "选择时刻", options: i },
        () => Object.hasOwn(i, e.value) ? e.value : "请选择有效时刻",
        (s) => {
          t("value", s), l.sync();
        },
        { disabled: e.disabled, effect: a }
      );
      return R(
        l.btn,
        j(
          r(o) + " – " + (n >= 1440 ? "次日 " : "") + r(n) + " · 每 " + e.step + " 分钟"
        )
      );
    }
  ),
  ColorPicker: E(
    {
      value: G("#08675E"),
      opacity: A(
        "不透明度",
        "100",
        { 100: "100%", 75: "75%", 50: "50%", 25: "25%", 0: "透明" },
        "设置独立的透明度，预览展示对应的八位 HEX 值。"
      ),
      palette: A("色板", "aurora", { aurora: "极光", ink: "墨色" }),
      disabled: ie
    },
    { 主题色: {}, 中性色: { palette: "ink", opacity: "50", value: "#445465" } },
    ({ p: e, extra: t, update: a }) => {
      const o = (d) => /^#[0-9a-f]{6}$/i.test(d), n = D("fl-color"), r = j(""), i = _(), l = pe("十六进制颜色", e.value, (d) => c(d.target.value), {
        disabled: e.disabled
      });
      l.onblur = () => {
        l.value = e.value, c(e.value);
      };
      const s = e.palette === "aurora" ? ["#08675E", "#0DAF9A", "#51C8C5", "#6278D6", "#A75AAC", "#D85067"] : ["#15202A", "#263444", "#445465", "#667789", "#8A9AAA", "#B3C1CA"];
      s.forEach(
        (d) => i.append(
          k(
            "",
            () => {
              l.value = d, c(d);
            },
            {
              class: "fl-swatch",
              "aria-label": d,
              style: { background: d },
              disabled: e.disabled
            }
          )
        )
      );
      function c(d) {
        const u = o(d);
        u && (t.last = d, a("value", d));
        const p = t.last || s[0], f = p + Math.round(+e.opacity * 255 / 100).toString(16).padStart(2, "0").toUpperCase();
        n.style.background = f, Array.from(i.children).forEach(
          (g, h) => g.setAttribute("aria-pressed", p.toUpperCase() === s[h])
        ), l.setAttribute("aria-invalid", !u), r.textContent = u ? "HEX · " + f : "请填写 # 和六位色值，已保留 " + p;
      }
      return c(e.value), o(e.value) || a("value", t.last || s[0]), R(n, i, l, r);
    }
  ),
  Upload: E(
    {
      label: H("操作文字", "选择文件"),
      accept: A(
        "文件类型",
        "all",
        { all: "不限", image: "图片", pdf: "PDF 文档" },
        "根据文件后缀检查选择和拖放，图片接受 PNG、JPG、JPEG 和 WebP。"
      ),
      maxMB: A(
        "文件上限",
        "5",
        ["1", "5", "20"],
        "按 MiB 限制单文件大小，超过限制不开始模拟上传。"
      ),
      fail: w("首次模拟失败", !1),
      disabled: ie
    },
    { 拖放或选择: {}, 失败重试: { fail: !0 } },
    ({ p: e, cleanup: t, fx: a }) => {
      const o = { all: "", image: ".png,.jpg,.jpeg,.webp", pdf: ".pdf" }[e.accept], n = b("input", { type: "file", accept: o, hidden: !0, disabled: e.disabled }), r = k([V("upload"), e.label], () => n.click(), { disabled: e.disabled }), i = b("div", { role: "status" }, "也可拖放单个文件"), l = D("fl-bar", b("span")), s = _(), c = D(
        "fl-drop",
        n,
        r,
        i,
        l,
        s,
        j((o || "任意类型") + " · ≤ " + e.maxMB + " MiB · 仅本机演示，不发送文件")
      );
      let d;
      l.hidden = !0;
      function u(p, f = !1) {
        if (!p || e.disabled) return;
        clearInterval(d);
        const g = o && !o.split(",").some((v) => p.name.toLowerCase().endsWith(v));
        if (g || p.size > +e.maxMB * 1024 * 1024) {
          s.replaceChildren(), l.hidden = !0, i.textContent = g ? "文件类型不支持，请选择 " + o : "文件超过 " + e.maxMB + " MiB 上限", F(i, a, "error");
          return;
        }
        let h = 0;
        const x = (v) => {
          i.textContent = p.name + " · " + v;
          const m = parseFloat(l.firstChild.style.width) || 0;
          l.firstChild.style.width = h + "%", !l.hidden && h > 0 && aa(l.firstChild, a, m, 140), v.endsWith("%") || F(i, a, "status");
        };
        l.hidden = !1, x("0%"), s.replaceChildren(
          k("取消", () => {
            clearInterval(d), l.hidden = !0, x("已取消"), s.replaceChildren();
          })
        ), d = setInterval(() => {
          h += 10, x(h + "%"), e.fail && !f && h === 60 ? (clearInterval(d), x("模拟失败"), s.replaceChildren(k("重试", () => u(p, !0)))) : h === 100 && (clearInterval(d), x("模拟完成"), s.replaceChildren());
        }, 140);
      }
      return n.onchange = () => {
        u(n.files[0]), n.value = "";
      }, c.ondragover = (p) => {
        p.preventDefault(), c.classList.add("over");
      }, c.ondragleave = () => c.classList.remove("over"), c.ondrop = (p) => {
        p.preventDefault(), c.ondragleave(), u(p.dataTransfer.files[0]);
      }, t(() => clearInterval(d)), c;
    }
  )
}, jt = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2096%2096'%20fill='none'%20role='img'%20aria-label='Foldlight%20UI'%3e%3crect%20width='96'%20height='96'%20rx='23'%20fill='%23101E2A'/%3e%3cpath%20d='M20%2018H80L64%2035H36L20%2051Z'%20fill='%2379E9CE'/%3e%3cpath%20d='M20%2051L36%2035V66L20%2082Z'%20fill='%2338BAA5'/%3e%3cpath%20d='M36%2044H68L52%2061H36Z'%20fill='%23E3FF9B'/%3e%3cpath%20d='M20%2018L36%2035L20%2051Z'%20fill='%23E4FFF7'/%3e%3c/svg%3e", ei = A("图片状态", "ready", { ready: "本地图像", error: "模拟失败", loading: "加载中" }), at = we("设计规范,基础组件,发布记录"), ti = H("按钮文字", "查看详情"), ai = H("标题", "折光设计系统"), Ft = H("描述", "统一界面的颜色、排版和交互。"), ni = A("像素尺寸", "48", ["32", "48", "72"]);
function li(e) {
  const t = /* @__PURE__ */ new Map();
  return le(e).map((a) => {
    const o = t.get(a) || 0;
    return t.set(a, o + 1), { label: a, id: a + "-" + o };
  });
}
const Pt = H("筛选关键词", "", "忽略大小写。清空关键词恢复全部条目。");
function sa(e, t, a) {
  const o = pe(
    "筛选条目",
    e.query,
    () => {
      t("query", o.value), a();
    },
    { type: "search", placeholder: "输入关键词筛选" }
  );
  return o;
}
function ia(e, t) {
  return e.toLowerCase().includes(t.trim().toLowerCase());
}
function Zt({ p: e, update: t, fx: a, extra: o }, n) {
  const r = n ? b("ul", { class: "fl-col" }) : _();
  o.source !== e.items && (o.source = e.items, o.entries = li(e.items), o.selected = /* @__PURE__ */ new Set());
  let i = o.entries;
  const l = o.selected ??= /* @__PURE__ */ new Set(), s = n && e.batch, c = _(), d = () => i.filter((h) => ia(h.label, e.query)), u = () => {
    o.source = i.map((h) => h.label).join(","), o.entries = i, t("items", o.source), n && !i.some((h) => h.label === e.active) && t("active", i[0]?.label || ""), !n && !i.some((h) => h.label === e.selected) && t("selected", "");
  }, p = (h, x) => x ? l.add(h) : l.delete(h);
  function f() {
    if (!s) return;
    const h = d(), x = h.length && h.every((C) => l.has(C.id)), v = k(
      x ? "取消全选" : "全选结果",
      () => {
        for (const C of h) p(C.id, !x);
        g(), c.firstChild.focus();
      },
      { disabled: !h.length }
    ), m = new Set(h.filter((C) => l.has(C.id))), y = m.size, M = k(
      "移除所选",
      () => {
        i = i.filter((C) => !m.has(C));
        for (const C of m) l.delete(C.id);
        u(), g(0);
      },
      { disabled: !y }
    );
    c.replaceChildren(
      v,
      ...e.closable ? [M] : [],
      j("当前已选 " + y + " 项")
    );
  }
  function g(h) {
    const x = n ? d() : i, v = x.map((m, y) => {
      const { label: M, id: C } = m, T = () => {
        i = i.filter((I) => I !== m), l.delete(C), u(), g(Math.min(y, x.length - 2));
      }, q = e.closable && ue("x", "移除 " + M, T);
      if (n)
        return b(
          "li",
          { "data-id": C, class: "fl-between" },
          s && b(
            "label",
            { class: "fl-choice" },
            b("input", {
              type: "checkbox",
              "aria-label": "选择 " + M,
              checked: l.has(C),
              onchange: (I) => {
                p(C, I.target.checked), f();
              }
            }),
            b("span", { class: "fl-mark" }, V("check"))
          ),
          k(
            [V("ui-list"), M],
            () => {
              t("active", M), g(y);
            },
            { "aria-pressed": M === e.active }
          ),
          q
        );
      const B = e.selected === M;
      return b(
        "span",
        { "data-id": C, class: "fl-tag " + e.tone },
        e.checkable ? k(
          M,
          () => {
            t("selected", B ? "" : M), g(y);
          },
          { "aria-pressed": B }
        ) : M,
        q
      );
    });
    if (r.replaceChildren(...v), x.length || r.append(
      b(n ? "li" : "span", { tabindex: -1 }, i.length ? "无匹配条目" : "暂无内容")
    ), f(), h != null) {
      const m = r.children[Math.max(0, h)];
      (m.querySelector("button") || m).focus({ preventScroll: !0 }), F(m, a, "selection");
    }
  }
  return g(), n ? R(
    sa(e, t, () => g()),
    c,
    r
  ) : r;
}
function oi({ p: e, update: t }) {
  const a = b("div", { role: "tree", "aria-label": e.label, class: "fl-col" }), o = [...new Set(le(e.items))], n = new Set(le(e.checked).filter((s) => o.includes(s))), r = j("");
  function i(s) {
    const c = o.filter((m) => ia(m, e.query)), d = !!e.query.trim() || e.open, u = n.size, p = u === o.length && u > 0 ? "true" : u ? "mixed" : "false", f = (m) => b(
      "span",
      { "aria-hidden": !0, class: "fl-tree-check" },
      V(m === "mixed" ? "minus" : m === "true" ? "circle-check" : "square")
    );
    function g(m, y) {
      y === 0 ? p === "true" ? n.clear() : o.forEach((M) => n.add(M)) : n.has(m) ? n.delete(m) : n.add(m), t("checked", o.filter((M) => n.has(M)).join(",")), i(y);
    }
    function h(m, y) {
      const M = y === 0, C = M ? p : String(n.has(m));
      return k(
        [
          M && V(d ? "chevron-down" : "chevron-right"),
          e.checkable && f(C),
          m
        ],
        (T) => {
          e.checkable && (!M || T.target.closest(".fl-tree-check")) ? (M || t("active", m), g(m, y)) : M ? (e.query.trim() && (l.value = "", t("query", "")), t("open", !d), i(0)) : (t("active", m), i(y));
        },
        {
          role: "treeitem",
          "aria-expanded": M ? d : null,
          "aria-level": M ? 1 : 2,
          "aria-checked": e.checkable ? C : null,
          "aria-selected": M ? null : e.active === m,
          "data-id": M ? null : m,
          onkeydown: (T) => {
            T.key === " " && e.checkable && (T.preventDefault(), g(m, y));
          }
        }
      );
    }
    const x = h(e.label, 0);
    a.replaceChildren(x), d && a.append(
      b(
        "div",
        { class: "fl-branch", role: "group" },
        c.map((m, y) => h(m, y + 1))
      )
    );
    const v = [...a.querySelectorAll("button")];
    a.onkeydown = (m) => {
      const y = v.indexOf(m.target);
      if (m.key === "ArrowLeft" || m.key === "ArrowRight") {
        m.preventDefault(), m.key === "ArrowLeft" ? y > 0 ? x.focus() : d && x.click() : y === 0 && (d ? v[1]?.focus() : x.click());
        return;
      }
      const M = {
        ArrowDown: Math.min(y + 1, v.length - 1),
        ArrowUp: Math.max(0, y - 1),
        Home: 0,
        End: v.length - 1
      }[m.key];
      M != null && (m.preventDefault(), v[M].focus());
    }, r.textContent = (c.length ? "" : "无匹配节点。") + (e.checkable ? "已选 " + u + " / " + o.length + " · 点击根节点勾选图标或按空格键切换全部子项" : ""), s != null && v[s]?.focus({ preventScroll: !0 });
  }
  const l = sa(e, t, () => i());
  return i(), R(l, a, r);
}
const ri = {
  Avatar: E(
    {
      name: H("姓名", "叶辰"),
      size: ni,
      image: w("显示图片"),
      square: w("方形", !1),
      presence: A("在线状态", "online", {
        online: "在线",
        busy: "忙碌",
        away: "离开",
        none: "不显示"
      }),
      fail: w("模拟加载失败", !1)
    },
    { 图像头像: {}, 姓名缩写: { fail: !0, square: !0 }, 默认占位: { name: "", image: !1 } },
    ({ p: e }) => {
      const t = e.name.trim(), a = b("span", {
        class: "fl-avatar",
        role: "img",
        "aria-label": t || "默认头像",
        style: {
          width: e.size + "px",
          height: e.size + "px",
          fontSize: +e.size * 0.35 + "px",
          borderRadius: e.square ? "25%" : "50%"
        }
      }), o = () => a.replaceChildren(
        t ? Array.from(t).slice(0, 2).join("").toUpperCase() : V("ui-avatar")
      );
      return e.image && !e.fail ? a.append(b("img", { src: e.src || jt, alt: "", onerror: o })) : o(), e.presence === "none" ? a : _(
        a,
        b(
          "span",
          {
            class: "fl-tag " + { online: "success", busy: "danger", away: "warning" }[e.presence],
            role: "status"
          },
          { online: "在线", busy: "忙碌", away: "离开" }[e.presence]
        )
      );
    }
  ),
  Badge: E(
    {
      count: H("数量", "8"),
      max: A("显示上限", "99", ["9", "99", "999"]),
      label: H("状态文字", "未读消息"),
      showZero: w("保留零值", !1, "标为已读后可选择保留数字 0。"),
      dot: w("仅显示圆点", !1)
    },
    { 计数提示: {}, 数量溢出: { count: "108" }, 状态圆点: { dot: !0, label: "同步中" } },
    ({ p: e, set: t }) => {
      const a = Math.trunc(ce(e.count, 0, 1e9));
      return _(
        V("bell"),
        e.label,
        b(
          "span",
          {
            class: "fl-badge",
            hidden: !e.dot && !e.showZero && !a,
            role: "status",
            "aria-label": e.dot ? e.label : String(a)
          },
          e.dot ? "" : a > +e.max ? e.max + "+" : a
        ),
        !e.dot && k(a ? "标为已读" : "模拟新消息", () => t("count", a ? "0" : "1"))
      );
    }
  ),
  Tag: E(
    {
      items: we("设计,开发,测试"),
      tone: nt,
      closable: w("允许移除", !1),
      checkable: w("可选标签"),
      selected: H("选中的标签", "设计", "再次点击取消选中。")
    },
    { 分类标签: {}, 可关闭标签: { closable: !0, tone: "info", checkable: !1 } },
    (e) => Zt(e, !1)
  ),
  Card: E(
    {
      title: ai,
      description: Ft,
      action: ti,
      collapsed: w("收起内容", !1, "保留标题并折叠操作区。"),
      footer: w("显示操作区")
    },
    { 操作卡片: {}, 内容卡片: { footer: !1 } },
    ({ p: e, tell: t, set: a }) => D(
      "fl-paper",
      R(
        D(
          "fl-between",
          b("strong", {}, e.title),
          ue(
            e.collapsed ? "chevron-down" : "chevron-up",
            e.collapsed ? "展开卡片" : "收起卡片",
            () => a("collapsed", !e.collapsed),
            { "aria-expanded": !e.collapsed }
          )
        ),
        !e.collapsed && j(e.description),
        !e.collapsed && e.footer && k([e.action, V("arrow-right")], () => t("已选择「" + e.title + "」"))
      )
    )
  ),
  Image: E(
    {
      alt: H("替代文本", "折光标志"),
      mode: ei,
      ratio: A("宽高比", "2 / 1", ["1 / 1", "2 / 1", "16 / 9"]),
      zoom: A("预览倍数", "1", ["1", "1.5", "2", "3"], "放大图像，可拖动滚动条查看细节。"),
      fit: A("适应模式", "contain", ["contain", "cover"])
    },
    { 正常图片: {}, 加载占位: { mode: "loading" }, 加载失败: { mode: "error" } },
    ({ p: e, set: t }) => {
      const a = b("div", {
        class: "fl-image",
        style: { aspectRatio: e.ratio },
        "aria-busy": e.mode === "loading"
      }), o = () => a.replaceChildren(
        j(e.alt + " · 加载失败"),
        k("重试", () => t("mode", "ready"))
      );
      if (e.mode === "loading") a.append(k("模拟加载完成", () => t("mode", "ready")));
      else if (e.mode === "error") o();
      else {
        const n = +e.zoom * 100 + "%";
        return a.style.overflow = "auto", a.style.justifyContent = "start", a.style.alignItems = "start", a.append(
          b("img", {
            alt: e.alt,
            src: e.src || jt,
            style: { objectFit: e.fit, width: n, maxWidth: "none", height: n, flex: "none" },
            onerror: o
          })
        ), R(
          a,
          _(
            ...["1", "1.5", "2", "3"].map(
              (r) => k(r + "×", () => t("zoom", r), { "aria-pressed": r === e.zoom })
            )
          )
        );
      }
      return a;
    }
  ),
  List: E(
    {
      items: at,
      active: G("设计规范"),
      closable: w("允许移除"),
      query: Pt,
      batch: w("批量选择", !0, "全选与批量移除仅作用于筛选结果，隐藏项保留原选择。")
    },
    { 可操作列表: {}, 空列表: { items: "" } },
    (e) => Zt(e, !0)
  ),
  Tree: E(
    {
      label: H("根节点", "折光"),
      items: at,
      open: w("展开"),
      active: G("基础组件"),
      query: Pt,
      checkable: w("父子联动", !0, "空格键切换选中状态，根节点始终作用于全部子项。"),
      checked: H(
        "勾选子项",
        "基础组件",
        "按名称勾选，多个名称用逗号分隔。相同节点名称合并为一项。"
      )
    },
    { 展开节点: {}, 折叠节点: { open: !1, checkable: !1 } },
    oi
  ),
  Accordion: E(
    {
      items: at,
      multiple: w("允许多项展开", !1),
      value: G("设计规范"),
      disabledItem: H("禁止切换项", "", "指定名称的标题按钮不可操作，键盘导航跳过此项。"),
      description: Ft
    },
    { 单项展开: {}, 多项展开: { multiple: !0, value: "基础组件,发布记录" } },
    ({ p: e, set: t, host: a, update: o }) => {
      const n = R(), r = le(e.value).filter((i) => le(e.items).includes(i)).slice(0, e.multiple ? void 0 : 1);
      return e.value !== r.join(",") && o("value", r.join(",")), le(e.items).forEach((i, l) => {
        const s = r.includes(i), c = a.closest("section").id + "-panel-" + l;
        n.append(
          k(
            [i, V(s ? "chevron-up" : "chevron-down")],
            () => t(
              "value",
              (s ? r.filter((d) => d !== i) : e.multiple ? [...r, i] : [i]).join(",")
            ),
            { disabled: e.disabledItem === i, "aria-expanded": s, "aria-controls": c }
          ),
          b("div", { hidden: !s, id: c, class: "fl-fold" }, b("span", {}, e.description))
        );
      }), Te(n, "button", !1);
    }
  ),
  Descriptions: E(
    {
      name: H("名称", "项目名称"),
      text: H("值", "Foldlight UI"),
      version: H("版本", "本地预览"),
      stacked: w("纵向排列", !1, "长字段名可独占一行。"),
      copy: w("可复制")
    },
    {
      键值说明: {},
      长值说明: { text: "Foldlight-UI-Component-Foundation-Aurora-Design-System", copy: !1 }
    },
    ({ p: e, tell: t }) => b(
      "dl",
      { class: "fl-dl", style: e.stacked ? { gridTemplateColumns: "1fr" } : null },
      [
        [e.name, e.text],
        ["版本", e.version]
      ].flatMap(([a, o]) => [
        b("dt", {}, a),
        b("dd", {}, o, e.copy && ue("copy", "复制" + a, () => yt(o, t)))
      ])
    )
  ),
  Statistic: E(
    {
      label: H("指标", "本周访问"),
      value: G("12840"),
      precision: A("小数位", "0", ["0", "1", "2"]),
      unit: H("单位", "次"),
      previous: H("上期数值", "12000", "以上期的绝对值为分母计算变化幅度，零值或缺失不计算。"),
      delta: H("每次增加", "16")
    },
    { 数值更新: {}, 零值: { value: "0", precision: "2", unit: "元" }, 缺失值: { value: "" } },
    ({ p: e, set: t }) => {
      const a = e.value.trim() && Number.isFinite(+e.value);
      return R(
        j(e.label),
        D(
          "fl-figure",
          a ? Number(e.value).toLocaleString("zh-CN", {
            minimumFractionDigits: +e.precision,
            maximumFractionDigits: +e.precision
          }) : "—",
          a && j(e.unit)
        ),
        a && e.previous.trim() && Number.isFinite(+e.previous) && +e.previous != 0 && j(
          "较上期 " + ((+e.value - e.previous) / Math.abs(+e.previous)).toLocaleString("zh-CN", {
            style: "percent",
            maximumFractionDigits: 2,
            signDisplay: "exceptZero"
          })
        ),
        k(
          a ? "更新数据" : "补录数据",
          () => t(
            "value",
            String(((a ? +e.value : 0) + ce(e.delta, -1e8, 1e8, 0)).toFixed(8) * 1)
          )
        )
      );
    }
  ),
  Empty: E(
    {
      kind: A("状态", "first", { first: "首次使用", search: "无结果", access: "无权限" }),
      text: H("补充说明", ""),
      keyword: H("搜索词", "极光", "无结果时显示当前查询，点击清空筛选恢复项目列表。")
    },
    { 首次使用: {}, 无搜索结果: { kind: "search" }, 访问受限: { kind: "access" } },
    ({ p: e, tell: t, set: a }) => {
      if (e.kind === "search" && !e.keyword.trim())
        return R(j("已清空筛选"), ...le(at.value).map((r) => b("strong", {}, r)));
      const [o, n] = {
        first: ["暂无项目", "新建项目"],
        search: ["找不到匹配的项目", "清空筛选"],
        access: ["暂无查看权限", "申请权限"]
      }[e.kind];
      return D(
        "fl-center",
        V("ui-empty"),
        b("strong", {}, e.kind === "search" ? o + "「" + e.keyword + "」" : o),
        e.text && j(e.text),
        k(n, () => e.kind === "search" ? a("keyword", "") : t("已模拟" + n))
      );
    }
  )
}, Bt = H("按钮文字", "查看说明"), ft = H("标题", "设置已保存"), mt = H("说明", "刷新后可查看最新内容。"), Wt = A("优先位置", "top", { top: "上方", bottom: "下方" }), Ut = { tone: "danger", title: "保存失败", text: "请检查网络连接后重试。" };
function Yt({ p: e, host: t, cleanup: a, fx: o }, n) {
  const r = k(
    [V("info"), e.label],
    () => n || l.hidden ? d() : u(!0)
  ), i = t.closest("section").id + "-floating", l = b(
    "div",
    {
      id: i,
      class: "fl-float " + (n ? "fl-tip" : ""),
      hidden: !0,
      role: n ? "tooltip" : "dialog",
      "aria-label": n ? null : e.label
    },
    e.text,
    !n && k("知道了", () => u(!0))
  );
  (t.closest(".fl-ui") ?? document.body).append(l);
  function s() {
    if (l.hidden) return;
    const h = r.getBoundingClientRect(), x = l.offsetWidth, v = l.offsetHeight, m = (e.side === "top" || h.bottom + v + 10 > innerHeight) && h.top > v + 10;
    l.style.left = Math.max(
      8,
      Math.min(
        innerWidth - x - 8,
        h.left + (h.width - x) * ({ start: 0, end: 1, center: 0.5 }[e.align] ?? 0.5)
      )
    ) + "px", l.style.top = Math.max(8, Math.min(innerHeight - v - 8, m ? h.top - v - 8 : h.bottom + 8)) + "px";
  }
  let c;
  function d() {
    if (clearTimeout(c), !l.hidden) {
      Ge(l);
      return;
    }
    l.hidden = !1, s(), Ye(l, o), n || (r.setAttribute("aria-expanded", !0), l.querySelector("button").focus({ preventScroll: !0 }));
  }
  function u(h = !1) {
    clearTimeout(c), !l.hidden && (lt(l, o, () => {
      l.hidden = !0;
    }), n || r.setAttribute("aria-expanded", !1), h && r.focus({ preventScroll: !0 }));
  }
  function p(h) {
    !l.contains(h.target) && !r.contains(h.target) && u();
  }
  function f(h) {
    h.key === "Escape" && u(!n);
  }
  n ? (r.onfocus = d, r.onmouseenter = () => {
    clearTimeout(c), c = setTimeout(d, +e.delay);
  }, r.onblur = r.onmouseleave = () => u(), r.setAttribute("aria-describedby", i)) : (r.setAttribute("aria-controls", i), r.setAttribute("aria-expanded", !1), r.setAttribute("aria-haspopup", "dialog"));
  const g = [
    ["scroll", s],
    ["resize", s],
    ["pointerdown", p],
    ["focusin", p],
    ["keydown", f]
  ];
  for (const [h, x] of g) window.addEventListener(h, x, !0);
  return a(() => {
    clearTimeout(c), Ge(l), l.remove();
    for (const [h, x] of g) window.removeEventListener(h, x, !0);
  }), r;
}
const si = {
  Drawer: E(
    {
      title: H("标题", "筛选条件"),
      preserve: w("保留草稿", !0, "关闭后再次打开时保留关键词，关闭此项则清空。"),
      side: A("弹出方向", "right", { right: "右侧", left: "左侧", bottom: "底部" }),
      width: A("宽度", "360", ["280", "360", "480"], "底部抽屉占满宽度。"),
      modal: w("锁定背景")
    },
    { 侧边抽屉: {}, 非模态抽屉: { modal: !1, side: "left" }, 底部抽屉: { side: "bottom" } },
    ({ p: e, host: t, cleanup: a, extra: o, tell: n, fx: r }) => {
      const i = k("打开抽屉", () => {
        d.open || (e.preserve || (o.value = c.value = ""), e.modal ? d.showModal() : d.show(), Ye(d, r));
      }), l = () => lt(d, r, () => d.close()), s = ue("x", "关闭抽屉", l), c = pe("关键词", o.value || "", (u) => o.value = u.target.value, {
        placeholder: "输入关键词"
      }), d = b(
        "dialog",
        {
          class: "fl-drawer " + e.side,
          "aria-label": e.title || "筛选",
          style: { width: e.side === "bottom" ? "100%" : e.width + "px" }
        },
        R(
          D("fl-between", b("strong", {}, e.title), s),
          c,
          k("应用筛选", () => {
            n("已模拟筛选 " + c.value), l();
          })
        )
      );
      return d.oncancel = (u) => {
        u.preventDefault(), l();
      }, d.onclose = () => {
        d.isConnected && !d.open && i.focus({ preventScroll: !0 });
      }, d.onclick = (u) => {
        if (u.target === d && e.modal) {
          const p = d.getBoundingClientRect();
          (u.clientX < p.left || u.clientX > p.right || u.clientY < p.top) && l();
        }
      }, (t.closest(".fl-ui") ?? document.body).append(d), a(() => {
        Ge(d), d.onclose = null, d.close(), d.remove();
      }), R(i, j(e.modal ? "打开后锁定背景" : "打开后可继续操作背景"));
    }
  ),
  Popover: E(
    {
      label: Bt,
      text: mt,
      side: Wt,
      align: A(
        "水平对齐",
        "center",
        { start: "靠左", center: "居中", end: "靠右" },
        "与触发按钮边缘对齐，靠近屏幕边界时自动避让。"
      )
    },
    { 上方气泡: {}, 下方气泡: { side: "bottom" } },
    (e) => Yt(e, !1)
  ),
  Tooltip: E(
    {
      label: Bt,
      delay: A("悬停延迟", "200", ["0", "200", "500", "1000"], "单位为毫秒。键盘聚焦立即弹出。"),
      text: H("提示文字", "进入详情后可以调节参数。"),
      side: Wt
    },
    { 悬停提示: {}, 键盘聚焦提示: { side: "bottom", label: "按 Tab 聚焦" } },
    (e) => Yt(e, !0)
  ),
  Alert: E(
    {
      tone: nt,
      title: ft,
      text: mt,
      retry: w("允许重试", !0, "错误提示提供模拟重试，完成后切换到成功态。"),
      closable: w("可关闭")
    },
    { 成功提醒: {}, 风险提醒: { ...Ut, closable: !1 } },
    ({ p: e, extra: t, refresh: a, update: o, set: n }) => {
      const r = () => {
        t.closed = !t.closed, a();
      };
      return t.closed ? k("恢复提醒", r) : b(
        "div",
        { role: e.tone === "danger" ? "alert" : "status", class: "fl-alert " + e.tone },
        dt(e.tone),
        R(
          b("b", {}, e.title),
          e.text,
          e.retry && e.tone === "danger" && k("重试", () => {
            o("title", "保存成功"), o("text", "模拟重试成功。"), n("tone", "success");
          })
        ),
        e.closable && ue("x", "关闭提醒", r)
      );
    }
  ),
  Toast: E(
    {
      title: ft,
      tone: nt,
      seconds: A("停留秒数", "3", ["0", "2", "3", "5", "8"], "设为 0 时保持显示，直到手动关闭。")
    },
    { 短消息: {}, 错误消息: { tone: "danger", title: "未能保存" } },
    ({ p: e, host: t, cleanup: a, fx: o }) => {
      const n = b(
        "div",
        { role: "status", class: "fl-toast fl-alert " + e.tone, hidden: !0 },
        dt(e.tone),
        e.title,
        ue("x", "关闭消息", c)
      );
      let r, i, l;
      const s = k("显示消息", () => {
        n.hidden && (document.querySelectorAll(".fl-toast:not([hidden])").forEach((p) => p.hidden = !0), n.hidden = !1, l = e.seconds * 1e3, Ye(n, o), u());
      });
      function c() {
        clearTimeout(i), n.contains(document.activeElement) && s.focus(), lt(n, o, () => {
          n.hidden = !0;
        });
      }
      function d() {
        i && (clearTimeout(i), i = null, l -= performance.now() - r);
      }
      function u() {
        e.seconds === "0" || n.hidden || n.matches(":hover,:focus-within") || (clearTimeout(i), r = performance.now(), i = setTimeout(c, l));
      }
      return n.onmouseenter = n.onfocusin = d, n.onmouseleave = n.onfocusout = () => queueMicrotask(u), (t.closest(".fl-ui") ?? document.body).append(n), a(() => {
        clearTimeout(i), Ge(n), n.remove();
      }), R(
        s,
        j(e.seconds === "0" ? "手动关闭消息。" : "悬停可暂停，重复触发只显示一次。")
      );
    }
  ),
  Spinner: E(
    {
      busy: w("正在加载"),
      delay: A(
        "显示延迟",
        "0",
        ["0", "200", "500", "1000"],
        "单位为毫秒，短任务提前结束时不闪烁。"
      ),
      label: H("加载提示", "正在同步"),
      size: A("尺寸", "20", ["16", "20", "32"])
    },
    { 区域加载: {}, 加载结束: { busy: !1 } },
    ({ p: e, set: t, cleanup: a }) => {
      const o = b("span", {
        class: "fl-spinner",
        style: { width: e.size + "px", height: e.size + "px" },
        hidden: +e.delay > 0
      });
      if (e.busy && +e.delay) {
        const n = setTimeout(() => o.hidden = !1, +e.delay);
        a(() => clearTimeout(n));
      }
      return R(
        b(
          "div",
          { class: "fl-block", "aria-busy": e.busy },
          e.busy && o,
          e.busy ? e.label : "同步完成"
        ),
        k(e.busy ? "结束加载" : "开始加载", () => t("busy", !e.busy))
      );
    }
  ),
  Progress: E(
    {
      step: A("步长", "10", ["1", "5", "10", "25"], "每次增加的百分点，达到 100% 后需确认完成。"),
      value: G("45"),
      unknown: w("未知进度", !1),
      done: w("任务已完成", !1)
    },
    { 已知进度: {}, 等待结果: { value: "100" }, 未知进度: { unknown: !0 } },
    ({ p: e, update: t, set: a }) => {
      const o = e.done ? 100 : Math.round(ce(e.value, 0, 100)), n = e.unknown && !e.done, r = b(
        "div",
        {
          class: "fl-bar" + (n ? " waiting" : ""),
          role: "progressbar",
          "aria-label": "处理进度",
          "aria-valuenow": n ? null : o
        },
        b("span", { style: { width: n ? "35%" : o + "%" } })
      );
      return R(
        r,
        j(e.done ? "任务成功" : n ? "处理中…" : o + "%" + (o === 100 ? " · 等待确认" : "")),
        k(e.done ? "重新开始" : n || o === 100 ? "确认完成" : "推进 " + e.step + "%", () => {
          e.done && t("value", "0"), e.done || n || o === 100 ? a("done", !e.done) : a("value", String(Math.min(100, o + +e.step)));
        })
      );
    }
  ),
  Skeleton: E(
    {
      rows: A("记录数量", "1", ["1", "2", "3"], "按实际列表条数预留空间，加载前后保持一致。"),
      busy: w("加载占位"),
      lines: A("文字行数", "2", ["1", "2", "3"]),
      avatar: w("头像占位")
    },
    { 图文骨架: {}, 文本骨架: { avatar: !1, lines: "3" } },
    ({ p: e, set: t }) => R(
      ...Array.from(
        { length: +e.rows },
        (a, o) => b(
          "div",
          { class: "fl-loading" + (e.busy ? " busy" : ""), "aria-busy": e.busy },
          e.avatar && D("fl-block", V("ui-avatar")),
          R(
            [
              ["折光设计系统", "基础组件文档", "极光主题"][o],
              "12 月 13 日更新",
              "简洁、清晰、易用"
            ].slice(0, +e.lines).map((n) => b("span", { "aria-hidden": e.busy }, n))
          )
        )
      ),
      k(e.busy ? "显示内容" : "模拟加载", () => t("busy", !e.busy))
    )
  ),
  Result: E(
    {
      tone: nt,
      title: ft,
      text: mt,
      detail: H("展开详情", "本次操作仅在本地模拟，未向服务器提交数据。", "为空则隐藏详情入口。"),
      action: H("操作文字", "继续")
    },
    { 成功结果: {}, 失败恢复: { ...Ut, action: "重试" } },
    ({ p: e, update: t, set: a, tell: o }) => D(
      "fl-center " + e.tone,
      dt(e.tone),
      b("strong", {}, e.title),
      j(e.text),
      e.detail && b("details", {}, b("summary", {}, "查看详情"), b("p", {}, e.detail)),
      k(e.action, () => {
        if (e.tone !== "danger") return o("已确认");
        t("title", "保存成功"), t("text", "重试已完成。"), t("action", "继续"), a("tone", "success");
      })
    )
  )
}, kt = {
  aurora: {
    label: "极光 Aurora",
    tokens: { teal: "#08675e", mint: "#dcfaf1", fill: "#f1f3f5", danger: "#ad263f", time: "180ms" },
    effects: {}
  }
}, ii = {
  Button: ["按压回弹", "图文滑入", "图文聚合"],
  Input: ["聚焦回弹", "文字滑入", "字距收拢"],
  Switch: ["滑块回弹", "滑块伸展", "滑块收放"],
  Tabs: ["标签回弹", "面板滑移", "标签聚合"],
  Segmented: ["选项回弹", "横向滑移", "选项聚合"],
  Progress: ["进度回弹", "连续推进", "分段推进"],
  Table: ["数字回弹", "数字滚入", "数字聚合"],
  Dialog: ["弹性展开", "上滑进入", "内容聚合"],
  Drawer: ["侧滑回弹", "顺滑进出", "内容分步进入"],
  Rating: ["星标回弹", "星标滑入", "依次点亮"],
  Select: ["选项回弹", "选项滑入", "选项聚合"]
};
function ca(e) {
  const [t, a, o] = ii[e] || ["弹性回弹", "顺滑移入", "分步聚合"];
  return { ripple: t, sweep: a, particles: o };
}
const ci = /* @__PURE__ */ new Set([
  "Button",
  "ButtonGroup",
  "Radio",
  "Checkbox",
  "Switch",
  "Menu",
  "Dropdown",
  "Tabs",
  "Segmented",
  "Pagination",
  "Slider",
  "Tag",
  "Accordion",
  "Tree",
  "Popover"
]), di = /* @__PURE__ */ new Set([
  "Icon",
  "Avatar",
  "Rating",
  "Result",
  "Badge",
  "Dialog",
  "Empty",
  "Toast"
]);
function hi(e, t, a = "theme") {
  const o = e.effects[t];
  return Object.hasOwn(o.options, a) || a === "none" ? a : o.default;
}
function da(e, t, a) {
  return Xe.matches ? "none" : hi(e, t, a);
}
const ye = (e, t, a) => ({ title: e, value: t, help: a }), te = (e, t, a, o) => ({ title: e, value: t, options: a, help: o }), gt = te("尺寸", "md", { sm: "小", md: "中", lg: "大" }, "调整控件高度和字体。"), ui = te(
  "可用状态",
  "normal",
  { normal: "可用", disabled: "禁用" },
  "禁用时不响应操作。"
), Me = (e, t, a) => te(e, t, { true: "是", false: "否" }, a), pi = Object.fromEntries(st.map((e) => [e.name, e.label + " · " + e.name])), Gt = te(
  "图标",
  "none",
  { none: "无图标", ...pi },
  "按名称或英文标识搜索图标。选择 none 隐藏图标。"
), ha = {
  green: "松石绿",
  blue: "海洋蓝",
  rose: "霞光粉",
  violet: "紫藤色",
  gold: "琥珀黄"
}, fi = { ...ha, gray: "雾灰色" }, Ie = {
  b: {
    title: "按钮",
    name: "Button",
    usage: "用于触发操作。一个区域只突出一个主要操作，危险操作先请求确认。",
    props: {
      toggle: Me(
        "持续选中",
        !1,
        "点击切换按下状态，可用于收藏或工具栏。危险与重试操作优先。"
      ),
      block: Me("占满行宽", !1, "在可用区域内横向拉伸。"),
      label: ye("按钮文字", "新建", "显示文字。纯图标按钮使用此值作为无障碍名称。"),
      variant: te(
        "类型",
        "primary",
        {
          primary: "主要",
          soft: "次要",
          neutral: "普通",
          danger: "危险",
          text: "文字",
          icon: "纯图标"
        },
        "控制操作的强调程度。纯图标无指定图标时使用星形。"
      ),
      size: gt,
      icon: Gt,
      shape: te(
        "形状",
        "rounded",
        { rounded: "圆角", pill: "胶囊", square: "直角" },
        "胶囊形在纯图标模式下呈圆形。"
      ),
      state: te(
        "可用状态",
        "normal",
        { normal: "可用", disabled: "禁用", loading: "加载中", retry: "模拟失败重试" },
        "加载中和禁用时防止重复触发。重试模式第一次点击模拟失败。"
      )
    },
    samples: [
      ["主要按钮", { icon: "plus" }],
      ["次要按钮", { variant: "soft", label: "保存", icon: "save" }],
      ["普通按钮", { variant: "neutral", label: "取消" }],
      ["危险按钮", { variant: "danger", label: "删除", icon: "trash-2" }],
      ["文字按钮", { variant: "text", label: "查看详情", icon: "external-link" }],
      ["图标按钮", { variant: "icon", icon: "star", label: "收藏", shape: "pill" }],
      ["加载按钮", { state: "loading", label: "提交中" }],
      ["切换按钮", { label: "收藏", toggle: !0, icon: "star", variant: "soft", block: !0 }],
      ["禁用按钮", { state: "disabled", variant: "neutral", label: "禁用" }]
    ]
  },
  i: {
    title: "输入框",
    name: "Input",
    usage: "用于编辑单行文字。标签始终可读，中文选字结束后再校验。",
    props: {
      label: ye("标签", "项目名称", "显示在输入框上方。"),
      value: ye("当前值", "", "可在预览中直接输入，超限时保留原文。"),
      placeholder: ye("占位文字", "请输入项目名称", "仅在字段为空时显示。"),
      icon: Gt,
      size: gt,
      prefix: ye("前缀", "", "在输入内容前显示，不计入字数。"),
      suffix: ye("后缀", "", "在输入内容后显示，不计入字数。"),
      limit: te(
        "字数限制",
        "12",
        { 0: "不限制", 12: "12 字", 24: "24 字", 50: "50 字" },
        "按可见字符计数，0 表示不限制。"
      ),
      state: te(
        "可用状态",
        "normal",
        { normal: "可编辑", readonly: "只读", disabled: "禁用" },
        "只读允许选择和复制，禁用不可聚焦。"
      ),
      format: te(
        "内容格式",
        "text",
        { text: "普通文本", email: "邮箱", url: "网页地址" },
        "输入邮箱或 HTTP(S) 网址时检查格式，空值允许。"
      ),
      trim: Me("移除首尾空格", !1, "编辑完成离开输入框时清理首尾空白。"),
      clearable: Me("允许清空", !0, "有值且可编辑时显示清空按钮。")
    },
    samples: [
      ["基础输入", { icon: "pencil" }],
      ["搜索输入", { icon: "search", label: "关键词", placeholder: "搜索组件", limit: "0" }],
      ["超限提示", { value: "这一段文字已经超过十二个字了" }],
      ["只读输入", { state: "readonly", value: "Foldlight", prefix: "@", suffix: ".ui" }],
      [
        "邮箱校验",
        {
          label: "联系邮箱",
          placeholder: "name@example.com",
          format: "email",
          trim: !0,
          limit: "50",
          icon: "mail"
        }
      ],
      ["禁用输入", { state: "disabled", value: "不可编辑" }]
    ]
  },
  s: {
    title: "选择器",
    name: "Select",
    usage: "从示例色板选择标签。方向键浏览，回车确认，Esc 收起。多选可再次选择来移除。",
    props: {
      label: ye("标签", "标签颜色", "标明选择内容。"),
      placeholder: ye("占位文字", "选择颜色", "未选中任何项时显示。"),
      maxCount: te(
        "多选上限",
        "0",
        { 0: "不限", 2: "2 项", 3: "3 项" },
        "达到上限后仅允许取消，调低上限保留先选的项。"
      ),
      clearable: Me("允许清空", !0, "清空已有选择，禁用状态不可用。"),
      multiple: Me("允许多选", !1, "切回单选时仅保留首项。"),
      value: {
        ...te(
          "已选项",
          ["green"],
          ha,
          "当前选择的颜色标识数组。编辑器中可取消选中，雾灰色为禁用示例。"
        ),
        multi: !0
      },
      searchable: Me("允许搜索", !0, "按名称或英文标识过滤选项。"),
      size: gt,
      state: ui
    },
    samples: [
      ["单选", {}],
      ["多选", { multiple: !0, value: ["green", "blue"] }],
      ["仅浏览选项", { searchable: !1, value: [] }],
      ["限选两项", { multiple: !0, maxCount: "2", value: ["rose"] }],
      ["禁用选择", { state: "disabled", value: ["violet"] }]
    ]
  },
  t: {
    title: "表格",
    name: "Table",
    usage: "用于对照结构化数据。点击更新数据观察反馈，点击使用次数排序。切换到大数据集可横向查看固定列，纵向仅渲染可见行及缓冲行，定位按当前排序与筛选结果计算。",
    props: {
      state: te(
        "数据状态",
        "ready",
        { ready: "有数据", empty: "空数据", loading: "加载中", error: "加载失败" },
        "非正常状态保留表头，占位区可在失败时重试。"
      ),
      density: te(
        "行间距",
        "regular",
        { compact: "紧凑", regular: "常规", relaxed: "宽松" },
        "控制每行高度。"
      ),
      order: te(
        "排序",
        "original",
        { original: "原始顺序", asc: "次数升序", desc: "次数降序" },
        "按使用次数排序，更新数值后再次排序。"
      ),
      rowCount: te(
        "数据量",
        "3",
        { 3: "3 行", 1e3: "1,000 行", 1e4: "10,000 行", 5e4: "50,000 行" },
        "超过三行使用固定行高虚拟滚动，表头随纵向滚动固定。"
      ),
      fixed: te(
        "固定列",
        "none",
        { none: "不固定", left: "固定首列", right: "固定末列", both: "固定两侧" },
        "横向滚动时锁定名称或使用次数列。"
      ),
      selectable: Me("允许勾选", !1, "按行标识保存选择，排序和筛选不丢失。"),
      striped: Me("斑马纹", !1, "交替显示行底色。"),
      showHex: Me("显示色值", !0, "隐藏或显示 HEX 颜色列。")
    },
    samples: [
      ["基础表格", {}],
      [
        "固定列与虚拟滚动",
        { rowCount: "10000", fixed: "both", selectable: !0, striped: !0, density: "compact" }
      ],
      ["紧凑表格", { striped: !0, density: "compact", order: "desc" }],
      ["空数据", { state: "empty" }],
      ["加载状态", { state: "loading" }],
      ["错误重试", { state: "error" }]
    ]
  },
  d: {
    title: "对话框",
    name: "Dialog",
    usage: "需要用户做出决定时打开。左侧展示内容缩略图，点击打开对话框体验进出效果和还焦。",
    props: {
      title: ye("标题", "保存修改？", "说明需要确认的操作。"),
      description: ye("说明", "修改仅在当前预览中生效。", "解释操作的影响。"),
      confirm: ye("确认文字", "保存", "使用明确的动作名称。"),
      variant: te(
        "类型",
        "confirm",
        { confirm: "确认", info: "提示", danger: "危险" },
        "提示型隐藏取消键，危险操作使用警示色。"
      ),
      width: te(
        "宽度",
        "md",
        { sm: "小", md: "中", lg: "大" },
        "最大宽度为 20、25 或 32 rem。小屏保留页边距。"
      ),
      confirmText: ye("确认口令", "", "留空直接确认。填写后仅在输入完全一致时允许确认。"),
      maskClose: Me("点击遮罩关闭", !0, "仅控制背景点击。关闭键和 Esc 始终可用。")
    },
    samples: [
      ["确认对话框", {}],
      [
        "提示对话框",
        {
          variant: "info",
          title: "保存成功",
          description: "可以关闭窗口继续预览。",
          confirm: "知道了",
          width: "sm"
        }
      ],
      [
        "危险操作",
        {
          variant: "danger",
          title: "删除项目？",
          description: "这是模拟操作，不会删除文件。",
          confirm: "删除",
          confirmText: "删除",
          maskClose: !1
        }
      ]
    ]
  }
}, mi = { ...Xs, ..._s, ...Ks, ...Qs, ...ri, ...si };
for (const [, e] of Ps)
  for (const [t, a, o] of e) {
    const n = Bs(t), r = ci.has(t) ? "ripple" : di.has(t) ? "particles" : "sweep";
    if (kt.aurora.effects[n] = { default: r, options: ca(t) }, Object.hasOwn(Ie, n)) continue;
    const i = mi[t];
    if (!i) throw new Error("Missing component " + t);
    Ie[n] = { name: t, title: a, usage: o, ...i };
  }
for (const [e, t] of Object.entries(Us))
  Ie[e] = t, kt.aurora.effects[e] = { default: "ripple", options: ca(t.name) };
function ua(e, t) {
  const { options: a, default: o } = t.effects[e];
  return {
    ...Ie[e].props,
    effect: te(
      "交互动效",
      "theme",
      Object.fromEntries(
        Object.entries(a).map(([n, r]) => [n, r + (n === o ? " · 默认" : "")])
      ),
      "选中即预览，重播不会触发业务动作。theme 跟随主题，none 关闭效果。系统减少动态效果优先。"
    )
  };
}
const Pe = [
  ["薄荷", "#A7F3D0", 1284],
  ["海洋", "#93C5FD", 982],
  ["霞光", "#FECACA", 768],
  ["月白", "#E2E8F0", 456],
  ["琥珀", "#FCD34D", 327]
], $t = ["产品设计", "内容运营", "用户增长", "品牌设计"], gi = { original: "asc", asc: "desc", desc: "original" }, Xt = 4, bt = 6;
function bi({ host: e, p: t, extra: a, update: o, tell: n, fx: r, selection: i }) {
  const l = t.rows, s = t.columns, c = () => i?.([...g].map((L) => l[L])), d = l?.length ?? Number(t.rowCount), u = !!l || d > 3, p = { compact: 36, regular: 48, relaxed: 62 }[t.density], f = a.amounts ??= /* @__PURE__ */ new Map(), g = a.selected ??= /* @__PURE__ */ new Set(), h = (L, X) => l[L][X.key] ?? "", x = (L) => l ? String(h(L, s[0])) : Pe[L % Pe.length][0] + (u ? " " + String(L + 1).padStart(5, "0") : ""), v = (L) => l ? h(L, s.at(-1)) : (L < 3 ? Pe[L][2] : L * 7919 % 50021) + (f.get(L) || 0), m = D("demo-table ledger");
  m.dataset.fixed = t.fixed, m.classList.toggle("windowed", u), m.style.setProperty("--row-h", p + "px");
  const y = k([V("refresh-cw"), "更新数据"], ke, { class: "compact-btn" }), M = pe(
    l ? "筛选首列" : "筛选色名或编号",
    a.query || "",
    (L) => {
      L.isComposing || ae();
    },
    {
      placeholder: l ? s[0].title : "色名或编号",
      type: "search",
      oncompositionend: ae
    }
  ), C = D("ledger-tools", u && M, !l && y), T = b("tr"), q = b("tbody"), B = b("table", { "aria-label": t.label || "色板使用量" }, b("thead", {}, T), q), I = D("table-scroll", B);
  I.tabIndex = 0, I.setAttribute("role", "region"), I.setAttribute("aria-label", t.label || "色板数据，可滚动");
  const J = b("small", { class: "ledger-range" }), U = k(
    "",
    () => {
      g.clear(), c(), Ne(!0), I.focus({ preventScroll: !0 });
    },
    { class: "inline-action", hidden: !0 }
  ), S = pe("跳到第几行", "", null, { inputmode: "numeric", placeholder: "行号" }), Z = k(
    "定位",
    () => {
      const L = Number(S.value);
      if (!Number.isInteger(L) || L < 1 || L > O.length)
        return n("请输入 1 至 " + O.length + " 之间的行号"), S.focus({ preventScroll: !0 });
      I.scrollTop = (L - 1) * p, Ne(!0), q.querySelector('[data-id="' + O[L - 1] + '"] button')?.focus({ preventScroll: !0 });
      const X = q.querySelector('[data-id="' + O[L - 1] + '"] td:last-child span');
      F(X, r, "value");
    },
    { class: "inline-action" }
  );
  S.onkeydown = (L) => {
    !L.isComposing && L.key === "Enter" && (L.preventDefault(), Z.click());
  };
  const Y = D("ledger-tools", J, U, ...u ? [S, Z] : []);
  u && (I.style.height = 40 + bt * p + "px"), m.append(C, I, Y), e.append(m);
  let O = [], N = -1, W = -1, z = null;
  const P = k(
    "",
    () => {
      o("order", gi[t.order]), Q(), qe(e);
    },
    { class: "ledger-sort" }
  ), K = b("th", { scope: "col" }, P);
  for (const L of s ? s.slice(0, -1).map((X) => X.title) : ["名称", ...t.showHex ? ["HEX 颜色"] : [], ...u ? ["所属团队", "更新批次"] : []])
    T.append(b("th", { scope: "col" }, L));
  T.append(K);
  function ae() {
    a.query = M.value, Q();
  }
  function Q() {
    const L = t.state === "ready";
    M.disabled = !L, B.setAttribute("aria-busy", t.state === "loading");
    const X = u ? M.value.trim() : "";
    if (O = L ? Array.from({ length: d }, (ee, se) => se) : [], X && (O = O.filter((ee) => x(ee).includes(X))), t.order !== "original") {
      const ee = t.order === "asc" ? 1 : -1;
      O.sort(
        (se, me) => ee * (typeof v(se) == "number" && typeof v(me) == "number" ? v(se) - v(me) : String(v(se)).localeCompare(String(v(me)), "zh", { numeric: !0 }))
      );
    }
    K.setAttribute(
      "aria-sort",
      { asc: "ascending", desc: "descending", original: "none" }[t.order]
    ), P.textContent = (s?.at(-1).title ?? "使用次数") + " " + { asc: "↑", desc: "↓", original: "↕" }[t.order], I.scrollTop = 0, z = null, P.disabled = y.disabled = S.disabled = Z.disabled = !O.length, B.setAttribute("aria-rowcount", O.length + 1), Ne(!0);
  }
  function ke() {
    const L = u ? Math.max(0, Math.min(O.length - 1, Math.floor(I.scrollTop / p))) : (a.next ?? 0) % 3, X = u ? O[L] : L;
    a.next = L + 1, f.set(X, (f.get(X) || 0) + 16);
    const ee = I.scrollTop;
    Q(), z = X, u && (I.scrollTop = t.order === "original" ? ee : O.indexOf(X) * p), Ne(!0);
    const se = q.querySelector(".jump");
    se && (F(se.previousElementSibling, r, "value"), F(se, r, "value", 1)), n(x(X) + "使用次数增加了 16");
  }
  function Ee(L) {
    return L <= 0 ? null : b(
      "tr",
      { "aria-hidden": !0, class: "ledger-gap" },
      b("td", { colspan: T.children.length, style: { height: L * p + "px" } })
    );
  }
  function Je() {
    U.hidden = !t.selectable || !g.size, U.textContent = "清空已选 (" + g.size + ")";
  }
  function ma(L, X) {
    const ee = b("tr", { "data-id": L, "aria-rowindex": X + 2 });
    ee.classList.toggle("stripe", t.striped && X % 2 === 1);
    const se = b("td", {}, b("span", {}, x(L)));
    if (t.selectable) {
      let Ke = function() {
        ee.classList.toggle("marked", g.has(L)), me.setAttribute("aria-pressed", g.has(L)), me.replaceChildren(
          V(g.has(L) ? "ui-checkbox" : "square"),
          b("span", {}, x(L))
        );
      };
      const me = k(
        "",
        () => {
          g.has(L) ? g.delete(L) : g.add(L), c(), Ke(), Je(), F(me, r, "selection");
        },
        { class: "ledger-choice", "aria-label": "选择" + x(L) }
      );
      Ke(), se.replaceChildren(me);
    }
    if (ee.append(se), l) for (const me of s.slice(1, -1)) ee.append(b("td", {}, String(h(L, me))));
    else t.showHex && ee.append(b("td", {}, Pe[L % Pe.length][1]));
    return u && !l && ee.append(b("td", {}, $t[L % $t.length]), b("td", {}, "R-" + String(100 + L % 90))), ee.append(
      b(
        "td",
        {},
        b("span", {}, v(L).toLocaleString("en-US")),
        z === L && b("small", { class: "jump" }, "+16")
      )
    ), ee;
  }
  function Ne(L = !1) {
    const X = Math.max(0, Math.min(O.length - 1, Math.floor(I.scrollTop / p))), ee = Math.max(0, X - Xt), se = Math.min(O.length, X + bt + 1 + Xt);
    if (!L && ee === N && se === W) return;
    if (N = ee, W = se, J.textContent = u && O.length ? X + 1 + "–" + Math.min(O.length, X + bt) + " / " + O.length : "", Je(), !O.length) {
      const Qe = b(
        "td",
        { class: "placeholder", colspan: T.children.length },
        { loading: "正在加载…", empty: "暂无数据", error: "加载失败", ready: "没有匹配记录" }[t.state]
      );
      t.state === "error" && Qe.append(
        k(
          "重试",
          () => {
            o("state", "ready"), Q(), qe(e), y.focus({ preventScroll: !0 });
          },
          { class: "inline-action" }
        )
      ), q.replaceChildren(b("tr", {}, Qe));
      return;
    }
    const me = q.contains(document.activeElement) ? document.activeElement.closest("tr")?.dataset.id : null, Ke = O.slice(ee, se).map((Qe, ga) => ma(Qe, ee + ga)), { scrollLeft: At, scrollTop: Ct } = I;
    q.replaceChildren(...[Ee(ee), ...Ke, Ee(O.length - se)].filter(Boolean)), I.scrollTop !== Ct && (I.scrollTop = Ct), I.scrollLeft !== At && (I.scrollLeft = At), me != null && (q.querySelector('[data-id="' + me + '"] button') || I).focus({
      preventScroll: !0
    });
  }
  u && (I.onscroll = () => Ne()), Q();
}
const _t = typeof Intl.Segmenter == "function" ? new Intl.Segmenter("zh", { granularity: "grapheme" }) : null, yi = (e) => _t ? [..._t.segment(e)].length : Array.from(e).length;
function vi({ host: e, p: t, extra: a, tell: o, openDialog: n, action: r }) {
  const i = t.state === "loading", l = t.variant === "icon", s = $("button", "btn sample-button " + t.variant + " " + t.shape), c = t.label || "按钮";
  s.setAttribute("aria-label", c), t.block && (s.style.width = "100%");
  const d = (l || t.toggle) && t.variant !== "danger" && t.state !== "retry";
  s.disabled = t.state === "disabled", s.setAttribute("aria-busy", i), s.setAttribute("aria-disabled", i || s.disabled), s.innerHTML = (i ? '<span class="inline rot">' + He("loader") + "</span>" : He(l && t.icon === "none" ? "star" : t.icon)) + (l ? "" : "<span>" + re(c) + "</span>"), s.onclick = () => {
    if (!i) {
      if (r)
        return d && s.setAttribute("aria-pressed", a.selected = !a.selected), r();
      if (t.state === "retry")
        return a.failed = !a.failed, o(a.failed ? "模拟失败，再次点击重试" : "重试成功");
      if (t.variant === "danger") return n(!0, s);
      d ? (a.selected = !a.selected, s.setAttribute("aria-pressed", a.selected), o(a.selected ? "已选中" : "已取消选中")) : o("已触发「" + c + "」");
    }
  }, d && s.setAttribute("aria-pressed", !!a.selected), e.append(s);
}
function Mi({ host: e, p: t, update: a, fx: o }) {
  const n = $("div", "demo-field"), r = $("div", "field", He(t.icon)), i = $("label", "demo-label", re(t.label)), l = $("input", "");
  l.setAttribute("aria-label", t.label || "输入框"), l.value = t.value, l.placeholder = t.placeholder, l.inputMode = t.format, l.onblur = () => {
    t.trim && t.state === "normal" && l.value !== l.value.trim() && (l.value = l.value.trim(), l.oninput({}));
  }, l.disabled = t.state === "disabled", l.readOnly = t.state === "readonly";
  const s = $("button", "small-icon", He("x"));
  s.setAttribute("aria-label", "清空");
  const c = $("span", "count"), d = $("div", "err");
  d.id = e.closest("section").id + "-error", d.setAttribute("role", "status"), l.setAttribute("aria-describedby", d.id);
  function u(p = !1) {
    const f = r.classList.contains("invalid"), g = yi(l.value), h = t.limit !== "0" && g > Number(t.limit), x = t.trim ? l.value.trim() : l.value, v = !!x && (t.format === "email" ? !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(x) : t.format === "url" && (!/^https?:\/\//i.test(x) || !URL.canParse(x))), m = h || v;
    l.setAttribute("aria-invalid", m), d.hidden = !m, d.textContent = h ? "请缩短至 " + t.limit + " 个字以内" : v ? t.format === "email" ? "请输入有效邮箱" : "请输入完整的 HTTP(S) 网址" : "", r.classList.toggle("invalid", m), c.textContent = t.limit === "0" ? "" : g + "/" + t.limit, p && (m && !f ? F(d, o, "error") : !m && c.textContent && F(c, o, "value")), s.hidden = !t.clearable || !g || t.state !== "normal";
  }
  l.oninput = (p) => {
    p.isComposing || (u(!0), a("value", l.value));
  }, l.oncompositionend = () => {
    u(!0), a("value", l.value);
  }, s.onclick = () => {
    l.value = "", l.oninput({}), l.focus();
  }, t.prefix && r.append($("span", "fl-affix", re(t.prefix))), r.append(l, s), t.suffix && r.append($("span", "fl-affix", re(t.suffix))), r.append(c), i.htmlFor = l.id = d.id + "-value", n.append(i, r, d), e.append(n), u();
}
function xi({ host: e, p: t, update: a, fx: o }) {
  const n = $("div", "demo-field"), r = $("label", "demo-label", re(t.label)), i = $("button", "inline-action", "清空");
  i.setAttribute("aria-label", "清空选择");
  const l = (c) => {
    a("value", c), i.disabled = !c.length;
  };
  i.disabled = !t.value.length;
  const s = $e(
    "value",
    {
      title: t.label || "选择颜色",
      multi: t.multiple,
      options: t.options ?? fi,
      custom: !!t.options
    },
    () => t.multiple ? t.value : t.value[0] || "",
    (c) => l(t.multiple ? c : [c]),
    {
      preview: !0,
      search: t.searchable,
      maxCount: t.multiple ? Number(t.maxCount) : 0,
      effect: o,
      disabled: t.state === "disabled",
      placeholder: t.placeholder
    }
  );
  r.htmlFor = s.btn.id = e.closest("section").id + "-pick", i.onclick = () => {
    l([]), s.sync(), s.btn.focus({ preventScroll: !0 });
  }, n.append(r, s.btn), t.multiple && Number(t.maxCount) && n.append($("small", "select-limit", "最多选择 " + t.maxCount + " 项")), t.clearable && t.state !== "disabled" && n.append(i), e.append(n);
}
function wi({ host: e, p: t, openDialog: a }) {
  const o = $(
    "div",
    "mini-dialog",
    "<b>" + re(t.title || "对话框") + "</b><p>" + re(t.description) + "</p><div>" + (t.variant === "info" ? "" : "<span>取消</span>") + '<strong class="' + t.variant + '">' + re(t.confirm || "确认") + "</strong></div>"
  ), n = $("button", "btn primary", "打开对话框");
  n.onclick = () => a(!1, n, t), e.append(o, n);
}
const Jt = { b: vi, i: Mi, s: xi, t: bi, d: wi }, vt = /* @__PURE__ */ new WeakMap();
function pa(e) {
  _e(e), vt.get(e)?.(), vt.delete(e);
}
function fa(e) {
  pa(e.host);
  const { host: t, key: a, p: o, theme: n } = e;
  t.replaceChildren();
  const r = () => da(n, a, o.effect);
  if (t.dataset.effect = r(), t.dataset.size = o.size || "md", Jt[a]) return Jt[a]({ ...e, fx: r });
  const i = [];
  vt.set(t, () => i.forEach((p) => p()));
  const l = () => Array.from(t.querySelectorAll("button,input,textarea,[tabindex],a"));
  function s() {
    const p = bs(t), f = l().indexOf(document.activeElement);
    fa(e), f >= 0 && l()[f]?.focus({ preventScroll: !0 }), qe(t, !1, p);
  }
  const c = (p, f) => {
    e.update(p, f), s();
  }, d = Ie[a].render({ ...e, fx: r, cleanup: (p) => i.push(p), set: c, refresh: s }), u = D("fl-demo", d);
  t.append(u);
}
const Li = st, Ue = kt.aurora, Ei = Object.entries(Ie).map(
  ([e, { name: t, title: a, usage: o, samples: n, interaction: r }]) => ({
    key: e,
    name: t,
    title: a,
    usage: o,
    kind: r ? "interaction" : "component",
    props: ua(e, Ue),
    samples: n,
    defaultEffect: Ue.effects[e].default,
    url: "https://chentaoyu.github.io/foldlight-ui/#/" + e
  })
), Kt = typeof document > "u" ? va : Ma, Qt = (e, t) => Object.is(e, t) || Array.isArray(e) && Array.isArray(t) && e.length === t.length && e.every((a, o) => a === t[o]);
function ki(e, t, a) {
  const o = (s) => lt(i, e.dataset.effect, () => {
    i.close(), a.current.onOpenChange?.(!1), s && a.current.onConfirm?.();
  }), n = k(t.confirm || "确认", () => o(!0), {
    class: "btn " + (t.variant === "danger" ? "danger" : "primary")
  }), r = b("input", { "aria-label": "输入确认文字", placeholder: t.confirmText });
  t.confirmText && (n.disabled = !0, r.oninput = () => {
    n.disabled = r.value !== t.confirmText;
  });
  const i = b(
    "dialog",
    {
      "aria-label": t.title,
      style: { width: "min(95vw," + ({ sm: 20, md: 25, lg: 32 }[t.width] || 25) + "rem)" }
    },
    b("h2", {}, t.title),
    b("p", {}, t.description),
    t.confirmText && b("label", { class: "field" }, r),
    b(
      "div",
      { class: "row" },
      t.variant !== "info" && k("取消", () => o(!1), { class: "btn neutral" }),
      n
    )
  );
  i.oncancel = (s) => {
    s.preventDefault(), o(!1);
  }, i.onclick = (s) => {
    const c = i.getBoundingClientRect();
    s.target === i && t.maskClose && (s.clientX < c.left || s.clientX > c.right || s.clientY < c.top || s.clientY > c.bottom) && o(!1);
  };
  const l = () => {
    i.open || (i.showModal(), Ye(i, e.dataset.effect), a.current.onOpenChange?.(!0));
  };
  return t.open === void 0 && e.append(k(t.trigger || "打开对话框", l, { class: "btn primary" })), e.append(i), t.open && l(), () => {
    Ge(i), i.close();
  };
}
const Ai = {
  Menu: ["targets"],
  Breadcrumb: ["crumbs"],
  Image: ["src"],
  Avatar: ["src"],
  Table: ["columns", "rows", "label"],
  Select: ["options"],
  Link: ["href"],
  Dialog: ["open", "trigger"],
  Connectable: ["nodes"]
}, Ci = ["Card", "Stack", "Grid", "Container", "ScrollArea"];
function Si(e, t) {
  return e === "Stack" ? {
    display: "flex",
    flexDirection: t.axis + (t.reverse ? "-reverse" : ""),
    gap: t.gap + "px",
    flexWrap: "wrap",
    alignItems: t.align,
    justifyContent: t.align
  } : e === "Grid" ? {
    display: "grid",
    gap: t.gap + "px",
    gridTemplateColumns: "repeat(auto-fit,minmax(min(100%," + t.min + "px),1fr))"
  } : e === "ScrollArea" ? { overflow: "auto", maxHeight: "20rem" } : e === "Container" ? {
    maxWidth: t.fluid ? "100%" : t.width + "px",
    marginInlineStart: t.align === "start" ? 0 : "auto",
    marginInlineEnd: t.align === "end" ? 0 : "auto",
    padding: t.gap + "px " + (t.gutter ? t.gap + "px" : "0")
  } : { background: "white", borderRadius: 16, padding: 20 };
}
function Ti(e) {
  const { name: t } = Ie[e], a = ua(e, Ue), o = Object.fromEntries(Object.entries(a).map(([i, l]) => [i, l.value])), n = [...Object.keys(o), ...Ai[t] ?? []];
  function r(i) {
    const l = ba(), s = ct(null), c = ct(null), d = ct(i), u = i.children != null && Ci.includes(t), p = Object.fromEntries(n.map((f) => [f, i[f] ?? o[f]]));
    if (e === "b" && i.children != null && (p.label = String(i.children)), e === "s" && p.options && !i.value && (p.value = []), e === "t" && (p.rows || p.columns) && (!Array.isArray(p.rows) || !Array.isArray(p.columns) || p.columns.length < 2))
      throw Error("Table requires rows and at least two columns");
    if (e === "menu" && p.targets && !Object.hasOwn(p.targets, p.active) && (p.active = Object.keys(p.targets)[0] ?? ""), e === "breadcrumb" && p.crumbs?.some(
      (f) => f.href && !/^https?:$/.test(new URL(f.href, "https://example.org").protocol)
    ))
      throw Error("Invalid breadcrumb href");
    if (e === "link" && p.href && !/^https?:$/.test(new URL(p.href, "https://example.org").protocol))
      throw Error("Link expects an HTTP(S) URL or relative path");
    return Kt(() => {
      if (u) return;
      const f = s.current, g = document.createElement("div");
      return g.className = "stage stage-" + e, g.dataset.component = t, f.append(g), vs(g), c.current = { stage: g, extra: {} }, () => {
        It(f), pa(g), c.current.dispose?.(), g.remove(), c.current = null;
      };
    }, [u]), Kt(() => {
      d.current = i;
      const f = c.current;
      if (!f) return;
      const { stage: g, previous: h } = f, x = n.filter((m) => !h || !Qt(h[m], p[m]));
      if (f.previous = p, h && !x.some((m) => !Qt(p[m], f.p[m]))) return;
      h && x.includes("rows") && (f.extra = {});
      const v = f.p = Object.assign(
        {},
        f.p || structuredClone(o),
        Object.fromEntries(x.map((m) => [m, p[m]]))
      );
      It(g), e === "d" ? (f.dispose?.(), g.replaceChildren(), g.dataset.effect = da(Ue, e, v.effect), f.dispose = ki(g, v, d)) : fa({
        host: g,
        key: e,
        p: v,
        extra: f.extra,
        theme: Ue,
        update(m, y) {
          v[m] = y, d.current.onChange?.(m, y), m === "value" && d.current.onValueChange?.(y);
        },
        action: () => d.current.onClick?.(),
        tell: (m) => d.current.onMessage?.(m),
        selection: (m) => d.current.onSelectionChange?.(m),
        connections: (m) => d.current.onConnectionsChange?.(m)
      });
      for (const m of g.querySelectorAll("button:not([type])")) m.type = "button";
    }), ya(
      "section",
      {
        id: "fl-" + l,
        ref: s,
        "data-fl": t,
        className: (u ? "fl-composed " : "fl-ui ") + (i.className || ""),
        style: { ...u ? Si(t, p) : {}, ...i.style }
      },
      u ? i.children : null
    );
  }
  return r.displayName = t, r;
}
export {
  Ti as component,
  Ei as entries,
  Li as icons
};
