"use client";

import { useState } from "react";
import { Avatar, AvatarFallback, Badge, Button, Card, CardContent, Separator, Skeleton } from "ylui";

export function SkeletonDemo() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="flex w-full max-w-sm flex-col items-start gap-4">
      <Card className="w-full">
        <CardContent className="p-5">
          {loading ? (
            <div className="grid gap-4" aria-hidden="true">
              <div className="flex items-center gap-3">
                <Skeleton className="size-11 rounded-full" />
                <div className="grid flex-1 gap-2">
                  <Skeleton className="h-3.5 w-32" />
                  <Skeleton className="h-3 w-44" />
                </div>
              </div>
              <div className="grid gap-2">
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-[86%]" />
                <Skeleton className="h-3 w-[62%]" />
              </div>
              <Separator />
              <div className="flex items-center justify-between gap-3">
                <Skeleton className="h-5 w-20 rounded-full" />
                <Skeleton className="h-8 w-24" />
              </div>
            </div>
          ) : (
            <div className="grid gap-4">
              <div className="flex items-center gap-3">
                <Avatar size="lg">
                  <AvatarFallback className="bg-[var(--yl-primary-soft)] text-[var(--yl-primary)]">
                    AL
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14px] font-medium text-foreground">Ada Lovelace</p>
                  <p className="truncate text-[12px] text-muted-foreground">ada@ylui.dev</p>
                </div>
              </div>
              <p className="text-[13px] leading-6 text-muted-foreground">
                Maintainer of the core design system. Focused on accessible interactions and
                predictable APIs.
              </p>
              <Separator />
              <div className="flex items-center justify-between gap-3">
                <Badge variant="success" size="sm">
                  Active
                </Badge>
                <Button size="sm" variant="outline">
                  View profile
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
      <Button size="sm" variant="ghost" onClick={() => setLoading((value) => !value)}>
        {loading ? "Show loaded state" : "Show skeleton"}
      </Button>
    </div>
  );
}
