import { SHIPPING } from "@/config/site";
import { formatPKR } from "@/lib/price";

/**
 * Subtotal / total rows. The cart drawer and cart page show no delivery row; checkout and the order page add
 * `showDelivery`, which reads "Confirmed before dispatch" because shipping is priced per parcel (see /shipping).
 */
export function CartTotals({
  subtotal,
  total,
  showDelivery = false,
  className,
}: {
  subtotal: number;
  total: number;
  showDelivery?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      <dl className="space-y-2 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted">Subtotal</dt>
          <dd className="tabular-nums">{formatPKR(subtotal)}</dd>
        </div>
        {showDelivery && (
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Delivery</dt>
            <dd className="text-right">{SHIPPING.chargeNote}</dd>
          </div>
        )}
        <div className="flex justify-between border-t border-line pt-3 text-base">
          <dt className="font-display font-bold">Total</dt>
          <dd className="price text-lg">{formatPKR(total)}</dd>
        </div>
      </dl>
    </div>
  );
}
