import Link from "next/link";
import type { WooProduct } from "@/types/woo";
import { cn } from "@/lib/cn";
import { Price } from "@/components/ui/price";
import { RatingSummary } from "@/components/ui/rating-stars";
import { CompareButton } from "@/components/compare/compare-button";
import { ProductBadges } from "./product-badges";
import { CardAddButton, WishlistButton } from "./product-card-actions";
import { ProductImage } from "./product-image";

export const CARD_IMAGE_SIZES = "(min-width: 1536px) 300px, (min-width: 768px) 30vw, 50vw";

/**
 * The one product card used in every product grid and rail: homepage featured and new arrivals, shop, category and
 * deals listings, related products and the wishlist (client card reference, R5).
 * White rounded card on the Off-White page. The square image area comes first (real product photo, object-contain,
 * second photo on hover with a mouse); true-only badges sit top left and the wishlist heart top right, on every
 * screen size. Then brand, title (two lines), rating (only when the product has real reviews) and the PKR price,
 * then "+ Compare" and "Add to cart". The whole card is clickable (stretched link on the title); the buttons sit
 * above it. Narrow cards (phones) stack the two buttons; wider cards put them side by side (container query).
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
  const cartProduct = {
    id: product.id,
    name: product.name,
    stock_quantity: product.stock_quantity,
    stock_status: product.stock_status,
    low_stock_amount: product.low_stock_amount,
  };
  const [main, second] = product.images;

  return (
    <article
      data-flip-id={product.id}
      data-card
      className={cn(
        "card group relative flex h-full flex-col p-2 transition-[box-shadow,border-color] duration-300 hover:border-accent/50 hover:shadow-soft sm:p-2.5",
        className,
      )}
    >
      <div className="relative aspect-square overflow-hidden rounded-xl bg-surface-2">
        <div className="absolute inset-0 transition-[scale] duration-700 ease-out group-hover:scale-[1.03]">
          <ProductImage
            src={main?.src ?? ""}
            alt={main?.alt ?? product.name}
            category={category?.slug}
            label={product.name}
            sizes={CARD_IMAGE_SIZES}
            priority={priority}
            fit="contain"
          />
          {second && (
            <ProductImage
              src={second.src}
              alt=""
              category={category?.slug}
              variant={1}
              sizes={CARD_IMAGE_SIZES}
              fit="contain"
              className="opacity-0 transition-opacity duration-500 pointer-fine:group-hover:opacity-100"
            />
          )}
        </div>
        <ProductBadges product={product} className="right-12" />
        <WishlistButton
          productId={product.id}
          productName={product.name}
          variant="compact"
          className="absolute right-0.5 top-0.5"
        />
      </div>

      <div className="flex flex-1 flex-col px-1 pb-1 pt-3 @container sm:px-1.5">
        {brand && <p className="text-xs font-semibold text-muted">{brand.name}</p>}
        <h3 className="mt-0.5 font-display text-sm font-bold leading-snug tracking-normal text-ink text-pretty sm:text-base">
          <Link
            href={`/product/${product.slug}`}
            className="line-clamp-2 rounded-sm transition-colors after:absolute after:inset-0 after:content-[''] hover:text-link"
          >
            {product.name}
          </Link>
        </h3>
        {product.rating_count > 0 && (
          <RatingSummary average={Number(product.average_rating)} count={product.rating_count} className="mt-1.5" />
        )}
        <div className="mt-auto pt-2.5">
          <Price product={product} size="card" />
          <div className="mt-3 flex flex-col gap-2 @[14.5rem]:flex-row">
            {category && (
              <CompareButton
                product={{ ...cartProduct, category: category.slug }}
                variant="card"
                className="@[14.5rem]:flex-1"
              />
            )}
            <CardAddButton product={cartProduct} className="@[14.5rem]:flex-[1.2]" />
          </div>
        </div>
      </div>
    </article>
  );
}
