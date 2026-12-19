"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Label,
} from "ylui";

export function QuickStartDemo() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle className="text-[16px]">Stay in the loop</CardTitle>
        <CardDescription>
          Get release notes and new component announcements. No spam, ever.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {submitted ? (
          <div
            role="status"
            className="flex items-start gap-3 rounded-[8px] border border-[var(--yl-success)]/25 bg-[var(--yl-success-soft)] p-3.5"
          >
            <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-[var(--yl-success)] text-[var(--yl-primary-foreground)]">
              <Check className="size-3" aria-hidden="true" />
            </span>
            <div className="text-[13px] leading-5">
              <p className="font-medium text-foreground">You&apos;re on the list</p>
              <p className="text-muted-foreground">
                We&apos;ll send updates to <span className="font-medium text-foreground">{email}</span>.
              </p>
            </div>
          </div>
        ) : (
          <form className="grid gap-4" onSubmit={handleSubmit}>
            <div className="grid gap-1.5">
              <Label htmlFor="quickstart-email">Email address</Label>
              <Input
                id="quickstart-email"
                type="email"
                required
                placeholder="you@company.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>
            <Button type="submit" className="w-full">
              Subscribe
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
