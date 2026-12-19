import type { ReactNode } from "react";
import { CircleCheck, Info, TriangleAlert } from "lucide-react";

const toneIcons = {
  info: Info,
  tip: CircleCheck,
  warning: TriangleAlert,
} as const;

export interface CalloutProps {
  tone?: keyof typeof toneIcons;
  children: ReactNode;
}

export function Callout({ tone = "info", children }: CalloutProps) {
  const Icon = toneIcons[tone];
  return (
    <div className="docs-callout" data-tone={tone}>
      <Icon aria-hidden="true" />
      <div>{children}</div>
    </div>
  );
}
