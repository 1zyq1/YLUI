import { group, p, v, type LocalizedDocContent } from "./helpers";

export const zhP1Docs: Record<string, LocalizedDocContent> = {
  dialog: {
    usage:
      "Dialog 用于需要用户专注完成的任务，例如编辑资料或确认信息。需要响应关闭事件时使用 `open` 与 `onOpenChange` 受控模式，否则可直接搭配 `DialogTrigger` 非受控使用。每个对话框必须包含 `DialogTitle`，并建议提供 `DialogDescription`。",
    variants: [
      v("非受控", "使用 DialogTrigger 打开，使用 DialogClose 关闭。"),
      v("受控", "由 React 状态驱动开关，适合多步骤流程。"),
      v("showCloseButton={false}", "隐藏右上角关闭按钮，仅保留自定义底部操作。"),
      v("嵌套 / 自定义容器", "使用 PortalContainerProvider 或 container 属性指定传送目标。"),
    ],
    props: [
      group("Dialog（Root）", [
        p("open", "boolean", "受控打开状态。"),
        p("defaultOpen", "boolean", "非受控初始状态。", "false"),
        p("onOpenChange", "(open: boolean) => void", "对话框请求打开或关闭时触发。"),
        p("modal", "boolean", "锁定页面滚动，并使页面其余部分不可交互。", "true"),
      ]),
      group("DialogTrigger / DialogClose / DialogPortal / DialogOverlay", [
        p("asChild", "boolean", "将属性合并到 Button 等子元素上。", "false"),
        p("container", "HTMLElement | null", "DialogPortal 的传送目标；DialogContent 会自动使用 PortalContainerProvider。"),
      ]),
      group("DialogContent", [
        p("showCloseButton", "boolean", "是否渲染右上角内置关闭按钮。", "true"),
        p("closeLabel", "string", "内置关闭按钮的无障碍标签。", '"Close"'),
        p("container", "HTMLElement | null", "传送目标，优先级高于 PortalContainerProvider，最后回退到 document.body。"),
        p("onOpenAutoFocus / onCloseAutoFocus / onEscapeKeyDown", "事件处理函数", "Radix 提供的焦点与键盘钩子，可自定义打开、关闭行为。"),
        p("className / ref / ...props", "DialogContent 属性", "自定义宽度、内边距与动画；默认最大宽度 480px、12px 圆角。"),
      ]),
      group("DialogHeader / DialogFooter / DialogTitle / DialogDescription", [
        p("className", "string", "布局工具类会与内置的头部、底部与排版样式合并。"),
      ]),
    ],
    accessibility: [
      "需要 `DialogTitle` 提供无障碍名称；同时提供 `DialogDescription` 或显式 `aria-describedby`，否则 Radix 会在开发环境给出警告。",
      "打开时焦点移入对话框并被限制在其中，关闭后返回触发元素。",
      "按 Escape 或点击遮罩都会请求关闭，内置关闭按钮使用可本地化的 `closeLabel`。",
      "模态打开期间背景内容不可交互，页面滚动被锁定。",
    ],
  },
  "alert-dialog": {
    usage:
      "AlertDialog 用于中断用户以确认破坏性或不可逆操作。与 Dialog 不同，点击遮罩不会关闭它——用户必须选择取消、确认或按 Escape。默认焦点落在 `AlertDialogCancel` 上，这是最安全的选择。",
    variants: [
      v("危险操作确认", "默认操作按钮使用 destructive 变体。"),
      v("自定义操作布局", "为 AlertDialogAction 与 AlertDialogCancel 传入 `variant` 或 `asChild`。"),
      v("受控模式", "当确认结果会影响其他状态时，使用 open 与 onOpenChange。"),
    ],
    props: [
      group("AlertDialog（Root）", [
        p("open", "boolean", "受控打开状态。"),
        p("defaultOpen", "boolean", "非受控初始状态。", "false"),
        p("onOpenChange", "(open: boolean) => void", "对话框请求打开或关闭时触发。"),
      ]),
      group("AlertDialogContent", [
        p("container", "HTMLElement | null", "传送目标，默认使用 PortalContainerProvider，再回退到 document.body。"),
        p("className", "string", "内容默认宽度 440px，可使用工具类调整间距。"),
      ]),
      group("AlertDialogAction", [
        p("variant", "Button 变体", "非 asChild 模式下应用的按钮样式。", '"destructive"'),
        p("asChild", "boolean", "使用自定义按钮作为确认操作。", "false"),
        p("onClick", "(event: MouseEvent) => void", "执行确认逻辑，之后对话框关闭。"),
      ]),
      group("AlertDialogCancel", [
        p("variant", "Button 变体", "非 asChild 模式下应用的按钮样式。", '"outline"'),
        p("asChild", "boolean", "使用自定义按钮作为取消操作。", "false"),
      ]),
      group("Header / Footer / Title / Description / Trigger / Overlay / Portal", [
        p("...props", "Radix 原语属性", "透传给对应的 Radix UI 原语，并附加 YLUI 样式。"),
      ]),
    ],
    accessibility: [
      "渲染 `role=\"alertdialog\"`；请用清晰的问句作为标题，并在描述中说明后果。",
      "初始焦点位于 `AlertDialogCancel`，降低误确认的风险。",
      "点击遮罩不会关闭；按 Escape 或取消按钮会关闭且不执行确认操作。",
      "确认按钮请使用明确的危险措辞（例如“删除工作区”），而不是笼统的“确定”。",
    ],
  },
  "dropdown-menu": {
    usage:
      "DropdownMenu 从触发元素展开操作或选项列表。普通菜单项用于一次性命令，复选菜单项用于开关，单选组用于单项选择。复选项和单选项默认保持菜单打开，方便连续修改多项；传入 `closeOnSelect` 可在选择后关闭菜单。",
    variants: [
      v("Item", "标准操作行，可选快捷键、图标与危险色。"),
      v("CheckboxItem", "带指示器的开关行，支持受控与非受控状态。"),
      v("RadioGroup / RadioItem", "带圆点指示器的单项选择组。"),
      v("Label / Separator / Shortcut", "分组标题、分隔线与右对齐的键盘提示。"),
      v("Sub / SubTrigger / SubContent", "通过悬停、点击或 ArrowRight 打开的嵌套子菜单。"),
    ],
    props: [
      group("DropdownMenu（Root）", [
        p("open", "boolean", "受控打开状态。"),
        p("defaultOpen", "boolean", "非受控初始状态。", "false"),
        p("onOpenChange", "(open: boolean) => void", "菜单打开或关闭时触发。"),
        p("modal", "boolean", "锁定页面滚动并阻止菜单外交互。", "true"),
      ]),
      group("DropdownMenuTrigger / DropdownMenuContent", [
        p("asChild（Trigger）", "boolean", "将菜单行为附加到自定义 Button 上。", "false"),
        p("container（Content）", "HTMLElement | null", "传送目标，默认使用 PortalContainerProvider，再回退到 document.body。"),
        p("sideOffset", "number", "触发元素与菜单之间的间距。", "6"),
        p("side / align / collisionPadding", "Radix popper 属性", "弹出位置与碰撞处理，collisionPadding 默认为 8。"),
      ]),
      group("DropdownMenuItem", [
        p("inset", "boolean", "让文字与带指示器的行对齐缩进。", "false"),
        p("variant", '"default" | "destructive"', "危险操作行使用危险色与浅色高亮。", '"default"'),
        p("onSelect", "(event: Event) => void", "选中菜单项时触发；调用 event.preventDefault() 可保持菜单打开。"),
        p("disabled", "boolean", "阻止选择，并在键盘导航时跳过该项。", "false"),
      ]),
      group("DropdownMenuCheckboxItem", [
        p("checked", 'boolean | "indeterminate"', "受控状态。"),
        p("defaultChecked", "boolean", "非受控初始状态。", "false"),
        p("onCheckedChange", '(checked: boolean | "indeterminate") => void', "状态变化时触发。"),
        p("closeOnSelect", "boolean", "切换后是否关闭菜单；默认 false 以支持多选操作。", "false"),
      ]),
      group("DropdownMenuRadioGroup / DropdownMenuRadioItem", [
        p("value（Group）", "string", "受控选中值。"),
        p("defaultValue（Group）", "string", "非受控初始选中值。"),
        p("onValueChange（Group）", "(value: string) => void", "选中的单选项变化时触发。"),
        p("value（Item）", "string", "该单选项代表的值。", undefined, true),
        p("closeOnSelect（Item）", "boolean", "选择后是否关闭菜单。", "false"),
      ]),
      group("Sub 组件、Label、Separator、Shortcut", [
        p("inset（SubTrigger / Label）", "boolean", "缩进以与带指示器的行对齐。", "false"),
        p("container（SubContent）", "HTMLElement | null", "嵌套子菜单面板的传送目标。"),
        p("DropdownMenuShortcut", "span 属性", "右对齐的弱化等宽键盘提示。"),
      ]),
    ],
    accessibility: [
      "触发元素带有 `aria-haspopup=\"menu\"` 与 `aria-expanded`；列表使用 `role=\"menu\"` 及 menuitem、menuitemcheckbox、menuitemradio 角色。",
      "按 Enter、空格或 ArrowDown 打开菜单并聚焦第一个可用项；方向键在菜单项间移动并循环，Escape 关闭并让焦点返回触发元素。",
      "键入字母可跳转到以该字符开头的菜单项；禁用项会被朗读但跳过选择。",
      "子菜单可通过 ArrowRight、悬停或点击打开；ArrowLeft 或 Escape 关闭子菜单并回到其触发项。",
    ],
  },
  select: {
    usage:
      "Select 让用户从列表中选择一项。支持分组选项、标签、分隔线、滚动与首字母检索。当选项较多且选中值应保持紧凑时使用 Select；若希望所有选项直接可见，请使用 RadioGroup。",
    variants: [
      v("默认", "带占位符的受控或非受控单选。"),
      v("分组", "使用 SelectGroup、SelectLabel 与 SelectSeparator 组织结构化长列表。"),
      v("尺寸", "通过 size 设置 32px、36px 或 40px 的触发按钮高度。"),
      v("禁用 / 无效", "禁用整个控件，或在触发按钮上显示错误状态。"),
    ],
    props: [
      group("Select（Root）", [
        p("value / defaultValue", "string", "受控或初始选中值。"),
        p("onValueChange", "(value: string) => void", "选中值变化时触发。"),
        p("open / defaultOpen / onOpenChange", "boolean / 处理函数", "控制列表框的打开状态。"),
        p("disabled", "boolean", "禁用整个选择器。", "false"),
        p("name / required", "表单属性", "标识表单字段并启用原生校验。"),
      ]),
      group("SelectTrigger", [
        p("size", '"sm" | "md" | "lg"', "触发按钮高度：32px、36px 或 40px。", '"md"'),
        p("invalid", "boolean", "设置 aria-invalid 并应用错误样式。", "false"),
        p("disabled", "boolean", "阻止打开选择器。", "false"),
        p("className / id / ref", "button 属性", "通过 id 关联 Label，并按需自定义触发按钮样式。"),
      ]),
      group("SelectContent / SelectItem / SelectValue", [
        p("container（Content）", "HTMLElement | null", "传送目标，默认使用 PortalContainerProvider，再回退到 document.body。"),
        p("position / sideOffset / collisionPadding", "Radix Select 属性", "浮层定位；默认 popper、6、8，并自动匹配触发按钮宽度。", '"popper", 6, 8'),
        p("value（Item）", "string", "选中该选项时上报的值。", undefined, true),
        p("disabled（Item）", "boolean", "禁止选择该选项。", "false"),
        p("textValue（Item）", "string", "当 children 不是纯文本时用于首字母检索的纯文本值。"),
        p("placeholder（Value）", "string", "未选择任何值时显示的占位文字。"),
      ]),
    ],
    accessibility: [
      "触发按钮是带 `aria-expanded` 与 `aria-controls` 的组合框；弹出层是包含 `aria-selected` 选项的列表框。",
      "按 Enter、空格或 ArrowDown 打开列表；方向键移动高亮，键入字符按首字母检索，Enter 选择，Escape 关闭。",
      "使用键盘打开时，焦点会移入当前选中项（或第一项）；关闭后焦点返回触发按钮。",
      "禁用选项使用 `aria-disabled`，并在键盘导航时被跳过。",
    ],
  },
  popover: {
    usage:
      "Popover 在触发元素旁显示可交互的丰富内容，例如表单、筛选器、颜色选择器或补充详情。与 Tooltip 不同，它的内容可以接收焦点和指针输入。请使用 `aria-label` 或 `aria-labelledby` 为内容面板提供无障碍名称。",
    variants: [
      v("非受控", "通过 PopoverTrigger 打开和关闭。"),
      v("受控", "由状态管理开关，便于协调多个交互。"),
      v("弹出位置", "使用 side、align 与 sideOffset 定位，并通过碰撞检测保持在视口内。"),
      v("PopoverAnchor / PopoverClose", "锚定到其他元素，或在面板内部关闭。"),
    ],
    props: [
      group("Popover（Root）", [
        p("open", "boolean", "受控打开状态。"),
        p("defaultOpen", "boolean", "非受控初始状态。", "false"),
        p("onOpenChange", "(open: boolean) => void", "气泡请求打开或关闭时触发。"),
        p("modal", "boolean", "为 true 时锁定页面滚动并使外部内容不可交互。", "false"),
      ]),
      group("PopoverTrigger / PopoverAnchor / PopoverClose", [
        p("asChild", "boolean", "将行为合并到子元素上。", "false"),
        p("PopoverAnchor", "组件", "将面板锚定到触发元素之外的另一个元素。"),
      ]),
      group("PopoverContent", [
        p("container", "HTMLElement | null", "传送目标，默认使用 PortalContainerProvider，再回退到 document.body。"),
        p("side / align / sideOffset", "Radix popper 属性", "相对触发元素的定位；默认 align 为 center，sideOffset 为 6。", 'align "center"，sideOffset 6'),
        p("collisionPadding", "number", "翻转或平移时与视口边缘保持的距离。", "8"),
        p("role", "string", "面板的 ARIA 角色，默认 dialog；请配合 aria-label 或 aria-labelledby 使用。", '"dialog"'),
        p("className", "string", "宽度默认 288px、内边距 16px，可使用工具类覆盖。"),
      ]),
    ],
    accessibility: [
      "内容渲染为 `role=\"dialog\"`；请提供 `aria-label` 或 `aria-labelledby` 为面板命名。",
      "按 Escape 关闭气泡并将焦点返回触发元素；点击外部也会关闭。",
      "焦点可以在面板内的表单控件间自由移动；需要阻止外部交互时使用 `modal`。",
      "不要把关键信息只放在 Popover 中；它可以被关闭，也不一定会被发现。",
    ],
  },
  tooltip: {
    usage:
      "Tooltip 在悬停或键盘聚焦时显示简短的、非交互式提示。请在应用外层包裹一次 `TooltipProvider`，并组合 `Tooltip`、`TooltipTrigger` 与 `TooltipContent`。提示只是对无障碍名称的补充，绝不能替代名称本身。",
    variants: [
      v("弹出位置", "在 TooltipContent 上设置 side、align 与 sideOffset；发生碰撞时会自动翻转。"),
      v("延迟", "通过 TooltipProvider 或单个 Tooltip 控制 delayDuration 与 skipDelayDuration。"),
      v("富内容", "TooltipContent 接受 ReactNode，例如带快捷键的标签。"),
    ],
    props: [
      group("TooltipProvider", [
        p("delayDuration", "number", "提示打开前的延迟毫秒数；200–300ms 响应更自然。", "700"),
        p("skipDelayDuration", "number", "在多个触发元素间移动时立即打开的窗口时间。", "300"),
        p("disableHoverableContent", "boolean", "阻止指针移入提示内容而不关闭提示。", "false"),
      ]),
      group("Tooltip（Root）/ TooltipTrigger", [
        p("open / defaultOpen / onOpenChange", "boolean / 处理函数", "控制或监听单个提示的开关。"),
        p("delayDuration", "number", "覆盖 Provider 的延迟设置。"),
        p("asChild（Trigger）", "boolean", "将悬停与聚焦处理附加到 Button 或其他可聚焦元素。", "false"),
      ]),
      group("TooltipContent", [
        p("container", "HTMLElement | null", "传送目标，默认使用 PortalContainerProvider，再回退到 document.body。"),
        p("side / align / sideOffset", "Radix popper 属性", "相对触发元素的定位，碰撞时自动翻转；默认 sideOffset 为 6。", "sideOffset 6"),
        p("collisionPadding", "number", "与视口边缘保持的最小距离。", "8"),
      ]),
    ],
    accessibility: [
      "触发元素通过 `aria-describedby` 与提示关联，读屏会朗读提示，但不会改变触发元素的名称。",
      "提示在键盘聚焦时同样显示；按 Escape 可关闭当前提示且不移动焦点。",
      "提示内容应简短纯文本，不要在其中放置链接、按钮等交互元素。",
      "始终为触发元素保留无障碍名称（图标按钮使用 `aria-label`），Tooltip 只作补充。",
    ],
  },
  tabs: {
    usage:
      "Tabs 将相关内容组织为一次只显示一个的面板。为 `TabsList`、`TabsTrigger` 与 `TabsContent` 设置匹配的 `value`。Tabs 适合设置项和预览切换；当用户需要并排比较多个面板时请避免使用。",
    variants: [
      v("水平", "默认的分段式标签栏，位于面板上方。"),
      v("垂直", "在 Tabs 上设置 orientation=\"vertical\"，并将 TabsList 样式设为纵向。"),
      v("禁用", "禁用单个触发按钮，同时其面板仍可通过程序访问。"),
      v("受控", "使用 value 与 onValueChange 与其他界面状态联动。"),
    ],
    props: [
      group("Tabs（Root）", [
        p("value / defaultValue", "string", "受控或初始激活的标签值。"),
        p("onValueChange", "(value: string) => void", "激活标签变化时触发。"),
        p("orientation", '"horizontal" | "vertical"', "方向键轴向与 aria-orientation。", '"horizontal"'),
        p("activationMode", '"automatic" | "manual"', "方向键聚焦时是否立即激活标签，manual 需要 Enter/空格确认。", '"automatic"'),
      ]),
      group("TabsList / TabsTrigger / TabsContent", [
        p("value（Trigger / Content）", "string", "关联触发按钮及其面板。", undefined, true),
        p("disabled（Trigger）", "boolean", "禁止激活该标签。", "false"),
        p("forceMount（Content）", "boolean", "保持非激活面板挂载并由 Radix 隐藏。", "false"),
        p("className / ref", "原生属性", "自定义各部分样式并访问底层元素。"),
      ]),
    ],
    accessibility: [
      "标签列表通过 `aria-label` 或 `aria-labelledby` 命名；每个触发按钮使用 `role=\"tab\"` 并带 `aria-selected` 与 `aria-controls`。",
      "左右方向键（垂直标签为上下方向键）在可用标签间循环移动，Home 与 End 跳到首尾标签。",
      "自动激活模式下，移动焦点即选中标签并显示面板；激活面板带 `role=\"tabpanel\"` 并由对应触发按钮命名。",
      "默认情况下非激活面板会被卸载，禁用标签会被键盘导航跳过。",
    ],
  },
  toast: {
    usage:
      "Toast 在不阻塞页面的前提下告知操作结果。在应用中包裹 `ToastProvider`，再调用 `useToast()` 推入通知。通知支持标题、描述、四种状态色调、单个操作按钮、自动关闭与滑动关闭，并在悬停或聚焦时暂停计时。",
    variants: [
      v("default", "不带图标的中性通知。"),
      v("success / error / warning / info", "带对应图标与强调色的状态色调。"),
      v("操作按钮", "添加一个“撤销”或“查看详情”等操作按钮。"),
      v("时长 / 滑动方向", "可为单条通知设置时长；滑动方向在 Provider 上配置。"),
    ],
    props: [
      group("ToastProvider", [
        p("children", "ReactNode", "应用内容；Provider 会自动渲染通知视口。", undefined, true),
        p("duration", "number", "默认自动关闭延迟（毫秒）。", "5000"),
        p("maxToasts", "number", "最多同时显示的通知数量，超出时先移除最旧的一条。", "4"),
        p("swipeDirection", '"right" | "left" | "up" | "down"', "滑动关闭通知的方向。", '"right"'),
        p("closeLabel", "string", "内置关闭按钮的无障碍标签。", '"Close"'),
        p("viewportLabel", "string", "通知视口区域的无障碍标签。", '"Notifications"'),
      ]),
      group("useToast()", [
        p("toast(options)", "(options: ToastOptions) => string", "推入一条通知并返回其生成的 id。"),
        p("dismiss(id?)", "(id?: string) => void", "按 id 关闭单条通知；省略参数时关闭全部通知。"),
      ]),
      group("ToastOptions", [
        p("title", "string", "简短、易扫读的标题。", undefined, true),
        p("description", "string", "可选的补充说明。"),
        p("variant", '"default" | "success" | "error" | "warning" | "info"', "视觉色调与图标。", '"default"'),
        p("duration", "number", "覆盖 Provider 的默认时长（仅对当前通知生效）。"),
        p("action", "{ label: string; onClick?: () => void; altText?: string }", "可选的单个操作按钮；执行后通知关闭。"),
      ]),
    ],
    accessibility: [
      "通知在带标签的视口区域中渲染，以礼貌方式播报，不会抢走用户当前任务的焦点。",
      "关闭按钮和操作按钮均可通过键盘访问；通知被悬停或聚焦时自动关闭计时暂停。",
      "不要把关键或时效性信息只放在 Toast 中，它会自动消失。",
      "当操作按钮的可见文字脱离上下文后有歧义时（例如两个不同的“查看”），请提供 `altText`。",
    ],
  },
  accordion: {
    usage:
      "Accordion 将多个可折叠区域堆叠起来，按需展开详情。设置 `type=\"single\"` 时只允许展开一项，再加上 `collapsible` 可完全收起；设置 `type=\"multiple\"` 可同时展开多项。使用 `value`/`onValueChange` 实现受控模式。",
    variants: [
      v('type="single"', "同一时间只能展开一项。"),
      v('type="single" collapsible', "允许收起当前展开项。"),
      v('type="multiple"', "可同时展开多项；value 为字符串数组。"),
      v("禁用项", "适合暂不可用的区域，会在键盘导航时被跳过。"),
    ],
    props: [
      group("Accordion（Root）", [
        p("type", '"single" | "multiple"', "允许展开一项还是多项。", undefined, true),
        p("collapsible", "boolean", "single 模式下允许收起已展开项。", "false"),
        p("value / defaultValue", "string | string[]", "受控或初始展开项的值。"),
        p("onValueChange", "(value: string | string[]) => void", "展开项变化时触发。"),
        p("disabled", "boolean", "禁用所有展开项。", "false"),
      ]),
      group("AccordionItem / AccordionTrigger / AccordionContent", [
        p("value（Item）", "string", "该区域的唯一标识。", undefined, true),
        p("disabled（Item）", "boolean", "禁止切换该区域。", "false"),
        p("AccordionHeader", "组件", "将每个触发按钮包裹在标题元素中，保持文档结构。"),
        p("AccordionContent", "组件", "带内置高度过渡动画的面板，并支持减少动态效果。"),
      ]),
    ],
    accessibility: [
      "每个触发按钮都有 `aria-expanded` 与 `aria-controls`，面板由对应触发按钮命名。",
      "Enter 与空格切换当前项；ArrowDown/ArrowUp 在触发按钮间移动，Home/End 跳到首尾，禁用项会被跳过。",
      "触发按钮文字应简洁明确，方便用户通过浏览问题或章节标题快速定位。",
      "展开/收起动画基于实际内容高度，并在用户偏好减少动态效果时禁用。",
    ],
  },
  command: {
    usage:
      "Command 是基于 cmdk 的可搜索命令菜单。将 `CommandInput`、`CommandList`、`CommandEmpty`、`CommandGroup` 与 `CommandItem` 组合使用。过滤、排序、选择与键盘导航开箱即用，非常适合命令面板与可搜索选择器。",
    variants: [
      v("内联", "嵌入页面、气泡或对话框中。"),
      v("分组", "使用 CommandGroup 标题与 CommandSeparator 整理结果。"),
      v("自定义过滤", "传入 filter 与 shouldFilter={false} 实现服务端或自定义匹配。"),
      v("加载中", "异步获取选项时渲染 CommandLoading。"),
    ],
    props: [
      group("Command（Root）", [
        p("label", "string", "命令菜单及其输入框的无障碍标签。"),
        p("shouldFilter", "boolean", "自行过滤选项时关闭内置过滤。", "true"),
        p("filter", "(value, search, keywords) => number", "自定义评分函数，返回 0–1。"),
        p("loop", "boolean", "键盘导航到列表首尾时是否循环。", "false"),
        p("value / defaultValue / onValueChange", "string / 处理函数", "控制当前高亮的菜单项。"),
        p("vimBindings", "boolean", "启用 Ctrl+N/J/P/K 导航快捷键。", "true"),
      ]),
      group("CommandInput / CommandList / CommandEmpty", [
        p("placeholder / value / onValueChange（Input）", "原生输入属性", "搜索文本，支持受控与非受控模式。"),
        p("label（List）", "string", "列表框的无障碍标签。", '"Suggestions"'),
        p("CommandEmpty", "组件", "仅当没有选项匹配当前搜索时渲染。"),
      ]),
      group("CommandGroup / CommandItem / CommandSeparator / CommandShortcut", [
        p("heading（Group）", "ReactNode", "可选的选项组标题，显示在选项上方。"),
        p("value（Item）", "string", "用于过滤并传给 onSelect 的唯一值，默认取文本内容。"),
        p("keywords（Item）", "string[]", "过滤时可匹配的额外关键词。"),
        p("onSelect（Item）", "(value: string) => void", "点击、轻触或按 Enter 激活该项时触发。"),
        p("disabled（Item）", "boolean", "阻止选择，并在键盘导航时跳过。", "false"),
        p("CommandShortcut", "span 属性", "右对齐的键盘快捷键提示。"),
      ]),
    ],
    accessibility: [
      "搜索输入框采用组合框模式，带 `aria-expanded`、`aria-controls` 与 `aria-activedescendant`，读屏会朗读当前高亮选项。",
      "ArrowUp / ArrowDown（以及 Ctrl+N/J/P/K）移动高亮项，Home/End 跳到首尾，Enter 选择当前项。",
      "列表通过 Root 的 `label` 或 List 的 `label` 命名；没有匹配项时会播报空状态。",
      "禁用项使用 `aria-disabled`，无法通过指针或键盘选中。",
    ],
  },
};
