import { ArrowUpRight, Check } from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Progress,
  Separator,
} from "ylui";

export function CardDemo() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <div className="flex items-center justify-between gap-3">
          <Badge variant="primary" size="sm">
            Pro plan
          </Badge>
          <span className="text-[12px] text-muted-foreground">Renews Jan 15</span>
        </div>
        <CardTitle className="mt-2 text-[16px]">Deployment usage</CardTitle>
        <CardDescription>Production builds across all environments this month.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-[28px] leading-none font-semibold tracking-[-0.03em] text-foreground">
              142
            </p>
            <p className="mt-1.5 text-[12px] text-muted-foreground">of 200 builds used</p>
          </div>
          <span className="text-[13px] font-medium text-foreground">71%</span>
        </div>
        <Progress value={71} aria-label="Deployment usage" className="mt-3" />

        <Separator className="my-5" />

        <div className="flex items-center justify-between gap-3">
          <div className="flex -space-x-2">
            {["AL", "GH", "AT"].map((initials) => (
              <Avatar key={initials} size="sm" className="ring-2 ring-surface">
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>
            ))}
          </div>
          <span className="inline-flex items-center gap-1.5 text-[12px] text-muted-foreground">
            <Check className="size-3.5 text-[var(--yl-success)]" aria-hidden="true" />
            All systems operational
          </span>
        </div>
      </CardContent>
      <CardFooter className="justify-between">
        <Button variant="ghost" size="sm">
          Manage plan
        </Button>
        <Button size="sm">
          Upgrade
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </Button>
      </CardFooter>
    </Card>
  );
}
