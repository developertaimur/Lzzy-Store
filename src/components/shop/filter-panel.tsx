"use client";

import { useId, useState, type ReactNode } from "react";
import { Check, ChevronDown } from "lucide-react";
import type { CollectionData, FacetOption } from "@/lib/api";
import { cn } from "@/lib/cn";
import { PriceRange } from "./price-range";
import { ATTRIBUTE_PARAMS, type ShopFilters, type ShopScope } from "./shop-params";

/** Swatch colours for the pa_colour attribute (WooCommerce: a swatches plugin or term meta). */
export const COLOUR_SWATCH: Record<string, string> = {
  Black: "#252724",
  White: "#FFFFFF",
  Grey: "#9A9C94",
  Olive: "#767A5A",
};

type FilterPanelProps = {
  filters: ShopFilters;
  facets: CollectionData;
  scope: ShopScope;
  onChange: (patch: Partial<ShopFilters>) => void;
};

const toggle = (list: string[], value: string) =>
  list.includes(value) ? list.filter((v) => v !== value) : [...list, value];

/** All filter groups. Rendered in the desktop sidebar and inside the mobile bottom sheet. */
export function FilterPanel({ filters, facets, scope, onChange }: FilterPanelProps) {
  // The full shop also lists categories without products yet (after the others); "Show all" reveals them.
  const stocked = facets.categories.filter((option) => option.count > 0).length;
  return (
    <div className="divide-y divide-line border-y border-line">
      {!scope.category && facets.categories.length > 1 && (
        <FilterGroup title="Category">
          <CheckboxList
            options={facets.categories}
            selected={filters.categories}
            onToggle={(value) => onChange({ categories: toggle(filters.categories, value) })}
            limit={stocked > 0 && stocked < facets.categories.length ? stocked : undefined}
            noun="categories"
          />
        </FilterGroup>
      )}

      {facets.price.max > facets.price.min && (
        <FilterGroup title="Price">
          <PriceRange
            bounds={facets.price}
            min={filters.min}
            max={filters.max}
            onCommit={(min, max) => {
              if (min !== filters.min || max !== filters.max) onChange({ min, max });
            }}
          />
        </FilterGroup>
      )}

      <FilterGroup title="Availability">
        <ul>
          <li>
            <Checkbox
              label="In stock only"
              checked={filters.inStock}
              onChange={() => onChange({ inStock: !filters.inStock })}
            />
          </li>
          {/* Hidden while nothing in view is on sale (kept if already ticked, so it can be unticked). */}
          {!scope.onSale && (facets.onSale > 0 || filters.onSale) && (
            <li>
              <Checkbox label="On sale" checked={filters.onSale} onChange={() => onChange({ onSale: !filters.onSale })} />
            </li>
          )}
        </ul>
      </FilterGroup>

      {facets.attributes.map((attribute) => {
        const param = ATTRIBUTE_PARAMS.find((a) => a.slug === attribute.slug)?.param;
        if (!param || attribute.options.length < 2) return null;
        const selected = filters.attributes[param];
        return (
          <FilterGroup key={attribute.slug} title={attribute.name} defaultOpen={param === "connectivity"}>
            <CheckboxList
              options={attribute.options}
              selected={selected}
              swatches={param === "colour"}
              onToggle={(value) =>
                onChange({ attributes: { ...filters.attributes, [param]: toggle(selected, value) } })
              }
            />
          </FilterGroup>
        );
      })}
    </div>
  );
}

function FilterGroup({ title, children, defaultOpen = true }: { title: string; children: ReactNode; defaultOpen?: boolean }) {
  return (
    <details open={defaultOpen} className="group py-1">
      <summary className="flex min-h-tap cursor-pointer list-none items-center justify-between rounded-sm font-display text-sm font-bold [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown
          aria-hidden="true"
          className="h-4 w-4 text-muted transition-transform duration-200 group-open:rotate-180"
          strokeWidth={1.75}
        />
      </summary>
      <fieldset className="pb-3">
        <legend className="sr-only">{title}</legend>
        {children}
      </fieldset>
    </details>
  );
}

function CheckboxList({
  options,
  selected,
  onToggle,
  limit,
  noun = "options",
  swatches = false,
}: {
  options: FacetOption[];
  selected: string[];
  onToggle: (value: string) => void;
  limit?: number;
  noun?: string;
  swatches?: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const listId = useId();
  // Selected options always stay visible even when the list is collapsed.
  const visible =
    limit && !expanded
      ? options.filter((o, index) => index < limit || selected.includes(o.value))
      : options;
  return (
    <>
      <ul id={listId}>
        {visible.map((option) => (
          <li key={option.value}>
            <Checkbox
              label={option.label}
              count={option.count}
              checked={selected.includes(option.value)}
              onChange={() => onToggle(option.value)}
              swatch={swatches ? COLOUR_SWATCH[option.value] : undefined}
            />
          </li>
        ))}
      </ul>
      {limit && options.length > limit && (
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={listId}
          onClick={() => setExpanded((v) => !v)}
          className="mt-1 inline-flex min-h-tap items-center text-sm font-medium text-olive link-underline"
        >
          {expanded ? "Show fewer" : `Show all ${options.length} ${noun}`}
        </button>
      )}
    </>
  );
}

function Checkbox({
  label,
  count,
  checked,
  onChange,
  swatch,
}: {
  label: string;
  count?: number;
  checked: boolean;
  onChange: () => void;
  swatch?: string;
}) {
  return (
    <label className="flex min-h-tap cursor-pointer items-center gap-3 text-sm text-ink">
      <span className="relative inline-flex size-5 shrink-0">
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="peer size-5 cursor-pointer appearance-none rounded-[5px] border border-ink/30 bg-bg transition-colors checked:border-olive checked:bg-olive"
        />
        <Check
          aria-hidden="true"
          strokeWidth={3}
          className="pointer-events-none absolute inset-0 m-auto h-3.5 w-3.5 text-olive-ink opacity-0 peer-checked:opacity-100"
        />
      </span>
      {swatch && (
        <span
          aria-hidden="true"
          className="size-4 shrink-0 rounded-pill border border-ink/20"
          style={{ backgroundColor: swatch }}
        />
      )}
      <span className={cn("flex-1", checked && "font-medium")}>{label}</span>
      {count !== undefined && <span className="text-xs tabular-nums text-muted">{count}</span>}
    </label>
  );
}
