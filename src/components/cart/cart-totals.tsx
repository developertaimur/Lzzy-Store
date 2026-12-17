import { SHIPPING } from "@/config/site";
import { formatPKR } from "@/lib/price";

/**
 * Subtotal / total rows, used in the cart drawer, cart page, checkout summary and order page. The client's exact
 * wording "Delivery: Confirmed before dispatch" sits directly beneath the Total amount, because shipping is priced
 * per parcel and confirmed with the customer (see /shipping). No delivery fee or free-delivery line anywhere.
 */
export function CartTotals({ subtotal, total, className }: { subtotal: number; total: number; className?: string }) {
  return (
    <div className={className}>
      <dl className="space-y-2 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted">Subtotal</dt>
          <dd className="tabular-nums">{formatPKR(subtotal)}</dd>
        </div>
        <div className="flex justify-between border-t border-line pt-3 text-base">
          <dt className="font-display font-bold">Total</dt>
          <dd className="price text-lg">{formatPKR(total)}</dd>
        </div>
      </dl>
      <p className="mt-1 text-right text-sm text-muted" data-delivery-note>
        Delivery: {SHIPPING.chargeNote}
      </p>
    </div>
  );
}
