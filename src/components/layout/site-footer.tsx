import Link from "next/link";
import { Clock, Landmark, Mail, MapPin, MessageCircle, Phone, Truck } from "lucide-react";
import { CONTACT, FOOTER_NAV, SHIPPING, SITE, SOCIALS, whatsappLink } from "@/config/site";
import { FacebookIcon, InstagramIcon } from "@/components/ui/social-icons";
import { Logo } from "./logo";

const SOCIAL_ICONS = { Facebook: FacebookIcon, Instagram: InstagramIcon } as const;

/** Charcoal footer — identical in light and dark themes. */
export function SiteFooter() {
  return (
    <footer className="bg-charcoal text-ivory">
      <div className="container-page grid grid-cols-2 gap-x-6 gap-y-10 py-12 lg:grid-cols-12 lg:gap-8 lg:py-16">
        <div className="col-span-2 lg:col-span-4">
          <Link href="/" className="inline-flex min-h-tap items-center rounded-card" aria-label="Lzzy Tech home">
            <Logo onDark markClassName="h-8 w-8" />
          </Link>
          <p className="mt-3 font-display text-lg font-bold tracking-heading text-ivory">{SITE.tagline}</p>
          <p className="mt-2 max-w-sm text-sm text-ivory-muted">
            Keyboards, mice, headsets, monitors and desk accessories, chosen for people who care about
            their setup. Based in {CONTACT.city}, delivering across Pakistan.
          </p>
          <ul className="mt-6 space-y-2 text-sm text-ivory/85">
            <li className="flex items-center gap-2.5">
              <Landmark className="h-4 w-4 shrink-0 text-olive-on-dark" aria-hidden="true" />
              Pay by bank transfer
            </li>
            <li className="flex items-center gap-2.5">
              <Truck className="h-4 w-4 shrink-0 text-olive-on-dark" aria-hidden="true" />
              Delivery in {SHIPPING.deliveryDays}
            </li>
          </ul>
          <h2 className="mt-6 font-display text-sm font-bold text-ivory">Follow us</h2>
          <ul className="mt-3 flex gap-2">
            {SOCIALS.map((social) => {
              const Icon = SOCIAL_ICONS[social.label];
              return (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${SITE.name} on ${social.label} (opens in a new tab)`}
                    className="inline-flex size-11 items-center justify-center rounded-pill border border-charcoal-line text-ivory/85 transition-colors hover:border-ivory/40 hover:text-ivory"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        {FOOTER_NAV.map((group) => (
          <nav key={group.title} aria-label={group.title} className="lg:col-span-2">
            <h2 className="font-display text-sm font-bold text-ivory">{group.title}</h2>
            <ul className="mt-3">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-tap items-center text-sm text-ivory-muted transition-colors hover:text-ivory lg:min-h-9"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="lg:col-span-2">
          <h2 className="font-display text-sm font-bold text-ivory">Contact</h2>
          <address className="mt-3 space-y-1 text-sm not-italic text-ivory-muted">
            <a
              href={CONTACT.phoneHref}
              className="flex min-h-tap items-center gap-2.5 transition-colors hover:text-ivory lg:min-h-9"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              {CONTACT.phoneDisplay}
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-tap items-center gap-2.5 transition-colors hover:text-ivory lg:min-h-9"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              WhatsApp us
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              className="flex min-h-tap items-center gap-2.5 break-words transition-colors hover:text-ivory lg:min-h-9"
            >
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {/* Wraps after the @ in a narrow column, never mid-word. */}
                {CONTACT.email.split("@")[0]}@<wbr />
                {CONTACT.email.split("@")[1]}
              </span>
            </a>
            <p className="flex gap-2.5 pt-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              {CONTACT.address}
            </p>
            <p className="flex gap-2.5 pt-2">
              <Clock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              {CONTACT.hours}
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-charcoal-line">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-ivory-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All prices in PKR.
          </p>
          <p>Demo storefront. Product names belong to their owners; no brand partnership implied.</p>
        </div>
      </div>
    </footer>
  );
}
