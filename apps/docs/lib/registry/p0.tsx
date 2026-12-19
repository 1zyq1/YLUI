import { AvatarDemo } from "@/components/demos/avatar-demo";
import { BadgeDemo } from "@/components/demos/badge-demo";
import { ButtonDemo } from "@/components/demos/button-demo";
import { CardDemo } from "@/components/demos/card-demo";
import { CheckboxDemo } from "@/components/demos/checkbox-demo";
import { InputDemo } from "@/components/demos/input-demo";
import { LabelDemo } from "@/components/demos/label-demo";
import { RadioGroupDemo } from "@/components/demos/radio-group-demo";
import { SeparatorDemo } from "@/components/demos/separator-demo";
import { SkeletonDemo } from "@/components/demos/skeleton-demo";
import { SwitchDemo } from "@/components/demos/switch-demo";
import { TextareaDemo } from "@/components/demos/textarea-demo";

import { doc, type ComponentDoc } from "./types";

export const p0Docs: ComponentDoc[] = [
  doc("button", {
    preview: ButtonDemo,
    previewMinHeight: 300,
    usage:
      "Buttons trigger an action. Use one primary button per view, secondary or outline buttons for supporting actions and ghost buttons for low-emphasis controls. `asChild` renders any single child, such as a Next.js `Link`, with button styling.",
    variants: [
      { name: "primary", description: "High-emphasis action using the active accent color." },
      { name: "secondary", description: "Neutral action on a muted surface." },
      { name: "outline", description: "Bordered action on the page background." },
      { name: "ghost", description: "Low-emphasis action that reveals a surface on hover." },
      { name: "destructive", description: "Irreversible or dangerous action in the destructive color." },
      { name: "link", description: "Inline text action styled as a link." },
      { name: "sm / md / lg", description: "Control heights of 32px, 36px and 40px." },
      { name: "icon / icon-sm / icon-lg", description: "Square icon-only buttons; always provide an aria-label." },
    ],
    code: `
import { ArrowRight, Plus } from "lucide-react";
import { Button } from "ylui";

export function ButtonExample() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button>
        <Plus className="size-4" aria-hidden="true" />
        New project
      </Button>
      <Button variant="secondary">Invite</Button>
      <Button variant="outline">
        Export
        <ArrowRight className="size-3.5" aria-hidden="true" />
      </Button>
      <Button variant="ghost">Cancel</Button>
      <Button variant="destructive">Delete</Button>
      <Button variant="link">Learn more</Button>
      <Button loading>Deploying</Button>
      <Button disabled>Disabled</Button>
    </div>
  );
}
`,
    props: [
      {
        part: "Button",
        props: [
          {
            name: "variant",
            type: '"primary" | "secondary" | "outline" | "ghost" | "destructive" | "link"',
            default: '"primary"',
            description: "Visual style of the button.",
          },
          {
            name: "size",
            type: '"sm" | "md" | "lg" | "icon" | "icon-sm" | "icon-lg"',
            default: '"md"',
            description: "Height and padding preset. Icon sizes are square.",
          },
          {
            name: "asChild",
            type: "boolean",
            default: "false",
            description: "Merge button props onto the single child element, such as a link.",
          },
          {
            name: "loading",
            type: "boolean",
            default: "false",
            description: "Shows a spinner, blocks activation, disables the button and sets aria-busy.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Prevents interaction and applies disabled styling.",
          },
          {
            name: "type",
            type: '"button" | "submit" | "reset"',
            default: '"button"',
            description: "Native button type. Defaults to button to avoid accidental form submits.",
          },
          {
            name: "...props",
            type: "ButtonHTMLAttributes<HTMLButtonElement>",
            description: "All native button attributes, event handlers, ref and className are forwarded.",
          },
        ],
      },
    ],
    accessibility: [
      "Renders a native <button> with a default type of \"button\" so it never submits a form by accident.",
      "When `loading` is set, the button is disabled, exposes `aria-busy=\"true\"` and ignores pointer and keyboard activation.",
      "Focus is shown with a `:focus-visible` ring that meets contrast requirements in both themes.",
      "With `asChild`, the child keeps its native semantics — use it for links instead of putting an anchor inside a button.",
      "Decorative icons should be hidden with `aria-hidden=\"true\"`; icon-only buttons need an `aria-label`.",
    ],
  }),

  doc("input", {
    preview: InputDemo,
    previewMinHeight: 390,
    usage:
      "Input wraps the native `<input>` element. Associate it with a `Label` through `id`/`htmlFor`, and connect error messages with `aria-describedby`. Set `invalid` to show the error border and expose the invalid state to assistive technology.",
    variants: [
      { name: "md", description: "Default 36px control height for most forms." },
      { name: "sm", description: "Compact 32px input for toolbars and dense layouts." },
      { name: "lg", description: "40px input for prominent forms." },
      { name: "invalid", description: "Destructive border and focus ring plus aria-invalid." },
    ],
    code: `
import { Input, Label } from "ylui";

export function InputExample() {
  return (
    <form className="grid max-w-sm gap-4">
      <div className="grid gap-1.5">
        <Label htmlFor="email">Work email</Label>
        <Input id="email" type="email" placeholder="you@company.com" />
        <p className="text-xs text-muted-foreground">We only use this for receipts.</p>
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="slug">Workspace slug</Label>
        <Input
          id="slug"
          defaultValue="yl ui"
          invalid
          aria-describedby="slug-error"
        />
        <p id="slug-error" className="text-xs text-destructive">
          Slugs cannot contain spaces.
        </p>
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="team">Team ID</Label>
        <Input id="team" defaultValue="team_8f2c" disabled />
      </div>
    </form>
  );
}
`,
    props: [
      {
        part: "Input",
        props: [
          {
            name: "size",
            type: '"sm" | "md" | "lg"',
            default: '"md"',
            description:
              "Visual control size. This replaces the native numeric size attribute on the input.",
          },
          {
            name: "invalid",
            type: "boolean",
            default: "false",
            description: "Applies error styling and sets aria-invalid to true.",
          },
          {
            name: "type",
            type: "string",
            default: '"text"',
            description: "Any native input type such as email, password, search or number.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Disables the input and applies muted styling.",
          },
          {
            name: "placeholder",
            type: "string",
            description: "Hint text shown when the field is empty.",
          },
          {
            name: "...props",
            type: 'Omit<InputHTMLAttributes<HTMLInputElement>, "size">',
            description: "Native attributes, value/defaultValue, onChange, ref and className.",
          },
        ],
      },
    ],
    accessibility: [
      "Always pair an input with a visible Label connected through `htmlFor` and `id`.",
      "`invalid` sets `aria-invalid=\"true\"`; describe the problem in text and link it with `aria-describedby`.",
      "Disabled fields remain readable to assistive technology and are skipped by keyboard navigation.",
      "The focus ring uses the accent token and switches to the destructive tint for invalid fields.",
    ],
  }),

  doc("textarea", {
    preview: TextareaDemo,
    previewMinHeight: 330,
    usage:
      "Use `Textarea` for multi-line text such as notes, descriptions and messages. It forwards all native textarea attributes, defaults to three rows and allows vertical resizing unless `resize=\"none\"` is set.",
    variants: [
      { name: "vertical", description: "Default resizable height with a fixed width." },
      { name: "none", description: "Locks the resize handle for layout-sensitive forms." },
      { name: "invalid", description: "Destructive border, focus ring and aria-invalid." },
    ],
    code: `
import { Label, Textarea } from "ylui";

export function TextareaExample() {
  return (
    <div className="grid max-w-md gap-1.5">
      <Label htmlFor="notes">Release notes</Label>
      <Textarea
        id="notes"
        rows={4}
        maxLength={240}
        placeholder="What changed in this release?"
      />
      <p className="text-xs text-muted-foreground">
        Shown on the public changelog. Markdown is supported.
      </p>
    </div>
  );
}
`,
    props: [
      {
        part: "Textarea",
        props: [
          {
            name: "rows",
            type: "number",
            default: "3",
            description: "Initial visible number of text rows.",
          },
          {
            name: "invalid",
            type: "boolean",
            default: "false",
            description: "Applies error styling and sets aria-invalid to true.",
          },
          {
            name: "resize",
            type: '"none" | "vertical"',
            default: '"vertical"',
            description: "Whether the user can resize the textarea vertically.",
          },
          {
            name: "...props",
            type: "TextareaHTMLAttributes<HTMLTextAreaElement>",
            description: "Native attributes, value/defaultValue, onChange, ref and className.",
          },
        ],
      },
    ],
    accessibility: [
      "Connect a Label and use `aria-describedby` for helper text or character counts.",
      "Use `invalid` together with a clear text explanation so color is never the only signal.",
      "The textarea keeps native keyboard behavior, including Tab to move focus and Ctrl/⌘+Enter in your form logic.",
    ],
  }),

  doc("label", {
    preview: LabelDemo,
    previewMinHeight: 400,
    usage:
      "Label renders an accessible native `<label>`. Link it to a control with `htmlFor` or wrap the control directly. Mark required fields with visible text and `aria-hidden` asterisks, and set `data-disabled=\"true\"` for muted disabled styling.",
    code: `
import { Input, Label, Textarea } from "ylui";

export function LabelExample() {
  return (
    <div className="grid max-w-sm gap-5">
      <div className="grid gap-2">
        <Label htmlFor="full-name">
          Full name <span aria-hidden="true" className="text-destructive">*</span>
        </Label>
        <Input id="full-name" placeholder="Ada Lovelace" required />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="bio">Short bio</Label>
        <Textarea id="bio" rows={3} placeholder="Tell us what you build." />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="org" data-disabled="true">Organization</Label>
        <Input id="org" defaultValue="Acme Labs" disabled />
      </div>
    </div>
  );
}
`,
    props: [
      {
        part: "Label",
        props: [
          {
            name: "htmlFor",
            type: "string",
            description: "The id of the form control this label describes.",
          },
          {
            name: "data-disabled",
            type: '"true"',
            description: "Mutes the label to match a disabled control.",
          },
          {
            name: "children",
            type: "ReactNode",
            description: "Visible label text; may include a required indicator.",
          },
          {
            name: "...props",
            type: "LabelHTMLAttributes<HTMLLabelElement>",
            description: "Native label attributes, ref and className.",
          },
        ],
      },
    ],
    accessibility: [
      "Clicking the label focuses or toggles its associated control through native HTML behavior.",
      "Keep required markers visible but hide purely decorative asterisks from screen readers with `aria-hidden`.",
      "Avoid placeholder text as a replacement for a label; placeholders disappear as soon as typing starts.",
    ],
  }),

  doc("checkbox", {
    preview: CheckboxDemo,
    previewMinHeight: 420,
    usage:
      "Checkbox supports checked, unchecked and indeterminate states. Use it for independent choices or a group of options; use `checked` and `onCheckedChange` for controlled state, or `defaultChecked` for uncontrolled state.",
    variants: [
      { name: "unchecked", description: "No value selected." },
      { name: "checked", description: "Accent fill with a check mark." },
      { name: "indeterminate", description: "Partial selection, commonly used for a select-all control." },
      { name: "invalid / disabled", description: "Error border or reduced opacity with blocked interaction." },
    ],
    code: `
"use client";

import { useState } from "react";
import { Checkbox, Label } from "ylui";

export function CheckboxExample() {
  const [checked, setChecked] = useState(true);

  return (
    <div className="flex items-start gap-3">
      <Checkbox
        id="updates"
        checked={checked}
        onCheckedChange={(value) => setChecked(value === true)}
      />
      <div className="grid gap-0.5">
        <Label htmlFor="updates">Product updates</Label>
        <p className="text-xs text-muted-foreground">
          New features and improvements, about once a month.
        </p>
      </div>
    </div>
  );
}
`,
    props: [
      {
        part: "Checkbox",
        props: [
          {
            name: "checked",
            type: 'boolean | "indeterminate"',
            description: "Controlled checked state.",
          },
          {
            name: "defaultChecked",
            type: 'boolean | "indeterminate"',
            default: "false",
            description: "Initial state when uncontrolled.",
          },
          {
            name: "onCheckedChange",
            type: '(checked: boolean | "indeterminate") => void',
            description: "Called when the user toggles the checkbox.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Prevents interaction.",
          },
          {
            name: "invalid",
            type: "boolean",
            default: "false",
            description: "Applies error styling and sets aria-invalid.",
          },
          {
            name: "required",
            type: "boolean",
            default: "false",
            description: "Marks the checkbox as required in a form.",
          },
          {
            name: "...props",
            type: "CheckboxProps (Radix Root)",
            description: "name, value, id, aria-* attributes, ref and className.",
          },
        ],
      },
    ],
    accessibility: [
      "Renders a button with `role=\"checkbox\"` and keeps `aria-checked` in sync, including `\"mixed\"` for the indeterminate state.",
      "Space toggles the checkbox when it is focused; disabled checkboxes are skipped.",
      "Associate a Label via `htmlFor`/`id` or nesting; placeholder labels are never needed.",
      "State is communicated by both the check icon and the background fill, not by color alone.",
    ],
  }),

  doc("switch", {
    preview: SwitchDemo,
    previewMinHeight: 390,
    usage:
      "Switches are for settings that take effect immediately, such as privacy toggles or preferences. When the user must submit a form before changes apply, use a Checkbox instead. Choose `sm` for dense toolbars and `md` for forms.",
    variants: [
      { name: "md", description: "36 × 20px track with a 14px thumb." },
      { name: "sm", description: "28 × 16px track for dense interfaces." },
      { name: "checked / disabled", description: "Accent track when on; reduced opacity and no interaction when disabled." },
    ],
    code: `
"use client";

import { useState } from "react";
import { Label, Switch } from "ylui";

export function SwitchExample() {
  const [enabled, setEnabled] = useState(true);

  return (
    <div className="flex items-start justify-between gap-4">
      <div className="grid gap-0.5">
        <Label htmlFor="public-profile">Public profile</Label>
        <p className="text-xs text-muted-foreground">
          Make your profile visible to everyone.
        </p>
      </div>
      <Switch
        id="public-profile"
        checked={enabled}
        onCheckedChange={setEnabled}
      />
    </div>
  );
}
`,
    props: [
      {
        part: "Switch",
        props: [
          {
            name: "size",
            type: '"sm" | "md"',
            default: '"md"',
            description: "Track size.",
          },
          {
            name: "checked",
            type: "boolean",
            description: "Controlled on/off state.",
          },
          {
            name: "defaultChecked",
            type: "boolean",
            default: "false",
            description: "Initial state when uncontrolled.",
          },
          {
            name: "onCheckedChange",
            type: "(checked: boolean) => void",
            description: "Called when the switch is toggled.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Prevents interaction.",
          },
          {
            name: "...props",
            type: "SwitchProps (Radix Root)",
            description: "name, value, id, aria-* attributes, ref and className.",
          },
        ],
      },
    ],
    accessibility: [
      "Renders a button with `role=\"switch\"` and `aria-checked`; Space or Enter toggles it.",
      "Use a Label to give the switch a clear, stable name that does not change when toggled.",
      "The thumb slides with a CSS transform and becomes static under `prefers-reduced-motion`.",
    ],
  }),

  doc("radio-group", {
    preview: RadioGroupDemo,
    previewMinHeight: 440,
    usage:
      "RadioGroup manages a set of mutually exclusive options. Provide a `value` and `onValueChange` for controlled state, or `defaultValue` for uncontrolled state. Each option needs a `RadioGroupItem` with a unique `value` and an associated Label.",
    variants: [
      { name: "vertical", description: "Default stacked layout for lists of options." },
      { name: "horizontal", description: "Inline layout for compact choices via orientation=\"horizontal\"." },
      { name: "disabled item", description: "An individual option that can be seen but not selected." },
    ],
    code: `
"use client";

import { useState } from "react";
import { Label, RadioGroup, RadioGroupItem } from "ylui";

const plans = [
  { value: "starter", name: "Starter", price: "$0" },
  { value: "pro", name: "Pro", price: "$24" },
  { value: "scale", name: "Scale", price: "$79" },
];

export function RadioGroupExample() {
  const [plan, setPlan] = useState("pro");

  return (
    <RadioGroup value={plan} onValueChange={setPlan} aria-label="Plan">
      {plans.map((item) => (
        <div key={item.value} className="flex items-center gap-3">
          <RadioGroupItem value={item.value} id={"plan-" + item.value} />
          <Label htmlFor={"plan-" + item.value}>
            {item.name} — {item.price}/mo
          </Label>
        </div>
      ))}
    </RadioGroup>
  );
}
`,
    props: [
      {
        part: "RadioGroup",
        props: [
          {
            name: "value",
            type: "string",
            description: "Controlled value of the selected item.",
          },
          {
            name: "defaultValue",
            type: "string",
            description: "Initial value when uncontrolled.",
          },
          {
            name: "onValueChange",
            type: "(value: string) => void",
            description: "Called when the selected item changes.",
          },
          {
            name: "orientation",
            type: '"horizontal" | "vertical"',
            default: '"vertical"',
            description: "Layout and arrow-key axis for the group.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Disables every item in the group.",
          },
          {
            name: "name / required / loop / dir",
            type: "native form props",
            description: "Form field name, required state, roving loop behavior and reading direction.",
          },
        ],
      },
      {
        part: "RadioGroupItem",
        props: [
          {
            name: "value",
            type: "string",
            required: true,
            description: "Unique value reported when this item is selected.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Prevents selecting this individual option.",
          },
          {
            name: "id / className / ref",
            type: "native props",
            description: "Connect to a Label with id, customize classes and forward a ref.",
          },
        ],
      },
    ],
    accessibility: [
      "Renders `role=\"radiogroup\"` with items using `role=\"radio\"` and `aria-checked`.",
      "Arrow keys move focus and selection between enabled items; Tab enters and leaves the group.",
      "Disabled items are skipped and cannot be selected.",
      "Wrap each item with a Label so clicking text selects the option.",
    ],
  }),

  doc("badge", {
    preview: BadgeDemo,
    previewMinHeight: 260,
    usage:
      "Badges are compact, non-interactive labels for status, counts and metadata. Prefer the soft default variants over saturated fills so badges do not compete with primary buttons. For removable tags or actions, compose a Badge inside a button instead.",
    variants: [
      { name: "secondary", description: "Neutral muted label; the default." },
      { name: "primary", description: "Accent-tinted label for highlighted metadata." },
      { name: "outline", description: "Transparent label with a visible border." },
      { name: "destructive", description: "Error, blocked or destructive state." },
      { name: "success", description: "Healthy, complete or active state." },
      { name: "warning", description: "Needs attention or in-progress state." },
      { name: "info", description: "Neutral informational highlight." },
      { name: "sm / md", description: "20px and 22px tall pills." },
    ],
    code: `
import { Badge } from "ylui";

export function BadgeExample() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="primary">Primary</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="info">Info</Badge>
      <Badge variant="success" size="sm">
        <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
        Operational
      </Badge>
    </div>
  );
}
`,
    props: [
      {
        part: "Badge",
        props: [
          {
            name: "variant",
            type: '"secondary" | "primary" | "outline" | "destructive" | "success" | "warning" | "info"',
            default: '"secondary"',
            description: "Color treatment of the badge.",
          },
          {
            name: "size",
            type: '"sm" | "md"',
            default: '"md"',
            description: "Height and padding of the badge.",
          },
          {
            name: "...props",
            type: "HTMLAttributes<HTMLSpanElement>",
            description: "Native span attributes, ref and className.",
          },
        ],
      },
    ],
    accessibility: [
      "Renders a plain `<span>` with no interactive semantics; never attach click handlers to a Badge — use a Button.",
      "Include text or an accessible label; a colored dot alone is not announced meaningfully.",
      "Warning and success text colors are mixed with the foreground token to preserve legibility in both themes.",
    ],
  }),

  doc("avatar", {
    preview: AvatarDemo,
    previewMinHeight: 320,
    usage:
      "Avatar shows a user's image with a graceful initials fallback. Compose `Avatar` with `AvatarImage` and `AvatarFallback`. Radix waits for the image to load before replacing the fallback, avoiding broken-image flashes.",
    variants: [
      { name: "sm", description: "24px avatar for dense rows and mention chips." },
      { name: "md", description: "32px default avatar." },
      { name: "lg", description: "40px avatar for lists and cards." },
      { name: "xl", description: "48px avatar for profile headers." },
    ],
    code: `
import { Avatar, AvatarFallback, AvatarImage } from "ylui";

export function AvatarExample() {
  return (
    <div className="flex items-center gap-4">
      <Avatar size="sm">
        <AvatarImage src="/avatars/ada.jpg" alt="Ada Lovelace" />
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
      <Avatar size="md">
        <AvatarImage src="/avatars/grace.jpg" alt="Grace Hopper" />
        <AvatarFallback>GH</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarImage src="/avatars/alan.jpg" alt="Alan Turing" />
        <AvatarFallback>AT</AvatarFallback>
      </Avatar>
      <Avatar size="xl">
        <AvatarImage src="/avatars/margaret.jpg" alt="Margaret Hamilton" />
        <AvatarFallback>MH</AvatarFallback>
      </Avatar>
    </div>
  );
}
`,
    props: [
      {
        part: "Avatar",
        props: [
          {
            name: "size",
            type: '"sm" | "md" | "lg" | "xl"',
            default: '"md"',
            description: "Diameter of the avatar and size of fallback initials.",
          },
          {
            name: "...props",
            type: "AvatarProps (Radix Root)",
            description: "Native span attributes, ref and className.",
          },
        ],
      },
      {
        part: "AvatarImage",
        props: [
          {
            name: "src",
            type: "string",
            description: "Image URL. When absent or failing to load, the fallback stays visible.",
          },
          {
            name: "alt",
            type: "string",
            description: "Alternative text describing the person.",
          },
          {
            name: "onLoadingStatusChange",
            type: '(status: "idle" | "loading" | "loaded" | "error") => void',
            description: "Notifies when the image loading status changes.",
          },
        ],
      },
      {
        part: "AvatarFallback",
        props: [
          {
            name: "delayMs",
            type: "number",
            description: "Optional delay before showing the fallback while the image loads.",
          },
          {
            name: "children",
            type: "ReactNode",
            description: "Initials or an icon shown when the image is unavailable.",
          },
        ],
      },
    ],
    accessibility: [
      "Provide meaningful `alt` text on `AvatarImage`; use an empty alt only when the avatar is purely decorative next to the person's name.",
      "Initials in `AvatarFallback` should be readable and match the person's name.",
      "When an avatar communicates presence or status, add a visually hidden label rather than relying on color.",
    ],
  }),

  doc("separator", {
    preview: SeparatorDemo,
    previewMinHeight: 320,
    usage:
      "Separator divides content horizontally or vertically. It is decorative by default and hidden from assistive technology. Set `decorative={false}` only when the divider conveys a meaningful separation that should be announced.",
    variants: [
      { name: "horizontal", description: "Full-width 1px divider; the default." },
      { name: "vertical", description: "1px divider that stretches to the height of its flex container." },
      { name: "decorative={false}", description: "Exposes role=separator and aria-orientation." },
    ],
    code: `
import { Separator } from "ylui";

export function SeparatorExample() {
  return (
    <div className="max-w-md rounded-lg border border-border bg-surface p-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-semibold text-foreground">Workspace members</h3>
          <p className="text-xs text-muted-foreground">Manage who can access this project.</p>
        </div>
        <span className="text-sm font-medium">8 seats</span>
      </div>

      <Separator className="my-4" />

      <div className="flex items-center gap-3 text-sm text-muted-foreground">
        <span className="font-medium text-foreground">Documentation</span>
        <Separator orientation="vertical" className="h-3.5" />
        <span>Components</span>
        <Separator orientation="vertical" className="h-3.5" />
        <span>Separator</span>
      </div>
    </div>
  );
}
`,
    props: [
      {
        part: "Separator",
        props: [
          {
            name: "orientation",
            type: '"horizontal" | "vertical"',
            default: '"horizontal"',
            description: "Direction of the divider.",
          },
          {
            name: "decorative",
            type: "boolean",
            default: "true",
            description: "When false, exposes role=separator and aria-orientation.",
          },
          {
            name: "...props",
            type: "SeparatorProps (Radix Root)",
            description: "Native div attributes, ref and className.",
          },
        ],
      },
    ],
    accessibility: [
      "Decorative separators are hidden from assistive technology, keeping screen-reader output quiet.",
      "Use `decorative={false}` when the separator marks a meaningful boundary; the component then exposes `role=\"separator\"` and `aria-orientation`.",
      "Vertical separators are visual only; they do not need height when placed in a flex row with `align-items: stretch`.",
    ],
  }),

  doc("skeleton", {
    preview: SkeletonDemo,
    previewMinHeight: 400,
    usage:
      "Skeleton stands in for content while it loads. Match its size and shape to the final content to avoid layout shift. Skeletons pulse gently and stop animating under `prefers-reduced-motion`.",
    variants: [
      { name: "text", description: "Thin rounded bars sized with utility classes or inline styles." },
      { name: "avatar", description: "Square skeleton with a full radius." },
      { name: "custom", description: "Any size or radius via className." },
    ],
    code: `
import { Skeleton } from "ylui";

export function SkeletonExample() {
  return (
    <div className="grid max-w-sm gap-4 rounded-lg border border-border bg-surface p-5" aria-hidden="true">
      <div className="flex items-center gap-3">
        <Skeleton className="size-11 rounded-full" />
        <div className="grid flex-1 gap-2">
          <Skeleton className="h-3.5 w-32" />
          <Skeleton className="h-3 w-44" />
        </div>
      </div>
      <div className="grid gap-2">
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-4/5" />
        <Skeleton className="h-3 w-3/5" />
      </div>
    </div>
  );
}
`,
    props: [
      {
        part: "Skeleton",
        props: [
          {
            name: "aria-hidden",
            type: "boolean",
            default: "true",
            description: "Hidden from assistive technology by default; override when it must be announced.",
          },
          {
            name: "...props",
            type: "HTMLAttributes<HTMLDivElement>",
            description: "Native div attributes, style, ref and className. Set dimensions with classes or styles.",
          },
        ],
      },
    ],
    accessibility: [
      "Hidden from screen readers by default so loading placeholders do not create noise.",
      "When the whole region is loading, add `aria-busy=\"true\"` to the container and announce completion when data arrives.",
      "The pulse animation is disabled by the global reduced-motion rules.",
    ],
  }),

  doc("card", {
    preview: CardDemo,
    previewMinHeight: 480,
    usage:
      "Card groups related content and actions on a subtle surface. Compose it with `CardHeader`, `CardTitle`, `CardDescription`, `CardContent` and `CardFooter`. All subcomponents are Server Component compatible and accept a ref and className.",
    variants: [
      { name: "Card", description: "Bordered surface with 10px radius and a subtle shadow." },
      { name: "CardHeader", description: "Top region with padding and space for a title and description." },
      { name: "CardTitle / CardDescription", description: "Medium-semibold heading and muted supporting text." },
      { name: "CardContent", description: "Main body; top spacing tightens automatically after a header." },
      { name: "CardFooter", description: "Bottom action row separated by a border." },
    ],
    code: `
import { Badge, Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Progress } from "ylui";

export function CardExample() {
  return (
    <Card className="max-w-sm">
      <CardHeader>
        <div className="flex items-center justify-between gap-3">
          <Badge variant="primary" size="sm">Pro plan</Badge>
          <span className="text-xs text-muted-foreground">Renews Jan 15</span>
        </div>
        <CardTitle className="mt-2 text-base">Deployment usage</CardTitle>
        <CardDescription>Production builds across all environments this month.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-3xl font-semibold tracking-tight">142</p>
            <p className="mt-1 text-xs text-muted-foreground">of 200 builds used</p>
          </div>
          <span className="text-sm font-medium">71%</span>
        </div>
        <Progress value={71} aria-label="Deployment usage" className="mt-3" />
      </CardContent>
      <CardFooter className="justify-between">
        <Button variant="ghost" size="sm">Manage plan</Button>
        <Button size="sm">Upgrade</Button>
      </CardFooter>
    </Card>
  );
}
`,
    props: [
      {
        part: "Card / CardHeader / CardContent / CardFooter",
        props: [
          {
            name: "children",
            type: "ReactNode",
            description: "Content of the section.",
          },
          {
            name: "className",
            type: "string",
            description: "Extra classes merged with the component's base classes.",
          },
          {
            name: "...props",
            type: "HTMLAttributes<HTMLDivElement>",
            description: "Native div attributes and ref. All parts compose with Tailwind utilities.",
          },
        ],
      },
      {
        part: "CardTitle / CardDescription",
        props: [
          {
            name: "children",
            type: "ReactNode",
            description: "Heading or supporting copy.",
          },
          {
            name: "...props",
            type: "HTMLAttributes<HTMLHeadingElement> / HTMLAttributes<HTMLParagraphElement>",
            description: "CardTitle renders an <h3>; CardDescription renders a <p>. Both forward refs and native attributes.",
          },
        ],
      },
    ],
    accessibility: [
      "CardTitle renders an `<h3>`; keep heading levels consistent with the surrounding page outline.",
      "Cards are generic containers with no implicit landmark. Use `<article>`, `<section>` or `aria-labelledby` when a card represents a distinct piece of content.",
      "Interactive elements inside `CardFooter` should be real buttons or links, not click handlers on the whole card.",
    ],
  }),
];
