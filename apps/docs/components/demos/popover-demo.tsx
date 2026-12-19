"use client";

import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import {
  Button,
  Input,
  Label,
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} from "ylui";

export function PopoverDemo() {
  const [open, setOpen] = useState(false);
  const [width, setWidth] = useState("320");
  const [height, setHeight] = useState("180");

  return (
    <div className="flex flex-col items-center gap-4">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button variant="outline">
            <SlidersHorizontal className="size-4" aria-hidden="true" />
            Canvas size
          </Button>
        </PopoverTrigger>
        <PopoverContent align="start" aria-label="Canvas size" className="w-72">
          <div className="grid gap-3">
            <div>
              <p className="text-[13px] font-semibold text-foreground">Canvas size</p>
              <p className="mt-0.5 text-[12px] text-muted-foreground">
                Set the export dimensions in pixels.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="grid gap-1.5">
                <Label htmlFor="demo-popover-width" className="text-[12px]">
                  Width
                </Label>
                <Input
                  id="demo-popover-width"
                  size="sm"
                  inputMode="numeric"
                  value={width}
                  onChange={(event) => setWidth(event.target.value.replace(/\D/g, ""))}
                />
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor="demo-popover-height" className="text-[12px]">
                  Height
                </Label>
                <Input
                  id="demo-popover-height"
                  size="sm"
                  inputMode="numeric"
                  value={height}
                  onChange={(event) => setHeight(event.target.value.replace(/\D/g, ""))}
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-1">
              <PopoverClose asChild>
                <Button type="button" variant="ghost" size="sm">
                  Cancel
                </Button>
              </PopoverClose>
              <Button type="button" size="sm" onClick={() => setOpen(false)}>
                Apply size
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>

      <p className="text-[12px] text-muted-foreground">
        Current export size:{" "}
        <span className="font-medium text-foreground tabular-nums">
          {width || "0"} × {height || "0"}px
        </span>
      </p>
    </div>
  );
}
