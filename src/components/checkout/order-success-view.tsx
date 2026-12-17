"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { Landmark } from "lucide-react";
import { BANK_DETAILS, SHIPPING, whatsappLink } from "@/config/site";
import { getLastOrder, type Order } from "@/lib/api";
import { formatPKR } from "@/lib/price";
import { receiptWhatsAppLink } from "@/lib/whatsapp";
import { CartTotals } from "@/components/cart/cart-totals";
import { CopyButton } from "@/components/ui/copy-button";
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
 * Order confirmation, read from sessionStorage (this tab only). Payment is by bank transfer: the page shows the
 * account details (BANK_DETAILS in src/config/site.ts) and a WhatsApp link to send the receipt.
 * WooCommerce: `checkout/thankyou.php` on the order-received endpoint; BACS prints the account details there.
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
          Order details are kept only in the tab where the order was placed. If you just ordered, send your bank
          transfer receipt and order number (it starts with LZ-) on WhatsApp.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={whatsappLink("Hi Lzzy Tech, here is my bank transfer receipt for order LZ-")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-olive"
          >
            <WhatsAppIcon className="h-4.5 w-4.5" />
            Send receipt on WhatsApp
            <span className="sr-only">(opens WhatsApp)</span>
          </a>
          <Link href="/shop" className="btn btn-outline">
            Continue shopping
          </Link>
        </div>
      </div>
    );
  }

  const placed = new Intl.DateTimeFormat("en-PK", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Karachi",
  }).format(new Date(order.createdAt));
  const amount = formatPKR(order.total);
  const receiptHref = receiptWhatsAppLink(order.number, order.total);

  return (
    <div>
      <div className="flex flex-col items-center text-center">
        <CheckMark />
        <p className="eyebrow mt-6">Order {order.number}</p>
        <h1 className="mt-2 text-2xl sm:text-3xl">Thank you, {order.customer.fullName.split(" ")[0]}. Your order is placed.</h1>
        <p className="mt-3 max-w-lg text-muted">
          To confirm it, transfer <span className="font-medium text-ink tabular-nums">{amount}</span> to the account
          below, then send your receipt on WhatsApp. We dispatch your order once the payment is verified.
        </p>
      </div>

      <section
        aria-labelledby="bank-details"
        className="mt-10 rounded-card border-2 border-olive bg-olive/5 p-5 sm:p-6"
      >
        <h2 id="bank-details" className="flex items-center gap-2 text-lg">
          <Landmark aria-hidden="true" className="h-5 w-5 text-olive" strokeWidth={1.5} />
          Complete Your Payment
        </h2>
        <p className="mt-1 text-sm text-muted">Bank transfer details</p>
        <dl className="mt-3 divide-y divide-line text-sm">
          <BankRow label="Amount to pay" copy={String(order.total)} copyLabel="amount">
            <span className="price text-base">{amount}</span>
          </BankRow>
          <BankRow label="Bank">{BANK_DETAILS.bankName}</BankRow>
          <BankRow label="Account title">{BANK_DETAILS.accountTitle}</BankRow>
          <BankRow label="Account number" copy={BANK_DETAILS.accountNumber.replace(/\s/g, "")} copyLabel="account number">
            {BANK_DETAILS.accountNumber}
          </BankRow>
          <BankRow label="IBAN" copy={BANK_DETAILS.iban.replace(/\s/g, "")} copyLabel="IBAN">
            {BANK_DETAILS.iban}
          </BankRow>
          <BankRow label="Branch">{BANK_DETAILS.branch}</BankRow>
          <BankRow label="Payment reference" copy={order.number} copyLabel="payment reference">
            {order.number}
          </BankRow>
        </dl>
        <a href={receiptHref} target="_blank" rel="noopener noreferrer" className="btn btn-olive mt-5 h-12 w-full sm:w-auto">
          <WhatsAppIcon className="h-4.5 w-4.5" />
          Send receipt on WhatsApp
          <span className="sr-only">(opens WhatsApp)</span>
        </a>
        <p className="mt-3 text-xs text-muted">
          Attach a screenshot of your transfer receipt in the chat. Delivery charges, if any, are confirmed with you
          before dispatch.
        </p>
      </section>

      <ol className="mt-10 grid gap-3 sm:grid-cols-3" aria-label="What happens next">
        {[
          ["Transfer", `Pay ${amount} by IBFT or bank transfer. Add ${order.number} as the reference if your app allows it.`],
          ["Send receipt", "Share your payment receipt on WhatsApp. We verify every payment by hand."],
          ["Dispatch", `Once verified, we pack your order and share the tracking number. Delivery in ${SHIPPING.deliveryDays}.`],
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
        <CartTotals subtotal={order.subtotal} total={order.total} className="mt-2 border-t border-line pt-4" />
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
              {[order.customer.city, order.customer.province].filter(Boolean).join(", ")}
            </p>
          </div>
          <div>
            <p className="font-medium">Payment</p>
            <p className="mt-1 text-muted">Bank transfer · awaiting your receipt</p>
            {order.customer.notes && (
              <>
                <p className="mt-3 font-medium">Notes</p>
                <p className="mt-1 text-muted">{order.customer.notes}</p>
              </>
            )}
          </div>
        </div>
      </section>

      <div className="mt-10 text-center">
        <Link href="/shop" className="btn btn-outline">
          Continue shopping
        </Link>
      </div>
    </div>
  );
}

function BankRow({
  label,
  copy,
  copyLabel = label,
  children,
}: {
  label: string;
  copy?: string;
  copyLabel?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-12 items-center justify-between gap-4 py-1.5">
      <dt className="text-muted">{label}</dt>
      <dd className="flex min-w-0 items-center gap-1 text-right font-medium text-ink">
        <span className="break-all tabular-nums">{children}</span>
        {copy && <CopyButton value={copy} label={copyLabel} />}
      </dd>
    </div>
  );
}
