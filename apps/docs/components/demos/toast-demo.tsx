"use client";

import { Button, ToastProvider, useToast } from "ylui";

function ToastDemoButtons() {
  const { toast, dismiss } = useToast();

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap justify-center gap-2">
        <Button
          onClick={() =>
            toast({
              title: "Changes saved",
              description: "Your profile is up to date.",
              variant: "success",
            })
          }
        >
          Success toast
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast({
              title: "Invitation sent",
              description: "ada@acme.com will receive an email shortly.",
              action: { label: "Undo", onClick: () => undefined },
            })
          }
        >
          Toast with action
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast({
              title: "Upload failed",
              description: "The file exceeds the 25 MB limit.",
              variant: "error",
            })
          }
        >
          Error toast
        </Button>
        <Button variant="ghost" onClick={() => dismiss()}>
          Dismiss all
        </Button>
      </div>
      <p className="text-[12px] text-muted-foreground">
        Toasts appear in the bottom-right corner and pause while hovered.
      </p>
    </div>
  );
}

export function ToastDemo() {
  return (
    <ToastProvider duration={6000} maxToasts={3} closeLabel="Dismiss notification">
      <ToastDemoButtons />
    </ToastProvider>
  );
}
