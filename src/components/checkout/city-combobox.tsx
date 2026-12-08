"use client";

import { forwardRef, useId, useMemo, useState, type KeyboardEvent } from "react";
import { Check, ChevronDown } from "lucide-react";
import { CITIES, OTHER_CITY } from "@/config/cities";
import { cn } from "@/lib/cn";

type CityComboboxProps = {
  id: string;
  value: string;
  onChange: (city: string) => void;
  onBlur: () => void;
  invalid?: boolean;
  describedBy?: string;
};

/**
 * Searchable city field (WAI-ARIA combobox with a listbox popup). Type to filter, arrow keys to move,
 * Enter to choose, Escape to close. "Other" is always available.
 */
export const CityCombobox = forwardRef<HTMLInputElement, CityComboboxProps>(function CityCombobox(
  { id, value, onChange, onBlur, invalid, describedBy },
  ref,
) {
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState<string | null>(null);
  const [active, setActive] = useState(0);

  const text = query ?? value;
  const options = useMemo(() => {
    const q = (query ?? "").trim().toLowerCase();
    const cities = CITIES.filter((c) => c !== OTHER_CITY);
    const matches = q
      ? [...cities.filter((c) => c.toLowerCase().startsWith(q)), ...cities.filter((c) => !c.toLowerCase().startsWith(q) && c.toLowerCase().includes(q))]
      : [...cities];
    return [...matches, OTHER_CITY];
  }, [query]);

  const choose = (city: string) => {
    onChange(city);
    setQuery(null);
    setOpen(false);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!open) setOpen(true);
      else setActive((i) => Math.min(options.length - 1, i + 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((i) => Math.max(0, i - 1));
    } else if (event.key === "Enter") {
      if (open && options[active]) {
        event.preventDefault();
        choose(options[active]);
      }
    } else if (event.key === "Escape") {
      if (open) {
        event.preventDefault();
        event.stopPropagation();
        setOpen(false);
        setQuery(null);
      }
    } else if (event.key === "Home" || event.key === "End") {
      // Native text-cursor behaviour.
    }
  };

  const onInputBlur = () => {
    // Accept an exact match typed by hand; otherwise keep the previous choice.
    if (query !== null) {
      const exact = CITIES.find((c) => c.toLowerCase() === query.trim().toLowerCase());
      if (exact) onChange(exact);
      else if (query.trim() === "") onChange("");
    }
    setQuery(null);
    setOpen(false);
    onBlur();
  };

  const activeId = open && options[active] ? `${listId}-${active}` : undefined;

  return (
    <div className="relative">
      <input
        ref={ref}
        id={id}
        type="text"
        role="combobox"
        aria-expanded={open}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={activeId}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        autoComplete="address-level2"
        value={text}
        placeholder="Search your city"
        onChange={(event) => {
          setQuery(event.target.value);
          setActive(0);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onClick={() => setOpen(true)}
        onBlur={onInputBlur}
        onKeyDown={onKeyDown}
        className={cn(
          "h-12 w-full rounded-card border border-line bg-bg pl-4 pr-10 text-base text-ink placeholder:text-muted focus:border-olive",
          invalid && "border-sale",
        )}
      />
      <ChevronDown
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted transition-transform",
          open && "rotate-180",
        )}
      />
      <ul
        id={listId}
        role="listbox"
        aria-label="Cities"
        hidden={!open}
        className="absolute inset-x-0 top-[calc(100%+4px)] z-30 max-h-64 overflow-y-auto overscroll-contain rounded-card border border-line bg-bg py-1 shadow-soft"
      >
        {options.map((city, index) => (
          <li
            key={city}
            id={`${listId}-${index}`}
            role="option"
            aria-selected={city === value}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => choose(city)}
            onMouseEnter={() => setActive(index)}
            className={cn(
              "flex min-h-tap cursor-pointer items-center justify-between px-4 text-sm",
              index === active && "bg-surface",
              city === OTHER_CITY && "border-t border-line text-muted",
            )}
          >
            {city === OTHER_CITY ? "Other (type your city)" : city}
            {city === value && <Check aria-hidden="true" className="h-4 w-4 text-olive" />}
          </li>
        ))}
      </ul>
    </div>
  );
});
