"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

const WEEK = 7 * 24 * 3600_000;

/** Next Sunday 23:59:59 Pakistan time (UTC+5). */
function nextEndOfWeek(now: number): number {
  const pkt = new Date(now + 5 * 3600_000);
  const daysToSunday = (7 - pkt.getUTCDay()) % 7;
  return Date.UTC(pkt.getUTCFullYear(), pkt.getUTCMonth(), pkt.getUTCDate() + daysToSunday, 23, 59, 59) - 5 * 3600_000;
}

function resolveDeadline(deadline: string | null, now: number): number {
  let end = deadline ? Date.parse(deadline) : Number.NaN;
  if (!Number.isFinite(end)) end = nextEndOfWeek(now);
  // The demo deal rolls over weekly, so a deadline captured at build time never shows 00:00:00.
  while (end <= now) end += WEEK;
  return end;
}

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Days / hours / minutes / seconds until `deadline` (WooCommerce `date_on_sale_to`).
 * Renders placeholders on the server and starts ticking after mount, so there is no hydration mismatch.
 */
export function Countdown({
  deadline,
  className,
  onDark = false,
}: {
  deadline: string | null;
  className?: string;
  onDark?: boolean;
}) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const remaining = now === null ? null : resolveDeadline(deadline, now) - now;
  const parts =
    remaining === null
      ? null
      : {
          days: Math.floor(remaining / 86_400_000),
          hours: Math.floor(remaining / 3_600_000) % 24,
          minutes: Math.floor(remaining / 60_000) % 60,
          seconds: Math.floor(remaining / 1000) % 60,
        };

  const units: [string, number | undefined][] = [
    ["Days", parts?.days],
    ["Hours", parts?.hours],
    ["Min", parts?.minutes],
    ["Sec", parts?.seconds],
  ];

  return (
    <div className={className}>
      {/* Announced once (not every second): a summary for screen readers. */}
      <p className="sr-only">
        {parts ? `Deal ends in ${parts.days} days, ${parts.hours} hours and ${parts.minutes} minutes.` : "Deal ends Sunday at midnight."}
      </p>
      <ol aria-hidden="true" className="flex gap-2">
        {units.map(([label, value]) => (
          <li
            key={label}
            className={cn(
              "flex min-w-[3.75rem] flex-col items-center rounded-card px-2 py-2.5",
              onDark ? "bg-charcoal-2 text-white" : "border border-line bg-surface text-ink",
            )}
          >
            <span className="font-display text-xl font-bold tabular-nums leading-none">
              {value === undefined ? "--" : pad(value)}
            </span>
            <span className={cn("mt-1.5 text-[11px] uppercase tracking-eyebrow", onDark ? "text-white" : "text-muted")}>
              {label}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
