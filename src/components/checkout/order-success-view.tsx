"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getLastOrder, type Order } from "@/lib/api";
import { formatPKR } from "@/lib/price";
import { orderWhatsAppLink } from "@/lib/whatsapp";
import { CartTotals } from "@/components/cart/cart-totals";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

/** Animated check mark: the circle and tick draw in (static with reduced motion). */
function CheckMark() {
  return (
    <svg viewBox="0 0 72 72" className="lz-check size-18" aria-hidden="true">
      <circle cx="36" cy="36" r="33" fill="none" stroke="var(--lz-olive)" strokeWidth="3" className="lz-check-circle" />
      <path
        d="M22 37.5 31.5 47 50 27"
        fill="none"
        stroke="var(--lz-olive)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lz-check-tick"
      />
    </svg>
  );
}

/**
 * Order confirmation, read from sessionStorage (this tab only).
 * WooCommerce: `checkout/thankyou.php` on the order-received endpoint.
 */
export function OrderSuccessView() {
  const [order, setOrder] = useState<Order | null | undefined>(undefined);

  useEffect(() => {
    setOrder(getLastOrder());
  }, []);

  if (order === undefined) return <div className="h-96" aria-busy="true" />;

  if (order === null) {
    return (
      <div className="text-center">
        <h1 className="text-2xl sm:text-3xl">No recent order in this tab</h1>
        <p className="mx-auto mt-3 max-w-md text-muted">
          Order details are kept only in the tab where the order was placed. If you just ordered, we will call or
          WhatsApp you shortly to confirm.
        </p>
        <Link href="/shop" className="btn btn-primary mt-8">
          Continue shopping
        </Link>
      </div>
    );
  }

  const placed = new Intl.DateTimeFormat("en-PK", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Karachi",
  }).format(new Date(order.createdAt));

  return (
    <div>
      <div className="flex flex-col items-center text-center">
        <CheckMark />
        <p className="eyebrow mt-6">Order {order.number}</p>
        <h1 className="mt-2 text-2xl sm:text-3xl">Thank you, {order.customer.fullName.split(" ")[0]}. Your order is placed.</h1>
        <p className="mt-3 max-w-lg text-muted">
          We will call or WhatsApp you on <span className="font-medium text-ink">{order.customer.phone}</span> within two
          working hours to confirm. Please keep{" "}
          <span className="font-medium text-ink tabular-nums">{formatPKR(order.total)}</span> in cash ready for the rider.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={orderWhatsAppLink(order.number, order.total)} target="_blank" rel="noopener noreferrer" className="btn btn-olive">
            <WhatsAppIcon className="h-4.5 w-4.5" />
            Confirm on WhatsApp
            <span className="sr-only">(opens WhatsApp)</span>
          </a>
          <Link href="/shop" className="btn btn-outline">
            Continue shopping
          </Link>
        </div>
      </div>

      <ol className="mt-12 grid gap-3 sm:grid-cols-3" aria-label="What happens next">
        {[
          ["Confirmation", "We confirm your order and address by phone or WhatsApp."],
          ["Dispatch", "Packed and handed to our courier, usually the same or next day."],
          ["Delivery", "2–5 working days. Check the parcel, then pay the rider."],
        ].map(([title, body], index) => (
          <li key={title} className="rounded-card bg-surface p-4">
            <span className="font-display text-sm font-bold text-olive tabular-nums">0{index + 1}</span>
            <p className="mt-1 font-display font-bold">{title}</p>
            <p className="mt-1 text-sm text-muted">{body}</p>
          </li>
        ))}
      </ol>

      <section aria-labelledby="order-details" className="mt-10 rounded-card border border-line p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="order-details" className="text-lg">
            Order details
          </h2>
          <p className="text-sm text-muted">{placed}</p>
        </div>
        <ul className="mt-4 divide-y divide-line">
          {order.lines.map((line) => (
            <li key={line.productId} className="flex justify-between gap-4 py-3 text-sm">
              <span>
                <Link href={`/product/${line.slug}`} className="hover:text-olive">
                  {line.name}
                </Link>{" "}
                <span className="text-muted tabular-nums">× {line.quantity}</span>
              </span>
              <span className="price shrink-0">{formatPKR(line.lineTotal)}</span>
            </li>
          ))}
        </ul>
        <CartTotals subtotal={order.subtotal} deliveryFee={order.deliveryFee} total={order.total} className="mt-2 border-t border-line pt-4" />
        <div className="mt-6 grid gap-4 border-t border-line pt-5 text-sm sm:grid-cols-2">
          <div>
            <p className="font-medium">Delivery to</p>
            <p className="mt-1 text-muted">
              {order.customer.fullName}
              <br />
              {order.customer.address}
              {order.customer.landmark && (
                <>
                  <br />
                  Near {order.customer.landmark}
                </>
              )}
              <br />
              {order.customer.city}
            </p>
          </div>
          <div>
            <p className="font-medium">Payment</p>
            <p className="mt-1 text-muted">Cash on Delivery</p>
            {order.customer.notes && (
              <>
                <p className="mt-3 font-medium">Notes</p>
                <p className="mt-1 text-muted">{order.customer.notes}</p>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
