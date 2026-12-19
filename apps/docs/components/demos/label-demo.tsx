"use client";

import { Input, Label, Textarea } from "ylui";

export function LabelDemo() {
  return (
    <form className="grid w-full max-w-sm gap-5" onSubmit={(event) => event.preventDefault()}>
      <div className="grid gap-2">
        <Label htmlFor="demo-full-name">
          Full name <span aria-hidden="true" className="text-[var(--yl-destructive)]">*</span>
        </Label>
        <Input id="demo-full-name" placeholder="Ada Lovelace" required />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="demo-bio">Short bio</Label>
        <Textarea id="demo-bio" rows={3} placeholder="Tell us what you build." />
        <p className="text-[12px] text-muted-foreground">Optional. Up to 160 characters.</p>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="demo-readonly" data-disabled="true">
          Organization
        </Label>
        <Input id="demo-readonly" defaultValue="Acme Labs" disabled />
      </div>
    </form>
  );
}
