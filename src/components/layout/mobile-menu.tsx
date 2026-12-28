"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, ChevronRight, MessageCircle, Phone, X } from "lucide-react";
import { CONTACT, MAIN_NAV, SHIPPING, whatsappLink, type NavLink } from "@/config/site";
import { cn } from "@/lib/cn";
import { useFocusTrap, useLockBodyScroll } from "@/lib/hooks";
import { useUiStore } from "@/store/ui-store";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { isActivePath } from "./site-header";

/** Policy pages and Contact sit in the "Support" group, as in the desktop dropdown. */
const SECONDARY = [
  { label: "Wishlist", href: "/wishlist" },
  { label: "FAQ", href: "/faq" },
  { label: "About us", href: "/about" },
];

/** Full-height navigation drawer for < 1024px. Focus-trapped, closes on Escape, backdrop or route change. */
export function MobileMenu() {
  const isOpen = useUiStore((s) => s.panel === "menu");
  const close = useUiStore((s) => s.close);
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);

  useLockBodyScroll(isOpen);
  useFocusTrap(panelRef, isOpen, close);

  // Close when navigation completes.
  const lastPath = useRef(pathname);
  useEffect(() => {
    if (lastPath.current !== pathname) {
      lastPath.current = pathname;
      close();
    }
  }, [pathname, close]);

  return (
    <div className={cn("fixed inset-0 z-60 lg:hidden", !isOpen && "pointer-events-none")} inert={!isOpen}>
      <div
        aria-hidden="true"
        onClick={close}
        className={cn(
          "absolute inset-0 bg-charcoal/50 transition-opacity duration-300",
          isOpen ? "opacity-100" : "opacity-0",
        )}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={cn(
          "absolute inset-y-0 left-0 flex w-full max-w-[420px] flex-col bg-bg shadow-drawer duration-300 ease-out",
          // visibility transitions only when closing, so the panel is focusable the moment it opens.
          isOpen
            ? "visible translate-x-0 transition-transform"
            : "invisible -translate-x-full transition-[translate,visibility]",
        )}
      >
        <div className="flex h-(--lz-header-h) shrink-0 items-center justify-between border-b border-line px-4">
          <Logo markClassName="h-7 w-7" />
          <button type="button" className="icon-btn -mr-2.5" onClick={close} aria-label="Close menu">
            <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto overscroll-contain px-4 py-4">
          <ul>
            <li>
              <MenuLink href="/" label="Home" active={pathname === "/"} />
            </li>
            {MAIN_NAV.map((link) => (
              <li key={link.label}>
                {"children" in link ? (
                  <MenuGroup label={link.label} links={link.children} pathname={pathname} />
                ) : (
                  <MenuLink href={link.href} label={link.label} active={isActivePath(pathname, link.href)} />
                )}
              </li>
            ))}
          </ul>
          <ul className="mt-6 grid grid-cols-3 gap-2">
            {SECONDARY.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="flex min-h-tap items-center rounded-card border border-line bg-surface px-4 text-sm font-semibold text-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="shrink-0 space-y-3 border-t border-line px-4 py-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold">Theme</span>
            <ThemeToggle className="icon-btn border border-line" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-primary px-4">
              <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
            </a>
            <a href={CONTACT.phoneHref} className="btn btn-outline px-4">
              <Phone className="h-4 w-4" aria-hidden="true" /> Call us
            </a>
          </div>
          <p className="text-xs">
            Pay by bank transfer · Delivery in {SHIPPING.deliveryDays}
          </p>
        </div>
      </div>
    </div>
  );
}

/** Expandable group ("Support"). Starts open on one of its own pages. */
function MenuGroup({ label, links, pathname }: { label: string; links: NavLink[]; pathname: string }) {
  const active = links.some((link) => isActivePath(pathname, link.href));
  const [toggled, setToggled] = useState<boolean | null>(null);
  const expanded = toggled ?? active;
  const listId = useId();
  return (
    <>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={listId}
        onClick={() => setToggled(!expanded)}
        className={cn(
          "flex min-h-[56px] w-full items-center justify-between border-b border-line text-left font-display text-xl font-bold tracking-heading",
          active ? "text-olive" : "text-ink",
        )}
      >
        {label}
        <ChevronDown
          className={cn("h-5 w-5 text-muted transition-transform duration-200", expanded && "rotate-180")}
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </button>
      <ul id={listId} hidden={!expanded} className="border-b border-line py-1">
        {links.map((link) => {
          const current = isActivePath(pathname, link.href);
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={current ? "page" : undefined}
                className={cn("flex min-h-tap items-center pl-4 text-base font-semibold", current ? "text-olive" : "text-ink")}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}

function MenuLink({ href, label, active }: { href: string; label: string; active: boolean }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex min-h-[56px] items-center justify-between border-b border-line font-display text-xl font-bold tracking-heading",
        active ? "text-olive" : "text-ink",
      )}
    >
      {label}
      <ChevronRight className="h-5 w-5 text-muted" strokeWidth={1.75} aria-hidden="true" />
    </Link>
  );
}
