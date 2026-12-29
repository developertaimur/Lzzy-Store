"use client";

import { Bell, Heart, ShoppingCart } from "lucide-react";
import { addToCart, type CartProduct } from "@/lib/cart-actions";
import { cn } from "@/lib/cn";
import { useHydrated } from "@/lib/hooks";
import { getStockState } from "@/lib/stock";
import { useNotifyStore } from "@/store/notify-store";
import { toast } from "@/store/toast-store";
import { useWishlistStore } from "@/store/wishlist-store";

/**
 * Heart toggle. aria-pressed reflects the saved state once the wishlist has loaded from storage.
 * `icon` (default): round heart button; position it via className.
 * `compact`: a 36px white circle inside the same 44px tap area: the heart on product-card and compare images.
 * `text`: heart plus "Add to wishlist" / "Saved".
 */
export function WishlistButton({
  productId,
  productName,
  variant = "icon",
  className,
}: {
  productId: number;
  productName: string;
  variant?: "icon" | "compact" | "text";
  className?: string;
}) {
  const hydrated = useHydrated();
  const saved = useWishlistStore((s) => s.ids.includes(productId));
  const toggle = useWishlistStore((s) => s.toggle);
  const isSaved = hydrated && saved;
  const onClick = () => {
    const now = toggle(productId);
    toast(now ? "Saved to your wishlist." : "Removed from your wishlist.", {
      action: now ? { label: "View wishlist", href: "/wishlist" } : undefined,
    });
  };

  if (variant === "text") {
    return (
      <button
        type="button"
        aria-pressed={isSaved}
        onClick={onClick}
        className={cn(
          "relative z-10 -ml-1 inline-flex min-h-tap items-center gap-1.5 self-start rounded-pill px-1 text-xs font-semibold text-ink",
          className,
        )}
      >
        <Heart
          aria-hidden="true"
          className={cn("size-4.5 transition-colors", isSaved && "fill-sale text-sale")}
          strokeWidth={1.75}
        />
        {isSaved ? "Saved" : "Add to wishlist"}
        {/* The accessible name starts with the visible text (WCAG 2.5.3). */}
        <span className="sr-only">{isSaved ? ` to wishlist: ${productName}` : `: ${productName}`}</span>
      </button>
    );
  }

  const compact = variant === "compact";
  const heart = (
    <Heart
      aria-hidden="true"
      className={cn(compact ? "h-4 w-4" : "size-4.5", "transition-colors", isSaved && "fill-sale text-sale")}
      strokeWidth={1.75}
    />
  );

  return (
    <button
      type="button"
      aria-pressed={isSaved}
      aria-label={isSaved ? `Remove ${productName} from wishlist` : `Save ${productName} to wishlist`}
      onClick={onClick}
      className={cn(
        "group/wish z-10 inline-flex size-tap items-center justify-center rounded-pill text-ink",
        !compact && "bg-bg/85 backdrop-blur-sm transition-colors hover:bg-bg",
        className,
      )}
    >
      {compact ? (
        <span className="inline-flex size-9 items-center justify-center rounded-pill bg-surface text-ink shadow-[0_2px_8px_rgb(21_25_28/0.14)] transition-colors group-hover/wish:text-sale">
          {heart}
        </span>
      ) : (
        heart
      )}
    </button>
  );
}

/**
 * The product card's primary action (client card reference, R5): "Add to cart" in the blue-to-purple gradient, on
 * every screen size. A sold-out product (only reachable from the wishlist; listings skip sold-out products) offers
 * "Notify me" instead. The accessible name starts with the visible text and adds the product (WCAG 2.5.3).
 */
export function CardAddButton({ product, className }: { product: CartProduct; className?: string }) {
  const openNotify = useNotifyStore((s) => s.open);
  const out = getStockState(product) === "out";

  const onClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (out) openNotify({ id: product.id, name: product.name });
    else addToCart(product, 1, event.currentTarget);
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "btn relative z-10 min-w-0 gap-1.5 rounded-xl px-3 text-[13px] sm:text-sm",
        out ? "btn-outline" : "btn-gradient",
        className,
      )}
    >
      {out ? (
        <Bell aria-hidden="true" className="h-4 w-4 shrink-0" strokeWidth={1.75} />
      ) : (
        <ShoppingCart aria-hidden="true" className="h-4 w-4 shrink-0" strokeWidth={2} />
      )}
      {out ? "Notify me" : "Add to cart"}
      <span className="sr-only">{out ? ` when ${product.name} is back` : `: ${product.name}`}</span>
    </button>
  );
}
