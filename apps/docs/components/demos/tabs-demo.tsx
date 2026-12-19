"use client";

import { useState } from "react";
import { CreditCard, Users } from "lucide-react";
import {
  Badge,
  Button,
  Input,
  Label,
  Separator,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "ylui";

export function TabsDemo() {
  const [workspace, setWorkspace] = useState("YLUI Studio");

  return (
    <Tabs defaultValue="overview" className="w-full max-w-md">
      <TabsList aria-label="Workspace settings">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="members">
          <Users aria-hidden="true" />
          Members
        </TabsTrigger>
        <TabsTrigger value="billing">
          <CreditCard aria-hidden="true" />
          Billing
        </TabsTrigger>
        <TabsTrigger value="audit" disabled>
          Audit log
        </TabsTrigger>
      </TabsList>

      <TabsContent value="overview">
        <div className="grid gap-4 rounded-[10px] border border-border bg-surface p-4 shadow-[var(--yl-shadow-xs)]">
          <div className="grid gap-1.5">
            <Label htmlFor="demo-tab-workspace">Workspace name</Label>
            <Input
              id="demo-tab-workspace"
              value={workspace}
              onChange={(event) => setWorkspace(event.target.value)}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-[13px] font-medium text-foreground">Plan</p>
              <p className="text-[12px] text-muted-foreground">Unlimited projects and previews.</p>
            </div>
            <Badge variant="primary" size="sm">
              Pro
            </Badge>
          </div>
        </div>
      </TabsContent>

      <TabsContent value="members">
        <div className="rounded-[10px] border border-border bg-surface p-4 shadow-[var(--yl-shadow-xs)]">
          <ul className="grid gap-3 text-[13px]">
            {[
              { name: "Ada Lovelace", role: "Owner", initials: "AL" },
              { name: "Grace Hopper", role: "Admin", initials: "GH" },
              { name: "Alan Turing", role: "Member", initials: "AT" },
            ].map((member) => (
              <li key={member.name} className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2.5">
                  <span className="inline-flex size-7 items-center justify-center rounded-full bg-muted text-[11px] font-medium text-muted-foreground">
                    {member.initials}
                  </span>
                  <span className="font-medium text-foreground">{member.name}</span>
                </span>
                <span className="text-[12px] text-muted-foreground">{member.role}</span>
              </li>
            ))}
          </ul>
          <Separator className="my-4" />
          <Button size="sm" variant="outline">
            Invite member
          </Button>
        </div>
      </TabsContent>

      <TabsContent value="billing">
        <div className="grid gap-3 rounded-[10px] border border-border bg-surface p-4 shadow-[var(--yl-shadow-xs)]">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-[13px] font-medium text-foreground">Pro plan</p>
              <p className="text-[12px] text-muted-foreground">$24 per editor, billed monthly.</p>
            </div>
            <span className="text-[15px] font-semibold tracking-[-0.02em] text-foreground">
              $72/mo
            </span>
          </div>
          <Separator />
          <p className="text-[12px] text-muted-foreground">
            Next invoice on February 1, 2026 · Visa ending in 4242
          </p>
        </div>
      </TabsContent>
    </Tabs>
  );
}
