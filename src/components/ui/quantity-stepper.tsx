"use client";

import { useEffect, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/cn";

type QuantityStepperProps = {
  value: number;
  max: number;
  min?: number;
  onChange: (value: number) => void;
  /** Accessible name, e.g. "Quantity" or "Quantity for Keychron K2". */
  label?: string;
  size?: "md" | "sm";
  className?: string;
  disabled?: boolean;
};

/** − [n] + control. Never goes below `min` or above `max` (the available stock). */
export function QuantityStepper({
  value,
  max,
  min = 1,
  onChange,
  label = "Quantity",
  size = "md",
  className,
  disabled = false,
}: QuantityStepperProps) {
  const [text, setText] = useState(String(value));
  useEffect(() => setText(String(value)), [value]);

  const clamp = (n: number) => Math.min(Math.max(min, Math.floor(n)), Math.max(min, max));
  const commit = () => {
    const n = Number.parseInt(text, 10);
    const next = Number.isFinite(n) ? clamp(n) : value;
    setText(String(next));
    if (next !== value) onChange(next);
  };

  const button =
    "inline-flex size-tap shrink-0 items-center justify-center rounded-pill text-ink transition-colors hover:bg-ink/5 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent";

  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "inline-flex items-center rounded-pill border border-ink/20",
        size === "sm" ? "h-tap" : "h-12",
        className,
      )}
    >
      <button
        type="button"
        className={button}
        onClick={() => onChange(clamp(value - 1))}
        disabled={disabled || value <= min}
        aria-label="Decrease quantity"
      >
        <Minus className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
      </button>
      <input
        type="text"
        inputMode="numeric"
        aria-label={label}
        value={text}
        disabled={disabled}
        onChange={(event) => setText(event.target.value.replace(/[^\d]/g, ""))}
        onBlur={commit}
        onKeyDown={(event) => {
          if (event.key === "Enter") commit();
          if (event.key === "ArrowUp") {
            event.preventDefault();
            onChange(clamp(value + 1));
          }
          if (event.key === "ArrowDown") {
            event.preventDefault();
            onChange(clamp(value - 1));
          }
        }}
        className="h-full w-11 self-stretch bg-transparent text-center font-display text-base font-bold tabular-nums text-ink outline-offset-0"
      />
      <button
        type="button"
        className={button}
        onClick={() => onChange(clamp(value + 1))}
        disabled={disabled || value >= max}
        aria-label="Increase quantity"
      >
        <Plus className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
      </button>
    </div>
  );
}
