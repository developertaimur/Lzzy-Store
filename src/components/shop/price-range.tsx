"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { formatPKR } from "@/lib/price";

const STEP = 500;

type PriceRangeProps = {
  bounds: { min: number; max: number };
  /** Current filter; null means "no limit" on that side. */
  min: number | null;
  max: number | null;
  onCommit: (min: number | null, max: number | null) => void;
};

/**
 * Dual-thumb price slider plus two number fields (easier on touch and for exact amounts).
 * Changes are committed after a short pause so dragging does not trigger a request per pixel.
 * WooCommerce: `min_price` / `max_price` query args (Filter by Price block).
 */
export function PriceRange({ bounds, min, max, onCommit }: PriceRangeProps) {
  const id = useId();
  const [low, setLow] = useState(min ?? bounds.min);
  const [high, setHigh] = useState(max ?? bounds.max);
  const [lowText, setLowText] = useState(String(min ?? bounds.min));
  const [highText, setHighText] = useState(String(max ?? bounds.max));
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const span = Math.max(STEP, bounds.max - bounds.min);

  // Keep in sync when filters change elsewhere (chip removed, "Clear all").
  useEffect(() => {
    setLow(min ?? bounds.min);
    setHigh(max ?? bounds.max);
    setLowText(String(min ?? bounds.min));
    setHighText(String(max ?? bounds.max));
  }, [min, max, bounds.min, bounds.max]);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const commit = (a: number, b: number, delay = 0) => {
    if (timer.current) clearTimeout(timer.current);
    const run = () => onCommit(a <= bounds.min ? null : a, b >= bounds.max ? null : b);
    if (delay) timer.current = setTimeout(run, delay);
    else run();
  };

  const setFromSlider = (which: "low" | "high", value: number) => {
    const a = which === "low" ? Math.min(value, high - STEP) : low;
    const b = which === "high" ? Math.max(value, low + STEP) : high;
    setLow(a);
    setHigh(b);
    setLowText(String(a));
    setHighText(String(b));
    commit(a, b, 350);
  };

  const commitText = () => {
    const parse = (text: string, fallback: number) => {
      const n = Number.parseInt(text.replace(/[^\d]/g, ""), 10);
      return Number.isFinite(n) ? n : fallback;
    };
    let a = Math.max(bounds.min, Math.min(parse(lowText, low), bounds.max));
    let b = Math.max(bounds.min, Math.min(parse(highText, high), bounds.max));
    if (a > b) [a, b] = [b, a];
    setLow(a);
    setHigh(b);
    setLowText(String(a));
    setHighText(String(b));
    commit(a, b);
  };

  const onEnter = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      commitText();
    }
  };

  const left = ((low - bounds.min) / span) * 100;
  const right = 100 - ((high - bounds.min) / span) * 100;

  return (
    <div>
      <p className="flex justify-between text-sm tabular-nums text-ink" aria-hidden="true">
        <span>{formatPKR(low)}</span>
        <span>{formatPKR(high)}</span>
      </p>
      <div className="relative mt-1 h-tap">
        <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-pill bg-line" />
        <div
          className="absolute top-1/2 h-1 -translate-y-1/2 rounded-pill bg-primary"
          style={{ left: `${left}%`, right: `${right}%` }}
        />
        <input
          type="range"
          className="lz-range"
          min={bounds.min}
          max={bounds.max}
          step={STEP}
          value={low}
          aria-label="Minimum price"
          aria-valuetext={formatPKR(low)}
          onChange={(event) => setFromSlider("low", Number(event.target.value))}
        />
        <input
          type="range"
          className="lz-range"
          min={bounds.min}
          max={bounds.max}
          step={STEP}
          value={high}
          aria-label="Maximum price"
          aria-valuetext={formatPKR(high)}
          onChange={(event) => setFromSlider("high", Number(event.target.value))}
        />
      </div>
      <div className="mt-2 grid grid-cols-2 gap-3">
        <div>
          <label htmlFor={`${id}-min`} className="text-xs font-semibold">
            Min (Rs)
          </label>
          <input
            id={`${id}-min`}
            inputMode="numeric"
            value={lowText}
            onChange={(event) => setLowText(event.target.value)}
            onFocus={(event) => event.currentTarget.select()}
            onBlur={commitText}
            onKeyDown={onEnter}
            className="mt-1 h-tap w-full rounded-card border border-line bg-bg px-3 text-sm tabular-nums focus:border-primary"
          />
        </div>
        <div>
          <label htmlFor={`${id}-max`} className="text-xs font-semibold">
            Max (Rs)
          </label>
          <input
            id={`${id}-max`}
            inputMode="numeric"
            value={highText}
            onChange={(event) => setHighText(event.target.value)}
            onFocus={(event) => event.currentTarget.select()}
            onBlur={commitText}
            onKeyDown={onEnter}
            className="mt-1 h-tap w-full rounded-card border border-line bg-bg px-3 text-sm tabular-nums focus:border-primary"
          />
        </div>
      </div>
    </div>
  );
}
