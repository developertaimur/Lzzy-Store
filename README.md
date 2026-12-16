# Lzzy Tech — storefront (`lzzy-store`)

Frontend-only Next.js storefront for **Lzzy Tech**, a computer accessories shop in Pakistan. It is a client demo that
will later be converted to **WordPress + WooCommerce on Hostinger**; every data shape and page maps to WooCommerce.
See [`WORDPRESS-NOTES.md`](./WORDPRESS-NOTES.md) for the conversion guide.

Stack: Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4, Zustand, GSAP + Lenis, react-hook-form + zod,
lucide-react.

## Requirements

- Node.js 20.9 or newer
- npm

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server (Turbopack) |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | ESLint |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run images:manifest` | Re-scan `public/products` and `public/categories` (runs automatically before `dev` and `build`) |

## Structure

| Folder | Contents |
|---|---|
| `src/app` | Pages (App Router), root layout, `globals.css` with all design tokens |
| `src/components/layout` | Header, mobile menu, search overlay, footer, announcement bar, logo, theme toggle |
| `src/components/{product,shop,cart,checkout,ui,motion}` | Feature components; `motion/` holds the GSAP + Lenis runtime and the hero |
| `src/config/site.ts` | Store settings: **WhatsApp number**, contact details, delivery fee and free-delivery threshold, navigation |
| `src/config/home.ts`, `faq.ts` | Editable content: hero slides, trust strip, “Build your setup” products, newsletter copy, FAQ |
| `src/lib` | `api.ts` (the only data layer), price, stock and stock-simulator helpers, hooks, `seo.ts` (page metadata) and `og.tsx` (social images) |
| `src/store` | Zustand stores: cart, wishlist, recently viewed (persisted, hydrated after mount), UI panels, toasts, notify-me |
| `src/data`, `src/types` | Demo catalogue (30 products, 9 categories, 19 brands, reviews) and WooCommerce-shaped types |
| `scripts` | Image manifest generator, `image-prompts.md` (photo brief and AI prompts for every product image) |
| `public/brand` | Logo files (SVG + PNG, light and dark) |

## Design system

- Theme colors are CSS variables (`--lz-*`) in `src/app/globals.css`, exposed to Tailwind 4 through `@theme` as
  `bg`, `surface`, `surface-2`, `ink`, `muted`, `line`, `olive`, `olive-ink`, `sale`, `success`. The dark theme swaps the
  variables under `.dark`. Charcoal sections (hero, footer, deal banner) use fixed `charcoal` / `ivory` colors.
- Type: Manrope (headings) and DM Sans (body). `text-sm … text-4xl` = 14 / 16 / 18 / 24 / 32 / 48 / 72; `text-xs` = 12.
- Shapes: `rounded-card` (14px), `rounded-pill`, 1px `line` borders, `shadow-soft` on hover only.
- Buttons: `btn` plus `btn-primary`, `btn-olive`, `btn-outline` or `btn-on-dark`.

## Demo guide

- **Theme toggle:** moon/sun icon in the header (also in the mobile menu). The first visit follows the system setting;
  the choice is remembered in `localStorage` (`lzzy-theme`) and applied before the first paint, so there is no flash.
- **Search:** the search icon opens the search panel. Type two letters for instant results (name, brand, category,
  price; arrow keys move through them); Enter goes to `/shop?q=…`.
- **Product photos:** all 30 products ship with studio (`-1.webp`) and hover (`-2.webp`) images under
  `public/products/`, plus 9 category covers under `public/categories/`. To replace a photo, drop a new WebP
  with the same name and restart `npm run dev` (see `scripts/image-prompts.md`).
- **Shop (`/shop`):** filters on the left (bottom sheet on mobile via “Filters”), sort top right, search box,
  active filter chips with “Clear all”, “Load more”. Every filter is in the URL, e.g.
  `/shop?brand=razer&stock=in&sort=price-asc`; copy it into a new tab and the same results load.
- **Product cards:** hover a card with a mouse for the second image and the slide-up “Add to cart”; on a phone use
  the round + button. Sold-out products show “Notify me” (email or `03XXXXXXXXX`). The heart saves to the wishlist.
- **Categories, brands, deals:** `/categories`, `/category/keyboards`, `/brands`, `/brand/logitech`, `/deals`
  (Deal of the week countdown to Sunday midnight, Pakistan time).
- **Product page (`/product/keychron-k2-pro`):** click a thumbnail or swipe the image; hover the image to zoom; click
  it for full screen (← → keys, Escape). The quantity stepper stops at the stock (try `/product/logitech-mx-master-3s`,
  2 left). “Order on WhatsApp” opens a pre-filled message. Reviews tab: rating breakdown and a review form that saves
  in this browser only. “Recently viewed” appears after you open a second product.
- **Cart:** the bag icon opens the mini-cart drawer (also “View cart” in the toast after adding). Remove an item and
  press **Undo** in the toast. The drawer and `/cart` show subtotal and total only: no delivery row, no free-delivery
  bar (shipping is priced per parcel and confirmed before dispatch).
- **Checkout (`/checkout`):** bank transfer only (no Cash on Delivery). **Place order · Bank transfer** stays disabled
  until you tick the box under the order summary (“I understand Cash on Delivery is not available…”). Try submitting
  empty, a phone like `12345`, then a valid `03001234567`; type “kar” in City and press Enter: Province fills in as
  Sindh (you can change it). Place order goes to `/order-success`, which shows the bank details (copy buttons) and
  **Send receipt on WhatsApp**. Bank details are placeholders in `BANK_DETAILS` (`src/config/site.ts`).
- **Stock simulator (`?debugStock=1`):** open any page with `?debugStock=1` (e.g. `/cart?debugStock=1`) to show a
  small panel bottom-left. Add a product to the cart, press “Leave 1” or “Sell out”: the cart shows what changed with
  an **Update my cart** button, and checkout blocks Place order until you accept. “Reset all stock” undoes it;
  `?debugStock=0` or × hides the panel.
- **Home page:** hero, store promises, featured products, categories, Deal of the week, new arrivals, then
  **Build your setup**: untick an item and watch the total change, then add the rest in one click. Below that the
  brand strip, customer reviews (arrow buttons or swipe) and the newsletter form (try `bad@x`, then a real address).
- **WhatsApp:** the green button bottom right (every page except cart and checkout, which have their own) opens a
  chat that includes the page you were on. The number is `WHATSAPP_NUMBER` in `src/config/site.ts`.
- **Wishlist (`/wishlist`):** heart a few products, then open the heart icon in the header (640px and up; on phones
  it is in the menu). “Add N in stock to cart” adds everything available; “Clear wishlist” has Undo.
- **Contact (`/contact`):** submit empty to see the messages, then fill it in: the confirmation offers to send the
  same message on WhatsApp. Also `/about`, `/faq` (open answers with Enter or Space) and a custom 404 at any unknown
  URL, e.g. `/nothing-here`.
- **Support menu and policies:** “Support” in the header opens on hover or click (Enter/Space, Escape closes) with
  Privacy policy, Shipping policy, Terms and conditions, Return policy and Contact; the phone menu has the same five
  links. The policy pages (`/privacy`, `/terms`, `/shipping`, `/returns`) carry the client's text; the footer Help
  column links Shipping policy and Return policy. The old `/shipping-returns` redirects to `/shipping`.
- **SEO and sharing:** `/sitemap.xml`, `/robots.txt`, and the social preview images at `/opengraph-image` and
  `/product/keychron-k2-pro/opengraph-image` (name, brand and price on the charcoal brand card).
- **Motion:** smooth scrolling (Lenis), the home hero (3 slides; move the mouse for parallax; Pause button
  bottom right), sections that slide in as you scroll, the header hiding while you scroll down, the “At a glance”
  numbers counting up on product pages, the story panels lighting up on desktop, the product thumbnail flying to the
  cart, and cards rearranging when you change sort or filters. Turn on “reduce motion” in your OS to see the calm
  version (no movement, no autoplay).

## Quality checks

Lighthouse mobile (simulated slow 4G, 4× CPU), production build:

| Page | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| `/` (light / dark) | 95 / 96 | 100 / 100 | 100 | 100 |
| `/shop` | 93 | 100 | 100 | 100 |
| `/product/keychron-k2-pro` (light / dark) | 96 / 96 | 100 / 100 | 100 | 100 |
| `/category/keyboards` | 95 | 100 | 100 | 100 |
| `/deals` | 95 | 100 | 100 | 100 |
| `/contact` | 94 | 100 | 100 | 100 |
| `/cart`, `/checkout`, `/wishlist` | 92–94 | 100 | 100 | 63 (intentionally `noindex`) |

Layout shift is 0 on every page except `/about` (0.03, the heading re-wrapping when the web font arrives; well
inside the 0.1 "good" limit). Every route was also checked at 375px in light and dark (no sideways scroll, one `h1`,
alt text on every image, 44px tap targets) and with the keyboard only (skip link, visible olive focus ring on every
stop, focus kept inside drawers and returned on Escape). No console errors or hydration warnings.

## Handover test checklist

1. `npm install`, then `npm run dev` and open http://localhost:3000 (or `npm run build` then `npm start`).
2. Toggle the theme in the header, reload: no flash, choice remembered.
3. Home: hero slides (Pause button), scroll for the reveals, untick an item in **Build your setup** and add the rest.
4. `/shop`: filter by brand and price, sort, use “Load more”, copy the URL into a new tab (same results).
5. `/product/logitech-mx-master-3s`: zoom, lightbox, quantity stops at 2, **Order on WhatsApp** message.
6. Add to cart: the thumbnail flies to the bag and the drawer opens from the toast; remove an item and press Undo.
7. `/cart?debugStock=1`: press “Sell out” on a cart item, see the stock alert, accept the update.
8. `/checkout`: Place order is disabled until the bank transfer box is ticked; submit empty, then a wrong phone, then
   valid details (City and Province); place the order and check the bank details and WhatsApp receipt link on
   `/order-success`.
9. Heart two products, open `/wishlist`, add both to the cart; open each **Support** link, `/faq` and an unknown
   URL (404).
10. On a phone (or 375px in DevTools): menu, filters bottom sheet, sticky order summary, WhatsApp button.
11. Turn on “reduce motion” in the OS and reload: no smooth scroll, no autoplay, nothing hidden.

## Frontend-only boundary

No backend, database, authentication, payment gateway, email or shipping integration. Payment is bank transfer
only (receipt sent on WhatsApp); there is no Cash on Delivery. Forms validate and store locally. All catalogue content is demo data; no brand partnership is implied.
