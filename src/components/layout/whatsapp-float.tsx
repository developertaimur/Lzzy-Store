"use client";

import { usePathname } from "next/navigation";
import { SITE, whatsappLink } from "@/config/site";
import { cn } from "@/lib/cn";
import { useToastStore } from "@/store/toast-store";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

/** Pages that already show a full "Order on WhatsApp" button in the flow. */
const HIDDEN_ON = ["/checkout", "/order-success", "/cart"];

/**
 * Floating "Chat on WhatsApp" button, bottom right. The message includes the current page so staff
 * know what the shopper is looking at. Steps aside on small screens while a toast is showing.
 * WordPress: a small footer snippet (or "Click to Chat" plugin) using the same wa.me link.
 */
export function WhatsAppFloat() {
  const pathname = usePathname();
  const hasToast = useToastStore((s) => s.toasts.length > 0);
  if (HIDDEN_ON.some((path) => pathname.startsWith(path))) return null;

  const href = whatsappLink(`Hi Lzzy Tech! I have a question.\n\nPage: ${SITE.url}${pathname === "/" ? "" : pathname}`);

  return (
    <a
      href={href}
      title="Chat with us on WhatsApp"
      target="_blank"
      rel="noopener noreferrer"
      data-whatsapp-float
      className={cn(
        // Sits above the compare tray when it is showing (--lz-tray-h).
        "fixed bottom-[calc(max(1rem,env(safe-area-inset-bottom))+var(--lz-tray-h,0px))] right-4 z-40 inline-flex size-14 items-center justify-center rounded-pill bg-[#1C7A45] text-white shadow-soft transition-[background-color,opacity,scale] duration-300 ease-out hover:bg-[#166339] sm:bottom-[calc(1.5rem+var(--lz-tray-h,0px))] sm:right-6",
        hasToast && "max-sm:pointer-events-none max-sm:scale-90 max-sm:opacity-0",
      )}
    >
      <WhatsAppIcon className="h-7 w-7" />
      <span className="sr-only">Chat with us on WhatsApp (opens WhatsApp)</span>
    </a>
  );
}
