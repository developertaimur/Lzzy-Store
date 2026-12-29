import Link from "next/link";
import type { ComponentType } from "react";
import { Landmark, Mail, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import { CONTACT, FOOTER_NAV, SITE, SOCIALS, whatsappLink } from "@/config/site";
import { backgroundStyle } from "@/lib/backgrounds";
import { FacebookIcon, InstagramIcon, TikTokIcon, YouTubeIcon } from "@/components/ui/social-icons";
import { Logo } from "./logo";

const SOCIAL_ICONS: Record<(typeof SOCIALS)[number]["label"], ComponentType<{ className?: string }>> = {
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
  YouTube: YouTubeIcon,
  TikTok: TikTokIcon,
};

/** Column heading with the short Bright Cyan bar under it (client footer reference). */
function ColumnHeading({ children }: { children: string }) {
  return (
    <h2 className="font-display text-base font-bold text-white after:mt-2 after:block after:h-0.5 after:w-8 after:rounded-pill after:bg-accent after:content-['']">
      {children}
    </h2>
  );
}

const linkClass =
  "inline-flex min-h-tap items-center text-sm text-white/90 transition-colors hover:text-accent lg:min-h-9";
const contactIconClass =
  "inline-flex size-9 shrink-0 items-center justify-center rounded-[10px] border border-accent/60 text-accent";

/**
 * Charcoal footer, identical in both themes (client footer spec, R5): logo, tagline, short description and social
 * icons; Shop, Help, Legal and Contact columns with Bright Cyan heading bars; a bottom bar with the copyright,
 * "Bank transfer only" and "Secure & reliable shopping". No Brands link and no Track your order (neither exists).
 * YouTube and TikTok show their icons without a link until the client sends the official addresses (SOCIALS in
 * config/site.ts). Background: the client's footer image (slot "footer", lib/backgrounds.ts) as a separate
 * decorative layer under the content; until it is supplied the footer is plain Charcoal.
 */
export function SiteFooter() {
  return (
    <footer className="relative isolate overflow-hidden bg-charcoal text-white dark:border-t dark:border-charcoal-line">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-cover bg-bottom" style={backgroundStyle("footer")} />
      {/* Desktop: brand, three link columns, and a wider Contact column so the email address fits on one line. */}
      <div className="container-page grid grid-cols-2 gap-x-6 gap-y-10 py-12 sm:grid-cols-3 lg:grid-cols-[minmax(0,2.2fr)_repeat(3,minmax(0,1fr))_minmax(0,1.4fr)] lg:gap-x-8 lg:py-16">
        <div className="col-span-2 sm:col-span-3 lg:col-span-1 lg:border-r lg:border-charcoal-line lg:pr-10">
          <Link href="/" className="inline-flex min-h-tap items-center rounded-card" aria-label="Lzzy Tech home">
            <Logo onDark className="h-9" />
          </Link>
          <p className="mt-2 font-display text-base font-semibold italic text-white">{SITE.tagline}</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/80">
            Premium gaming peripherals, PC components and tech accessories in Pakistan.
          </p>
          <ul className="mt-6 flex gap-2.5" aria-label="Social media">
            {SOCIALS.map((social) => {
              const Icon = SOCIAL_ICONS[social.label];
              const box = "inline-flex size-11 items-center justify-center rounded-xl border border-charcoal-line bg-charcoal-2 text-white";
              return (
                <li key={social.label}>
                  {social.href ? (
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${SITE.name} on ${social.label} (opens in a new tab)`}
                      className={`${box} transition-colors hover:border-accent hover:text-accent`}
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  ) : (
                    // Not a link yet: the official channel address has not been supplied.
                    <span className={box}>
                      <Icon className="h-5 w-5" />
                      <span className="sr-only">{`${SITE.name} on ${social.label}, link coming soon`}</span>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {FOOTER_NAV.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <ColumnHeading>{group.title}</ColumnHeading>
            <ul className="mt-3">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="col-span-2 sm:col-span-3 lg:col-span-1">
          <ColumnHeading>Contact</ColumnHeading>
          <address className="mt-4 space-y-3 text-sm not-italic text-white/90">
            <p className="flex items-center gap-3">
              <span className={contactIconClass}>
                <MapPin aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
              </span>
              {CONTACT.address}
            </p>
            <a href={`mailto:${CONTACT.email}`} className="group flex items-center gap-3 transition-colors hover:text-accent">
              <span className={contactIconClass}>
                <Mail aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <span className="min-w-0 break-words">
                {/* Wraps after the @ in a narrow column, never mid-word. */}
                {CONTACT.email.split("@")[0]}@<wbr />
                {CONTACT.email.split("@")[1]}
              </span>
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 transition-colors hover:text-accent"
            >
              <span className={contactIconClass}>
                <MessageCircle aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
              </span>
              WhatsApp support
              <span className="sr-only"> (opens WhatsApp in a new tab)</span>
            </a>
          </address>
        </div>
      </div>

      <div className="container-page">
        {/* pr-16 keeps the row out of the floating WhatsApp button's corner when the page is scrolled to the end.
            One row from 1024px; narrower, the copyright and the two notes would wrap unevenly, so they stack. */}
        <div className="flex flex-col gap-4 border-t border-charcoal-line py-6 pr-16 text-sm text-white/90 lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <li className="inline-flex min-h-9 items-center gap-2 rounded-xl border border-accent/70 px-3.5 font-semibold text-white">
              <Landmark aria-hidden="true" className="h-4 w-4 text-accent" strokeWidth={1.75} />
              Bank transfer only
            </li>
            <li aria-hidden="true" className="hidden h-5 w-px bg-charcoal-line sm:block" />
            <li className="inline-flex items-center gap-2">
              <ShieldCheck aria-hidden="true" className="h-4.5 w-4.5 text-accent" strokeWidth={1.75} />
              Secure &amp; reliable shopping
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
