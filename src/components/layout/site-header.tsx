"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type FocusEvent, type KeyboardEvent, type PointerEvent } from "react";
import { ArrowLeftRight, ChevronDown, Heart, Menu, Search, ShoppingBag } from "lucide-react";
import { MAIN_NAV, type NavLink } from "@/config/site";
import { cn } from "@/lib/cn";
import { useHydrated } from "@/lib/hooks";
import { selectCartCount, useCartStore } from "@/store/cart-store";
import { useCompareStore } from "@/store/compare-store";
import { useUiStore } from "@/store/ui-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";

export function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  if (href === "/shop") return pathname === "/shop" || pathname.startsWith("/product/");
  if (href === "/categories") return pathname.startsWith("/categ");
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

/** Nav items: Graphite, semibold; the current page is Muted Olive with an olive underline (R4). */
const navItemClass = "relative inline-flex min-h-tap items-center rounded-pill px-4 text-sm font-semibold transition-colors";

/**
 * "Support" dropdown (disclosure pattern: a button plus a list of links). Opens on hover with a mouse and on
 * click or Enter/Space; a click while hover-opened keeps it open. Closes on Escape (focus returns to the button),
 * an outside click, focus leaving the menu, or navigation. WordPress: a menu item with sub-items in
 * Appearance → Menus (or the Navigation block's submenu, "open on click" off).
 */
function NavDropdown({ label, links, pathname }: { label: string; links: NavLink[]; pathname: string }) {
  /** Open state is tied to the path it was opened on, so navigating closes it without an effect. */
  const [state, setState] = useState<{ mode: "hover" | "click"; path: string } | null>(null);
  const mode = state?.path === pathname ? state.mode : null;
  const open = mode !== null;
  const rootRef = useRef<HTMLLIElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const panelId = useId();
  const active = links.some((link) => isActivePath(pathname, link.href));

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: globalThis.PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setState(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  useEffect(() => () => clearTimeout(leaveTimer.current), []);

  const onPointerEnter = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    clearTimeout(leaveTimer.current);
    if (!open) setState({ mode: "hover", path: pathname });
  };
  const onPointerLeave = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || mode !== "hover") return;
    leaveTimer.current = setTimeout(() => setState(null), 150);
  };
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape" && open) {
      event.stopPropagation();
      setState(null);
      buttonRef.current?.focus();
    }
  };
  const onBlur = (event: FocusEvent) => {
    const next = event.relatedTarget as Node | null;
    if (next && !rootRef.current?.contains(next)) setState(null);
  };

  return (
    <li
      ref={rootRef}
      className="relative"
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onKeyDown={onKeyDown}
      onBlur={onBlur}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setState(mode === "click" ? null : { mode: "click", path: pathname })}
        className={cn(navItemClass, "gap-1", active ? "text-olive" : "text-ink hover:text-olive")}
      >
        {label}
        <ChevronDown
          aria-hidden="true"
          className={cn("h-4 w-4 transition-transform duration-200", open && "rotate-180")}
          strokeWidth={1.75}
        />
        {active && <span aria-hidden="true" className="absolute inset-x-4 bottom-2 h-0.5 rounded-pill bg-olive" />}
      </button>
      {/* pt-2 bridges the gap so the pointer can travel from the button to the list. */}
      <div
        id={panelId}
        className={cn(
          "absolute right-0 top-full w-60 pt-2 transition-[opacity,translate,visibility] duration-200 ease-out",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
        )}
      >
        <ul className="rounded-card border border-line bg-bg p-2 shadow-soft">
          {links.map((link) => {
            const current = isActivePath(pathname, link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={current ? "page" : undefined}
                  onClick={() => setState(null)}
                  className={cn(
                    "flex min-h-tap items-center rounded-[10px] px-3 text-sm font-semibold transition-colors hover:bg-surface-2",
                    current ? "text-olive" : "text-ink",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </li>
  );
}

/** Number of products picked for comparison (0 until the saved selection has loaded). */
function useCompareCount(): number {
  const hydrated = useHydrated();
  const count = useCompareStore((s) => s.ids.length);
  return hydrated ? count : 0;
}

/** " (2)" after the Compare nav label, as in the client's "Compare (2)". */
function CompareCount() {
  const count = useCompareCount();
  if (count === 0) return null;
  // A real (non-breaking) space, so screen readers say "Compare (2)", not "Compare(2)".
  return <span className="tabular-nums">{`\u00a0(${count})`}</span>;
}

/**
 * Compact compare icon with a count, 640–1023px only. Phones show the wishlist heart in this place (client UI fix 2)
 * and reach Compare from the menu and the compare tray; the desktop nav has the "Compare (2)" link instead.
 */
function CompareIconLink({ active }: { active: boolean }) {
  const count = useCompareCount();
  return (
    <Link
      href="/compare"
      className="icon-btn hidden sm:inline-flex lg:hidden"
      aria-current={active ? "page" : undefined}
      aria-label={count === 1 ? "Compare, 1 product selected" : `Compare, ${count} products selected`}
    >
      <ArrowLeftRight className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
      {count > 0 && (
        <span className="absolute right-0.5 top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-pill bg-ink px-1 text-[11px] font-bold leading-none text-bg tabular-nums">
          {count}
        </span>
      )}
    </Link>
  );
}

/** Wishlist heart with a count, on every screen size (the same icon on phones and desktop). */
function WishlistLink({ active }: { active: boolean }) {
  const hydrated = useHydrated();
  const count = useWishlistStore((s) => s.ids.length);
  const shown = hydrated ? count : 0;
  return (
    <Link
      href="/wishlist"
      className="icon-btn"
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
              if ("children" in link) {
                return <NavDropdown key={link.label} label={link.label} links={link.children} pathname={pathname} />;
              }
              const active = isActivePath(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(navItemClass, active ? "text-olive" : "text-ink hover:text-olive")}
                  >
                    {link.label}
                    {link.href === "/compare" && <CompareCount />}
                    {active && (
                      <span aria-hidden="true" className="absolute inset-x-4 bottom-2 h-0.5 rounded-pill bg-olive" />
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
          <CompareIconLink active={pathname.startsWith("/compare")} />
          <WishlistLink active={pathname === "/wishlist"} />
          <CartButton />
        </div>
      </div>
    </header>
  );
}
