"use client";

import { useState } from "react";
import { Input, Label } from "ylui";

export function InputDemo() {
  const [email, setEmail] = useState("ada@ylui.dev");
  const [slug, setSlug] = useState("yl ui");

  return (
    <form
      className="grid w-full max-w-sm gap-4"
      onSubmit={(event) => event.preventDefault()}
    >
      <div className="grid gap-1.5">
        <Label htmlFor="demo-email">Work email</Label>
        <Input
          id="demo-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@company.com"
        />
        <p className="text-[12px] text-muted-foreground">We only use this for receipts.</p>
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="demo-slug">Workspace slug</Label>
        <Input
          id="demo-slug"
          value={slug}
          onChange={(event) => setSlug(event.target.value)}
          invalid
          aria-describedby="demo-slug-error"
        />
        <p id="demo-slug-error" className="text-[12px] text-[var(--yl-destructive)]">
          Slugs cannot contain spaces.
        </p>
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="demo-team-id">Team ID</Label>
        <Input id="demo-team-id" defaultValue="team_8f2c" disabled />
      </div>
    </form>
  );
}
