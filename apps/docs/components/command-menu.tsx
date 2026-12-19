"use client";

import { useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  Box,
  Code2,
  FileText,
  Palette,
  Search,
  type LucideIcon,
} from "lucide-react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "ylui";

import { searchGroupOrder, searchItems, type SearchItem } from "@/lib/search-index";

const groupIcons: Record<SearchItem["group"], LucideIcon> = {
  Guides: BookOpen,
  Foundations: Palette,
  Components: Box,
  Hooks: Code2,
  More: FileText,
};

export interface CommandMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CommandMenu({ open, onOpenChange }: CommandMenuProps) {
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onOpenChange, open]);

  const grouped = useMemo(
    () =>
      searchGroupOrder
        .map((group) => ({
          group,
          items: searchItems.filter((item) => item.group === group),
        }))
        .filter((section) => section.items.length > 0),
    [],
  );

  const navigate = (href: string) => {
    onOpenChange(false);
    router.push(href);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="max-w-[560px] gap-0 overflow-hidden p-0"
      >
        <DialogTitle className="sr-only">Search YLUI documentation</DialogTitle>
        <DialogDescription className="sr-only">
          Search guides, foundations and components, then press Enter to open a result.
        </DialogDescription>
        <Command label="Search YLUI documentation" loop className="rounded-[12px] border-0 shadow-none">
          <CommandInput
            autoFocus
            placeholder="Search docs and components…"
            className="h-12 text-[15px]"
          />
          <CommandList className="max-h-[min(440px,55vh)] p-2">
            <CommandEmpty>No results found. Try a component name or “theme”.</CommandEmpty>
            {grouped.map(({ group, items }) => {
              const GroupIcon = groupIcons[group];
              return (
                <CommandGroup key={group} heading={group}>
                  {items.map((item) => (
                    <CommandItem
                      key={item.href}
                      value={item.title}
                      keywords={[item.description, ...item.keywords]}
                      onSelect={() => navigate(item.href)}
                      className="min-h-9 gap-2.5 px-2.5"
                    >
                      <GroupIcon className="size-4 text-muted-foreground" aria-hidden="true" />
                      <span className="min-w-0 flex-1 truncate">{item.title}</span>
                      <span className="hidden truncate text-[11px] text-muted-foreground sm:block sm:max-w-[46%]">
                        {item.description}
                      </span>
                    </CommandItem>
                  ))}
                </CommandGroup>
              );
            })}
          </CommandList>
          <div className="flex items-center justify-between gap-3 border-t border-border bg-surface px-3.5 py-2.5 text-[11px] text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Search className="size-3" aria-hidden="true" />
              {searchItems.length} results indexed
            </span>
            <span className="hidden items-center gap-2 sm:inline-flex">
              <span className="inline-flex items-center gap-1">
                <kbd className="docs-kbd">↑</kbd>
                <kbd className="docs-kbd">↓</kbd> navigate
              </span>
              <span className="inline-flex items-center gap-1">
                <kbd className="docs-kbd">↵</kbd> open
              </span>
              <span className="inline-flex items-center gap-1">
                <kbd className="docs-kbd">esc</kbd> close
              </span>
            </span>
          </div>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
