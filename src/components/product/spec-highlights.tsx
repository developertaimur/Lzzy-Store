import type { Highlight } from "@/lib/product-meta";

const number = new Intl.NumberFormat("en-PK");

/**
 * 2–3 headline numbers (meta `highlights`). Values are rendered final on the server;
 * Phase 6 counts them up from zero when they scroll into view (`data-count-to`).
 */
export function SpecHighlights({ highlights }: { highlights: Highlight[] }) {
  if (highlights.length === 0) return null;
  return (
    <section aria-labelledby="highlights-heading" className="container-page py-14 lg:py-20" data-anim="reveal">
      <h2 id="highlights-heading" className="eyebrow">
        At a glance
      </h2>
      <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 lg:grid-cols-3">
        {highlights.map((h) => (
          <div key={h.label} className="flex flex-col-reverse justify-end" data-anim-item>
            <dt className="mt-2 text-sm text-muted">{h.label}</dt>
            <dd className="whitespace-nowrap font-display text-2xl font-bold tracking-heading tabular-nums sm:text-3xl lg:text-4xl">
              <span data-count-to={h.value}>{number.format(h.value)}</span>
              {h.suffix && <span className="text-muted">{h.suffix}</span>}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
