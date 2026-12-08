import { SHIPPING } from "@/config/site";
import { formatPKR } from "@/lib/price";

/** Free-delivery progress bar: "Add Rs 1,200 more for free delivery". */
export function FreeDeliveryProgress({ subtotal, className }: { subtotal: number; className?: string }) {
  const threshold = SHIPPING.freeDeliveryThreshold;
  const left = Math.max(0, threshold - subtotal);
  const pct = Math.min(100, (subtotal / threshold) * 100);
  return (
    <div className={className}>
      <p className="text-sm">
        {left === 0 ? (
          <span className="font-medium text-success">You have free delivery.</span>
        ) : (
          <>
            Add <span className="font-medium tabular-nums">{formatPKR(left)}</span> more for free delivery.
          </>
        )}
      </p>
      <div
        className="mt-2 h-1.5 overflow-hidden rounded-pill bg-surface-2"
        role="progressbar"
        aria-label="Progress to free delivery"
        aria-valuemin={0}
        aria-valuemax={threshold}
        aria-valuenow={Math.min(subtotal, threshold)}
        aria-valuetext={left === 0 ? "Free delivery reached" : `${formatPKR(left)} to go`}
      >
        <div className="h-full rounded-pill bg-olive transition-[width] duration-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

/** Subtotal / delivery / total rows. */
export function CartTotals({
  subtotal,
  deliveryFee,
  total,
  className,
}: {
  subtotal: number;
  deliveryFee: number;
  total: number;
  className?: string;
}) {
  return (
    <div className={className}>
      <dl className="space-y-2 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted">Subtotal</dt>
          <dd className="tabular-nums">{formatPKR(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">Delivery</dt>
          <dd className="tabular-nums">{deliveryFee === 0 ? (subtotal > 0 ? "Free" : "—") : formatPKR(deliveryFee)}</dd>
        </div>
        <div className="flex justify-between border-t border-line pt-3 text-base">
          <dt className="font-display font-bold">Total</dt>
          <dd className="price text-lg">{formatPKR(total)}</dd>
        </div>
      </dl>
      <p className="mt-2 text-xs text-muted">Pay in cash when your order arrives.</p>
    </div>
  );
}
