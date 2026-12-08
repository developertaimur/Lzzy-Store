"use client";

import { useCallback, useEffect, useId, useRef, type ReactNode, type RefObject } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";
import { useFocusTrap, useLockBodyScroll } from "@/lib/hooks";

type Side = "right" | "bottom" | "center";

type SheetProps = {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  /** Optional line under the title. */
  description?: ReactNode;
  side?: Side;
  children: ReactNode;
  /** Pinned to the bottom of the panel (actions, totals). */
  footer?: ReactNode;
  initialFocus?: RefObject<HTMLElement | null>;
  className?: string;
  bodyClassName?: string;
};

const PANEL: Record<Side, { base: string; open: string; closed: string }> = {
  right: {
    base: "inset-y-0 right-0 w-full max-w-[440px]",
    open: "visible translate-x-0 transition-transform",
    closed: "invisible translate-x-full transition-[translate,visibility]",
  },
  bottom: {
    base: "inset-x-0 bottom-0 max-h-[88dvh] rounded-t-[20px]",
    open: "visible translate-y-0 transition-transform",
    closed: "invisible translate-y-full transition-[translate,visibility]",
  },
  center: {
    base: "left-1/2 top-1/2 max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-card",
    open: "visible scale-100 opacity-100 transition-[scale,opacity]",
    closed: "invisible scale-95 opacity-0 transition-[scale,opacity,visibility]",
  },
};

/**
 * Accessible modal panel used for the cart drawer, mobile filters, Notify me and similar.
 * Focus-trapped, closes on Escape or backdrop, locks page scroll, returns focus to the trigger.
 * Stays mounted (inert when closed) so it can animate both ways.
 */
export function Sheet({
  open,
  onClose,
  title,
  description,
  side = "right",
  children,
  footer,
  initialFocus,
  className,
  bodyClassName,
}: SheetProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  // Keep the Escape handler stable so the focus trap does not re-run on every render.
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);
  const handleEscape = useCallback(() => onCloseRef.current(), []);

  useLockBodyScroll(open);
  useFocusTrap(panelRef, open, handleEscape, initialFocus);

  const panel = PANEL[side];

  return (
    <div className={cn("fixed inset-0 z-60", !open && "pointer-events-none")} inert={!open}>
      <div
        aria-hidden="true"
        onClick={onClose}
        className={cn(
          "absolute inset-0 bg-charcoal/50 transition-opacity duration-300",
          open ? "opacity-100" : "opacity-0",
        )}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        className={cn(
          "absolute flex flex-col bg-bg shadow-drawer duration-300 ease-out",
          panel.base,
          open ? panel.open : panel.closed,
          className,
        )}
      >
        {side === "bottom" && <span aria-hidden="true" className="mx-auto mt-2 h-1 w-10 shrink-0 rounded-pill bg-line" />}
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-line py-3 pl-5 pr-2.5">
          <div className="min-w-0 py-2">
            <h2 id={titleId} className="text-lg leading-tight">
              {title}
            </h2>
            {description && (
              <p id={descriptionId} className="mt-1 text-sm text-muted">
                {description}
              </p>
            )}
          </div>
          <button type="button" className="icon-btn shrink-0" onClick={onClose} aria-label="Close">
            <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
        <div className={cn("min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5", bodyClassName)}>{children}</div>
        {footer && <div className="shrink-0 border-t border-line px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">{footer}</div>}
      </div>
    </div>
  );
}
