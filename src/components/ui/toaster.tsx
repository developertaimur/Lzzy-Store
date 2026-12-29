"use client";

import Link from "next/link";
import { CheckCircle2, CircleAlert, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { useToastStore } from "@/store/toast-store";

/** Bottom-centre stack of status messages. The list is an aria-live region, so screen readers announce cart updates. */
export function Toaster() {
  const toasts = useToastStore((s) => s.toasts);
  const dismiss = useToastStore((s) => s.dismiss);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="false"
      className="pointer-events-none fixed inset-x-0 bottom-[var(--lz-tray-h,0px)] z-80 flex flex-col items-center gap-2 px-4 pb-[max(1rem,env(safe-area-inset-bottom))]"
    >
      {toasts.map((t) => {
        const Icon = t.tone === "error" ? CircleAlert : CheckCircle2;
        return (
          <div
            key={t.id}
            className="lz-toast pointer-events-auto flex w-full max-w-md items-center gap-3 rounded-card border border-charcoal-line bg-charcoal py-2 pl-4 pr-2 text-sm text-white shadow-soft"
          >
            {t.tone !== "default" && (
              <Icon
                aria-hidden="true"
                className={cn("h-5 w-5 shrink-0", t.tone === "error" ? "text-[#f87171]" : "text-accent")}
                strokeWidth={1.75}
              />
            )}
            <p className="min-w-0 flex-1 py-2">{t.message}</p>
            {t.action &&
              (t.action.href ? (
                <Link
                  href={t.action.href}
                  onClick={() => dismiss(t.id)}
                  className="inline-flex min-h-tap shrink-0 items-center rounded-pill px-3 font-display font-bold text-accent underline-offset-4 hover:underline"
                >
                  {t.action.label}
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    t.action?.onClick?.();
                    dismiss(t.id);
                  }}
                  className="inline-flex min-h-tap shrink-0 items-center rounded-pill px-3 font-display font-bold text-accent underline-offset-4 hover:underline"
                >
                  {t.action.label}
                </button>
              ))}
            <button
              type="button"
              onClick={() => dismiss(t.id)}
              className="inline-flex size-tap shrink-0 items-center justify-center rounded-pill text-white hover:bg-white/10"
              aria-label="Dismiss message"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
