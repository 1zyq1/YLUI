"use client";

import { useState } from "react";
import {
  ArrowDownToLine,
  Check,
  Copy,
  FileText,
  FolderInput,
  Grid2x2,
  List,
  MousePointerClick,
  Pencil,
  Trash2,
} from "lucide-react";
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "ylui";

export function ContextMenuDemo() {
  const [lastAction, setLastAction] = useState("No action yet");
  const [showHidden, setShowHidden] = useState(false);
  const [view, setView] = useState("grid");

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-3">
      <ContextMenu>
        <ContextMenuTrigger asChild>
          <div
            tabIndex={0}
            className="flex h-36 w-full cursor-context-menu flex-col items-center justify-center gap-1.5 rounded-[10px] border border-dashed border-border-strong bg-surface text-center outline-none transition-colors select-none hover:bg-muted/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--yl-ring)]"
          >
            <MousePointerClick className="size-5 text-muted-foreground" aria-hidden="true" />
            <p className="text-[13px] font-medium text-foreground">Right-click anywhere here</p>
            <p className="text-[12px] text-muted-foreground">
              or focus the area and press the context menu key
            </p>
          </div>
        </ContextMenuTrigger>
        <ContextMenuContent className="w-56">
          <ContextMenuLabel>Document</ContextMenuLabel>
          <ContextMenuGroup>
            <ContextMenuItem onSelect={() => setLastAction("Opened file")}>
              <FileText aria-hidden="true" />
              Open
              <ContextMenuShortcut>↵</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem onSelect={() => setLastAction("Renamed file")}>
              <Pencil aria-hidden="true" />
              Rename
              <ContextMenuShortcut>F2</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem onSelect={() => setLastAction("Copied path")}>
              <Copy aria-hidden="true" />
              Copy path
            </ContextMenuItem>
          </ContextMenuGroup>
          <ContextMenuSub>
            <ContextMenuSubTrigger>
              <FolderInput aria-hidden="true" />
              Move to
            </ContextMenuSubTrigger>
            <ContextMenuSubContent>
              <ContextMenuItem onSelect={() => setLastAction("Moved to Archive")}>
                Archive
              </ContextMenuItem>
              <ContextMenuItem onSelect={() => setLastAction("Moved to Drafts")}>
                Drafts
              </ContextMenuItem>
            </ContextMenuSubContent>
          </ContextMenuSub>
          <ContextMenuSeparator />
          <ContextMenuCheckboxItem
            checked={showHidden}
            onCheckedChange={(checked) => setShowHidden(checked === true)}
          >
            <Check className="size-4 opacity-0" aria-hidden="true" />
            Show hidden files
          </ContextMenuCheckboxItem>
          <ContextMenuLabel>View</ContextMenuLabel>
          <ContextMenuRadioGroup value={view} onValueChange={setView}>
            <ContextMenuRadioItem value="grid">
              <Grid2x2 aria-hidden="true" />
              Grid
            </ContextMenuRadioItem>
            <ContextMenuRadioItem value="list">
              <List aria-hidden="true" />
              List
            </ContextMenuRadioItem>
          </ContextMenuRadioGroup>
          <ContextMenuSeparator />
          <ContextMenuItem onSelect={() => setLastAction("Downloaded file")}>
            <ArrowDownToLine aria-hidden="true" />
            Download
          </ContextMenuItem>
          <ContextMenuItem variant="destructive" onSelect={() => setLastAction("Deleted file")}>
            <Trash2 aria-hidden="true" />
            Delete
            <ContextMenuShortcut>⌫</ContextMenuShortcut>
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>

      <p className="text-center text-[12px] text-muted-foreground">
        {lastAction} · View: <span className="text-foreground">{view}</span> · Hidden files:{" "}
        <span className="text-foreground">{showHidden ? "shown" : "hidden"}</span>
      </p>
    </div>
  );
}
