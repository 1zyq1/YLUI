"use client";

import { useState } from "react";
import {
  Calendar,
  CreditCard,
  FileText,
  LifeBuoy,
  Search,
  Settings,
  UserPlus,
} from "lucide-react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "ylui";

export function CommandDemo() {
  const [selected, setSelected] = useState("Nothing selected yet");

  return (
    <div className="w-full max-w-lg">
      <Command
        label="Quick actions"
        className="rounded-[10px] shadow-[var(--yl-shadow-sm)]"
      >
        <CommandInput placeholder="Type a command or search…" />
        <CommandList className="max-h-[280px]">
          <CommandEmpty>No matching commands.</CommandEmpty>
          <CommandGroup heading="Suggestions">
            <CommandItem value="Calendar" keywords={["schedule", "events"]} onSelect={setSelected}>
              <Calendar aria-hidden="true" />
              Calendar
              <CommandShortcut>G C</CommandShortcut>
            </CommandItem>
            <CommandItem
              value="Search documentation"
              keywords={["docs", "help", "guide"]}
              onSelect={setSelected}
            >
              <Search aria-hidden="true" />
              Search documentation
              <CommandShortcut>⌘K</CommandShortcut>
            </CommandItem>
            <CommandItem
              value="Invite member"
              keywords={["team", "people", "user"]}
              onSelect={setSelected}
            >
              <UserPlus aria-hidden="true" />
              Invite member
            </CommandItem>
            <CommandItem value="Create document" keywords={["file", "page"]} onSelect={setSelected}>
              <FileText aria-hidden="true" />
              Create document
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Account">
            <CommandItem value="Billing" keywords={["plan", "invoice", "payment"]} onSelect={setSelected}>
              <CreditCard aria-hidden="true" />
              Billing
            </CommandItem>
            <CommandItem value="Settings" keywords={["preferences", "config"]} onSelect={setSelected}>
              <Settings aria-hidden="true" />
              Settings
              <CommandShortcut>⌘,</CommandShortcut>
            </CommandItem>
            <CommandItem value="Support" keywords={["help", "contact"]} onSelect={setSelected}>
              <LifeBuoy aria-hidden="true" />
              Support
            </CommandItem>
          </CommandGroup>
        </CommandList>
        <div className="flex items-center justify-between gap-3 border-t border-border px-3.5 py-2.5 text-[12px] text-muted-foreground">
          <span className="truncate">
            Selected: <span className="font-medium text-foreground">{selected}</span>
          </span>
          <span className="hidden items-center gap-1.5 sm:inline-flex">
            <kbd className="docs-kbd">↑</kbd>
            <kbd className="docs-kbd">↓</kbd>
            <span>navigate</span>
            <kbd className="docs-kbd">↵</kbd>
            <span>select</span>
          </span>
        </div>
      </Command>
    </div>
  );
}
