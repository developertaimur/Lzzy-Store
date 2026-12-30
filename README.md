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
| `src/components/{product,shop,cart,checkout,compare,ui,motion}` | Feature components; `compare/` holds the compare button, tray, selection page and table; `motion/` holds the GSAP + Lenis runtime and the hero |
| `src/config/site.ts` | Store settings: **WhatsApp number**, contact details and socials, **bank details**, delivery wording, navigation |
| `src/config/compare.ts` | Product comparison: which categories can be compared and the spec rows for each (label + attribute names) |
| `src/config/home.ts`, `faq.ts` | Editable content: hero (text and its three product photos), category tiles, trust strip, “Build your setup” products, newsletter copy, FAQ |
| `src/lib` | `api.ts` (the only data layer), price, stock and stock-simulator helpers, hooks, `seo.ts` (page metadata) and `og.tsx` (social images) |
| `src/store` | Zustand stores: cart, wishlist, compare selection, recently viewed (persisted, hydrated after mount), UI panels, toasts, notify-me |
| `src/data`, `src/types` | Demo catalogue (30 products, 26 categories of which the 9 PC component ones and the 8 Revision 3 ones are still empty, reviews) and WooCommerce-shaped types. Brands stay in the data for product names and search only; there is no brand browsing |
| `scripts` | Image manifest generator, `image-prompts.md` (photo brief and AI prompts for every product image) |
| `public/logo` | The client's logo (charcoal and white versions), favicon and 512px site icon (not `public/brand`: `/brand/…` redirects to `/shop`) |
| `public/backgrounds` | Not created yet: the drop-in place for the five background images named in the client's redesign PDF (`announcement-bar`, `airy-gradient`, `category-banner`, `footer`, `compare-bar`; .webp, .avif, .jpg or .png). Add the file and rebuild (or restart `npm run dev`): `next.config.ts` lists the files at build time, no code change. Until then those areas use the palette colours alone |

## Design system

- Theme colors are CSS variables (`--lz-*`) in `src/app/globals.css`, exposed to Tailwind 4 through `@theme` as
  `bg`, `surface`, `surface-2`, `ink`, `muted`, `line`, `primary`, `link`, `accent-fg`, `purple-fg`, `sale`, `success`.
  The dark theme swaps the variables under `.dark`. Tailwind's default colors are switched off, so only the client's
  palette exists.
- Palette (client revision 5, “Master colour palette” in `requirment/Lzzy Tech Redesign.pdf`): Off-White `#F7F4F1`
  pages (`bg`), Charcoal `#15191C` text (`ink`), Bright Cyan `#00AEC5` accents (`accent`; cyan text on light
  backgrounds uses `accent-fg` `#00798A` for contrast), Electric Blue `#2563EB` buttons, links and the focus ring
  (`primary`, `link`), Vivid Purple `#7C3AED` secondary accents (`purple`) and Soft Cool Gray `#EEF1F4` panels
  (`surface-2`). White is for cards and forms only (`surface`), never the page background. Dark theme: Charcoal
  pages, slightly lighter cards (`#1C2125`), Off-White text, the same accents. The announcement bar, footer, category
  banner and compare bar use the fixed `charcoal` colors in both themes.
- Logo: `src/components/layout/logo.tsx` shows the client's charcoal logo in light mode and the white one in dark mode
  and on charcoal sections (files in `public/logo`).
- Type weights: body text is medium (500, set on `body`); labels, product names, nav and key figures are semibold;
  headings, prices and buttons are bold.
- Type: Manrope (headings) and DM Sans (body). `text-sm … text-4xl` = 14 / 16 / 18 / 24 / 32 / 48 / 72; `text-xs` = 12.
- Shapes: `.card` (white, `rounded-card-lg` 18px, 1px `line` border, `shadow-card`) for product, category and
  support cards; `rounded-card` (14px) for inputs and small panels; `rounded-pill` buttons; `shadow-soft` on hover.
- Buttons: `btn` plus `btn-primary` (Electric Blue), `btn-gradient` (blue to purple: Add to cart and Place order),
  `btn-outline`, or `btn-on-dark` (on charcoal sections).

## Demo guide

- **Theme toggle:** moon icon in light mode, sun icon in dark mode, in the header (also in the mobile menu). The first
  visit follows the system setting; the choice is remembered in `localStorage` (`lzzy-theme`) and applied before the
  first paint, so there is no flash. The logo follows the theme (charcoal on light, white on dark).
- **Search:** the search field in the charcoal announcement bar at the top of every page; press Enter or the search
  button to see the results at `/shop?q=…`. The header no longer has a search icon. The search panel with instant
  results (type two letters; arrow keys move through them) is still offered on the 404 page.
- **Product photos:** all 30 products ship with studio (`-1.webp`) and hover (`-2.webp`) images under
  `public/products/`, plus 9 category covers under `public/categories/`. The 9 PC component categories and the 8 Revision 3
  categories show an icon until their covers are added (prompts are in `scripts/image-prompts.md`). To replace a photo, drop a new WebP
  with the same name and restart `npm run dev` (see `scripts/image-prompts.md`).
- **Shop (`/shop`):** filters on the left (bottom sheet on mobile via “Filters”), sort top right, search box,
  active filter chips with “Clear all”, and page numbers with Previous / Next under the grid (12 products a page;
  the current page is highlighted). Every filter and the page are in the URL, e.g.
  `/shop?category=mice&stock=in&sort=price-asc&page=2`; copy it into a new tab and the same results load. Changing a
  filter or the sort goes back to page 1.
- **Product cards:** one card everywhere (home, shop, categories, deals, related products, wishlist): the photo with
  the wishlist heart on it at every screen size, brand, name, stars only when the product has reviews, the price,
  then **+ Compare** and **Add to cart**. Hover with a mouse for the second photo. Badges appear only when true (e.g.
  “Only 2 left”); there is no “Sold out” badge. Sold-out products are left out of listings and category counts;
  their product page, and their card in a wishlist, offer “Notify me” (email or `03XXXXXXXXX`).
- **Categories and deals:** `/categories` (Shop by Category) shows 26 categories in three groups (Peripherals, PC
  components, Accessories and more), each with its description and real count of in-stock products, including the 9 PC component categories (Processors
  (CPU), Motherboards, Graphics Cards (GPU), RAM / Memory, Storage (SSD / HDD), Power Supplies (PSU), PC Cases, CPU
  Coolers, Case Fans) and the 8 added in Revision 3 (PS5, Steering Wheels, Speakers, Power Banks, Chargers, Earbuds &
  Earphones, Smart Watches & Smart Bands, WiFi Routers). They have no products yet, so e.g. `/category/power-banks`
  shows a “No products … yet” message with **Shop all products**. In the `/shop` Category filter they come after the
  categories with products: press **Show all 26 categories**. **Deals:** the demo has no sale prices (the client adds real deals later, based
  on stock), so `/deals` shows “No deals are available right now…” with **Shop all products**, the home page has no
  Deal of the week, and the shop hides the “On sale” filter and the “Biggest discount” sort. To see deals again,
  give products a `sale` price in `src/data/catalogue-content.ts`: `/deals` then lists them with pagination, and the
  product named by `DEAL_OF_THE_WEEK_SLUG` (`src/data/catalogue.ts`) becomes the Deal of the week (countdown to
  Sunday midnight, Pakistan time). There is no brand browsing: the old `/brands` and `/brand/…` addresses redirect to
  `/shop`.
- **Compare products:** on any keyboard, mouse, headset, mousepad, controller, microphone, webcam or monitor card,
  press **+ Compare** (or **Add to compare** on the product page, under Order on WhatsApp). A bar appears at the bottom (a
  compact bar on phones; tap the arrow to see the products; it also stays on `/compare/view`) and the header shows **Compare (n)** (an icon with a
  count on tablets; phones reach it from the menu and the tray). Rules: one category at a time, 2 to 4 products, no duplicates, nothing out of stock. Try adding a
  headset while comparing mice: you are asked to clear the comparison first. Or start at `/compare`: pick a category
  in the dropdown, press **Add to compare** on 2–4 cards (✓ Added; press again to remove), then **Compare (n)**.
  `/compare/view` shows each product's image, stock, price (plus the original price and discount when on sale), the
  **Lowest price** label (by current selling price), wishlist heart, Add to cart and remove (×), then
  **Specifications** tabs: pick a tab (or use ← → Home End) to see that specification for every product (“Not
  specified” where a value is missing). **Show differences only** keeps the tabs whose values differ; **Clear all**
  empties the comparison. Desktop: four product columns, the tabs in one row and the values aligned under each
  product. Phones and tablets: swipe the product cards sideways (about two at a time, with dots), swipe the tabs, and
  read the values as a vertical list of cards in the same order. The selection is remembered in this browser (`lzzy-compare` in `localStorage`). Spec rows per category
  are in `src/config/compare.ts`.
- **Product page (`/product/keychron-k2-pro`):** click a thumbnail or swipe the image; hover the image to zoom; click
  it for full screen (← → keys, Escape); the full-screen view covers the whole page, header included. The quantity stepper stops at the stock (try `/product/logitech-mx-master-3s`,
  2 left). “Order on WhatsApp” opens a pre-filled message. Reviews tab: rating breakdown and a review form (in the demo
  it saves in this browser only and shows “Awaiting approval”). “Recently viewed” appears after you open a second product.
- **Cart:** the bag icon opens the mini-cart drawer (also “View cart” in the toast after adding). Remove an item and
  press **Undo** in the toast. The drawer, `/cart` and the checkout summary show subtotal and total, with
  “Delivery: Confirmed before dispatch” directly beneath the total (no delivery fee, no free-delivery bar).
- **Checkout (`/checkout`):** bank transfer only (no Cash on Delivery). **Place order · Bank transfer** stays disabled
  until you tick the box under the order summary (“I understand Cash on Delivery is not available…”). Try submitting
  empty, a phone like `12345`, then a valid `03001234567`; type “kar” in City and press Enter: Province fills in as
  Sindh (you can change it). Place order goes to `/order-success`, which shows the bank details (copy buttons) and
  **Send receipt on WhatsApp**. The page is headed **Complete your payment** and shows the client's Meezan Bank
  account (title, account number, IBAN, branch) from `BANK_DETAILS` in `src/config/site.ts`. NayaPay is left out
  until verified details arrive.
- **Stock simulator (`?debugStock=1`):** open any page with `?debugStock=1` (e.g. `/cart?debugStock=1`) to show a
  small panel bottom-left. Add a product to the cart, press “Leave 1” or “Sell out”: the cart shows what changed with
  an **Update my cart** button, and checkout blocks Place order until you accept. “Reset all stock” undoes it;
  `?debugStock=0` or × hides the panel.
- **Home page:** hero (three product photos, **Shop now** and **Explore PC components**), store promises, **Shop by
  category** tiles, **Featured products** (the chips filter them by category), Deal of the week (only while a product
  is on sale), new arrivals, then
  **Build your setup**: untick an item and watch the total change, then add the rest in one click. Below that
  customer reviews (arrow buttons or swipe) and the newsletter form (try `bad@x`, then a real address).
- **WhatsApp:** the green button bottom right (every page except cart and checkout, which have their own) opens a
  chat that includes the page you were on. The number is `WHATSAPP_NUMBER` in `src/config/site.ts` (0327 6644558).
  The same file holds the email (lzzytechpk@gmail.com), phone and the socials (`SOCIALS`) used in the footer,
  `/contact`, `/about` and the structured data: Instagram and Facebook are linked; YouTube and TikTok show as icons
  without links until their official URLs are added there.
- **Wishlist (`/wishlist`):** heart a few products, then open the heart icon in the header (on every screen size;
  on phones it sits where the compare icon is on tablets). “Add N in stock to cart” adds everything available; “Clear wishlist” has Undo.
- **Contact (`/contact`):** details on the left with the blue **Chat on WhatsApp** card, the form on the right.
  Submit empty to see the messages, then fill it in: the confirmation offers to send the
  same message on WhatsApp. Also `/about`, `/faq` (open answers with Enter or Space) and a custom 404 at any unknown
  URL, e.g. `/nothing-here`.
- **Support menu and policies:** “Support” in the header opens on hover or click (Enter/Space, Escape closes) with
  Privacy policy, Shipping policy, Terms and conditions, Return policy and Contact; the phone menu has the same five
  links. The policy pages (`/privacy`, `/terms`, `/shipping`, `/returns`) carry the client's text; the footer Help
  column links Shipping policy and Return policy. Each policy page has an intro with the last-updated date, one
  numbered card per section and, from 1280px, an “On this page” list. The old `/shipping-returns` redirects to `/shipping`.
- **SEO and sharing:** `/sitemap.xml`, `/robots.txt`, and the social preview images at `/opengraph-image` and
  `/product/keychron-k2-pro/opengraph-image` (name, brand and price on the charcoal brand card).
- **Motion:** smooth scrolling (Lenis), sections that slide in as you scroll, the header hiding while you scroll down, the “At a glance”
  numbers counting up on product pages, the story panels lighting up on desktop, the product thumbnail flying to the
  cart, and cards rearranging when you change sort or filters. Turn on “reduce motion” in your OS to see the calm
  version (no movement).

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
alt text on every image, 44px tap targets) and with the keyboard only (skip link, visible focus ring on every
stop, focus kept inside drawers and returned on Escape). No console errors or hydration warnings.

Revision 2 (compare, pagination, empty states, PC categories) was checked with axe-core (WCAG 2.1 AA, light and
dark, desktop and 375px) and for sideways scroll at 375, 1024, 1280 and 1440px with four products in the comparison.
Revision 3 (phone wishlist, lightbox, comparison layout, 8 categories) was checked the same way at 375, 390, 768,
1024, 1280 and 1440px. Revision 4 (white and Graphite colours, heavier type) was checked with an audit of the
colour and weight of every visible text element on 27 page views, axe-core in light and dark on 25 page views plus
the lightbox, mobile menu, search, cart drawer and toast, and for sideways scroll on 14 routes at the same six
widths. Revision 5 (the redesign) was checked with an 84-check functional suite at 375, 768 and 1440px (theme switch
and memory, logos per theme, the announcement-bar search, the product card rules, sold-out products left out of
listings and counts, Shop by Category counts, footer links, every compare function, the contact form and WhatsApp
number, the support pages, checkout and the order-placed page), 20 layout checks of the search field and footer at
320–1440px, axe-core in light and dark on 31 page views plus the lightbox, mobile menu, 404 search, cart drawer and
toast, and for sideways scroll on 20 routes at 375, 768, 1024 and 1440px. The Lighthouse table above was measured
before revision 2.

## Handover test checklist

1. `npm install`, then `npm run dev` and open http://localhost:3000 (or `npm run build` then `npm start`).
2. Toggle the theme in the header (moon / sun), reload: no flash, choice remembered, the logo switches with it.
3. Home: search “headset” in the announcement bar, scroll for the reveals, filter **Featured products** with the
   chips, untick an item in **Build your setup** and add the rest.
4. `/shop`: filter by category and price, sort, go to page 2 with the page numbers, copy the URL into a new tab
   (same results).
5. `/product/logitech-mx-master-3s`: zoom, lightbox, quantity stops at 2, **Order on WhatsApp** message.
6. Add to cart: the thumbnail flies to the bag and the drawer opens from the toast; remove an item and press Undo.
7. `/cart?debugStock=1`: press “Sell out” on a cart item, see the stock alert, accept the update.
8. `/checkout`: Place order is disabled until the bank transfer box is ticked; submit empty, then a wrong phone, then
   valid details (City and Province); place the order and check the bank details and WhatsApp receipt link on
   `/order-success`.
9. Heart two products, open `/wishlist`, add both to the cart; open each **Support** link, `/faq` and an unknown
   URL (404).
10. Compare: add three mice with **+ Compare**, try adding a headset (blocked), open **Compare (3)**, switch
    specification tabs, turn on **Show differences only**, remove one product, then **Clear all**.
11. On a phone (or 375px in DevTools): menu, the search field, the wishlist heart in the header and on every card photo,
    filters bottom sheet, sticky order summary, WhatsApp button, the compare bar, and on `/compare/view` the product
    carousel, the sideways tabs and the value cards (the page itself never scrolls sideways).
12. Turn on “reduce motion” in the OS and reload: no smooth scroll, no autoplay, nothing hidden.

## Frontend-only boundary

No backend, database, authentication, payment gateway, email or shipping integration. Payment is bank transfer
only (receipt sent on WhatsApp); there is no Cash on Delivery. Forms validate and store locally. All catalogue content is demo data; no brand partnership is implied.
