"use client";

import { useState } from "react";
import { Slider } from "ylui";

export function SliderDemo() {
  const [volume, setVolume] = useState(64);
  const [price, setPrice] = useState<number[]>([20, 60]);

  return (
    <div className="grid w-full max-w-sm gap-7">
      <div className="grid gap-2.5">
        <div className="flex items-center justify-between text-[13px]">
          <span className="font-medium text-foreground">Volume</span>
          <span className="text-muted-foreground tabular-nums">{volume}%</span>
        </div>
        <Slider
          aria-label="Volume"
          value={[volume]}
          onValueChange={([value]) => setVolume(value ?? 0)}
        />
      </div>

      <div className="grid gap-2.5">
        <div className="flex items-center justify-between text-[13px]">
          <span className="font-medium text-foreground">Price range</span>
          <span className="text-muted-foreground tabular-nums">
            ${price[0] ?? 0} – ${price[1] ?? 0}
          </span>
        </div>
        <Slider
          aria-label="Price range"
          thumbLabels={["Minimum price", "Maximum price"]}
          value={price}
          min={0}
          max={100}
          step={5}
          onValueChange={setPrice}
        />
      </div>

      <div className="grid gap-2.5">
        <div className="flex items-center justify-between text-[13px]">
          <span className="font-medium text-muted-foreground">Opacity (disabled)</span>
          <span className="text-muted-foreground tabular-nums">50%</span>
        </div>
        <Slider aria-label="Opacity" defaultValue={[50]} disabled />
      </div>
    </div>
  );
}
