import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE } from "@/config/site";
import { getProduct, getProductSlugs, getRelated, getReviews } from "@/lib/api";
import { discountPercent, getPrice, savingAmount, formatPKR } from "@/lib/price";
import { getHighlights, getSpecRows, getStory, getWarranty, stripHtml } from "@/lib/product-meta";
import { getStockState } from "@/lib/stock";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { JsonLd } from "@/components/ui/json-ld";
import { Price } from "@/components/ui/price";
import { RatingSummary } from "@/components/ui/rating-stars";
import { BuyBox } from "@/components/product/buy-box";
import { WishlistButton } from "@/components/product/product-card-actions";
import { ProductGallery } from "@/components/product/product-gallery";
import { imageExists } from "@/components/product/product-image";
import { ProductRail } from "@/components/product/product-rail";
import { ProductStory } from "@/components/product/product-story";
import { ProductTabs } from "@/components/product/product-tabs";
import { RecentlyViewed } from "@/components/product/recently-viewed";
import { SpecHighlights } from "@/components/product/spec-highlights";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getProductSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  if (!product) return {};
  const description = stripHtml(product.short_description).slice(0, 160);
  const image = product.images[0];
  return {
    title: product.name,
    description,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      title: product.name,
      description,
      type: "website",
      url: `/product/${product.slug}`,
      ...(image && imageExists(image.src) ? { images: [{ url: image.src, alt: image.alt }] } : {}),
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const product = await getProduct((await params).slug);
  if (!product) notFound();

  const [reviews, related] = await Promise.all([getReviews(product.id), getRelated(product)]);
  const category = product.categories[0];
  const brand = product.brands[0];
  const warranty = getWarranty(product);
  const off = discountPercent(product);
  const url = `${SITE.url}/product/${product.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.sku,
    description: stripHtml(product.short_description),
    image: product.images.map((i) => new URL(i.src, SITE.url).toString()),
    url,
    category: category?.name,
    ...(brand ? { brand: { "@type": "Brand", name: brand.name } } : {}),
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: "PKR",
      price: getPrice(product),
      ...(product.date_on_sale_to ? { priceValidUntil: product.date_on_sale_to.slice(0, 10) } : {}),
      availability:
        getStockState(product) === "out" ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@type": "Organization", name: SITE.name },
    },
    ...(product.rating_count > 0
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: product.average_rating,
            reviewCount: product.rating_count,
          },
          review: reviews.slice(0, 3).map((r) => ({
            "@type": "Review",
            author: { "@type": "Person", name: r.reviewer },
            datePublished: r.date_created.slice(0, 10),
            reviewBody: r.review,
            reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5 },
          })),
        }
      : {}),
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <div className="container-page pb-6 pt-5 lg:pt-8">
        <Breadcrumbs
          items={[
            { label: "Shop", href: "/shop" },
            ...(category ? [{ label: category.name, href: `/category/${category.slug}` }] : []),
            { label: product.name },
          ]}
        />
        <div className="mt-5 grid gap-8 md:grid-cols-2 md:gap-8 lg:mt-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14 xl:gap-20">
          <ProductGallery images={product.images} name={product.name} category={category?.slug} />

          <div className="min-w-0">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                {brand && (
                  <Link href={`/brand/${brand.slug}`} className="eyebrow inline-flex min-h-tap items-center rounded-sm hover:text-ink">
                    {brand.name}
                  </Link>
                )}
                <h1 className="text-2xl leading-tight sm:text-3xl md:text-2xl lg:text-[2.5rem] lg:leading-[1.15]">{product.name}</h1>
              </div>
              <WishlistButton productId={product.id} productName={product.name} className="relative -mr-2 mt-1 shrink-0 bg-surface" />
            </div>

            <a href="#reviews" className="mt-3 inline-flex min-h-tap items-center gap-2 rounded-sm text-sm hover:underline">
              <RatingSummary average={Number(product.average_rating)} count={product.rating_count} size="md" />
              {product.rating_count > 0 && <span className="text-muted">Read reviews</span>}
            </a>

            <div className="mt-3 flex flex-wrap items-center gap-3">
              <Price product={product} size="lg" />
              {off > 0 && (
                <span className="rounded-pill bg-sale/10 px-2.5 py-1 text-xs font-bold text-sale">
                  Save {formatPKR(savingAmount(product))} ({off}%)
                </span>
              )}
            </div>
            <p className="mt-1 text-xs text-muted">Price includes tax. Pay cash when it arrives.</p>

            <div
              className="prose-lz mt-5 max-w-xl text-muted"
              dangerouslySetInnerHTML={{ __html: product.short_description }}
            />

            <BuyBox
              product={{
                id: product.id,
                name: product.name,
                slug: product.slug,
                regular_price: product.regular_price,
                sale_price: product.sale_price,
                stock_quantity: product.stock_quantity,
                stock_status: product.stock_status,
                low_stock_amount: product.low_stock_amount,
              }}
              warranty={warranty}
            />

            <p className="mt-5 text-xs text-muted">
              SKU {product.sku}
              {category && (
                <>
                  {" · "}
                  <Link href={`/category/${category.slug}`} className="link-underline">
                    {category.name}
                  </Link>
                </>
              )}
            </p>
          </div>
        </div>
      </div>

      <SpecHighlights highlights={getHighlights(product)} />
      <ProductStory product={product} panels={getStory(product)} />

      <div className="container-page pt-12 lg:pt-16">
        <ProductTabs
          productId={product.id}
          productName={product.name}
          descriptionHtml={product.description}
          specs={getSpecRows(product)}
          reviews={reviews}
        />
      </div>

      <ProductRail
        title="You may also like"
        products={related}
        action={
          category && (
            <Link href={`/category/${category.slug}`} className="inline-flex min-h-tap items-center text-sm font-medium link-underline">
              All {category.name.toLowerCase()}
            </Link>
          )
        }
      />
      <RecentlyViewed currentId={product.id} />
    </>
  );
}
