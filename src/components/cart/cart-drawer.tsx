"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/use-cart";
import { useStockCheck } from "@/lib/use-stock-check";
import { cartWhatsAppLink } from "@/lib/whatsapp";
import { useUiStore } from "@/store/ui-store";
import { Sheet } from "@/components/ui/sheet";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { CartLineRow } from "./cart-line";
import { CartTotals, FreeDeliveryProgress } from "./cart-totals";
import { StockAlert } from "./stock-alert";

/**
 * Mini-cart drawer, opened from the header bag icon and the "View cart" toast.
 * Re-checks stock when it opens and every 60 seconds while open.
 * WooCommerce: Mini-Cart block (block theme) or a custom drawer refreshed by cart fragments.
 */
export function CartDrawer() {
  const isOpen = useUiStore((s) => s.panel === "cart");
  const close = useUiStore((s) => s.close);
  const pathname = usePathname();
  const cart = useCart();
  const { issues, accept } = useStockCheck(isOpen);

  const lastPath = useRef(pathname);
  useEffect(() => {
    if (lastPath.current !== pathname) {
      lastPath.current = pathname;
      close();
    }
  }, [pathname, close]);

  const empty = cart.ready && cart.lines.length === 0;

  return (
    <Sheet
      open={isOpen}
      onClose={close}
      side="right"
      title={
        <>
          Your cart
          {cart.count > 0 && <span className="ml-2 text-sm font-medium text-muted tabular-nums">({cart.count})</span>}
        </>
      }
      bodyClassName="py-2"
      footer={
        cart.lines.length > 0 ? (
          <div>
            <CartTotals subtotal={cart.subtotal} deliveryFee={cart.deliveryFee} total={cart.total} />
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Link href="/cart" onClick={close} className="btn btn-outline px-4">
                View cart
              </Link>
              <Link
                href="/checkout"
                onClick={(event) => {
                  if (issues.length > 0) event.preventDefault();
                  else close();
                }}
                aria-disabled={issues.length > 0 || undefined}
                className="btn btn-primary px-4 aria-disabled:opacity-50"
              >
                Checkout
              </Link>
            </div>
            <a
              href={cartWhatsAppLink(
                cart.lines.map((l) => ({ name: l.product.name, quantity: l.quantity, unitPrice: l.unitPrice })),
                cart,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex min-h-tap items-center justify-center gap-2 text-sm font-medium text-ink link-underline"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#1F8F4E] dark:text-[#5BC489]" />
              Order this cart on WhatsApp
              <span className="sr-only">(opens WhatsApp)</span>
            </a>
          </div>
        ) : undefined
      }
    >
      {!cart.ready ? (
        <div className="space-y-4 py-4" aria-busy="true" aria-label="Loading cart">
          {[0, 1].map((i) => (
            <div key={i} className="flex gap-3">
              <div className="size-20 animate-pulse rounded-[10px] bg-surface" />
              <div className="flex-1 space-y-2 py-1">
                <div className="h-3 w-1/3 animate-pulse rounded bg-surface" />
                <div className="h-3 w-3/4 animate-pulse rounded bg-surface" />
              </div>
            </div>
          ))}
        </div>
      ) : empty ? (
        <div className="flex h-full flex-col items-center justify-center py-12 text-center">
          <span className="flex size-16 items-center justify-center rounded-pill bg-surface text-muted">
            <ShoppingBag aria-hidden="true" className="h-7 w-7" strokeWidth={1.5} />
          </span>
          <p className="mt-4 font-display text-lg font-bold">Your cart is empty</p>
          <p className="mt-1 max-w-xs text-sm text-muted">Keyboards, mice and headsets are a tap away.</p>
          <Link href="/shop" onClick={close} className="btn btn-primary mt-6">
            Start shopping
          </Link>
        </div>
      ) : (
        <>
          <FreeDeliveryProgress subtotal={cart.subtotal} className="py-3" />
          <StockAlert issues={issues} onAccept={accept} className="mt-2" />
          <ul className="divide-y divide-line" aria-label="Items in your cart">
            {cart.lines.map((line) => (
              <CartLineRow key={line.product.id} line={line} compact onNavigate={close} />
            ))}
          </ul>
        </>
      )}
    </Sheet>
  );
}
