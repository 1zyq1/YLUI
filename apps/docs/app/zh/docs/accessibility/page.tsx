import type { Metadata } from "next";

import { Callout } from "@/components/callout";
import { CodeBlock } from "@/components/code-block";
import { DocArticle, DocHeader } from "@/components/doc-shell";

export const metadata: Metadata = {
  title: "无障碍",
  description: "YLUI 的无障碍基础：键盘支持、焦点管理、ARIA、表单、颜色对比度与减少动态效果。",
  alternates: { languages: { en: "/docs/accessibility", "zh-CN": "/zh/docs/accessibility" } },
};

const keyboardRows = [
  { component: "Button / 链接", keys: "Enter、空格", behavior: "激活控件；键盘聚焦时显示可见焦点环。" },
  { component: "Checkbox / Switch", keys: "空格", behavior: "切换状态；禁用控件会被跳过。" },
  { component: "RadioGroup", keys: "方向键", behavior: "在可用选项间移动焦点并切换选中；Tab 进入和离开选项组。" },
  { component: "Dialog / AlertDialog", keys: "Escape、Tab / Shift+Tab", behavior: "Escape 关闭；打开期间焦点限制在对话框内，关闭后返回触发元素。" },
  { component: "DropdownMenu / ContextMenu", keys: "方向键、Home / End、Enter、Escape、ArrowRight / ArrowLeft", behavior: "浏览菜单项、开关子菜单、激活菜单项，并在关闭后将焦点还给触发元素。" },
  { component: "Select", keys: "Enter、空格、方向键、首字母检索、Escape", behavior: "打开列表框、移动高亮、按首字符选择；Escape 关闭且不改变选中值。" },
  { component: "Tabs", keys: "方向键、Home / End", behavior: "在标签之间移动；自动激活模式下焦点移动即切换面板。" },
  { component: "Accordion", keys: "Enter、空格、上下方向键、Home / End", behavior: "展开或收起区域，在触发按钮之间移动，禁用项会被跳过。" },
  { component: "Calendar / DatePicker", keys: "方向键、Home / End、PageUp / PageDown、Shift+PageUp / PageDown、Enter", behavior: "按天或周移动、跳到本周首尾、切换月份或年份，并选择当前聚焦的日期。" },
  { component: "Slider", keys: "方向键、PageUp / PageDown、Home / End", behavior: "按一步或十步调整数值，或跳到最小值与最大值。" },
  { component: "Command", keys: "方向键、Home / End、Enter、Ctrl/⌘+N/J/P/K", behavior: "移动高亮选项、跳到首尾并激活当前项。" },
  { component: "Toast", keys: "Tab、Enter、Escape", behavior: "操作与关闭按钮均可键盘访问；悬停或聚焦时暂停自动关闭计时。" },
];

const formCode = `
import { Input, Label } from "ylui";

export function EmailField({ error }: { error?: string }) {
  return (
    <div className="grid gap-1.5">
      <Label htmlFor="email">邮箱地址</Label>
      <Input
        id="email"
        type="email"
        required
        invalid={Boolean(error)}
        aria-describedby={error ? "email-error" : "email-hint"}
      />
      {error ? (
        <p id="email-error" role="alert" className="text-xs text-destructive">
          {error}
        </p>
      ) : (
        <p id="email-hint" className="text-xs text-muted-foreground">
          我们仅将此邮箱用于发送收据。
        </p>
      )}
    </div>
  );
}
`;

export default function ZhAccessibilityPage() {
  return (
    <DocArticle width="5xl">
      <DocHeader
        eyebrow="设计基础"
        title="无障碍"
        description="YLUI 将无障碍视为组件质量的一部分。复杂交互构建在 Radix UI 原语之上，每个组件都提供 focus-visible 焦点样式，并通过 ARIA 属性与视觉线索共同表达状态。"
      />

      <div className="docs-prose mt-8">
        <h2>我们的承诺</h2>
        <ul>
          <li><strong>键盘优先。</strong> 每个交互组件都可以在不使用指针的情况下到达、操作和关闭。</li>
          <li><strong>清晰的焦点。</strong> 焦点环使用强调色令牌与 2px 轮廓，满足 WCAG 2.2 焦点外观建议。</li>
          <li><strong>可预测的焦点。</strong> 浮层打开时焦点移入其中，在需要时限制在内部，关闭后返回触发元素。</li>
          <li><strong>语义优先于样式。</strong> 按钮是原生按钮、表格是原生表格、标签是原生标签，ARIA 角色由无障碍原语提供。</li>
          <li><strong>尊重动态效果偏好。</strong> 在 <code>prefers-reduced-motion: reduce</code> 下，所有动画与过渡都会缩短至接近零。</li>
          <li><strong>两种主题下的对比度。</strong> 浅色与深色模式的文字和图标颜色均按 AA 对比度选择，包括强调色预设上的按钮前景色。</li>
        </ul>

        <h2>键盘交互一览</h2>
        <p>下表总结了各交互组件的键盘模型，可作为为产品编写端到端测试时的检查清单。</p>
      </div>

      <div className="mt-5 overflow-x-auto rounded-[10px] border border-border bg-background shadow-[var(--yl-shadow-xs)]">
        <table className="w-full min-w-[760px] border-collapse text-left text-[13px]">
          <thead>
            <tr className="border-b border-border bg-surface">
              {["组件", "按键", "行为"].map((heading) => (
                <th key={heading} scope="col" className="px-4 py-2.5 text-[11px] font-medium tracking-[0.04em] text-muted-foreground uppercase">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {keyboardRows.map((row) => (
              <tr key={row.component} className="border-b border-border last:border-b-0">
                <td className="w-[22%] px-4 py-3 align-top text-[13px] font-medium text-foreground">{row.component}</td>
                <td className="w-[27%] px-4 py-3 align-top">
                  <span className="font-mono text-[12px] leading-5 text-[var(--yl-primary)]">{row.keys}</span>
                </td>
                <td className="px-4 py-3 align-top text-[13px] leading-5 text-muted-foreground">{row.behavior}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="docs-prose mt-10">
        <h2>表单与校验</h2>
        <p>
          每个字段都需要持久可见的标签，不要依赖占位符。字段无效时设置 <code>invalid</code>（会添加{" "}
          <code>aria-invalid=&quot;true&quot;</code>），并通过 <code>aria-describedby</code> 关联错误信息。
          请说明如何修正问题，而不只是提示“输入无效”。
        </p>
        <CodeBlock code={formCode} title="components/email-field.tsx" language="tsx" />
        <Callout tone="tip">
          <strong>颜色永远不是唯一信号。</strong> 错误文字、图标与辅助说明会和颜色一起传达状态；YLUI 自身的徽标、状态点与通知也遵循同一原则。
        </Callout>

        <h2>图标与无障碍名称</h2>
        <p>
          装饰性图标应设置 <code>aria-hidden=&quot;true&quot;</code>，YLUI 内置图标已经如此处理。纯图标按钮必须提供{" "}
          <code>aria-label</code>，或同时提供工具提示与标签；通过 <code>asChild</code> 传入的第三方触发元素同样适用。
        </p>

        <h2>浮层与焦点</h2>
        <ul>
          <li><strong>Dialog 与 AlertDialog</strong> 使用模态焦点作用域。请提供 <code>DialogTitle</code>，并补充描述或显式的 <code>aria-describedby</code>，让读屏能够播报上下文。</li>
          <li><strong>Popover</strong> 内容渲染为 <code>role=&quot;dialog&quot;</code>，请提供 <code>aria-label</code> 或 <code>aria-labelledby</code>；按 Escape 关闭并将焦点还给触发元素。</li>
          <li><strong>菜单</strong>自行管理 roving focus。请使用语义化的复选与单选菜单项，而不是手动添加角色。</li>
          <li><strong>Toast</strong> 以礼貌方式播报且不抢走焦点；键盘用户可以到达操作与关闭按钮，悬停或聚焦时计时暂停。</li>
        </ul>

        <h2>动效</h2>
        <p>YLUI 只对透明度、transform 以及实测高度的手风琴做动画，编译后的样式表内置了作用于 YLUI 类名的全局减少动态效果规则：</p>
        <CodeBlock
          title="减少动态效果（内置于 ylui/styles.css）"
          language="css"
          code={`
@media (prefers-reduced-motion: reduce) {
  [class^="yl-"],
  [class*=" yl-"],
  [class^="yl-"]::before,
  [class^="yl-"]::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
`}
        />

        <h2>无障碍测试建议</h2>
        <ul>
          <li>仅使用 Tab、Shift+Tab、方向键、Enter、空格与 Escape 完整走查每个页面。</li>
          <li>配合读屏检查浮层：标题、描述、展开状态、选中状态与焦点返回都应被正确播报。</li>
          <li>将页面放大至 200%，确认内容可以重排，不会出现整页横向滚动。</li>
          <li>在测试流程或浏览器扩展中运行 axe-core 等自动化检查；YLUI 为每个交互组件都提供了 ARIA 关联与键盘行为的单元测试。</li>
        </ul>
      </div>
    </DocArticle>
  );
}
