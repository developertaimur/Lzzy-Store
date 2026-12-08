"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Menu, Search, ShoppingBag } from "lucide-react";
import { MAIN_NAV } from "@/config/site";
import { cn } from "@/lib/cn";
import { useHydrated } from "@/lib/hooks";
import { selectCartCount, useCartStore } from "@/store/cart-store";
import { useUiStore } from "@/store/ui-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";

export function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  if (href === "/shop") return pathname === "/shop" || pathname.startsWith("/product/");
  if (href === "/categories") return pathname.startsWith("/categ");
  if (href === "/brands") return pathname.startsWith("/brand");
  return pathname.startsWith(href);
}

function CartButton() {
  const hydrated = useHydrated();
  const count = useCartStore(selectCartCount);
  const open = useUiStore((s) => s.open);
  const shown = hydrated ? count : 0;
  return (
    <button
      type="button"
      onClick={() => open("cart")}
      className="icon-btn"
      data-cart-icon
      aria-haspopup="dialog"
      aria-label={shown === 1 ? "Cart, 1 item" : `Cart, ${shown} items`}
    >
      <ShoppingBag className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
      {shown > 0 && (
        <span
          data-cart-count
          className="absolute right-0.5 top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-pill bg-olive px-1 text-[11px] font-bold leading-none text-olive-ink tabular-nums"
        >
          {shown > 99 ? "99+" : shown}
        </span>
      )}
    </button>
  );
}

/** Hidden below 640px, where the mobile menu lists the wishlist instead. */
function WishlistLink({ active }: { active: boolean }) {
  const hydrated = useHydrated();
  const count = useWishlistStore((s) => s.ids.length);
  const shown = hydrated ? count : 0;
  return (
    <Link
      href="/wishlist"
      className="icon-btn hidden sm:inline-flex"
      aria-current={active ? "page" : undefined}
      aria-label={shown === 1 ? "Wishlist, 1 item" : `Wishlist, ${shown} items`}
    >
      <Heart className={cn("h-5 w-5", active && "fill-ink")} strokeWidth={1.75} aria-hidden="true" />
      {shown > 0 && (
        <span className="absolute right-0.5 top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-pill bg-ink px-1 text-[11px] font-bold leading-none text-bg tabular-nums">
          {shown > 99 ? "99+" : shown}
        </span>
      )}
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const open = useUiStore((s) => s.open);

  return (
    <header
      data-site-header
      className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur-md transition-[translate] duration-300 ease-out supports-[backdrop-filter]:bg-bg/80 data-[hidden=true]:-translate-y-full"
    >
      <div className="container-page flex h-(--lz-header-h) items-center">
        <button
          type="button"
          className="icon-btn -ml-2.5 lg:hidden"
          onClick={() => open("menu")}
          aria-label="Open menu"
          aria-haspopup="dialog"
        >
          <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        </button>

        <Link href="/" className="flex min-h-tap items-center rounded-card" aria-label="Lzzy Tech home">
          <Logo markClassName="h-7 w-7 lg:h-8 lg:w-8" />
        </Link>

        <nav aria-label="Main" className="mx-auto hidden lg:block">
          <ul className="flex items-center gap-1">
            {MAIN_NAV.map((link) => {
              const active = isActivePath(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative inline-flex min-h-tap items-center rounded-pill px-4 text-sm font-medium transition-colors",
                      active ? "text-ink" : "text-muted hover:text-ink",
                    )}
                  >
                    {link.label}
                    {active && (
                      <span aria-hidden="true" className="absolute inset-x-4 bottom-2 h-px bg-olive" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="-mr-2.5 ml-auto flex items-center lg:ml-0">
          <button
            type="button"
            className="icon-btn"
            onClick={() => open("search")}
            aria-label="Search products"
            aria-haspopup="dialog"
          >
            <Search className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
          <ThemeToggle />
          <WishlistLink active={pathname === "/wishlist"} />
          <CartButton />
        </div>
      </div>
    </header>
  );
}
