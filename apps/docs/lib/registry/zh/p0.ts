import { group, p, v, type LocalizedDocContent } from "./helpers";

export const zhP0Docs: Record<string, LocalizedDocContent> = {
  button: {
    usage:
      "按钮用于触发操作。每个视图只保留一个 `primary` 主按钮；次要操作使用 `secondary` 或 `outline`，低强调操作使用 `ghost`。通过 `asChild` 可以把按钮样式与行为合并到任意单个子元素上（例如 Next.js 的 `Link`）。",
    variants: [
      v("primary", "使用当前强调色的高强调主操作。"),
      v("secondary", "柔和表面上的中性操作。"),
      v("outline", "带边框、使用页面背景的操作按钮。"),
      v("ghost", "低强调按钮，悬停时显示浅色背景。"),
      v("destructive", "用于删除等不可逆操作的危险色按钮。"),
      v("link", "以内联文字链接形式呈现的操作。"),
      v("sm / md / lg", "控件高度分别为 32px、36px、40px。"),
      v("icon / icon-sm / icon-lg", "正方形纯图标按钮，请务必提供 aria-label。"),
    ],
    props: [
      group("Button", [
        p("variant", '"primary" | "secondary" | "outline" | "ghost" | "destructive" | "link"', "按钮的视觉样式。", '"primary"'),
        p("size", '"sm" | "md" | "lg" | "icon" | "icon-sm" | "icon-lg"', "高度与内边距预设，图标尺寸为正方形。", '"md"'),
        p("asChild", "boolean", "将按钮属性与样式合并到唯一的子元素上，例如链接。", "false"),
        p("loading", "boolean", "显示加载图标、阻止点击、禁用按钮并设置 aria-busy。", "false"),
        p("disabled", "boolean", "禁用交互并呈现禁用样式。", "false"),
        p("type", '"button" | "submit" | "reset"', "原生按钮类型，默认 button 以避免意外提交表单。", '"button"'),
        p("...props", "ButtonHTMLAttributes<HTMLButtonElement>", "透传全部原生按钮属性、事件、ref 与 className。"),
      ]),
    ],
    accessibility: [
      "渲染原生 `<button>`，默认 `type=\"button\"`，不会意外触发表单提交。",
      "处于 `loading` 时按钮被禁用，暴露 `aria-busy=\"true\"`，并忽略指针和键盘激活。",
      "键盘聚焦时显示 `:focus-visible` 焦点环，在明暗主题下均满足对比度要求。",
      "使用 `asChild` 时子元素保留原生语义；链接请使用该方式，而不是在按钮里嵌套 `<a>`。",
      "装饰性图标应设置 `aria-hidden=\"true\"`；只有图标的按钮必须提供 `aria-label`。",
    ],
  },
  input: {
    usage:
      "Input 封装原生 `<input>`。请通过 `id` / `htmlFor` 与 `Label` 关联，并用 `aria-describedby` 连接错误提示。设置 `invalid` 可显示错误边框并向辅助技术暴露无效状态。",
    variants: [
      v("md", "默认 36px 高度，适用于大多数表单。"),
      v("sm", "紧凑的 32px 输入框，适合工具栏和密集布局。"),
      v("lg", "40px 输入框，用于强调型表单。"),
      v("invalid", "危险色边框与焦点环，并设置 aria-invalid。"),
    ],
    props: [
      group("Input", [
        p("size", '"sm" | "md" | "lg"', "视觉尺寸，会替代原生 input 的数字 size 属性。", '"md"'),
        p("invalid", "boolean", "应用错误样式并将 aria-invalid 设为 true。", "false"),
        p("type", "string", "任意原生输入类型，如 email、password、search、number。", '"text"'),
        p("disabled", "boolean", "禁用输入框并应用弱化样式。", "false"),
        p("placeholder", "string", "输入为空时显示的提示文字。"),
        p("...props", 'Omit<InputHTMLAttributes<HTMLInputElement>, "size">', "原生属性、value/defaultValue、onChange、ref 与 className。"),
      ]),
    ],
    accessibility: [
      "始终为输入框搭配可见的 Label，并通过 `htmlFor` 与 `id` 关联。",
      "`invalid` 会设置 `aria-invalid=\"true\"`；请用文字说明错误原因，并通过 `aria-describedby` 关联。",
      "禁用字段对辅助技术仍可读，并会被键盘导航跳过。",
      "焦点环使用强调色令牌，无效字段会切换为危险色。",
    ],
  },
  textarea: {
    usage:
      "多行文本请使用 `Textarea`，例如备注、描述和消息。它透传全部原生 textarea 属性，默认显示三行；除非设置 `resize=\"none\"`，否则允许垂直缩放。",
    variants: [
      v("vertical", "默认允许垂直缩放，宽度固定。"),
      v("none", "锁定缩放手柄，适合对布局敏感的排序场景。"),
      v("invalid", "危险色边框、焦点环与 aria-invalid。"),
    ],
    props: [
      group("Textarea", [
        p("rows", "number", "初始可见行数。", "3"),
        p("invalid", "boolean", "应用错误样式并设置 aria-invalid。", "false"),
        p("resize", '"none" | "vertical"', "是否允许用户垂直缩放。", '"vertical"'),
        p("...props", "TextareaHTMLAttributes<HTMLTextAreaElement>", "原生属性、value/defaultValue、onChange、ref 与 className。"),
      ]),
    ],
    accessibility: [
      "关联 Label，并用 `aria-describedby` 连接辅助说明或字数统计。",
      "将 `invalid` 与清晰的文字说明配合使用，不要让颜色成为唯一提示。",
      "保留原生键盘行为，例如 Tab 移动焦点，以及由表单逻辑处理的 Ctrl/⌘+Enter。",
    ],
  },
  label: {
    usage:
      "Label 渲染语义化的原生 `<label>`。使用 `htmlFor` 关联控件，或直接包裹控件。必填标记使用可见文字与 `aria-hidden` 星号；禁用状态可设置 `data-disabled=\"true\"` 获得弱化样式。",
    props: [
      group("Label", [
        p("htmlFor", "string", "该标签所描述表单控件的 id。"),
        p("data-disabled", '"true"', "弱化标签样式，与禁用控件保持一致。"),
        p("children", "ReactNode", "可见标签文字，可包含必填标记。"),
        p("...props", "LabelHTMLAttributes<HTMLLabelElement>", "原生 label 属性、ref 与 className。"),
      ]),
    ],
    accessibility: [
      "点击标签会通过原生 HTML 行为聚焦或切换关联控件。",
      "必填标记保持可见，但纯装饰性的星号应加 `aria-hidden`，避免读屏重复朗读。",
      "不要用占位符替代标签；输入一开始占位符就会消失。",
    ],
  },
  checkbox: {
    usage:
      "Checkbox 支持选中、未选中和半选状态，适用于独立选项或选项组。受控用法传入 `checked` 与 `onCheckedChange`，非受控用法传入 `defaultChecked`。",
    variants: [
      v("unchecked", "未选中任何值。"),
      v("checked", "强调色填充并显示对勾。"),
      v("indeterminate", "部分选中，常用于“全选”控制。"),
      v("invalid / disabled", "错误边框或降低不透明度并阻止交互。"),
    ],
    props: [
      group("Checkbox", [
        p("checked", 'boolean | "indeterminate"', "受控选中状态。"),
        p("defaultChecked", 'boolean | "indeterminate"', "非受控初始状态。", "false"),
        p("onCheckedChange", '(checked: boolean | "indeterminate") => void', "用户切换复选框时触发。"),
        p("disabled", "boolean", "阻止交互。", "false"),
        p("invalid", "boolean", "应用错误样式并设置 aria-invalid。", "false"),
        p("required", "boolean", "在表单中将复选框标记为必填。", "false"),
        p("...props", "CheckboxProps（Radix Root）", "name、value、id、aria-* 属性、ref 与 className。"),
      ]),
    ],
    accessibility: [
      "渲染带 `role=\"checkbox\"` 的按钮，并保持 `aria-checked` 同步；半选状态为 `\"mixed\"`。",
      "聚焦后按空格键切换；禁用复选框会被跳过。",
      "通过 `htmlFor` / `id` 或嵌套方式关联 Label，无需占位标签。",
      "选中状态同时由对勾图标和背景填充表达，而非仅依赖颜色。",
    ],
  },
  switch: {
    usage:
      "Switch 用于立即生效的设置，例如隐私开关或偏好设置。如果用户必须提交表单后更改才生效，请改用 Checkbox。密集工具栏使用 `sm`，表单中使用 `md`。",
    variants: [
      v("md", "36 × 20px 轨道与 14px 滑块。"),
      v("sm", "28 × 16px 轨道，适合紧凑界面。"),
      v("checked / disabled", "开启时使用强调色轨道；禁用时降低不透明度并阻止交互。"),
    ],
    props: [
      group("Switch", [
        p("size", '"sm" | "md"', "轨道尺寸。", '"md"'),
        p("checked", "boolean", "受控的开关状态。"),
        p("defaultChecked", "boolean", "非受控初始状态。", "false"),
        p("onCheckedChange", "(checked: boolean) => void", "切换开关时触发。"),
        p("disabled", "boolean", "阻止交互。", "false"),
        p("...props", "SwitchProps（Radix Root）", "name、value、id、aria-* 属性、ref 与 className。"),
      ]),
    ],
    accessibility: [
      "渲染带 `role=\"switch\"` 与 `aria-checked` 的按钮；按空格或回车切换。",
      "使用 Label 为开关提供清晰稳定的名称，名称不应随状态变化。",
      "滑块通过 CSS transform 移动，在用户偏好减少动态效果时保持静止。",
    ],
  },
  "radio-group": {
    usage:
      "RadioGroup 管理一组互斥选项。使用 `value` 与 `onValueChange` 实现受控模式，使用 `defaultValue` 实现非受控模式。每个选项需要唯一的 `value` 并搭配关联的 Label。",
    variants: [
      v("vertical", "默认纵向堆叠布局，适合选项列表。"),
      v("horizontal", "通过 orientation=\"horizontal\" 实现紧凑的横向布局。"),
      v("disabled item", "可见但不可选择的单个禁用选项。"),
    ],
    props: [
      group("RadioGroup", [
        p("value", "string", "受控模式下当前选中项的值。"),
        p("defaultValue", "string", "非受控模式下的初始值。"),
        p("onValueChange", "(value: string) => void", "选中项变化时触发。"),
        p("orientation", '"horizontal" | "vertical"', "布局方向与方向键轴向。", '"vertical"'),
        p("disabled", "boolean", "禁用整组选项。", "false"),
        p("name / required / loop / dir", "原生表单属性", "表单字段名、必填状态、循环聚焦行为与阅读方向。"),
      ]),
      group("RadioGroupItem", [
        p("value", "string", "该选项被选中时上报的唯一值。", undefined, true),
        p("disabled", "boolean", "禁止选择该选项。", "false"),
        p("id / className / ref", "原生属性", "通过 id 关联 Label，自定义样式并转发 ref。"),
      ]),
    ],
    accessibility: [
      "渲染 `role=\"radiogroup\"`，选项使用 `role=\"radio\"` 与 `aria-checked`。",
      "方向键在可用选项间移动焦点并切换选中；Tab 进入和离开整个选项组。",
      "禁用选项会被跳过，无法被选中。",
      "为每个选项包裹 Label，让点击文字也能选择该项。",
    ],
  },
  badge: {
    usage:
      "Badge 是紧凑的、非交互式标签，用于展示状态、计数和元信息。优先使用柔和的默认变体，避免高饱和填充与主按钮争夺注意力。可移除标签或可点击操作请将 Badge 组合进按钮。",
    variants: [
      v("secondary", "中性弱化标签，默认样式。"),
      v("primary", "强调色浅底标签，用于需要突出显示的元信息。"),
      v("outline", "透明背景与可见边框。"),
      v("destructive", "错误、阻止或危险状态。"),
      v("success", "健康、完成或启用状态。"),
      v("warning", "需要关注或进行中状态。"),
      v("info", "中性信息提示。"),
      v("sm / md", "高度分别为 20px 与 22px 的胶囊标签。"),
    ],
    props: [
      group("Badge", [
        p("variant", '"secondary" | "primary" | "outline" | "destructive" | "success" | "warning" | "info"', "标签的色彩处理。", '"secondary"'),
        p("size", '"sm" | "md"', "标签高度与内边距。", '"md"'),
        p("...props", "HTMLAttributes<HTMLSpanElement>", "原生 span 属性、ref 与 className。"),
      ]),
    ],
    accessibility: [
      "渲染普通 `<span>`，不带交互语义；不要在 Badge 上绑定点击事件，请使用 Button。",
      "包含文字或无障碍标签；仅有一个彩色圆点无法被有意义地朗读。",
      "success 与 warning 的文字颜色与前景色混合，确保在两种主题下都清晰可读。",
    ],
  },
  avatar: {
    usage:
      "Avatar 展示用户头像，并在图片不可用时优雅地回退到姓名缩写。将 `Avatar` 与 `AvatarImage`、`AvatarFallback` 组合使用。Radix 会等待图片加载完成后再替换回退内容，避免破图闪烁。",
    variants: [
      v("sm", "24px 头像，适合密集列表与提及标签。"),
      v("md", "默认 32px 头像。"),
      v("lg", "40px 头像，适合列表与卡片。"),
      v("xl", "48px 头像，适合个人资料头部。"),
    ],
    props: [
      group("Avatar", [
        p("size", '"sm" | "md" | "lg" | "xl"', "头像直径及回退文字尺寸。", '"md"'),
        p("...props", "AvatarProps（Radix Root）", "原生 span 属性、ref 与 className。"),
      ]),
      group("AvatarImage", [
        p("src", "string", "图片地址；缺失或加载失败时保持显示回退内容。"),
        p("alt", "string", "描述该用户的替代文本。"),
        p("onLoadingStatusChange", '(status: "idle" | "loading" | "loaded" | "error") => void', "图片加载状态变化时通知。"),
      ]),
      group("AvatarFallback", [
        p("delayMs", "number", "图片加载时延迟显示回退内容的毫秒数。"),
        p("children", "ReactNode", "图片不可用时显示的姓名缩写或图标。"),
      ]),
    ],
    accessibility: [
      "为 `AvatarImage` 提供有意义的 `alt` 文本；只有旁边已有姓名且头像纯装饰时才使用空 alt。",
      "`AvatarFallback` 中的姓名缩写应清晰可读并与用户姓名对应。",
      "如果头像用于表达在线或状态，请添加视觉隐藏的文字标签，不要只依赖颜色。",
    ],
  },
  separator: {
    usage:
      "Separator 用于水平或垂直分隔内容。默认是装饰性的，会对辅助技术隐藏。只有当分隔线表达需要被朗读的语义边界时，才设置 `decorative={false}`。",
    variants: [
      v("horizontal", "占满宽度的 1px 水平分隔线，默认样式。"),
      v("vertical", "1px 垂直分隔线，在 flex 容器中自动拉伸高度。"),
      v("decorative={false}", "暴露 role=separator 与 aria-orientation。"),
    ],
    props: [
      group("Separator", [
        p("orientation", '"horizontal" | "vertical"', "分隔线方向。", '"horizontal"'),
        p("decorative", "boolean", "为 false 时暴露 role=separator 与 aria-orientation。", "true"),
        p("...props", "SeparatorProps（Radix Root）", "原生 div 属性、ref 与 className。"),
      ]),
    ],
    accessibility: [
      "装饰性分隔线对辅助技术隐藏，保持读屏输出简洁。",
      "当分隔线标记有意义的边界时使用 `decorative={false}`，组件会暴露 `role=\"separator\"` 与 `aria-orientation`。",
      "垂直分隔线仅作视觉用途；放在 `align-items: stretch` 的 flex 行中时无需显式高度。",
    ],
  },
  skeleton: {
    usage:
      "Skeleton 在内容加载时占位。请让其尺寸和形状尽量接近最终内容，以减少布局偏移。骨架使用柔和的脉冲动画，在 `prefers-reduced-motion` 下停止动画。",
    variants: [
      v("text", "用工具类或内联样式设置尺寸的细圆角文本条。"),
      v("avatar", "使用全圆角的方形骨架。"),
      v("custom", "通过 className 自定义任意尺寸与圆角。"),
    ],
    props: [
      group("Skeleton", [
        p("aria-hidden", "boolean", "默认对辅助技术隐藏；需要朗读时可覆盖。", "true"),
        p("...props", "HTMLAttributes<HTMLDivElement>", "原生 div 属性、style、ref 与 className；通过类名或样式设置尺寸。"),
      ]),
    ],
    accessibility: [
      "默认对读屏隐藏，避免加载占位符产生噪音。",
      "整个区域加载时，为容器添加 `aria-busy=\"true\"`，并在数据到达后播报完成。",
      "脉冲动画会被全局的减少动态效果规则关闭。",
    ],
  },
  card: {
    usage:
      "Card 在柔和表面上组织相关内容与操作。使用 `CardHeader`、`CardTitle`、`CardDescription`、`CardContent` 与 `CardFooter` 组合。所有子组件都兼容服务端组件，并支持 ref 与 className。",
    variants: [
      v("Card", "10px 圆角、细边框与轻微阴影的表面容器。"),
      v("CardHeader", "顶部区域，内置内边距，适合放置标题和描述。"),
      v("CardTitle / CardDescription", "中等字重标题与弱化的辅助说明。"),
      v("CardContent", "主体内容；紧跟 Header 时会自动收紧顶部间距。"),
      v("CardFooter", "底部操作区，通过边框与内容分隔。"),
    ],
    props: [
      group("Card / CardHeader / CardContent / CardFooter", [
        p("children", "ReactNode", "区域内容。"),
        p("className", "string", "与组件基础类名合并的附加类名。"),
        p("...props", "HTMLAttributes<HTMLDivElement>", "原生 div 属性与 ref，均可与 Tailwind 工具类组合。"),
      ]),
      group("CardTitle / CardDescription", [
        p("children", "ReactNode", "标题或辅助说明文字。"),
        p("...props", "HTMLAttributes<HTMLHeadingElement> / HTMLAttributes<HTMLParagraphElement>", "CardTitle 渲染 `<h3>`；CardDescription 渲染 `<p>`，两者都转发 ref 与原生属性。"),
      ]),
    ],
    accessibility: [
      "CardTitle 默认渲染 `<h3>`；请与页面其余标题层级保持一致。",
      "Card 本身是通用容器，没有隐式地标语义。当卡片代表独立内容时，可使用 `<article>`、`<section>` 或 `aria-labelledby`。",
      "`CardFooter` 中的交互元素应使用真正的按钮或链接，而不是给整张卡片绑定点击事件。",
    ],
  },
};
