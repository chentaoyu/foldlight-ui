# 基础控件与下拉菜单

[在线试用](https://chentaoyu.github.io/foldlight-ui/?v=1.1.0#controls) · [Select 示例](../site/examples/Select.tsx) · [操作菜单](../site/examples/ActionMenu.tsx)

## 控件的视觉状态

普通输入、下拉、按钮、单选和多选用底色区分可操作范围。选择项用主题色和勾号、圆点或字重标记。菜单中键盘当前指向的选项与已选项可以不同，勾号始终表示已选。错误用浅色背景和提示文字表达。原有 `variant="outline"` 兼容旧代码，显示为浅底次按钮。

为键盘操作保留焦点环。系统强制颜色模式允许使用系统边框，表格和布局分区仍可使用分隔线。

## 如何选

| 要完成的操作 | 组件 | 行为 |
|---|---|---|
| 从选项中选择 | Select | 单选、多选、分组、禁用、选中标记、方向键、首尾跳转、前缀键入、回车、Esc、点外关闭 |
| 执行命令 | ActionMenu、Popover | 操作菜单支持方向键和 Esc，弹层根据视口向上或向下展开 |
| 输入内容 | Input、Textarea、PasswordInput、SearchField、TagEditor | 输入框、错误提示、可见性切换、搜索和标签编辑 |
| 二选一或多选 | Switch、Checkbox、RadioGroup、Segmented | 开关、勾选、圆形单选、分段选择 |
| 输入数值 | Input 的 number 类型、RangeField | 数字输入、可用键盘调节的滑块 |
| 选择日期与时间 | DateRange、Input 的 date 和 time 类型 | 日历、时分选择，支持直接输入 YYYY-MM-DD 和 HH:mm |
| 选择颜色 | Input 的 color 类型 | 常用色板与六位十六进制颜色 |
| 上传与本地管理 | Input 的 file 类型、FileDropzone、FileManager | 页内显示统一的文件按钮、已选文件名和拖放提示。选文件时由操作系统授权 |
| 展开和反馈 | Accordion、Dialog、Drawer、Alert、Toast、Progress、Skeleton | 折叠标记、弹窗、抽屉、行内反馈、通知、进度和加载 |

## 组件接入

```tsx
import { Theme, Select } from '@chentaoyu/foldlight-ui/react'
import '@chentaoyu/foldlight-ui/style.css'

export function Region() {
  return <Theme theme="aurora" mode="dark">
    <Select label="区域" name="region" defaultValue="east">
      <option value="east">华东</option>
      <option value="south">华南</option>
      <option disabled value="north">华北</option>
    </Select>
  </Theme>
}
```

主题由 Theme 提供。Select 保留底层表单元素以支持 name、ref、defaultValue、onChange 和表单提交。可见触发器使用 combobox，菜单使用 listbox 和 option。自动化测试请点击可见触发器和选项，旧的 selectOption 定位可能需要调整。多选可读取 currentTarget.selectedOptions。需要页面命令时使用 ActionMenu。

## 检查范围

- `node tests/templates.mjs` 检查 59 个模板和 78 个独立组件示例的可见表单控件，覆盖模板交互和窄屏布局。
- `node tests/fields.mjs` 在 1440、390、320 像素下操作控件，桌面遍历 11 套主题的明暗与密度组合。可用 ENGINE 指定 chromium、webkit 或 firefox。
- `node tests/a11y.mjs` 扫描经营看板、搭建器、工作台、控件总览和展开中的菜单。以上检查需要先构建离线页。

范围限于本库提供的页面和控件。项目自行插入的原生元素、系统文件选择窗口、浏览器内置 PDF 阅读器不在页内样式控制范围内。复杂级联选择、远程检索和跨时区日期时间编辑仍需另行实现。
