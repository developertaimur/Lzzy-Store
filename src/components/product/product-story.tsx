import type { WooProduct } from "@/types/woo";
import type { StoryPanel } from "@/lib/product-meta";
import { ProductImage } from "./product-image";

/**
 * "Why it works" story panels (meta `story`). Desktop: the visual stays pinned while panels scroll past
 * (CSS sticky; Phase 6 adds a GSAP ScrollTrigger pin and progress). Mobile: stacked cards.
 * WooCommerce: an ACF repeater rendered in single-product.php.
 */
export function ProductStory({ product, panels }: { product: WooProduct; panels: StoryPanel[] }) {
  if (panels.length === 0) return null;
  const image = product.images[1] ?? product.images[0];
  return (
    <section aria-labelledby="story-heading" className="bg-charcoal text-ivory" data-anim="story">
      <div className="container-page py-16 lg:py-24">
        <p className="eyebrow text-olive-on-dark">Why it works</p>
        <h2 id="story-heading" className="mt-3 max-w-2xl text-2xl text-ivory lg:text-3xl">
          Made for the way you actually sit at your desk
        </h2>
        <div className="mt-10 lg:mt-4 lg:grid lg:grid-cols-2 lg:gap-16">
          <div className="hidden lg:block">
            <div
              data-story-visual
              className="sticky top-[calc(var(--lz-header-h)+4rem)] mt-12 aspect-square overflow-hidden rounded-card bg-charcoal-2"
            >
              {image && (
                <ProductImage
                  src={image.src}
                  alt=""
                  category={product.categories[0]?.slug}
                  variant={1}
                  sizes="45vw"
                  className="dark:bg-charcoal-2"
                />
              )}
              <p className="absolute bottom-4 left-4 rounded-pill bg-charcoal/85 px-3 py-1.5 font-display text-sm font-bold tabular-nums text-ivory">
                <span data-story-step>01</span> / {String(panels.length).padStart(2, "0")}
              </p>
            </div>
          </div>
          <ol className="grid gap-4 lg:block">
            {panels.map((panel, index) => (
              <li
                key={panel.title}
                data-story-panel
                className="rounded-card bg-charcoal-2 p-6 lg:flex lg:min-h-[70vh] lg:items-center lg:bg-transparent lg:p-0"
              >
                <div>
                  <span className="font-display text-sm font-bold tabular-nums text-olive-on-dark">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 text-xl text-ivory lg:text-2xl">{panel.title}</h3>
                  <p className="mt-3 max-w-md text-ivory-muted lg:text-lg">{panel.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
