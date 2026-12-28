"use client";

import { Bell, Heart, Plus, ShoppingBag } from "lucide-react";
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
 * `compact`: a smaller 32px circle inside the same 44px tap area, for small cards (compare page).
 * `text`: heart plus "Add to wishlist" / "Saved", the phone card's action row (where desktop cards show "Add to compare").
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
        <span className="inline-flex size-8 items-center justify-center rounded-pill bg-bg/90 shadow-soft transition-colors group-hover/wish:bg-bg">
          {heart}
        </span>
      ) : (
        heart
      )}
    </button>
  );
}

/**
 * Desktop: a bar that slides up over the image on hover or keyboard focus (pointer: fine only).
 * Touch: a round icon button beside the price. Out of stock: "Notify me" instead.
 */
export function CardAddButton({ product, variant }: { product: CartProduct; variant: "bar" | "icon" }) {
  const openNotify = useNotifyStore((s) => s.open);
  const out = getStockState(product) === "out";

  const onClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (out) openNotify({ id: product.id, name: product.name });
    else addToCart(product, 1, event.currentTarget);
  };

  if (variant === "icon") {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={out ? `Notify me when ${product.name} is back` : `Add ${product.name} to cart`}
        className={cn(
          "relative z-10 -mr-1.5 inline-flex size-tap shrink-0 items-center justify-center rounded-pill pointer-fine:hidden",
        )}
      >
        <span
          className={cn(
            "inline-flex size-9 items-center justify-center rounded-pill",
            out ? "border border-line text-ink" : "bg-olive text-olive-ink",
          )}
        >
          {out ? (
            <Bell aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
          ) : (
            <Plus aria-hidden="true" className="h-4 w-4" strokeWidth={2} />
          )}
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={out ? `Notify me when ${product.name} is back` : `Add ${product.name} to cart`}
      className={cn(
        "absolute inset-x-3 bottom-3 z-10 hidden min-h-tap items-center justify-center gap-2 rounded-pill font-display text-sm font-bold shadow-soft",
        "translate-y-[calc(100%+0.75rem)] opacity-0 transition-[translate,opacity,background-color,color] duration-300 ease-out",
        "pointer-fine:flex group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100",
        out ? "bg-bg text-ink hover:bg-surface-2" : "bg-olive text-olive-ink hover:bg-ink hover:text-bg",
      )}
    >
      {out ? (
        <Bell aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
      ) : (
        <ShoppingBag aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
      )}
      {out ? "Notify me" : "Add to cart"}
    </button>
  );
}
