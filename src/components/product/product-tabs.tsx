"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { BadgeCheck, Star } from "lucide-react";
import type { WooReview } from "@/types/woo";
import { cn } from "@/lib/cn";
import { RatingStars } from "@/components/ui/rating-stars";

type Tab = "description" | "specs" | "reviews";

type ProductTabsProps = {
  productId: number;
  productName: string;
  descriptionHtml: string;
  specs: [string, string][];
  reviews: WooReview[];
};

const LOCAL_KEY = "lzzy-local-reviews";
type LocalReview = WooReview & { local: true };

const dateFormat = new Intl.DateTimeFormat("en-PK", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "Asia/Karachi",
});

function readLocal(productId: number): LocalReview[] {
  try {
    const all = JSON.parse(window.localStorage.getItem(LOCAL_KEY) ?? "[]") as LocalReview[];
    return all.filter((r) => r.product_id === productId);
  } catch {
    return [];
  }
}

/**
 * Description / Specifications / Reviews tabs (WAI-ARIA tabs: arrow keys, Home, End).
 * All panels are in the HTML for search engines; inactive ones are `hidden`.
 * WooCommerce: `woocommerce/single-product/tabs/tabs.php` (Description, Additional information, Reviews).
 */
export function ProductTabs({ productId, productName, descriptionHtml, specs, reviews }: ProductTabsProps) {
  const [tab, setTab] = useState<Tab>("description");
  const [local, setLocal] = useState<LocalReview[]>([]);
  const baseId = useId();
  const tabRefs = useRef<Record<Tab, HTMLButtonElement | null>>({ description: null, specs: null, reviews: null });

  useEffect(() => {
    setLocal(readLocal(productId));
  }, [productId]);

  // Links to #reviews (rating summary) open the Reviews tab.
  useEffect(() => {
    const sync = () => {
      if (window.location.hash === "#reviews") setTab("reviews");
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const all = [...local, ...reviews];
  const tabs: { id: Tab; label: string }[] = [
    { id: "description", label: "Description" },
    { id: "specs", label: "Specifications" },
    { id: "reviews", label: `Reviews (${all.length})` },
  ];

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = tabs.length - 1;
    else return;
    event.preventDefault();
    setTab(tabs[next].id);
    tabRefs.current[tabs[next].id]?.focus();
  };

  return (
    <section id="reviews" className="scroll-mt-[calc(var(--lz-header-h)+1rem)]" aria-label="Product details">
      <div role="tablist" aria-label="Product information" className="flex gap-1 overflow-x-auto border-b border-line scrollbar-none">
        {tabs.map((t, index) => (
          <button
            key={t.id}
            ref={(el) => {
              tabRefs.current[t.id] = el;
            }}
            role="tab"
            type="button"
            id={`${baseId}-tab-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls={`${baseId}-panel-${t.id}`}
            tabIndex={tab === t.id ? 0 : -1}
            onClick={() => setTab(t.id)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={cn(
              "relative min-h-tap shrink-0 whitespace-nowrap px-4 font-display text-sm font-bold transition-colors sm:text-base",
              tab === t.id ? "text-ink" : "text-muted hover:text-ink",
            )}
          >
            {t.label}
            <span
              aria-hidden="true"
              className={cn(
                "absolute inset-x-3 -bottom-px h-0.5 rounded-pill bg-olive transition-opacity",
                tab === t.id ? "opacity-100" : "opacity-0",
              )}
            />
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`${baseId}-panel-description`}
        aria-labelledby={`${baseId}-tab-description`}
        hidden={tab !== "description"}
        tabIndex={0}
        className="py-8"
      >
        <div
          className="prose-lz max-w-2xl"
          // Product description is HTML from WooCommerce (trusted admin content).
          dangerouslySetInnerHTML={{ __html: descriptionHtml }}
        />
      </div>

      <div
        role="tabpanel"
        id={`${baseId}-panel-specs`}
        aria-labelledby={`${baseId}-tab-specs`}
        hidden={tab !== "specs"}
        tabIndex={0}
        className="py-8"
      >
        <table className="w-full max-w-3xl text-sm">
          <caption className="sr-only">{productName} specifications</caption>
          <tbody className="divide-y divide-line">
            {specs.map(([name, value]) => (
              <tr key={name} className="align-top">
                <th scope="row" className="w-2/5 py-3 pr-4 text-left font-medium text-muted sm:w-1/3">
                  {name}
                </th>
                <td className="py-3 text-ink">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div
        role="tabpanel"
        id={`${baseId}-panel-reviews`}
        aria-labelledby={`${baseId}-tab-reviews`}
        hidden={tab !== "reviews"}
        tabIndex={0}
        className="py-8"
      >
        <Reviews
          productId={productId}
          productName={productName}
          reviews={all}
          onAdd={(review) => setLocal((prev) => [review, ...prev])}
        />
      </div>
    </section>
  );
}

function Reviews({
  productId,
  productName,
  reviews,
  onAdd,
}: {
  productId: number;
  productName: string;
  reviews: (WooReview & { local?: true })[];
  onAdd: (review: LocalReview) => void;
}) {
  const count = reviews.length;
  const average = count ? reviews.reduce((s, r) => s + r.rating, 0) / count : 0;
  const buckets = [5, 4, 3, 2, 1].map((stars) => ({
    stars,
    count: reviews.filter((r) => r.rating === stars).length,
  }));

  return (
    <div className="grid gap-10 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-16">
      <div>
        <h2 className="text-xl">Customer reviews</h2>
        {count > 0 ? (
          <>
            <p className="mt-4 flex items-end gap-3">
              <span className="font-display text-3xl font-bold tabular-nums leading-none">{average.toFixed(1)}</span>
              <span className="pb-1 text-sm text-muted">out of 5</span>
            </p>
            <RatingStars rating={average} size="md" className="mt-2" />
            <p className="mt-1 text-sm text-muted">
              Based on {count} {count === 1 ? "review" : "reviews"}
            </p>
            <ul className="mt-5 space-y-2" aria-label="Rating breakdown">
              {buckets.map((b) => {
                const pct = count ? Math.round((b.count / count) * 100) : 0;
                return (
                  <li key={b.stars} className="flex items-center gap-3 text-sm">
                    <span className="w-12 shrink-0 tabular-nums text-muted">{b.stars} star</span>
                    <span className="h-2 flex-1 overflow-hidden rounded-pill bg-surface-2" aria-hidden="true">
                      <span className="block h-full rounded-pill bg-olive" style={{ width: `${pct}%` }} />
                    </span>
                    <span className="w-10 shrink-0 text-right tabular-nums text-muted">{pct}%</span>
                    <span className="sr-only">
                      {b.count} {b.count === 1 ? "review" : "reviews"}
                    </span>
                  </li>
                );
              })}
            </ul>
          </>
        ) : (
          <p className="mt-3 text-sm text-muted">No reviews yet. Be the first to share how it fits your setup.</p>
        )}
        <ReviewForm productId={productId} productName={productName} onAdd={onAdd} />
      </div>

      <ol className="divide-y divide-line">
        {reviews.map((review) => (
          <li key={review.id} className="py-6 first:pt-0">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-medium">{review.reviewer}</span>
              {review.verified && (
                <span className="inline-flex items-center gap-1 text-xs text-success">
                  <BadgeCheck aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
                  Verified buyer
                </span>
              )}
              {review.local && (
                <span className="rounded-pill bg-surface px-2 py-0.5 text-xs text-muted">Saved on this device only</span>
              )}
              <span className="text-xs text-muted">{dateFormat.format(new Date(review.date_created))}</span>
            </div>
            <p className="mt-2 flex items-center gap-2">
              <RatingStars rating={review.rating} />
              <span className="sr-only">Rated {review.rating} out of 5</span>
            </p>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/90">{review.review}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function ReviewForm({
  productId,
  productName,
  onAdd,
}: {
  productId: number;
  productName: string;
  onAdd: (review: LocalReview) => void;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [rating, setRating] = useState(0);
  const [text, setText] = useState("");
  const [errors, setErrors] = useState<{ name?: string; rating?: string; text?: string }>({});
  const [sent, setSent] = useState(false);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const next: typeof errors = {};
    if (name.trim().length < 2) next.name = "Please enter your name.";
    if (rating < 1) next.rating = "Please choose a star rating.";
    if (text.trim().length < 10) next.text = "Please write at least 10 characters.";
    setErrors(next);
    if (Object.keys(next).length) {
      const first = next.name ? `${id}-name` : next.rating ? `${id}-r1` : `${id}-text`;
      document.getElementById(first)?.focus();
      return;
    }
    const review: LocalReview = {
      id: Date.now(),
      product_id: productId,
      reviewer: name.trim(),
      rating,
      review: text.trim(),
      date_created: new Date().toISOString(),
      verified: false,
      local: true,
    };
    try {
      const all = JSON.parse(window.localStorage.getItem(LOCAL_KEY) ?? "[]") as LocalReview[];
      window.localStorage.setItem(LOCAL_KEY, JSON.stringify([review, ...all].slice(0, 50)));
    } catch {
      /* storage unavailable: still show it for this visit */
    }
    onAdd(review);
    setSent(true);
    setOpen(false);
    setName("");
    setRating(0);
    setText("");
  };

  if (!open) {
    return (
      <div className="mt-6">
        {sent && (
          <p role="status" className="mb-3 rounded-card bg-surface p-3 text-sm">
            Thank you. Your review is saved on this device. On the live store it would appear after a quick check.
          </p>
        )}
        <button type="button" className="btn btn-outline w-full sm:w-auto" onClick={() => setOpen(true)}>
          Write a review
        </button>
      </div>
    );
  }

  const field =
    "mt-1.5 w-full rounded-card border border-line bg-bg px-4 text-base text-ink placeholder:text-muted focus:border-olive aria-invalid:border-sale";

  return (
    <form onSubmit={onSubmit} noValidate className="mt-6 rounded-card border border-line p-4 sm:p-5">
      <p className="font-display font-bold">Review {productName}</p>
      <p className="mt-1 text-xs text-muted">Demo: your review is stored only in this browser.</p>

      <label htmlFor={`${id}-name`} className="mt-4 block text-sm font-medium">
        Your name
      </label>
      <input
        id={`${id}-name`}
        value={name}
        onChange={(e) => setName(e.target.value)}
        autoComplete="name"
        aria-invalid={errors.name ? true : undefined}
        aria-describedby={errors.name ? `${id}-name-error` : undefined}
        className={cn(field, "h-tap")}
      />
      {errors.name && (
        <p id={`${id}-name-error`} className="mt-1 text-xs text-sale">
          {errors.name}
        </p>
      )}

      <fieldset className="mt-4" aria-describedby={errors.rating ? `${id}-rating-error` : undefined}>
        <legend className="text-sm font-medium">Rating</legend>
        <div className="mt-1 flex">
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className="group/star relative inline-flex size-tap cursor-pointer items-center justify-center">
              <input
                id={`${id}-r${n}`}
                type="radio"
                name={`${id}-rating`}
                value={n}
                checked={rating === n}
                onChange={() => setRating(n)}
                className="peer absolute inset-0 cursor-pointer opacity-0"
              />
              <span className="sr-only">
                {n} {n === 1 ? "star" : "stars"}
              </span>
              <Star
                aria-hidden="true"
                strokeWidth={1.5}
                className={cn(
                  "h-6 w-6 rounded-sm transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-olive",
                  n <= rating ? "fill-olive text-olive" : "fill-transparent text-muted",
                )}
              />
            </label>
          ))}
        </div>
        {errors.rating && (
          <p id={`${id}-rating-error`} className="mt-1 text-xs text-sale">
            {errors.rating}
          </p>
        )}
      </fieldset>

      <label htmlFor={`${id}-text`} className="mt-4 block text-sm font-medium">
        Your review
      </label>
      <textarea
        id={`${id}-text`}
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={4}
        aria-invalid={errors.text ? true : undefined}
        aria-describedby={errors.text ? `${id}-text-error` : undefined}
        placeholder="How does it feel on your desk?"
        className={cn(field, "py-3")}
      />
      {errors.text && (
        <p id={`${id}-text-error`} className="mt-1 text-xs text-sale">
          {errors.text}
        </p>
      )}

      <div className="mt-5 flex gap-3">
        <button type="submit" className="btn btn-primary flex-1">
          Submit review
        </button>
        <button type="button" className="btn btn-outline" onClick={() => setOpen(false)}>
          Cancel
        </button>
      </div>
    </form>
  );
}
