"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { Banknote, Bell, RotateCcw, ShieldCheck, ShoppingBag, Truck, Zap } from "lucide-react";
import type { WooProduct } from "@/types/woo";
import { SHIPPING } from "@/config/site";
import { addToCart } from "@/lib/cart-actions";
import { cn } from "@/lib/cn";
import { formatPKR, getPrice } from "@/lib/price";
import { getStockState, maxPurchasable } from "@/lib/stock";
import { useLiveStock } from "@/lib/use-live-stock";
import { productWhatsAppLink } from "@/lib/whatsapp";
import { useNotifyStore } from "@/store/notify-store";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

export type BuyBoxProduct = Pick<
  WooProduct,
  "id" | "name" | "slug" | "regular_price" | "sale_price" | "stock_quantity" | "stock_status" | "low_stock_amount"
>;

/**
 * Stock state, quantity, Add to cart, Buy now and Order on WhatsApp.
 * Stock is re-checked on mount (and when the ?debugStock=1 simulator changes it).
 * WooCommerce: `woocommerce/single-product/add-to-cart/simple.php` + stock html.
 */
export function BuyBox({ product, warranty }: { product: BuyBoxProduct; warranty: string }) {
  const router = useRouter();
  const live = useLiveStock(product);
  const stocked = { ...product, stock_quantity: live.stock_quantity, stock_status: live.stock_status };
  const state = getStockState(stocked);
  const max = maxPurchasable(stocked);
  const [wanted, setWanted] = useState(1);
  const quantity = Math.max(1, Math.min(wanted, Math.max(1, max)));
  const openNotify = useNotifyStore((s) => s.open);
  const addRef = useRef<HTMLButtonElement>(null);
  const price = getPrice(product);

  const buyNow = () => {
    addToCart(stocked, quantity, addRef.current);
    router.push("/checkout");
  };

  return (
    <div className="mt-6">
      <p className="flex items-center gap-2 text-sm font-medium" aria-live="polite">
        <span
          aria-hidden="true"
          className={cn(
            "size-2 rounded-pill",
            state === "in" && "bg-success",
            state === "low" && "bg-[#C08A3E]",
            state === "out" && "bg-sale",
          )}
        />
        {state === "in" && <span className="text-success">In stock, ready to ship</span>}
        {state === "low" && (
          <span className="text-ink">
            Only {live.stock_quantity} left. Order soon.
          </span>
        )}
        {state === "out" && <span className="text-sale">Out of stock</span>}
      </p>

      {state !== "out" ? (
        <>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <QuantityStepper value={quantity} max={max} onChange={setWanted} label={`Quantity for ${product.name}`} />
            <button
              ref={addRef}
              type="button"
              onClick={() => addToCart(stocked, quantity, addRef.current)}
              className="btn btn-primary h-12 flex-1 basis-48"
              data-magnetic
            >
              <ShoppingBag aria-hidden="true" className="h-4.5 w-4.5" strokeWidth={1.75} />
              Add to cart
              {quantity > 1 && <span className="tabular-nums">· {formatPKR(price * quantity)}</span>}
            </button>
          </div>
          {quantity >= max && max > 1 && (
            <p className="mt-2 text-xs text-muted">That is all {max} we have in stock.</p>
          )}
          <button type="button" onClick={buyNow} className="btn btn-olive mt-3 h-12 w-full">
            <Zap aria-hidden="true" className="h-4.5 w-4.5" strokeWidth={1.75} />
            Buy now, pay on delivery
          </button>
        </>
      ) : (
        <button
          type="button"
          onClick={() => openNotify({ id: product.id, name: product.name })}
          className="btn btn-primary mt-4 h-12 w-full"
        >
          <Bell aria-hidden="true" className="h-4.5 w-4.5" strokeWidth={1.75} />
          Notify me when it is back
        </button>
      )}

      <a
        href={productWhatsAppLink({ name: product.name, quantity, unitPrice: price, slug: product.slug })}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-outline mt-3 h-12 w-full"
      >
        <WhatsAppIcon className="h-4.5 w-4.5 text-[#1F8F4E] dark:text-[#5BC489]" />
        {state === "out" ? "Ask about stock on WhatsApp" : "Order on WhatsApp"}
        <span className="sr-only">(opens WhatsApp)</span>
      </a>

      <ul className="mt-6 divide-y divide-line rounded-card border border-line text-sm">
        <InfoRow icon={<Truck className="h-5 w-5" strokeWidth={1.5} />} title="Delivery across Pakistan">
          {SHIPPING.deliveryDays}. Free over {formatPKR(SHIPPING.freeDeliveryThreshold)}, otherwise{" "}
          {formatPKR(SHIPPING.deliveryFee)}.
        </InfoRow>
        <InfoRow icon={<Banknote className="h-5 w-5" strokeWidth={1.5} />} title="Cash on Delivery">
          Pay in cash when your order arrives. No card needed.
        </InfoRow>
        <InfoRow icon={<ShieldCheck className="h-5 w-5" strokeWidth={1.5} />} title={warranty}>
          Claims handled by us in Lahore, not sent abroad.
        </InfoRow>
        <InfoRow icon={<RotateCcw className="h-5 w-5" strokeWidth={1.5} />} title="7-day replacement">
          Faulty on arrival? We replace it. See shipping and returns.
        </InfoRow>
      </ul>
    </div>
  );
}

function InfoRow({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-3 p-4">
      <span aria-hidden="true" className="mt-0.5 shrink-0 text-olive">
        {icon}
      </span>
      <span>
        <span className="block font-medium text-ink">{title}</span>
        <span className="mt-0.5 block text-muted">{children}</span>
      </span>
    </li>
  );
}
