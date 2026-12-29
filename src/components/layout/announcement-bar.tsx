import Form from "next/form";
import { Search, ShieldCheck, Truck } from "lucide-react";
import { ANNOUNCEMENT } from "@/config/site";
import { backgroundStyle } from "@/lib/backgrounds";

/**
 * Top strip above the header (client header reference, R5): Charcoal in both themes, the delivery and warranty
 * messages in white, and the product search field with a clear Search button. Searching opens /shop?q=… (the same
 * results page as the shop's own search box). Phones: the short message, then the search field on its own row.
 * Background: the client's charcoal banner image (slot "announcement", see lib/backgrounds.ts) covers the strip
 * without stretching; until the file is supplied the strip is plain Charcoal.
 */
export function AnnouncementBar() {
  return (
    <div
      className="relative bg-charcoal bg-cover bg-center text-white"
      style={backgroundStyle("announcement")}
      data-announcement-bar
    >
      <div className="container-page flex flex-col gap-2 py-2 md:flex-row md:items-center md:gap-6">
        <p className="flex flex-1 flex-wrap items-center justify-center gap-x-5 gap-y-1 text-center text-xs font-semibold text-white sm:text-sm">
          <span className="md:hidden">{ANNOUNCEMENT.short}</span>
          <span className="hidden items-center gap-2 md:inline-flex">
            <Truck aria-hidden="true" className="h-4 w-4 text-accent" strokeWidth={1.75} />
            <span>
              {ANNOUNCEMENT.delivery.text} <span className="text-accent">{ANNOUNCEMENT.delivery.highlight}</span>
            </span>
          </span>
          <span aria-hidden="true" className="hidden h-4 w-px bg-white/25 lg:block" />
          <span className="hidden items-center gap-2 lg:inline-flex">
            <ShieldCheck aria-hidden="true" className="h-4 w-4 text-accent" strokeWidth={1.75} />
            {ANNOUNCEMENT.warranty}
          </span>
        </p>

        <Form action="/shop" role="search" aria-label="Products" className="w-full md:w-80 lg:w-96">
          <div className="relative">
            <label htmlFor="bar-search" className="sr-only">
              Search products
            </label>
            <input
              id="bar-search"
              name="q"
              type="search"
              required
              autoComplete="off"
              enterKeyHint="search"
              placeholder="Search products"
              className="h-10 w-full rounded-pill border border-white/15 bg-white pl-4 pr-12 text-base font-medium text-charcoal md:text-sm placeholder:text-[#5a626c] focus:outline-2 focus:outline-offset-2 focus:outline-accent [&::-webkit-search-cancel-button]:hidden"
            />
            <button
              type="submit"
              className="absolute right-1 top-1 inline-flex size-8 items-center justify-center rounded-pill bg-blue text-white transition-colors hover:bg-[#1d4ed8] focus-visible:outline-offset-1"
            >
              <Search aria-hidden="true" className="h-4 w-4" strokeWidth={2.25} />
              <span className="sr-only">Search</span>
            </button>
          </div>
        </Form>
      </div>
    </div>
  );
}
