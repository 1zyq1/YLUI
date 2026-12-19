import type { Metadata } from "next";

import { Callout } from "@/components/callout";
import { CodeBlock } from "@/components/code-block";
import { DocArticle, DocHeader } from "@/components/doc-shell";

export const metadata: Metadata = {
  title: "Accessibility",
  description:
    "YLUI accessibility foundations: keyboard support, focus management, ARIA, forms, color contrast and reduced motion.",
};

const keyboardRows = [
  { component: "Button / link", keys: "Enter, Space", behavior: "Activates the control. Focus ring is visible for keyboard users." },
  { component: "Checkbox / Switch", keys: "Space", behavior: "Toggles the state. Disabled controls are skipped." },
  { component: "RadioGroup", keys: "Arrows", behavior: "Moves focus and selection between enabled options; Tab enters and leaves the group." },
  { component: "Dialog / AlertDialog", keys: "Escape, Tab / Shift+Tab", behavior: "Escape closes; focus stays trapped inside while open and returns to the trigger on close." },
  { component: "DropdownMenu / ContextMenu", keys: "Arrows, Home / End, Enter, Escape, ArrowRight / ArrowLeft", behavior: "Navigate items, open and close submenus, activate items and restore focus to the trigger." },
  { component: "Select", keys: "Enter, Space, Arrows, typeahead, Escape", behavior: "Opens the listbox, moves the highlight, selects by first characters and closes without selecting on Escape." },
  { component: "Tabs", keys: "Arrows, Home / End", behavior: "Moves between triggers; automatic mode activates as focus moves." },
  { component: "Accordion", keys: "Enter, Space, Up / Down, Home / End", behavior: "Toggles sections and moves between triggers; disabled items are skipped." },
  { component: "Calendar / DatePicker", keys: "Arrows, Home / End, PageUp / PageDown, Shift+PageUp / PageDown, Enter", behavior: "Moves by day or week, jumps within a week, changes month or year and selects the focused day." },
  { component: "Slider", keys: "Arrows, PageUp / PageDown, Home / End", behavior: "Changes the value by one step, ten steps, or jumps to the minimum or maximum." },
  { component: "Command", keys: "Arrows, Home / End, Enter, Ctrl/⌘+N/J/P/K", behavior: "Moves the highlighted option, jumps to ends and selects the active item." },
  { component: "Toast", keys: "Tab, Enter, Escape", behavior: "Actions and close buttons are reachable; timers pause while hovered or focused." },
];

const formCode = `
import { Input, Label } from "ylui";

export function EmailField({ error }: { error?: string }) {
  return (
    <div className="grid gap-1.5">
      <Label htmlFor="email">Work email</Label>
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
          We only use this for receipts.
        </p>
      )}
    </div>
  );
}
`;

export default function AccessibilityPage() {
  return (
    <DocArticle width="5xl">
      <DocHeader
        eyebrow="Foundations"
        title="Accessibility"
        description="YLUI treats accessibility as part of component quality. Complex interactions are built on Radix UI primitives, every component ships focus-visible styles, and state is exposed through ARIA attributes as well as visual cues."
      />

      <div className="docs-prose mt-8">
        <h2>Our commitments</h2>
        <ul>
          <li>
            <strong>Keyboard first.</strong> Every interactive component can be reached, operated
            and dismissed without a pointer.
          </li>
          <li>
            <strong>Visible focus.</strong> Focus rings use the accent token with a 2px outline
            (or a token ring on controls), meeting WCAG 2.2 focus appearance guidance.
          </li>
          <li>
            <strong>Predictable focus.</strong> Overlays move focus inside when opened, trap it
            where appropriate and return it to the trigger when closed.
          </li>
          <li>
            <strong>Semantics over styling.</strong> Buttons are native buttons, tables are native
            tables, labels are native labels, and ARIA roles are supplied by accessible primitives.
          </li>
          <li>
            <strong>Motion respect.</strong> All animations and transitions collapse to near-zero
            duration under <code>prefers-reduced-motion: reduce</code>.
          </li>
          <li>
            <strong>Contrast in both themes.</strong> Text and icon colors are chosen for AA
            contrast in light and dark modes, including accent presets on primary buttons.
          </li>
        </ul>

        <h2>Keyboard interactions</h2>
        <p>
          The table below summarizes the keyboard model for each interactive component. Use it as
          a checklist when writing end-to-end tests for your own product.
        </p>
      </div>

      <div className="mt-5 overflow-x-auto rounded-[10px] border border-border bg-background shadow-[var(--yl-shadow-xs)]">
        <table className="w-full min-w-[760px] border-collapse text-left text-[13px]">
          <thead>
            <tr className="border-b border-border bg-surface">
              {["Component", "Keys", "Behavior"].map((heading) => (
                <th
                  key={heading}
                  scope="col"
                  className="px-4 py-2.5 text-[11px] font-medium tracking-[0.04em] text-muted-foreground uppercase"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {keyboardRows.map((row) => (
              <tr key={row.component} className="border-b border-border last:border-b-0">
                <td className="w-[22%] px-4 py-3 align-top text-[13px] font-medium text-foreground">
                  {row.component}
                </td>
                <td className="w-[27%] px-4 py-3 align-top">
                  <span className="font-mono text-[12px] leading-5 text-[var(--yl-primary)]">
                    {row.keys}
                  </span>
                </td>
                <td className="px-4 py-3 align-top text-[13px] leading-5 text-muted-foreground">
                  {row.behavior}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="docs-prose mt-10">
        <h2>Forms and validation</h2>
        <p>
          Every field needs a persistent visible label. Do not rely on placeholders. When a field
          is invalid, set <code>invalid</code> (which adds <code>aria-invalid=&quot;true&quot;</code>)
          and connect the message with <code>aria-describedby</code>. Describe how to fix the
          problem instead of only saying “Invalid input”.
        </p>
        <CodeBlock code={formCode} title="components/email-field.tsx" language="tsx" />
        <Callout tone="tip">
          <strong>Color is never the only signal.</strong> Error text, icons and helper copy
          communicate state alongside color. The same rule applies to badges, status dots and
          toasts in YLUI&apos;s own components.
        </Callout>

        <h2>Icons and accessible names</h2>
        <p>
          Decorative icons should be hidden with <code>aria-hidden=&quot;true&quot;</code> —
          YLUI&apos;s built-in icons already are. Icon-only buttons need an{" "}
          <code>aria-label</code> or an associated tooltip plus label. The same applies to
          third-party triggers passed through <code>asChild</code>.
        </p>

        <h2>Overlays and focus</h2>
        <ul>
          <li>
            <strong>Dialog and AlertDialog</strong> use modal focus scopes. Give each a{" "}
            <code>DialogTitle</code>; add a description or an explicit <code>aria-describedby</code>{" "}
            so screen readers announce context.
          </li>
          <li>
            <strong>Popover</strong> content renders with <code>role=&quot;dialog&quot;</code>.
            Provide <code>aria-label</code> or <code>aria-labelledby</code>; Escape closes and
            returns focus to the trigger.
          </li>
          <li>
            <strong>Menus</strong> manage their own roving focus. Use the semantic item components
            (checkbox and radio items) instead of adding roles manually.
          </li>
          <li>
            <strong>Toasts</strong> are announced politely and never steal focus. Keyboard users
            can reach their actions and close buttons, and timers pause while they are focused.
          </li>
        </ul>

        <h2>Motion</h2>
        <p>
          YLUI animates only opacity, transforms and measured accordion height. The compiled
          stylesheet includes a global reduced-motion rule scoped to YLUI classes:
        </p>
        <CodeBlock
          title="reduced motion (built into ylui/styles.css)"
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

        <h2>Testing accessibility</h2>
        <ul>
          <li>
            Navigate every page using only Tab, Shift+Tab, arrow keys, Enter, Space and Escape.
          </li>
          <li>
            Check overlays with a screen reader: titles, descriptions, expanded state, selected
            state and focus return should all be announced.
          </li>
          <li>
            Zoom to 200% and verify content reflows without horizontal scrolling of the page.
          </li>
          <li>
            Run automated checks such as axe-core in your test suite or browser extensions. YLUI
            ships unit tests for ARIA wiring and keyboard behavior for every interactive component.
          </li>
        </ul>
      </div>
    </DocArticle>
  );
}
