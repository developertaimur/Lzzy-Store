"use client";

import Link from "next/link";
import { ArrowLeft, Banknote, ShieldCheck, ShoppingBag, Truck } from "lucide-react";
import { SHIPPING } from "@/config/site";
import { useCart } from "@/lib/use-cart";
import { useStockCheck } from "@/lib/use-stock-check";
import { cartWhatsAppLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { CartLineRow } from "./cart-line";
import { CartTotals, FreeDeliveryProgress } from "./cart-totals";
import { StockAlert } from "./stock-alert";

/** Full cart page. Re-checks stock on load and every 60 seconds. WooCommerce: Cart block / [woocommerce_cart]. */
export function CartView() {
  const cart = useCart();
  const { issues, accept } = useStockCheck(true);

  if (!cart.ready) {
    return (
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px]" aria-busy="true" aria-label="Loading cart">
        <div className="space-y-4">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-28 animate-pulse rounded-card bg-surface" />
          ))}
        </div>
        <div className="h-64 animate-pulse rounded-card bg-surface" />
      </div>
    );
  }

  if (cart.lines.length === 0) {
    return (
      <div className="rounded-card bg-surface px-6 py-16 text-center">
        <span className="mx-auto flex size-16 items-center justify-center rounded-pill bg-bg text-muted">
          <ShoppingBag aria-hidden="true" className="h-7 w-7" strokeWidth={1.5} />
        </span>
        <p className="mt-4 font-display text-xl font-bold">Your cart is empty</p>
        <p className="mx-auto mt-2 max-w-sm text-muted">Find something that makes your desk feel like yours.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/shop" className="btn btn-primary">
            Shop all products
          </Link>
          <Link href="/deals" className="btn btn-outline">
            See deals
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-14">
      <div className="min-w-0">
        <FreeDeliveryProgress subtotal={cart.subtotal} className="rounded-card bg-surface p-4" />
        <StockAlert issues={issues} onAccept={accept} className="mt-4" />
        <ul className="mt-2 divide-y divide-line border-b border-line" aria-label="Items in your cart">
          {cart.lines.map((line) => (
            <CartLineRow key={line.product.id} line={line} />
          ))}
        </ul>
        <Link href="/shop" className="mt-6 inline-flex min-h-tap items-center gap-2 text-sm font-medium link-underline">
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          Continue shopping
        </Link>
      </div>

      <aside aria-labelledby="summary-heading" className="lg:sticky lg:top-[calc(var(--lz-header-h)+1.5rem)] lg:self-start">
        <div className="rounded-card border border-line p-5 sm:p-6">
          <h2 id="summary-heading" className="text-lg">
            Order summary
          </h2>
          <CartTotals subtotal={cart.subtotal} deliveryFee={cart.deliveryFee} total={cart.total} className="mt-4" />
          <Link
            href="/checkout"
            className="btn btn-primary mt-5 h-12 w-full aria-disabled:opacity-50"
            aria-disabled={issues.length > 0 || undefined}
            onClick={(event) => {
              if (issues.length > 0) event.preventDefault();
            }}
          >
            Checkout, Cash on Delivery
          </Link>
          {issues.length > 0 && (
            <p className="mt-2 text-xs text-sale">Update your cart above to continue.</p>
          )}
          <a
            href={cartWhatsAppLink(
              cart.lines.map((l) => ({ name: l.product.name, quantity: l.quantity, unitPrice: l.unitPrice })),
              cart,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline mt-3 h-12 w-full"
          >
            <WhatsAppIcon className="h-4.5 w-4.5 text-[#1F8F4E] dark:text-[#5BC489]" />
            Order on WhatsApp
            <span className="sr-only">(opens WhatsApp)</span>
          </a>
          <ul className="mt-6 space-y-3 border-t border-line pt-5 text-sm text-muted">
            <li className="flex gap-3">
              <Truck aria-hidden="true" className="h-5 w-5 shrink-0 text-olive" strokeWidth={1.5} />
              Delivery in {SHIPPING.deliveryDays} anywhere in Pakistan.
            </li>
            <li className="flex gap-3">
              <Banknote aria-hidden="true" className="h-5 w-5 shrink-0 text-olive" strokeWidth={1.5} />
              Cash on Delivery only. Check your parcel, then pay.
            </li>
            <li className="flex gap-3">
              <ShieldCheck aria-hidden="true" className="h-5 w-5 shrink-0 text-olive" strokeWidth={1.5} />
              Local warranty on every product.
            </li>
          </ul>
        </div>
      </aside>
    </div>
  );
}
