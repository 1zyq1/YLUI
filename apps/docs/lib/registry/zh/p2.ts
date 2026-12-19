import { group, p, v, type LocalizedDocContent } from "./helpers";

export const zhP2Docs: Record<string, LocalizedDocContent> = {
  "data-table": {
    usage:
      "DataTable 以完整类型渲染表格数据，可选开启排序、行选择、分页与加载状态。排序会在升序、降序和未排序之间循环；空值始终排在最后。分页模式下，表头复选框只会选择当前页的行，同时保留其他页已选择的行。",
    variants: [
      v("可排序列", "将列标记为 sortable，并可提供 sortValue 与 defaultSortDirection。"),
      v("行选择", "通过 selectable 启用复选框；支持受控选择或 defaultSelectedRowIds。"),
      v("分页", "通过 pageSize 启用分页，并可控制 page 状态。"),
      v("加载状态", "加载时显示结构化骨架行，同时保持表头可见并禁用操作。"),
      v("空状态与吸顶表头", "支持自定义空状态、表格标题与长表格吸顶表头。"),
    ],
    props: [
      group("DataTable", [
        p("data", "readonly TData[]", "要显示的行数据。", undefined, true),
        p("columns", "readonly DataTableColumn<TData>[]", "列定义。", undefined, true),
        p("getRowId", "(row: TData, index: number) => string", "用于 key 与行选择的稳定行 id；建议始终提供。", "行索引"),
        p("caption", "string", "无障碍表格标题，会显示在表头上方。"),
        p("emptyMessage", "ReactNode", "没有数据时显示的内容。", '"No results."'),
        p("loading", "boolean", "渲染骨架行并在表格上设置 aria-busy。", "false"),
        p("loadingRows", "number", "加载时渲染的骨架行数量。", "5"),
        p("stickyHeader", "boolean", "容器纵向滚动时保持表头可见。", "false"),
        p("sort / defaultSort", '{ columnId: string; direction: "asc" | "desc" } | null', "受控或初始排序状态；null 表示未排序。"),
        p("onSortChange", "(sort: DataTableSortState | null) => void", "可排序表头循环切换排序状态时触发。"),
        p("selectable", "boolean", "显示行复选框与当前页全选复选框。", "false"),
        p("selectedRowIds / defaultSelectedRowIds", "ReadonlySet<string> / Iterable<string>", "受控或初始的行选择集合。"),
        p("onSelectionChange", "(selectedRowIds: Set<string>) => void", "选择集合变化时触发。"),
        p("pagination", "boolean", "启用底部分页。", "false"),
        p("pageSize", "number", "每页显示的行数。", "10"),
        p("page / defaultPage / onPageChange", "number / 处理函数", "控制或监听当前页码（从 1 开始）。", "1"),
        p("className", "string", "根容器的附加类名。"),
      ]),
      group("DataTableColumn<TData>", [
        p("id", "string", "唯一列 id；省略 sortValue 时也用于读取默认排序字段。", undefined, true),
        p("header", "ReactNode", "表头内容；可排序时会包裹在排序按钮中。", undefined, true),
        p("cell", "(row: TData, rowIndex: number) => ReactNode", "渲染单元格内容。", undefined, true),
        p("sortable", "boolean", "为该列启用无障碍排序按钮与 aria-sort。", "false"),
        p("defaultSortDirection", '"asc" | "desc"', "该列首次激活时的排序方向。", '"asc"'),
        p("sortValue", "(row: TData) => string | number | Date | null | undefined", "派生用于排序的值；默认读取 row[id]。"),
        p("align", '"left" | "center" | "right"', "表头与单元格的对齐方式。", '"left"'),
        p("width", "string | number", "可选列宽，数字按像素处理。"),
        p("className / headerClassName", "string", "单元格或表头单元格的附加类名。"),
      ]),
    ],
    accessibility: [
      "使用原生 `<table>`、`<th scope=\"col\">`、可选 caption，并在当前排序列设置 `aria-sort`。",
      "排序按钮是带列标题无障碍名称的真实按钮，支持 Enter 与空格操作。",
      "选择复选框按行命名（“选择行 {id}”），表头复选框在部分选中时暴露半选状态。",
      "加载中的表格设置 `aria-busy=\"true\"`，骨架行对辅助技术隐藏。",
    ],
  },
  "date-picker": {
    usage:
      "DatePicker 将触发按钮与 Popover 日历组合在一起。当用户需要选择单个日期，并需要日期限制、禁用日期或本地化格式时使用它。内联日程布局请直接使用 Calendar。日期为本地时区的 `Date` 对象；隐藏表单值使用 `YYYY-MM-DD` 格式。",
    variants: [
      v("受控", "传入 value 与 onChange 完全控制日期。"),
      v("非受控", "使用 defaultValue 作为初始日期，由组件内部维护状态。"),
      v("可清除", "添加清除按钮，清除时回调 null 并将焦点返回触发按钮。"),
      v("日期限制", "通过 minDate、maxDate 与 disabledDates 限制可选日期。"),
      v("尺寸与对齐", "sm / md / lg 三种触发按钮尺寸，日历可对齐 start、center 或 end。"),
    ],
    props: [
      group("DatePicker", [
        p("value / defaultValue", "Date | null", "受控或初始选中的日期。", "null"),
        p("onChange", "(date: Date | null) => void", "选择日期或清除时触发，清除时参数为 null。"),
        p("open / defaultOpen / onOpenChange", "boolean / 处理函数", "控制或监听弹出日历的开关。", "false"),
        p("placeholder", "string", "未选择日期时显示的文本。", '"Pick a date"'),
        p("disabled", "boolean", "禁用触发按钮并阻止打开。", "false"),
        p("invalid", "boolean", "将触发按钮标记为无效并应用错误样式。", "false"),
        p("size", '"sm" | "md" | "lg"', "触发按钮高度：32px、36px 或 40px。", '"md"'),
        p("clearable / clearLabel", "boolean / string", "是否显示清除按钮及其无障碍标签。", 'false / "Clear date"'),
        p("minDate / maxDate", "Date", "可选的最早与最晚日期（包含边界）。"),
        p("disabledDates", "(date: Date) => boolean", "返回 true 时禁用指定日期。"),
        p("weekStartsOn", "0 | 1 | 2 | 3 | 4 | 5 | 6", "每周第一天；0 为周日，1 为周一。", "1"),
        p("locale", "string", "触发按钮文本与日历标签使用的 BCP 47 语言区域。", '"en-US"'),
        p("showOutsideDays", "boolean", "是否在网格中显示相邻月份的日期。", "true"),
        p("format", "(date: Date) => string", "自定义触发按钮上的日期格式。"),
        p("name", "string", "渲染隐藏 input，以 YYYY-MM-DD 格式提交表单值。"),
        p("align", '"start" | "center" | "end"', "弹出层相对触发按钮的对齐方式。", '"start"'),
        p("id / aria-label / aria-describedby / aria-invalid", "原生属性", "透传至触发按钮；可通过 id 关联 Label。"),
      ]),
    ],
    accessibility: [
      "触发按钮带 `aria-haspopup=\"dialog\"` 与 `aria-expanded`，并以格式化后的所选日期作为无障碍名称。",
      "打开弹出层时焦点移入日历中的活动日期；选择日期后关闭，并将焦点返回触发按钮。",
      "键盘支持与 Calendar 一致：方向键按天或周移动，Home/End 移动至本周首尾，PageUp/PageDown 切换月份，配合 Shift 切换年份。",
      "所选日期会以按下状态播报，今天以当前日期播报，禁用日期会播报为不可用。",
    ],
  },
  calendar: {
    usage:
      "Calendar 是可独立使用、支持本地化的月历网格，用于选择单个日期。可在日程页面、侧边栏或自定义日期选择器中内联使用。当日历需要跟随外部状态时控制 `selected` 与 `month`；否则使用 `defaultSelected` 与 `defaultMonth` 非受控使用。",
    variants: [
      v("非受控", "使用 defaultSelected 与 defaultMonth 作为初始值，选择状态由内部管理。"),
      v("受控", "由自身状态驱动 selected、month 与回调。"),
      v("日期限制", "通过 minDate、maxDate 与 disabled 谓词禁用日期。"),
      v("本地化", "设置 locale 与 weekStartsOn 本地化月份、星期与日期朗读文本。"),
      v("页脚", "在网格下方渲染所选日期摘要或快捷操作。"),
    ],
    props: [
      group("Calendar", [
        p("selected / defaultSelected", "Date | null", "受控或初始选中的日期。"),
        p("onSelect", "(date: Date | undefined) => void", "选择日期时触发；点击日期不会传入 undefined，清除请将 selected 设为 null。"),
        p("month / defaultMonth", "Date", "受控或初始显示的月份，仅使用年月。"),
        p("onMonthChange", "(month: Date) => void", "切换月份后触发，参数为新月份的第一天。"),
        p("minDate / maxDate", "Date", "禁用早于 minDate 或晚于 maxDate 的日期，并阻止无法到达的月份切换。"),
        p("disabled", "(date: Date) => boolean", "返回 true 时禁用指定日期。"),
        p("weekStartsOn", "0 | 1 | 2 | 3 | 4 | 5 | 6", "每周第一天；0 为周日，1 为周一。", "1"),
        p("locale", "string", "用于月份、星期与完整日期标签的 BCP 47 语言区域。", '"en-US"'),
        p("showOutsideDays", "boolean", "是否显示相邻月份日期（弱化且可点击）。", "true"),
        p("footer", "ReactNode", "网格下方渲染的可选内容。"),
        p("className / ref / ...props", "HTMLAttributes<HTMLDivElement>", "原生 div 属性与 ref。"),
      ]),
    ],
    accessibility: [
      "表格使用 `role=\"grid\"`，无障碍名称来自可见的月份标题；星期表头为读屏提供完整星期名称。",
      "每个日期按钮都有本地化的完整日期标签（星期、月、日、年），并使用 `aria-pressed` 表示选中、`aria-current=\"date\"` 表示今天、`aria-disabled` 表示禁用。",
      "通过 roving tabindex 保证只有一个日期处于 Tab 顺序中：方向键按天或周移动，Home/End 到本周首尾，PageUp/PageDown 切换月份，Shift+PageUp/PageDown 切换年份。",
      "当 minDate 或 maxDate 使目标月份不可到达时，上一月/下一月按钮会被禁用；月份变化通过礼貌的实时标题播报。",
    ],
  },
  combobox: {
    usage:
      "Combobox 由 Popover 与 Command 组合而成，是可搜索的单选控件。当选项较多、输入过滤比滚动查找更快时使用它。选项支持描述、图标、关键词与禁用状态，并会随着输入即时过滤。",
    variants: [
      v("默认", "按钮触发，展开可搜索的选项列表。"),
      v("可清除", "显示清除按钮，清除时回调 null 并将焦点返回触发按钮。"),
      v("加载中", "显示加载指示器与加载文案，替代选项列表。"),
      v("丰富选项", "每个选项支持描述、前置图标、额外关键词与禁用状态。"),
      v("尺寸", "sm、md、lg 三种触发按钮尺寸，与 Input 高度一致。"),
    ],
    props: [
      group("Combobox", [
        p("options", "ComboboxOption[]", "要展示与过滤的选项列表。", undefined, true),
        p("value / defaultValue", "string | null", "受控或初始选中的选项值。", "null"),
        p("onValueChange", "(value: string | null) => void", "选择选项或清除时触发，清除时参数为 null。"),
        p("open / defaultOpen / onOpenChange", "boolean / 处理函数", "控制或监听弹出层的开关。", "false"),
        p("placeholder", "string", "未选择任何选项时显示的文本。", '"Select an option"'),
        p("searchPlaceholder", "string", "搜索框占位符与无障碍名称。", '"Search…"'),
        p("emptyMessage", "string", "没有选项匹配搜索时显示的内容。", '"No results found."'),
        p("loading / loadingMessage", "boolean / string", "是否显示加载状态与加载提示文本。", 'false / "Loading options…"'),
        p("dialogLabel", "string", "弹出对话框的无障碍名称。", '"Choose an option"'),
        p("disabled / invalid", "boolean", "禁用触发按钮或标记为无效。", "false"),
        p("clearable / clearLabel", "boolean / string", "是否显示清除按钮及清除按钮的无障碍标签。", 'false / "Clear selection"'),
        p("size", '"sm" | "md" | "lg"', "触发按钮高度。", '"md"'),
        p("name", "string", "渲染隐藏 input，以选中值提交表单。"),
        p("align", '"start" | "center" | "end"', "弹出层相对触发按钮的对齐方式。", '"start"'),
        p("id / aria-label / aria-describedby / aria-invalid", "原生属性", "透传至触发按钮。"),
      ]),
      group("ComboboxOption", [
        p("value", "string", "onValueChange 返回的稳定值。", undefined, true),
        p("label", "string", "可见标签与默认搜索文本。", undefined, true),
        p("description", "string", "第二行说明，同时参与搜索匹配。"),
        p("icon", "ReactNode", "选项列表中可选的前置图标。"),
        p("disabled", "boolean", "禁止选择该选项。", "false"),
        p("keywords", "string[]", "可匹配该选项的额外搜索词。"),
      ]),
    ],
    accessibility: [
      "触发按钮带 `aria-expanded` 并打开对话框弹出层。打开后焦点进入搜索框，搜索框采用组合框模式，通过 `aria-activedescendant` 关联当前高亮选项。",
      "ArrowUp/ArrowDown 移动高亮，Enter 选择，Escape 关闭并将焦点返回触发按钮。再次打开时会清空上一次的搜索内容。",
      "每个选项暴露 `role=\"option\"` 与 `aria-selected`；禁用选项使用 `aria-disabled` 且无法选择。",
      "搜索框名称来自 `searchPlaceholder`，弹出对话框名称来自 `dialogLabel`，两者均可自定义以适配本地化。",
    ],
  },
  pagination: {
    usage:
      "Pagination 只负责渲染分页控件，状态完全由你管理，因此可用于服务端组件或配合 URL 查询参数。传入当前 `page` 与 `totalPages`，`onPageChange` 接收请求的页码。组件还导出 `getPaginationItems`，方便使用相同范围逻辑构建自定义分页器。",
    variants: [
      v("首尾页", "默认显示首页与末页；设置 showEdges={false} 只显示当前页附近窗口。"),
      v("相邻页数量", "控制当前页两侧显示的页码按钮数量。"),
      v("仅页码", "设置 showPrevNext={false} 隐藏上一页/下一页箭头。"),
      v("禁用 / 自定义标签", "禁用全部控件，或本地化箭头按钮的无障碍标签。"),
    ],
    props: [
      group("Pagination", [
        p("page", "number", "当前页码（从 1 开始）；超出范围时显示值会被限制在有效范围内。", undefined, true),
        p("totalPages", "number", "总页数；小于 2 时不渲染任何内容。", undefined, true),
        p("onPageChange", "(page: number) => void", "激活其他页码时触发，参数为请求的页码。"),
        p("siblingCount", "number", "当前页两侧显示的页码数量。", "1"),
        p("showEdges", "boolean", "始终显示首页与末页。", "true"),
        p("showPrevNext", "boolean", "显示上一页与下一页箭头按钮。", "true"),
        p("disabled", "boolean", "禁用全部控件。", "false"),
        p("previousLabel / nextLabel", "string", "上一页与下一页按钮的无障碍标签。", '"Go to previous page" / "Go to next page"'),
        p("aria-label / className / ref", "nav 属性", "外层 nav 元素的无障碍名称与样式。", '"Pagination"'),
      ]),
      group("getPaginationItems(page, totalPages, siblingCount?, showEdges?)", [
        p("返回值", 'Array<number | "ellipsis-start" | "ellipsis-end">', "页码与逻辑省略号标记；如果间隔中只缺少一个页码，会直接显示该页码而不是省略号。"),
      ]),
    ],
    accessibility: [
      "外层 `<nav>` 默认带有“Pagination”无障碍标签，可通过 `aria-label` 重命名。",
      "当前页按钮使用 `aria-current=\"page\"`；每个页码按钮都有描述性标签（“第 5 页”）。",
      "上一页与下一页按钮会在首页和末页自动禁用，并带有读屏标签。",
      "按钮使用原生键盘激活并提供可见焦点环；省略号对辅助技术隐藏。",
    ],
  },
  "context-menu": {
    usage:
      "ContextMenu 在右键点击、长按或按下菜单键时于指针位置打开。菜单项与 DropdownMenu 一致：普通操作、复选项、单选项、分组、标签、快捷键与子菜单。复选项和单选项默认保持菜单打开，可用 `closeOnSelect` 让选择后关闭。",
    variants: [
      v("Item", "操作行，可选图标、快捷键、inset 缩进与危险色变体。"),
      v("CheckboxItem / RadioGroup", "支持受控或非受控状态的切换选项。"),
      v("子菜单", "通过悬停或 ArrowRight 打开的嵌套操作。"),
      v("Label / Separator / Shortcut", "较长菜单的结构划分与键盘提示。"),
    ],
    props: [
      group("ContextMenu（Root）/ ContextMenuTrigger", [
        p("asChild（Trigger）", "boolean", "将右键菜单行为附加到自定义元素上；非按钮触发元素请设置 tabIndex={0} 以便键盘访问。", "false"),
        p("modal", "boolean", "打开时锁定页面滚动并阻止外部交互。", "true"),
      ]),
      group("ContextMenuContent", [
        p("container", "HTMLElement | null", "传送目标，默认使用 PortalContainerProvider，再回退到 document.body。"),
        p("collisionPadding", "number", "发生平移时与视口边缘保持的距离。", "8"),
        p("className", "string", "面板宽度默认 192px，可使用工具类调整尺寸与样式。"),
      ]),
      group("ContextMenuItem / ContextMenuCheckboxItem / ContextMenuRadioItem", [
        p("inset", "boolean", "让普通菜单项与带指示器的行对齐。", "false"),
        p("variant（Item）", '"default" | "destructive"', "危险操作使用危险色样式。", '"default"'),
        p("checked / defaultChecked / onCheckedChange", "复选框状态", "受控或非受控的复选状态。", "false"),
        p("value（RadioItem）", "string", "在 ContextMenuRadioGroup 中被选中的值。", undefined, true),
        p("closeOnSelect", "boolean", "切换或选择后关闭菜单。", "false"),
      ]),
      group("ContextMenuRadioGroup / Sub 组件 / Label / Separator / Shortcut", [
        p("value / defaultValue / onValueChange（RadioGroup）", "string / 处理函数", "受控或非受控的当前选中值。"),
        p("ContextMenuSub / SubTrigger / SubContent", "组件", "嵌套子菜单，行为与 DropdownMenu 一致；SubContent 支持 container。"),
        p("inset（Label / SubTrigger）", "boolean", "缩进以与带指示器的行对齐。", "false"),
      ]),
    ],
    accessibility: [
      "右键点击、长按以及键盘菜单键（Shift+F10 或菜单键）都可以在聚焦元素处打开菜单。",
      "菜单使用 `role=\"menu\"` 及 menuitem、menuitemcheckbox、menuitemradio 角色；`aria-checked` 反映复选框与单选框状态。",
      "方向键在可用项之间移动，ArrowRight 打开子菜单，ArrowLeft 关闭子菜单，Enter/空格激活菜单项，Escape 关闭整个菜单并恢复焦点。",
      "请为非按钮触发元素设置 `tabIndex={0}`，确保仅使用键盘的用户可以先聚焦再打开菜单。",
    ],
  },
  "navigation-menu": {
    usage:
      "NavigationMenu 用于构建带悬浮面板的站点头部导航，所有面板共享同一个带动画的视口。面板使用 `NavigationMenuTrigger`，直接链接使用 `NavigationMenuLink`。它适合包含丰富菜单的产品导航；由按钮触发的操作列表请使用 DropdownMenu。",
    variants: [
      v("直接链接", "不带面板的简单 NavigationMenuLink 项。"),
      v("悬浮面板", "Trigger 与 Content 成对出现，在共享动画视口中展示。"),
      v("丰富内容", "面板可以放置任意布局：链接网格、描述、图标或推荐卡片。"),
      v("路由集成", "使用 NavigationMenuLink asChild 渲染 Next.js Link 或其他路由链接。"),
    ],
    props: [
      group("NavigationMenu（Root）", [
        p("children", "ReactNode", "通常为 NavigationMenuList；动画视口会自动渲染。", undefined, true),
        p("orientation", '"horizontal" | "vertical"', "导航方向与方向键轴向。", '"horizontal"'),
        p("delayDuration", "number", "悬停后打开菜单的延迟毫秒数。", "100"),
        p("skipDelayDuration", "number", "在触发项之间移动时立即打开的窗口时间。", "300"),
        p("className / aria-label / ref", "nav 属性", "根导航地标的样式与无障碍名称。"),
      ]),
      group("NavigationMenuList / Item / Trigger", [
        p("NavigationMenuTrigger", "按钮组件", "打开并关闭相邻的 NavigationMenuContent，自带旋转箭头。"),
        p("className", "string", "自定义胶囊式列表、菜单项间距或触发按钮外观。"),
      ]),
      group("NavigationMenuContent / NavigationMenuLink", [
        p("className（Content）", "string", "面板内容容器，根据子元素自动计算尺寸。"),
        p("asChild（Link）", "boolean", "渲染路由链接或自定义锚点，同时保留导航链接样式。", "false"),
        p("href / onClick / target / rel", "锚点属性", "原生链接属性；组件默认渲染 `<a>`。"),
      ]),
    ],
    accessibility: [
      "渲染 `<nav>` 地标与列表项；触发按钮带 `aria-expanded` 与 `aria-controls`，激活面板会被播报。",
      "按 Enter、空格或 ArrowDown 打开面板；ArrowLeft/ArrowRight 在顶层项之间移动，ArrowDown 进入已打开的面板，Escape 关闭并将焦点返回触发按钮。",
      "悬停其他触发按钮时，共享视口会以平滑的宽高过渡移动；在减少动态效果偏好下过渡会被禁用。",
      "使用 `aria-label` 区分页面中的多个导航地标，并用 `asChild` 保留 Next.js Link 的客户端导航。",
    ],
  },
  slider: {
    usage:
      "Slider 用于选择单个数值或一个范围。传入单元素数组表示单滑块，传入双元素数组表示范围。需要格式化读数时使用受控 `value` 与 `onValueChange`；简单场景可使用 `defaultValue`。请始终通过 `aria-label` 或 `thumbLabels` 提供无障碍名称。",
    variants: [
      v("单值", "单个滑块，例如音量或透明度。"),
      v("范围", "传入多个值并配合 thumbLabels 使用多个滑块。"),
      v("尺寸", "sm 与 md 两种轨道和滑块尺寸。"),
      v("垂直 / 禁用", "设置 orientation=\"vertical\" 可实现垂直控制；禁用后阻止指针与键盘修改。"),
    ],
    props: [
      group("Slider", [
        p("value / defaultValue", "number[]", "受控或初始滑块值；数组长度决定滑块数量。"),
        p("onValueChange", "(value: number[]) => void", "通过指针或键盘修改数值时触发。"),
        p("onValueCommit", "(value: number[]) => void", "一次交互结束时触发。"),
        p("min / max / step", "number", "范围边界与步长。", "0 / 100 / 1"),
        p("size", '"sm" | "md"', "轨道粗细与滑块大小。", '"md"'),
        p("orientation", '"horizontal" | "vertical"', "滑块方向。", '"horizontal"'),
        p("disabled", "boolean", "禁用指针与键盘交互。", "false"),
        p("thumbLabels", "string[]", "每个滑块的无障碍名称；未提供时回退到 aria-label，范围滑块会自动附加最小值/最大值后缀。"),
        p("aria-label", "string", "单滑块的无障碍名称，或范围滑块名称的基础文本。"),
        p("className / ref", "原生属性", "自定义根元素样式并访问该元素。"),
      ]),
    ],
    accessibility: [
      "每个滑块都是可聚焦的 `role=\"slider\"`，带 `aria-valuemin`、`aria-valuemax` 与 `aria-valuenow`；`thumbLabels` 可为范围滑块分别命名。",
      "方向键按一步修改数值，PageUp/PageDown 按十步修改，Home/End 跳到最小值或最大值。",
      "禁用时根元素与滑块都会暴露 `data-disabled`，滑块从 Tab 顺序中移除。",
      "范围滑块请在标签中说明每个滑块的含义，例如“最低价格”和“最高价格”。",
    ],
  },
  progress: {
    usage:
      "Progress 用于展示任务完成情况。传入 0 到 100 的数值显示确定进度；省略 `value`（或传入 `null`）显示不确定进度的动画。已知总量时使用确定进度，等待估算结果时使用不确定进度。",
    variants: [
      v("确定进度", "强调色填充按百分比缩放并平滑过渡。"),
      v("不确定进度", "无法衡量完成度时使用的滑动片段。"),
      v("sm / md", "4px 或 6px 的轨道高度。"),
    ],
    props: [
      group("Progress", [
        p("value", "number | null", "0 到 100 的完成度（超出范围会被限制）；省略或 null 表示不确定进度。"),
        p("size", '"sm" | "md"', "轨道粗细：4px 或 6px。", '"md"'),
        p("aria-label / aria-labelledby", "string", "描述所衡量任务的无障碍名称。"),
        p("className / ref", "原生属性", "自定义根轨道样式并访问该元素。"),
      ]),
    ],
    accessibility: [
      "确定进度渲染 `role=\"progressbar\"`，并提供 `aria-valuenow`、`aria-valuemin` 与 `aria-valuemax`。",
      "不确定进度省略 `aria-valuenow` 并暴露 `data-state=\"indeterminate\"`，读屏会播报未知数值。",
      "通过 `aria-label` 或 `aria-labelledby` 为进度条命名，并搭配显示相同数值的可见文字。",
      "不确定进度的动画会被全局减少动态效果规则关闭。",
    ],
  },
  "scroll-area": {
    usage:
      "ScrollArea 在保留原生滚动行为的同时，提供跨浏览器一致且跟随主题的滚动条。请为根元素设置高度或最大高度以及宽度。可选择 `vertical`、`horizontal` 或 `both` 滚动条，并通过 `type` 控制滚动条的显示时机。",
    variants: [
      v('type="hover"', "悬停或滚动时显示滚动条，默认值。"),
      v('type="auto"', "仅在内容溢出时显示滚动条。"),
      v('type="scroll"', "内容可滚动时保持滚动条可见。"),
      v('type="always"', "始终渲染滚动条。"),
      v("方向", "支持 vertical、horizontal 或 both。"),
    ],
    props: [
      group("ScrollArea", [
        p("orientation", '"vertical" | "horizontal" | "both"', "渲染哪些自定义滚动条。", '"vertical"'),
        p("type", '"hover" | "scroll" | "auto" | "always"', "滚动条的显示时机。", '"hover"'),
        p("scrollHideDelay", "number", "hover/scroll 模式下滚动条隐藏前的延迟毫秒数。", "600"),
        p("dir", '"ltr" | "rtl"', "水平滚动的阅读方向。"),
        p("className / ref / ...props", "HTMLAttributes<HTMLDivElement>", "在根元素上设置高度、宽度、边框与圆角，其余属性透传到根元素。"),
      ]),
    ],
    accessibility: [
      "使用原生溢出滚动，方向键、PageUp/PageDown、Home/End 以及触摸手势均可正常工作。",
      "视口为键盘用户提供可见焦点环；当滚动区域是独立区块时，请添加 `role=\"region\"` 与 `aria-label`。",
      "滚动条滑块为指针用户提供更大的不可见命中区域，同时保持视觉纤细。",
      "避免让可聚焦内容完全处于可见区域之外且无法通过滚动到达。",
    ],
  },
};
