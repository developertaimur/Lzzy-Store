import type { Metadata, Viewport } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import "./globals.css";
import { SITE } from "@/config/site";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { SearchOverlay } from "@/components/layout/search-overlay";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { WhatsAppFloat } from "@/components/layout/whatsapp-float";
import { CompareTray } from "@/components/compare/compare-tray";
import { backgroundSrc } from "@/lib/backgrounds";
import { ThemeScript } from "@/components/layout/theme-script";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { StockSimulatorPanel } from "@/components/cart/stock-simulator-panel";
import { NotifyMeDialog } from "@/components/product/notify-me-dialog";
import { Toaster } from "@/components/ui/toaster";
import { MotionController } from "@/components/motion/motion-controller";
import { StoreHydration } from "@/store/store-hydration";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  openGraph: {
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    siteName: SITE.name,
    locale: "en_PK",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F4F1" },
    { media: "(prefers-color-scheme: dark)", color: "#15191C" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: ThemeScript adds class="dark" before React hydrates.
    <html lang="en" className={`${manrope.variable} ${dmSans.variable}`} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-80 rounded-pill bg-ink px-5 py-3 text-sm font-bold text-bg focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Skip to content
        </a>
        <AnnouncementBar />
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <WhatsAppFloat />
        <CompareTray background={backgroundSrc("compareBar")} />
        <MobileMenu />
        <SearchOverlay />
        <CartDrawer />
        <NotifyMeDialog />
        <Toaster />
        <StockSimulatorPanel />
        <StoreHydration />
        <MotionController />
      </body>
    </html>
  );
}
