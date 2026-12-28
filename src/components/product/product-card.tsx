import Link from "next/link";
import type { WooProduct } from "@/types/woo";
import { cn } from "@/lib/cn";
import { getStockState } from "@/lib/stock";
import { Price } from "@/components/ui/price";
import { RatingSummary } from "@/components/ui/rating-stars";
import { CompareButton } from "@/components/compare/compare-button";
import { ProductBadges } from "./product-badges";
import { CardAddButton, WishlistButton } from "./product-card-actions";
import { ProductImage } from "./product-image";

export const CARD_IMAGE_SIZES = "(min-width: 1536px) 300px, (min-width: 768px) 30vw, 50vw";

/**
 * Product tile used in every grid and carousel. The whole card is clickable (stretched link on the name);
 * the wishlist, add and "Add to compare" buttons sit above it. Hover swaps to the second image on devices with a mouse.
 * Below 640px the action row under the price shows the wishlist toggle in place of "Add to compare", and the heart
 * leaves the image corner, so each phone card has one wishlist control (client UI fix 2).
 */
export function ProductCard({
  product,
  priority = false,
  className,
}: {
  product: WooProduct;
  priority?: boolean;
  className?: string;
}) {
  const category = product.categories[0];
  const brand = product.brands[0];
  const out = getStockState(product) === "out";
  const cartProduct = {
    id: product.id,
    name: product.name,
    stock_quantity: product.stock_quantity,
    stock_status: product.stock_status,
    low_stock_amount: product.low_stock_amount,
  };
  const [main, second] = product.images;

  return (
    <article data-flip-id={product.id} data-card className={cn("group relative flex h-full flex-col", className)}>
      <div className="relative aspect-square overflow-hidden rounded-card bg-surface">
        <div
          className={cn(
            "absolute inset-0 transition-[scale,opacity] duration-700 ease-out group-hover:scale-[1.03]",
            out && "[&_img]:opacity-60",
          )}
        >
          <ProductImage
            src={main?.src ?? ""}
            alt={main?.alt ?? product.name}
            category={category?.slug}
            label={product.name}
            sizes={CARD_IMAGE_SIZES}
            priority={priority}
          />
          {second && (
            <ProductImage
              src={second.src}
              alt=""
              category={category?.slug}
              variant={1}
              sizes={CARD_IMAGE_SIZES}
              className="opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}
        </div>
        <ProductBadges product={product} className="right-14" />
        <WishlistButton
          productId={product.id}
          productName={product.name}
          className="absolute right-2 top-2 max-sm:hidden"
        />
        <CardAddButton product={cartProduct} variant="bar" />
      </div>

      <div className="flex flex-1 flex-col pt-3">
        {brand && <p className="text-xs text-muted">{brand.name}</p>}
        <h3 className="mt-0.5 font-sans text-sm font-semibold leading-snug tracking-normal text-ink [text-wrap:pretty] sm:text-base">
          <Link
            href={`/product/${product.slug}`}
            className="line-clamp-2 rounded-sm after:absolute after:inset-0 after:content-[''] hover:text-olive"
          >
            {product.name}
          </Link>
        </h3>
        <RatingSummary
          average={Number(product.average_rating)}
          count={product.rating_count}
          className="mt-1.5"
        />
        <div className="mt-auto flex items-end justify-between gap-2 pt-2">
          <Price product={product} />
          <CardAddButton product={cartProduct} variant="icon" />
        </div>
        <WishlistButton productId={product.id} productName={product.name} variant="text" className="mt-1 sm:hidden" />
        {category && (
          <CompareButton
            product={{ ...cartProduct, category: category.slug }}
            variant="card"
            className="mt-1 max-sm:hidden"
          />
        )}
      </div>
    </article>
  );
}
