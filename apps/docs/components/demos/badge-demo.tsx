import { Badge } from "ylui";

export function BadgeDemo() {
  return (
    <div className="flex w-full max-w-xl flex-col gap-5">
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="primary">Primary</Badge>
        <Badge variant="outline">Outline</Badge>
        <Badge variant="destructive">Destructive</Badge>
        <Badge variant="success">Success</Badge>
        <Badge variant="warning">Warning</Badge>
        <Badge variant="info">Info</Badge>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="primary" size="sm">
          Small
        </Badge>
        <Badge variant="secondary" size="sm">
          v0.1.0
        </Badge>
        <Badge variant="success" size="sm">
          <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
          Operational
        </Badge>
        <Badge variant="warning" size="sm">
          Beta
        </Badge>
        <Badge variant="outline" size="md">
          MIT License
        </Badge>
      </div>
    </div>
  );
}
