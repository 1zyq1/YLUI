/** Chinese descriptions for component metadata (names stay canonical English). */
export const componentDescriptionZh: Record<string, string> = {
  button: "触发操作，提供六种视觉变体、三种尺寸、加载状态与 asChild 组合能力。",
  badge: "紧凑的状态与元信息标签，提供七种柔和变体。",
  avatar: "用户头像，支持图片加载与优雅的姓名缩写回退。",
  separator: "用于分隔内容的水平或垂直分割线。",
  skeleton: "尊重“减少动态效果”偏好的细腻加载占位符。",
  card: "用于组织相关内容与操作的结构化表面容器。",
  input: "单行文本输入框，支持尺寸、错误状态与原生 input 属性。",
  textarea: "多行文本输入框，支持垂直缩放与校验状态。",
  label: "可通过 htmlFor 或嵌套与控件关联的无障碍表单标签。",
  checkbox: "支持选中、未选中和半选状态的三态复选框。",
  switch: "用于即时生效设置的开关控件。",
  "radio-group": "互斥选项组，具备完整的键盘操作支持。",
  select: "无障碍选择器，支持分组选项、首字母检索与键盘导航。",
  combobox: "可搜索的单选组合框，支持过滤、加载与清除状态。",
  "date-picker": "由 Calendar 组合而成的弹出式日期选择器，可选清除与日期限制。",
  calendar: "支持本地化与键盘网格导航的月历，用于单选日期。",
  slider: "支持单值或范围选择的滑块，兼容键盘与指针操作。",
  dialog: "具备遮罩、焦点陷阱与 Escape 处理的无障碍模态对话框。",
  "alert-dialog": "用于破坏性或不可逆操作的确认模态框。",
  "dropdown-menu": "支持复选、单选、子菜单和快捷键提示的上下文菜单。",
  popover: "锚定在触发元素旁、可承载丰富交互内容的浮层面板。",
  tooltip: "简洁的悬停与聚焦提示，自动避让视口边缘。",
  toast: "可堆叠、可关闭的通知，支持操作按钮与滑动关闭。",
  "context-menu": "通过右键打开的菜单，支持复选、单选与子菜单项。",
  tabs: "将内容组织为可切换的面板，支持自动键盘激活。",
  accordion: "垂直堆叠的可展开区域，支持单开或多开。",
  command: "快速、可搜索的命令菜单，内置键盘导航。",
  "navigation-menu": "带流畅悬浮面板的无障碍站点导航。",
  pagination: "展示型分页导航，支持省略号与无障碍控件。",
  "data-table": "带完整类型的数据表格，支持排序、行选择、分页与加载状态。",
  progress: "支持确定进度与不确定进度的进度指示器。",
  "scroll-area": "拥有定制滚动条样式的滚动容器，保留原生滚动行为。",
};

export function getComponentDescriptionZh(slug: string): string {
  return componentDescriptionZh[slug] ?? "";
}
