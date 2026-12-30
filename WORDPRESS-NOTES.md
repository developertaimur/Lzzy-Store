# WordPress + WooCommerce conversion notes

`lzzy-store` is a frontend-only Next.js demo of the Lzzy Tech store. It is built so that every page, data field and
animation maps onto **WordPress + WooCommerce on Hostinger**. This file is the porting guide and is updated in the
same commit as every change (see the changelog at the end).

Status legend: ✅ built in the demo (phase number in brackets). All eight phases are complete. **Client revision 1**
(2026-12-17, marked R1) is applied on top: bank transfer only (no Cash on Delivery), Province at checkout, no
free-delivery or 7-day replacement claims, Karachi address, Support dropdown, and the client's four policy pages. See
“Support menu, footer and policy pages” below, §6 and the changelog. **Client revision 2** (2026-12-18, marked R2)
follows: the client's confirmed bank account, email, phone and socials; “Delivery: Confirmed before dispatch” under
every Total; no brand browsing (Brands removed from the menu, footer, home, shop filters, sitemap; `/brands` and
`/brand/…` redirect to `/shop`); a deals empty state; numbered shop pagination; 9 PC component categories; and the
**Product comparison** module (`/compare`, `/compare/view`). See “Product comparison”, “Shop pagination”, “PC
component categories”, §6 and the changelog. **R2 confirmation** (2026-12-18): no demo sale prices (deals empty
state live), no brand count on `/about`, sentence case for every label (e.g. “Clear all”, “Shop all products”,
“Compare products”); Accessories stays out of compare, PC categories stay empty, the bottom compare bar and the
Compare hero buttons are confirmed. **Client revision 3** (2026-12-29, marked R3): no “demo store” notices anywhere,
the wishlist heart on phones (header and product cards, where the compare icon and “Add to compare” were), the
product-image lightbox now covers the whole page on desktop, a redesigned comparison page (phones: product carousel,
specification tabs, one card per product; desktop: four columns, tabs, values aligned under each product), and 8 new
top-level categories. See “Product card”, “Product comparison”, “New categories (R3)” and the changelog.
**Client revision 4** (2026-12-29, marked R4, visual only; its colours are replaced by R5): the Graphite + Pure White
colour system (no warm ivory surfaces), Muted Olive primary buttons, links and selected states, Stone Gray borders, Pure White text on every
Graphite section including the footer, no category icon in the category hero, a Graphite “Build your setup” panel
and heavier text weights. Layout, copy, data and behaviour are unchanged. See the changelog.
**Client revision 5** (2026-12-30, marked R5): the redesign in `requirment/Lzzy Tech Redesign.pdf` with the client's two
logo files. The master palette replaces the R4 colours everywhere, product cards included: Off-White pages, Charcoal
text and dark surfaces, Bright Cyan accents, Electric Blue actions and links, Vivid Purple secondary accents and Soft
Cool Gray panels (see “Colour system (R5)”); the client's logos in both themes; a product search field in the
announcement bar; a new homepage (light hero with real product photos, category tiles, featured products with
category chips); one shared product card with the heart on the image at every size; a redesigned Shop by Category
page; the compare page and bar in the new palette; redesigned Shipping, Terms, Privacy, Returns and Contact pages; a
new footer (no Brands, no Track your order, YouTube and TikTok icons without links until the official URLs arrive);
sold-out products left out of listings. Catalogue, checkout, bank transfer, policies, compare logic, cart, wishlist
and routes are unchanged. Five background images named in the PDF have not been supplied yet: see “Background images
(R5)”.

**Design tokens.** All colors, type sizes, radii and shadows are defined once in `src/app/globals.css`: theme colors
as `--lz-*` CSS variables (`:root` = light, `.dark` = dark) and Tailwind 4 tokens in `@theme`. For a **block theme**,
copy the palette, font sizes and radii into `theme.json` (`settings.color.palette`, `settings.typography.fontSizes`)
and keep the `:root` / `.dark` variable block in `style.css` for the dark theme. For a **classic theme**, copy the
variable block into `style.css` and reuse the Tailwind classes by compiling Tailwind against the PHP templates.

**Colour system (✅ R5).** From `requirment/Lzzy Tech Redesign.pdf` (“Master colour palette”). It applies to every
page, product cards included (the PDF's product-card values `#06B6D4` and `#F1F5F9` are not used: client decision).
Tailwind's default colours are switched off in `globals.css` (`--color-*: initial`), so only these tokens exist.
Small text passes WCAG AA (4.5:1) in both themes; the adjusted text values below exist only for that reason.

| Role | Light | Dark | Token / class | Where |
|---|---|---|---|---|
| Page background | Off-White `#F7F4F1` | Charcoal `#15191C` | `bg` | Every page. Pure white is no longer a page background. |
| Cards, form surfaces | White `#FFFFFF` | `#1C2125` | `surface`, `.card` | Product, category, support and checkout cards, drawers, menus. `.card` = 18px radius, 1px border, soft shadow. |
| Subtle panels | Soft Cool Gray `#EEF1F4` | `#252B30` | `surface-2` | Product image tiles, toolbars, hover rows, loading shapes. |
| Borders, dividers | `#DDE2E7` | `#2F363C` | `line` | All 1px borders (Soft Cool Gray itself is too faint as a border on white). |
| Text | Charcoal `#15191C` | Off-White `#F7F4F1` | `ink` | Headings, body copy, prices, labels. |
| Supporting text | `#5A626C` | `#A3ABB4` | `muted` | Counts, dates, hints, captions (5.4:1 and 6.2:1). |
| Primary actions | Electric Blue `#2563EB`, white label (5.2:1); hover `#1D4ED8` | same | `primary`, `.btn-primary` | Buttons, current page in pagination, checkboxes and radios, focus ring. |
| Main buying actions | Electric Blue → Vivid Purple gradient, white label | same | `.btn-gradient` | Add to cart (cards and product page), Place order. |
| Links | Electric Blue `#2563EB` | `#5B9BF8` | `link`, `.link-underline` | Text links, policy links, active nav item, active product tab. Electric Blue is 3.4:1 on Charcoal, so dark mode uses a lighter blue for text. |
| Brand accent | Bright Cyan `#00AEC5` (fills, icons, stars, bullets); cyan **text** on light uses `#00798A` (4.7:1) | `#00AEC5` | `accent`, `accent-fg`, `.eyebrow`, `.icon-tile`, `.heading-marker` | Eyebrows, heading highlights (“Shop by **category**”), selected states (compare, chips, toggles), icon tiles, the bar beside section headings, rating stars, the lowest-price label. `#00AEC5` is 2.4:1 on Off-White, so it is never text on a light surface. Text on a cyan fill is Charcoal (6.6:1). |
| Secondary accent | Vivid Purple `#7C3AED` | text `#A78BFA` | `purple`, `purple-fg`, `.icon-tile-purple` | Cart count badge, discount badge, checkout step squares, some support icons, the compare bar's Compare button, the gradient's end. |
| Charcoal sections | `#15191C`; cards `#1F252A`; lines `#333B42` | same | `charcoal`, `charcoal-2`, `charcoal-line` | Announcement bar, footer, category banner, compare bar, toasts, lightbox, about banner. White text, cyan accents, Electric Blue buttons (`.btn-on-dark`). |
| Status | sale / low stock `#B91C1C`, success `#166534` | `#F87171`, `#4ADE80` | `sale`, `success` | Functional only: errors, “Only N left”, the saved heart, the order-placed check. WhatsApp buttons keep the green WhatsApp icon; the floating WhatsApp button stays green. |

Dark mode (PDF “Dark theme layout”): Charcoal surfaces, Off-White text, the same accents. The charcoal product page
is simply the product page in dark mode; light mode keeps the bright theme. The toggle shows a moon in light mode and
a sun in dark mode and is saved in `localStorage` (`lzzy-theme`), falling back to the system setting. WordPress: copy
both variable blocks (`:root`, `.dark`) into `style.css`, or the light values into `theme.json`
`settings.color.palette` plus the `.dark` block.

**Logo and icons (✅ R5).** The client's files are used unchanged: `public/logo/lzzy-tech-logo.png` (charcoal + cyan,
light theme) and `public/logo/lzzy-tech-logo-white.png` (white + cyan, dark theme and Charcoal sections such as the
footer). `src/components/layout/logo.tsx` renders both and hides one per theme; it clips only the transparent margin
of the 2172 × 724 canvas, so the artwork is not cropped, stretched or boxed. If transparent replacement files arrive
on a different canvas, update `ART` in that file. The favicon (`src/app/icon.svg`, copy in `public/logo/favicon.svg`),
the Apple icon (`src/app/apple-icon.png`) and a 512px site icon (`public/logo/lzzy-tech-icon-512.png`) show the
logo's own mark in its new colours: white strokes and cyan bars on Charcoal. Open Graph cards use the white logo on
Charcoal (`src/lib/og.tsx`). The old olive logo files were removed, and the folder is `public/logo` because `/brand/…` addresses redirect to `/shop` (old brand pages). WordPress: Appearance → Customize → Site
Identity → Logo (charcoal version) and Site Icon (the 512px PNG); print the white logo in the footer and swap to it
in dark mode (`.dark` class on `<html>`).

**Background images (R5, files not supplied yet).** The PDF names five background images that are not in
`requirment/`. They were not recreated and not cut out of the PDF mockups (the PDF only holds low-resolution copies).
Each slot is already wired: put the file in `public/backgrounds/` with the name below (`.webp`, `.avif`, `.jpg`,
`.jpeg` or `.png`) and rebuild (or restart `npm run dev`). Until then the palette fallback shows. `next.config.ts` lists
the files once at build time and passes them to `src/lib/backgrounds.ts` (`LZ_BACKGROUNDS`), so there are no broken
requests, and dynamic pages such as `/shop` get the images too (on Vercel, server functions cannot read `public/`
at request time).

| File | Where | Fallback now |
|---|---|---|
| `announcement-bar.*` | Top bar (cyan left, purple right, white delivery and warranty text). `bg-cover bg-center`: keeps its proportion, crops at the sides, never stretches | Charcoal |
| `airy-gradient.*` | Home hero, Shop by Category intro, the five support page intros (faded to 20% in dark mode) | Off-White → Soft Cool Gray gradient |
| `category-banner.*` | Category page banner (dark RGB), under a Charcoal scrim so the white title stays readable | Charcoal |
| `footer.*` | Decorative layer behind the footer content (`bg-cover bg-bottom`) | Charcoal |
| `compare-bar.*` | Sticky compare bar (white text on top) | Charcoal |

WordPress: Additional CSS `background-image` on the same blocks, or a Cover block per section.

**Sold-out products and card badges (✅ R5).** The PDF says the store must not list unavailable products, so products
with no stock are left out of every listing (shop, categories, deals, home, new arrivals, related products, recently
viewed, the compare selector) and out of category counts (`isListed()` in `src/lib/api.ts`). Their product pages,
cart and wishlist entries and saved comparisons still work; a sold-out product in the wishlist shows “Notify me”.
WordPress: WooCommerce → Settings → Products → Inventory → **Hide out of stock items from the catalog**. Card badges
show only when true (`src/lib/badges.ts`): Bestseller = product tag `bestseller`; New = published in the last 30
days; discount = a real sale price; “Only N left” = stock at or below the low-stock threshold (5). There is no “Sold
out” badge. Right now no demo product is new, on sale or tagged, so only “Only N left” appears.

Type weights (R4, unchanged in R5; families and sizes unchanged): body text is **medium (500)**, set once on `body`, so nothing on the
site is lighter than medium (descriptions, filters, form fields, product details, footer links). Form labels, product
names, navigation, text links, chips and key figures are **semibold (600)**; headings, prices and buttons stay **bold
(700)**. WordPress: `body { font-weight: 500 }` in `style.css` (block theme: `styles.typography.fontWeight` in
`theme.json`). Both fonts are variable, so no extra font files are needed.

---

## 1. Page → WordPress mapping

| Demo route | Status | WordPress / WooCommerce equivalent | Notes |
|---|---|---|---|
| `/` | ✅ (6, 7, R4, R5) | Static front page → `front-page.php` (classic) or `templates/front-page.html` (block theme) | Sections become template parts: hero, trust strip, featured, categories, deal banner, new arrivals, “Build your setup” bundle, reviews, newsletter (the brand strip was removed in R2). See “Home page” below. R4: “Build your setup” is a Graphite panel with white text; its product cards are a shade lighter (`charcoal-2`) with a subtle white border (olive once ticked), white image tiles, Muted Olive checkboxes and a Muted Olive “Add N items to cart” button. **R5:** rebuilt from the PDF homepage mockup (see “Home page”): light hero with three real product photos, trust row, **Shop by category** tiles, **Featured products** with category chips, then the deal (only when one exists), new arrivals, “Build your setup” (a white card now), reviews and newsletter. |
| `/shop` | ✅ (3, R2, R5) | Shop page → `woocommerce/archive-product.php` / `archive-product.html` | Filters live in the URL (see “Shop filters” below). Block theme: **Product Collection** block + **Product Filters** block (category, price, stock status, attribute, active filters; **no brand filter** since R2). Classic theme: the same widgets in a sidebar; a bottom-sheet wrapper on mobile is ~40 lines of JS. R2: numbered pages instead of “Load more” (see “Shop pagination”). R3: the Category filter lists all 26 categories, the ones with products first and the empty ones behind “Show all 26 categories” (see “New categories (R3)”). R5: the shared product card (see “Product card”) in 2 columns on phones, 3 from 768px and 4 from 1536px; sold-out products are not listed (Hide out of stock items). |
| `/product/[slug]` | ✅ (4, R5) | `woocommerce/single-product.php` / `single-product.html` | WooCommerce's default product base is already `/product/`. Statically generated for all products. See “Product page” below. R5: palette only, structure unchanged: Add to cart uses the blue-to-purple gradient, the info rows have cyan icon tiles, the selected thumbnail has a blue border (cyan in dark mode). Dark mode is the charcoal product page from the PDF; light mode stays bright. |
| `/categories` | ✅ (3, R2, R3, R5) | Page using the **Product Categories List** block (or a custom page template looping `get_terms('product_cat')`) | R2: 18 categories, including the 9 PC component categories (see “PC component categories”). R3: 26, with the 8 new categories (see “New categories (R3)”). Show empty terms too (`hide_empty => false`). **R5:** redesigned from the PDF: an intro (“Shop by **category**” with three real product photos) and three groups with anchors, Peripherals (`#peripherals`), PC components (`#pc-components`) and Accessories and more (`#accessories-and-more`), from `CATEGORY_GROUPS` in `src/data/category-defs.ts`. Each card: a real product photo from the category on a plate (or the category's line icon), name, description and the real count of listed products, or “No products yet”. The footer's PC components link opens `/categories#pc-components`. WordPress: three Product Categories List blocks (or one loop per group by term IDs) under anchored headings. |
| `/category/[slug]` | ✅ (3, R4, R5) | `taxonomy-product_cat.php` / `taxonomy-product_cat.html` | Woo's default base is `/product-category/`. Changing it to `category` in Settings → Permalinks clashes with blog post categories; only do it if the site has no blog. Otherwise keep the default and add a redirect. R2: a category with no products shows “No products in {name} yet” with **Shop all products** and **All categories** buttons instead of the filter grid (classic: `woocommerce_no_products_found` action; block theme: the Product Collection block's “No results” inner blocks). R4: the Graphite hero is text only (breadcrumbs, CATEGORY label, title, description, product count). The large category icon on the right was removed and nothing replaces it. R5: the hero is a rounded Charcoal banner inside the page width (white title, description, product count); the dark RGB banner image goes in the `category-banner` slot (see “Background images (R5)”). Controls are recoloured only. |
| `/brands`, `/brand/[slug]` | ❌ removed in R2 | No brand pages | The client removed brand browsing. Both addresses 308-redirect to `/shop` (`next.config.ts`; WordPress: Redirection plugin or Rank Math → Redirections, `/brand/(.*)` → `/shop/`). Keep WooCommerce Brands for admin use only or leave it unused, and make the taxonomy non-public: `register_taxonomy_args` filter for `product_brand` → `public => false`, `publicly_queryable => false`, `show_in_nav_menus => false`; exclude it from the SEO sitemap. The brand name may still appear as plain text on the product page (no link). |
| `/deals` | ✅ (3) | Page with the **On Sale Products** block (or `[sale_products orderby="…"]`) + a “Deal of the week” template part | Sorting by discount % needs a small `pre_get_posts` / meta query or a computed meta field. The deal banner shows the on-sale product that has a sale **end date** (General tab → Schedule); the countdown reads `date_on_sale_to`. Confirmed after R2: the demo has **no sale prices**; the client sets real deals per product later (General tab → Sale price, optionally a schedule), based on stock. R2 empty state: when no product is on sale (`empty(wc_get_product_ids_on_sale())`) show only “No deals are available right now.” / “Explore our full product collection and find the right gear for your setup.” and a **Shop all products** button to the shop page, in the same card style as the other empty states (no deal banner, no grid). |
| `/cart` + mini-cart drawer | ✅ (5, R1, R2) | Cart page: **Cart block** or `[woocommerce_cart]`; drawer: **Mini-Cart block** or a custom drawer fed by cart fragments | Items, quantity, subtotal and total; no COD note, no free-delivery bar. R2: the line “Delivery: Confirmed before dispatch” sits **directly beneath the Total** in the drawer, the cart page and the checkout summary (§6, step 5). Cart button reads “Checkout”. |
| `/checkout` | ✅ (5, R1, R5) | Checkout page: classic `[woocommerce_checkout]` recommended (see §6) | Direct bank transfer (BACS) is the only gateway; required Province (`billing_state`); required “bank transfer, no COD” checkbox under the order summary; button “Place order · Bank transfer”, disabled until ticked. R5: colours and cards only, the same fields and behaviour: each step is a white card with its number in a Vivid Purple square, the order summary is a card, and Place order uses the blue-to-purple gradient (still disabled until the box is ticked). |
| `/order-success` | ✅ (5, R1, R2, R5) | Checkout endpoint `order-received` → `woocommerce/checkout/thankyou.php` | URL becomes `/checkout/order-received/{id}/?key=…`. BACS prints the bank details; add the “Send receipt on WhatsApp” button (§6, step 8). R2: section heading “Complete your payment”, the client's Meezan Bank account including the **branch** (§6, step 2). R5: filled green check with small cyan and purple dashes, the order number in Electric Blue under the heading, the bank details and “What happens next” (cyan numbered steps) side by side in one card, then the Send receipt on WhatsApp button (Electric Blue) and the order details card. Copy buttons and texts unchanged. |
| `/contact` | ✅ (7, R3, R5) | Page + forms plugin (WPForms / Fluent Forms / CF7) | Same fields and messages as `src/components/ui/contact-form.tsx`: name, mobile (PK format) or email (at least one), topic, optional order number, message. R3: the “Demo store: the form validates but does not send anything” line was removed from the page, so the live form **must** be wired to the forms plugin (the demo still only validates). Store JSON-LD (`ComputerStore`) via Rank Math Local SEO or a small `wp_head` snippet. R5: redesigned (see “Support pages (R5)”): the details on the left with a prominent Electric Blue WhatsApp card, the form in a card on the right. Phone, email, hours, address, fields, validation and the WhatsApp number are unchanged. JSON-LD `sameAs` lists only the profiles that have a URL. |
| `/wishlist` | ✅ (7) | Wishlist plugin page (`[yith_wcwl_wishlist]` or TI Wishlist) | noindex. “Add N in stock to cart” and “Clear wishlist” (with Undo) map to the plugin’s bulk actions. Header heart shows the count (plugin fragment). |
| `/compare` | ✅ (R2) | Custom page template `page-compare.php` (slug `compare`) | Comparison selection page: category dropdown + product cards with Add to compare. See “Product comparison” below. |
| `/compare/view` | ✅ (R2, R3, R5) | Child page `compare/view` with its own template, `noindex` | The comparison: R3 layout with a product carousel, specification tabs and one value card per product on phones; four aligned columns on desktop. Reads the visitor's selection (cookie / localStorage). See “Product comparison” below. R5: the palette from the PDF compare mockup: Off-White page, cyan selected states and specification heading, blue actions, cyan **Lowest price** label (from the real prices). The compare bar now also shows on this page; its Compare button scrolls to the comparison. |
| `/about`, `/faq` | ✅ (7, R1) | Normal pages (FAQ accordion: core **Details** block) | FAQ content lives in `src/config/faq.ts` (rewritten in R1 for bank transfer, shipping charges and the return policy); FAQPage JSON-LD comes from Rank Math’s FAQ block or Yoast’s FAQ block. |
| `/privacy`, `/terms`, `/shipping`, `/returns` | ✅ (R1, R4, R5) | Four normal pages with the client's text; see “Policy pages” below | `/shipping-returns` (Phase 7) was split in two and now 308-redirects to `/shipping` (`next.config.ts`; WordPress: Rank Math / Redirection plugin). R4: like every Support page (FAQ, contact, about), the page intro band is Pure White with Graphite text (was ivory) and links are Muted Olive. R5: redesigned (see “Support pages (R5)”); the wording is unchanged. |
| 404 | ✅ (7) | `404.php` / `templates/404.html` | Search button (opens the search overlay), category pills and a “Popular right now” row (top-rated products). |
| WhatsApp floating button | ✅ (7) | Footer snippet or “Click to Chat” plugin | Bottom-right on every page except cart, checkout and order received (they have their own WhatsApp button). Message includes the current page URL. Hidden on phones while a toast is showing. |
| Header, footer, announcement bar | ✅ (1, R1, R3, R4, R5) | `header.php` / `footer.php` or `parts/header.html` / `parts/footer.html` | Nav from Appearance → Menus (classic) or Navigation block; “Support” is a parent item with five sub-items (below). Announcement text from the Customizer or an options field: “Delivery across Pakistan in 2–5 working days · Local warranty on every product” (no COD or free-delivery wording). R2: menu is Shop, Categories, Deals, **Compare (n)**, Support; on phones a compare icon with a count sits next to the wishlist and cart icons. R3: phones (below 640px) show the wishlist heart there instead (search, theme, wishlist, cart); the compare icon stays on tablets (640–1023px). The footer's bottom row is the copyright line only (the “Demo storefront…” disclaimer is gone; no empty space left). R4: every line of footer text is Pure White (headings, links, contact details, copyright); links show an olive underline on hover; the bottom row has 64px right padding so its text never sits under the WhatsApp button. Nav items are Graphite and semibold; the current page is olive with a 2px olive underline. Announcement bar text is white and semibold. **R5:** the announcement bar holds a real product search field (placeholder “Search products”, short enough for a 320px phone; GET `/shop?q=…`, button “Search”; WordPress: `<form role="search" action="/">` with `s` and a hidden `post_type=product`) with the delivery and warranty text beside it (phones: a short line above the field); the header's search icon was removed (logo left, nav centre, theme, wishlist and cart right). The logo follows the theme (see “Logo and icons (R5)”). Footer: see “Footer (R5)”. |
| Search overlay | ✅ (1, 2) | Product search `/?s=term&post_type=product` | Instant results (name, brand, category, price; arrow keys move through them): Store API `GET /wp-json/wc/store/v1/products?search=term&per_page=6`. In a classic theme use a small `admin-ajax`/REST endpoint, or a plugin such as FiboSearch. |
| Theme toggle (light/dark) | ✅ (1) | Same inline script printed in `wp_head` at priority 1 + the same toggle button | See `src/components/layout/theme-script.tsx`. Storage key `lzzy-theme`. |

**Support menu, footer and policy pages (✅ R1).** All in `src/config/site.ts`:

| Demo | WordPress |
|---|---|
| `MAIN_NAV`: Shop, Categories, Deals, **Compare**, **Support** (R1: the top-level “Contact” link was removed; R2: Brands removed, Compare added with the live count, e.g. “Compare (2)”) | Appearance → Menus “Primary”: a **Support** item (Custom Link `#`, or a non-clickable parent) with the five pages below as sub-items. Block theme: Navigation block submenu. The demo opens on hover or click, closes on Escape / outside click, and marks Support as current on any of its pages; in a classic theme copy the markup of `NavDropdown` (`src/components/layout/site-header.tsx`) and use a disclosure button (`aria-expanded`), not the ARIA menu role. |
| `SUPPORT_NAV`: Privacy policy `/privacy`, Shipping policy `/shipping`, Terms and conditions `/terms`, Return policy `/returns`, Contact `/contact` | The same pages as sub-items. Mobile menu: the same five links under an expandable “Support” row (`MenuGroup` in `mobile-menu.tsx`). |
| `FOOTER_NAV` Help: FAQ, Shipping policy, Return policy, Contact us, About · Legal: Privacy policy, Terms and conditions | “Footer” menus (one per column). Footer and Support menu point to the **same** pages: no duplicates. **R5:** Shop: All products, Categories, PC components (`/categories#pc-components`), Deals · Help: FAQ, Shipping policy, Return policy, Support (`/contact`) · Legal: Privacy policy, Terms and conditions. No Brands and no Track your order (there is no tracking page). |
| `CONTACT.address` = “Karachi, Pakistan” (Lahore address removed); `CONTACT.city` = “Karachi”. R2: `CONTACT.email` = lzzytechpk@gmail.com, phone and WhatsApp 0327 6644558 (`phoneHref` `tel:+923276644558`, `WHATSAPP_NUMBER` `923276644558`) | WooCommerce → Settings → General → Store address: city Karachi, country Pakistan; footer contact block prints city and country only. Rank Math Local SEO / `ComputerStore` JSON-LD: `addressLocality` Karachi, `paymentAccepted` “Bank transfer”, `sameAs` = the two social URLs. Store email and phone: WooCommerce → Settings → Emails (“From” address) and the footer / contact page; every WhatsApp button uses the same number. |
| `SOCIALS`: Facebook `https://www.facebook.com/lzzytechpk/`, Instagram `https://www.instagram.com/lzzytechpk/` (R2: confirmed handle) | Footer “Follow us” icon links (`target="_blank"`, `rel="noopener noreferrer"`, labelled “Lzzy Tech on Facebook (opens in a new tab)”). Also add both URLs to the SEO plugin's social profiles. **R5:** order Instagram, Facebook, YouTube, TikTok. YouTube and TikTok show their icons **without a link** (`href: null`, no `#` or placeholder) until the client sends the official URLs; screen readers hear “Lzzy Tech on YouTube, link coming soon”. Add the URLs in `SOCIALS` and they become links. |

**Policy pages (✅ R1).** Text is the client's, from `requirment/*.docx` (R5: shown in the support page layout below,
wording unchanged). Create them as normal WordPress pages with the same slugs:

| Demo route | Source | WordPress |
|---|---|---|
| `/privacy` | Privacy Policy.docx | Page “Privacy policy”; set it in **Settings → Privacy** (WooCommerce links it at checkout). |
| `/terms` | Terms and conditions.docx | Page “Terms and conditions”; set it in **WooCommerce → Settings → Advanced → Terms and conditions** (WooCommerce links it under the place-order button). |
| `/shipping` | Shipping Policy.docx | Page “Shipping policy”, slug `shipping`. Delivery time comes from `SHIPPING.deliveryDays`. |
| `/returns` | Return Policy.docx | Page “Return policy”, slug `returns`. |
| `/shipping-returns` | — | 301/308 redirect to `/shipping` (Redirection plugin or Rank Math → Redirections). |

**Support pages (✅ R5).** PDF section 12, for Shipping, Terms, Privacy, Returns and Contact only (`src/components/
support/`). `SupportIntro`: breadcrumb, SUPPORT or LEGAL label, heading with its last words in cyan (“Shipping
**policy**”, “Talk to a **real person**”), the intro, the existing “Last updated 17 December 2026” line with a calendar
icon, and a line-icon illustration on the right from 768px (truck, document check, shield, parcel, headset). Every
numbered section is a white card with a small cyan or purple icon tile (`SupportSection`); headings, anchors
(`#delivery-coverage` …), wording, lists and order are unchanged, and the icons are decoration only. Shipping shows
the four order steps as a step flow with the exact sentences (`OrderSteps`) and two existing sentences as notes;
Returns uses two columns on desktop with “No return for change of mind” and “Refund policy” across both; Shipping,
Terms and Privacy show an “On this page” list of the sections beside the cards from 1280px. Contact: see the `/contact`
row. The floating WhatsApp button stays. WordPress: a pattern per card (Group block: icon, heading, content) or an ACF
repeater; the step flow is a four-column Group; “On this page” is a list of anchor links.

**Footer (✅ R5).** `src/components/layout/site-footer.tsx`, Charcoal in both themes with white text, cyan headings
bars and hovers, purple only as a secondary accent. Columns: the white logo, the tagline “Your Setup. Your Standard.”,
“Premium gaming peripherals, PC components and tech accessories in Pakistan.” and the four social icons (see
`SOCIALS`) · Shop · Help · Legal · Contact (Karachi, Pakistan; the email; WhatsApp support). Desktop column widths
2.2 : 1 : 1 : 1 : 1.4, so the email fits on one line; phones: two columns. Bottom row: “© {year} Lzzy
Tech. All rights reserved.”, a “Bank transfer only” pill and “Secure & reliable shopping” (one row from 1024px,
stacked below), with 64px right padding for the WhatsApp button. The optional `footer` background image is a separate layer behind everything (see “Background
images (R5)”). No Brands, no Track your order, no phone or hours in the footer (they stay on the contact page).

**Shop filters (✅ Phase 3).** The demo keeps every filter in the URL so a filtered view can be shared. Mapping to
WooCommerce query args (classic theme) / Store API params (headless):

| Demo URL param | WooCommerce (PHP) | Store API |
|---|---|---|
| `q=keyboard` | `s=keyboard&post_type=product` | `search=keyboard` |
| `category=mice,keyboards` | `product_cat=mice,keyboards` | `category=mice,keyboards` |
| `min=2000&max=20000` | `min_price=2000&max_price=20000` | `min_price` / `max_price` (minor units) |
| `stock=in` | `filter_stock_status=instock` (Product Filters block) | `stock_status[]=instock` |
| `sale=1` | use the On Sale block / `post__in=wc_get_product_ids_on_sale()` | `on_sale=true` |
| `connectivity=Bluetooth` | `filter_connectivity=bluetooth` (+ `query_type_connectivity=or`) | `attributes[0][attribute]=pa_connectivity&attributes[0][slug][]=bluetooth` |
| `colour=Black` | `filter_colour=black` | `attributes[1][attribute]=pa_colour&attributes[1][slug][]=black` |
| `sort=price-asc` | `orderby=price` (`price-desc`, `date`, `rating`, `popularity`) | `orderby=price&order=asc` |
| `page=2` (page numbers, R2) | `/page/2/` (`paginate_links()`) | `page=2&per_page=12` |

Facet counts come from `getCollectionData(scope)` (Store API `/products/collection-data`). Filters apply instantly
with no reload (history.replaceState); a server request with the same URL renders the same results, so links and
the back button work. R2: the `brand` filter and its chips were removed (the old `?brand=` parameter is ignored).
While nothing in the current scope is on sale (`facets.onSale === 0`) the **On sale** checkbox and the **Biggest
discount** sort option are hidden (kept only if already selected in the URL, so they can be undone). In WordPress:
print the on-sale filter / `orderby` option only when `wc_get_product_ids_on_sale()` intersects the current query.

**Shop pagination (✅ R2).** “Load more” was replaced by numbered pages under the grid on `/shop`, `/category/…` and
`/deals`, on desktop and mobile (`src/components/shop/pagination.tsx`): Previous · 1 … 4 **5** 6 … 9 · Next (first,
last and the pages next to the current one; the current page is filled and has `aria-current="page"`; Previous /
Next are disabled at the ends), then “Page 5 of 9”. The status line reads “Showing 13–24 of 30 products”. Page links
are real links that keep the category, search, filters and sort (`?category=mice&sort=price-asc&page=2`); clicks load
the page without a reload, scroll back to the grid and move focus to the first product. Changing a filter, the sort
or the search goes back to page 1; a page number past the end shows the last page. **WordPress:** classic theme →
`woocommerce_pagination()` (template `loop/pagination.php`, which calls `paginate_links()` and keeps the current
query args); pass `'prev_text' => 'Previous'`, `'next_text' => 'Next'`, `'mid_size' => 1`, `'end_size' => 1` via the
`woocommerce_pagination_args` filter. Block theme → **Query Pagination** block (Previous, Page numbers, Next) inside
Product Collection. 12 per page: `loop_shop_per_page` filter (classic) or the Product Collection “Items per page”.
Result line: core `woocommerce_result_count`. WordPress returns 404 for a page past the end, unlike the demo.

**Product card (✅ Phase 3, layout replaced in R5: see below)** → `woocommerce/content-product.php`. Main image + first gallery image on hover (mouse
only), wishlist heart, sale % / “Only N left” / “Sold out” badges, slide-up “Add to cart” bar on desktop, round
add button on touch, “Notify me” when out of stock. Add to cart respects stock (WooCommerce does the same
server-side) and is announced in an aria-live toast. **R3 (phones, below 640px):** the heart leaves the image corner
and the row under the price shows a wishlist toggle (the header's heart icon + “Add to wishlist” / “Saved”) where
“Add to compare” sits from 640px up, so each phone card has one wishlist control and no compare button (phones add
to compare from the product page). In PHP print both and switch them with the same media query.
**R5 (replaces the Phase 3 and R3 layouts):** one card everywhere (home featured, new arrivals, shop, category,
related products; `src/components/product/product-card.tsx`): white rounded card with a subtle border and soft
shadow; a square image area (the real photo, `object-contain`, second photo on hover with a mouse); the wishlist heart
at the top right of the image on **every** screen size; then brand, name, the star rating only when the product has
reviews, the PKR price, and two buttons: “Compare” (outline, adds only this product; “Added” when selected; hidden
for Accessories and sold-out products as before) and “Add to cart” (blue-to-purple gradient). The buttons sit side
by side when the card is at least 232px wide (a container query) and stack on narrower cards. Badges: see “Sold-out
products and card badges”. In PHP: `content-product.php` with the same order; a `@container` rule or two CSS classes
for the button row.

**Product page (✅ Phase 4)** → `single-product.php` (classic) or `single-product.html` (block theme):

| Demo part | WooCommerce |
|---|---|
| Gallery: swipe, thumbnails, hover zoom, lightbox | Built in. In `functions.php`: `add_theme_support('wc-product-gallery-zoom')`, `'wc-product-gallery-lightbox'`, `'wc-product-gallery-slider'`. Restyle the thumbnails with the same classes. **R3:** the demo lightbox is rendered at the end of `<body>` (a React portal), not inside the gallery column: that column is `position: sticky` from 768px, and a sticky (or transformed) element is its own stacking context, so the header, the buy box buttons and the WhatsApp button were painted over the open lightbox. WooCommerce's PhotoSwipe markup is already printed in `wp_footer`; keep it there and never move it into a sticky or transformed wrapper. |
| Title, brand (plain text only since R2, never a link), rating link, price, saving badge | `woocommerce_single_product_summary` hooks (title 5, rating 10, price 10). Saving badge: filter `woocommerce_get_price_html`. |
| Stock line (in / “Only N left” / out) | `woocommerce_get_stock_html` filter; low stock uses the product’s Low stock threshold (5). |
| Quantity stepper capped at stock | Core quantity input already sets `max` to stock; add the −/+ buttons with ~20 lines of JS. |
| Add to cart | Core add-to-cart form. (The Phase 4 “Buy now, pay on delivery” button was **removed in R1**; do not add a buy-now button.) |
| Order on WhatsApp | `wa.me` link built from the product title, quantity and permalink (see `src/lib/whatsapp.ts` for the message format). |
| Delivery / bank transfer / warranty list | Static template part; warranty from the `warranty` custom field. R1: no COD, no free-delivery threshold, no 7-day replacement row. Price note: “Price includes tax. Delivery charges are confirmed before dispatch.” |
| Tabs: Description, Specifications, Reviews | Core tabs via `woocommerce_product_tabs`: rename “Additional information” to “Specifications”. Specifications = product attributes. |
| Reviews: breakdown, verified buyer, form | Core reviews (`comments.php` in the WooCommerce templates). “Verified owner” label is core (Settings → Products → Reviews). The demo form saves to this browser only; WordPress saves it as a pending comment. R3: the on-page “Demo: …” note is gone; a submitted review shows “Awaiting approval” and “Your review has been submitted and is awaiting approval”, matching WooCommerce's moderation message. |
| “At a glance” numbers, story panels | ACF fields `highlights` and `story` (§2), rendered after the summary. |
| You may also like | Core related products (`woocommerce_output_related_products_args`: 4 columns). |
| Recently viewed | Core **Recently Viewed Products** block, or a cookie list (`woocommerce_recently_viewed` is set by the Recently Viewed widget). |
| Product + BreadcrumbList JSON-LD | WooCommerce prints Product schema; Rank Math / Yoast add BreadcrumbList. Disable duplicates in the SEO plugin. |
| Notify me (out of stock) | Back In Stock Notifier plugin form in place of the add-to-cart form. |
| Add to compare (R2) | Outlined button under Order on WhatsApp: “Add to compare” / “Added to compare” plus “n of 4 selected · Compare (n)”. Only for comparable categories and in-stock products. See “Product comparison”. |

## 2. Field mapping (`WooProduct` → WP admin)

The demo's types in `src/types/woo.ts` ✅ mirror the WooCommerce REST API v3 product object, so the headless route
needs no data reshaping. The 30 demo products live in `src/data/catalogue-content.ts` (copy) and are turned into Woo
objects by `src/data/catalogue.ts`, which also derives what WooCommerce calculates itself (ratings, related ids,
term counts). To import them into WooCommerce, export `products` to CSV and use Products → Import.

| Field | Where it is set in WP admin |
|---|---|
| `id`, `slug`, `date_created`, `status` | Automatic / Publish box. Slug is the product permalink. |
| `name` | Product title. |
| `sku` | Product data → **Inventory** tab → SKU. |
| `type` | Product data dropdown (Simple / Variable). |
| `featured` | Star icon in Products list, or Publish box → Catalog visibility → "This is a featured product". |
| `short_description` | **Product short description** box (below the editor). HTML allowed. |
| `description` | Main editor. HTML allowed. |
| `regular_price`, `sale_price` | **General** tab. Woo stores prices as strings; `sale_price` is `""` when not on sale. The demo catalogue has no sale prices (every seed `sale: null`); the client adds real ones later. |
| `date_on_sale_to` | **General** tab → "Schedule" link under Sale price. Drives the countdown. |
| `manage_stock`, `stock_quantity`, `stock_status` | **Inventory** tab → "Track stock quantity", Quantity, Stock status. |
| `low_stock_amount` | **Inventory** tab → "Low stock threshold" (store default: WooCommerce → Settings → Products → Inventory). Set to 5. |
| `categories` | **Product categories** box. Category image + description: Products → Categories. |
| `tags` | **Product tags** box. |
| `brands` | **Brands** box (WooCommerce core). R2: used only as data (product title, search, plain text on the product page); no brand pages, filter or links. |
| `attributes` | **Attributes** tab. Create global attributes first under Products → Attributes (e.g. Connectivity, Switch type, DPI) so they can be used as shop filters. Tick "Visible on the product page". |
| `images` | **Product image** (= `images[0]`, main) and **Product gallery** (`images[1]` is the hover image on cards). Alt text from the Media Library. |
| `average_rating`, `rating_count` | Calculated by WooCommerce from approved reviews. |
| `related_ids` | Calculated by WooCommerce (same category/tags). Manual control: **Linked Products** tab → Upsells / Cross-sells. |
| `meta_data.warranty` | Custom field (ACF text field `warranty`, or a native custom field). |
| `meta_data.story` | Custom field holding the story panels for the pinned product-page section. ACF repeater `story` with `title`, `body` (ACF Pro), or a JSON string in a plain meta field. |
| `meta_data.highlights` | Custom field for the 2–3 big numbers in the spec reveal (e.g. `26000` DPI). ACF repeater `highlights` with `label`, `value`, `suffix`, or a JSON string. |
| Attributes `pa_connectivity`, `pa_colour` | **Global** attributes (Products → Attributes: "Connectivity" with terms Wired / 2.4 GHz wireless / Bluetooth, "Colour" with Black / White / Grey / Olive). These are the shop filters. Every other spec row (DPI, switch type, warranty, in the box…) is a **custom product attribute** (id 0 in the API), shown in the Specifications tab. |

**Data layer (`src/lib/api.ts`) ✅.** Every page reads data through these functions only. Headless mapping:

| Function | WooCommerce endpoint |
|---|---|
| `getProducts(query)` | Store API `GET /products` with `category`, `brand`, `search`, `min_price`, `max_price`, `stock_status[]=instock`, `on_sale`, `attributes[][attribute]=pa_…&attributes[][slug]=…`, `orderby`/`order`, `page`, `per_page`, `include`. Prices from the Store API are in minor units (`prices.price` / 10^`currency_minor_unit`). |
| `getProduct(slug)` | Store API `GET /products?slug=…` (or REST v3 `GET /products?slug=…`) |
| `getCollectionData(scope)` | Store API `GET /products/collection-data?calculate_price_range=true&calculate_attribute_counts[]=…`. Its `onSale` count (products on sale in the scope) has no collection-data equivalent: read the `X-WP-Total` header of `GET /products?on_sale=true&per_page=1` (plus the scope's filters). |
| `getCategories()`, `getBrands()` | Store API `GET /products/categories`, REST v3 `GET /products/brands`. R2: `getBrand()`, `getBrands()` and the brand facet were removed (the `/about` brand count went too); brands live on only inside product data. |
| `getProductsByIds(ids)` | Store API `GET /products?include=…` (related products, wishlist, and since R2 the compare tray and table) |
| `getReviews(id)` | Store API `GET /products/reviews?product_id=…` |
| `getStock(ids)` | Store API `GET /products?include=…` (read `is_in_stock`, `low_stock_remaining`) or REST v3 `stock_quantity` |
| `createOrder(payload)` | Store API `POST /cart/add-item` per line, then `POST /checkout` with `payment_method: "bacs"` (**not** `"cod"` since R1) and `billing_address.state` = the province code (e.g. `SD`). The order comes back `on-hold`; the demo's `Order` has `paymentMethod: "bacs"`, `paymentMethodTitle: "Bank transfer"`, `status: "on-hold"`, `customer.province`, and no `deliveryFee` (`total` = products; shipping is added when confirmed). |

Sort options map to `orderby`: featured → `menu_order` (or a featured-first meta query), newest → `date`, price → `price`
(`order=asc/desc`), rating → `rating`, discount → custom (see `/deals` row above).

**Product images.** `ProductImage` shows the photo when `/public/products/<slug>-1.webp` (main) and `-2.webp` (hover)
exist, and a calm placeholder (category icon + name) otherwise. `npm run dev`/`build` regenerate
`src/data/image-manifest.ts` so missing files never 404. Prompts and the photo brief for every product are in
`scripts/image-prompts.md` ✅. All 30 products have both files (60 images) plus 9 category covers under
`/public/categories/<slug>.webp`. **WordPress mapping:** `<slug>-1.webp` → WooCommerce **Product image**
(featured); `<slug>-2.webp` → first **Product gallery** image (card hover / second gallery slide); category
covers → Products → Categories → Thumbnail. R2: the 9 PC component categories have no cover yet (the category icon
is shown); their prompts are in `scripts/image-prompts.md`.

**SEO (✅ Phase 8).** Every public page has its own title, description, canonical URL and matching Open Graph tags
(`pageMetadata()` in `src/lib/seo.ts`). Private pages (cart, checkout, order received, wishlist) are `noindex`.

| Demo | WordPress |
|---|---|
| `src/app/sitemap.ts` → `/sitemap.xml` (pages, categories, products, `/compare`; brands removed in R2) | Rank Math / Yoast sitemaps (enable product and `product_cat`; disable `product_brand`, tags and attachments). Leave `/compare/view` out (noindex). |
| `src/app/robots.ts` → `/robots.txt` (blocks cart, checkout, order received, wishlist, `?debugStock`) | SEO plugin robots editor. WooCommerce already sends `noindex` on cart, checkout and my account. |
| `src/app/opengraph-image.tsx` (brand card) and `product/[slug]/opengraph-image.tsx` (name, brand, price) | Default social image in the SEO plugin; products use their featured image. A dynamic price card needs a plugin or a small `og:image` endpoint, which is optional. |
| Product, BreadcrumbList, FAQPage, ComputerStore JSON-LD | WooCommerce prints Product; the SEO plugin adds BreadcrumbList, FAQ (FAQ block) and LocalBusiness. Remove duplicates. |
| Metadata in `<head>` for every visitor (`htmlLimitedBots` in `next.config.ts`) | Default in WordPress. |

**Home page (✅ Phases 6–7)** → `front-page.php`. Section by section:

| Demo section | WordPress |
|---|---|
| Hero (R5; the slider was removed) | Light hero from the PDF mockup: eyebrow “Level up your setup”, heading “Premium **gaming &** PC gear in Pakistan” (highlight in cyan), one line of text, **Shop now** (`/shop`) and **Explore PC components** (`/categories#pc-components`), and a collage of three real product photos. Content: `HERO` in `src/config/home.ts`. WordPress: a Columns block (Heading, Paragraph, Buttons; Gallery or three Images) over the `airy-gradient` background. |
| Trust strip (delivery, bank transfer, warranty, genuine products) | Columns block / template part. Content: `TRUST_ITEMS` (R1: COD and 7-day replacement items replaced). |
| Featured products (R5) | **Product Collection** block, “Featured products” (star in the product list), four columns, with category chips above it (“All” plus up to four categories that have featured products; the chips filter in place and announce the count). WordPress: a few lines of JS over the rendered cards, or one Product Collection per tab. |
| Shop by category (R5) | Six tiles from `HOME_CATEGORY_TILES`: Keyboards, Mice, Headsets, PC components, Monitors, Accessories. Each shows a real product photo from the category on a soft cyan or purple tile (PC components: a chip icon, linking to `/categories#pc-components`); “View all categories” links to `/categories`. WordPress: a Group per tile (Image + label) or the Product Categories List block with term images. |
| Deal of the week | Template part reading the on-sale product with a sale end date (see `/deals`). Print nothing when there is none: the demo currently has no sale prices, so the section is hidden. |
| New arrivals | **Product Collection** block, “Newest”. |
| Build your setup | ACF relationship field (products) + a small form: each ticked product posts to `?add-to-cart=ID` (or use a bundle plugin). Out-of-stock items are disabled. Content: `SETUP_BUNDLE`. |
| Brand strip | Removed in R2 (no brand browsing). |
| Reviews | Latest 4–5★ product reviews, one per product (`get_comments(['type' => 'review', 'number' => 30])` then filter). Carousel = native scroll-snap row with prev/next buttons, no autoplay. |
| Newsletter | Mailchimp for WP or MailPoet form. The demo validates and stores the address locally only (R3: the on-page “Demo store” note under the form was removed; nothing replaces it). |

**PC component categories (✅ R2).** Nine new **top-level** `product_cat` terms (not under a “PC Components” parent),
names and slugs exactly as the client listed them: Processors (CPU) `processors-cpu`, Motherboards `motherboards`,
Graphics Cards (GPU) `graphics-cards-gpu`, RAM / Memory `ram-memory`, Storage (SSD / HDD) `storage-ssd-hdd`, Power
Supplies (PSU) `power-supplies-psu`, PC Cases `pc-cases`, CPU Coolers `cpu-coolers`, Case Fans `case-fans`. In the
demo: `CATEGORY_DEFS` (`src/data/category-defs.ts`, with a short description each) and `CATEGORY_SLUGS`
(`src/data/catalogue-types.ts`). They are empty for now, appear on `/categories`, in the sitemap and in the compare
dropdown, and show the empty-category message. There is no PC builder.

**New categories (✅ R3).** From `requirment/Lzzy_Tech_Category_Additions.pdf`: eight more **top-level** `product_cat`
terms (Parent: None), names as the client wrote them: PS5 `ps5`, Steering Wheels `steering-wheels`, Speakers
`speakers`, Power Banks `power-banks`, Chargers `chargers`, Earbuds & Earphones `earbuds-earphones`, Smart Watches &
Smart Bands `smart-watches-smart-bands`, WiFi Routers `wifi-routers`. **Earbuds & Earphones** and **Smart Watches &
Smart Bands** are one category each: never split them into two terms. In the demo they are appended to
`CATEGORY_SLUGS` and `CATEGORY_DEFS`, with icons in `CATEGORY_ICONS` (`product-image.tsx`), cover prompts in
`scripts/image-prompts.md` and spec rows in `src/config/compare.ts` (any value a product does not have shows “Not
specified”). Like the PC categories they are empty until products are added, and they appear on `/categories`, in the
sitemap, as `/category/<slug>` with the empty-category message (now “…ask us on WhatsApp about a specific product”),
and in the compare dropdown. They are also in the **shop Category filter**: on `/shop` every category is listed, the
ones with products first; the empty ones sit behind “Show all 26 categories” with a count of 0
(`getCollectionData({}, { allCategories: true })`). WordPress: Product Filters block → Category filter with “Show
empty categories” on (classic: `get_terms(['taxonomy' => 'product_cat', 'hide_empty' => false])`, sorted by count >
0 first). Category pages and the deals page keep listing only categories that have products.

### Product comparison (✅ R2, layout R3)

From `requirment/LzzyTech Product Comparison Module.docx`; the comparison page layout follows
`requirment/Lzzy_Tech_Product_Comparison_Mobile_Desktop_Requirements (3).docx` (R3, see “Comparison page layout”
below). Customers compare **2 to 4 products from one category**
side by side. Rules (enforced in `src/store/compare-store.ts` and `src/lib/compare-actions.ts`): same category only;
minimum 2 for the comparison page, maximum 4; no duplicates (pressing Added removes it); out-of-stock products cannot
be added (no button on their cards; disabled on `/compare`); manual selection only; remove one at a time or **Clear
All**; adding from another category, or picking another category on `/compare` while products are selected, asks to
clear the current comparison first. Comparable categories: keyboards, mice, headsets, mousepads, controllers,
microphones, webcams, monitors, the 9 PC component categories and the 8 R3 categories. **Accessories is not
comparable** (mixed product types; the client's dropdown list leaves it out too).

| Demo part | File | WordPress |
|---|---|---|
| Selection state `{ category, ids }` | `src/store/compare-store.ts` (zustand, `localStorage` key `lzzy-compare`, like the wishlist) | Mirror it in a cookie `lzzy_compare` (JSON, 30 days, `SameSite=Lax`) written by a small `lzzy-compare.js`, so PHP can render `/compare/view`; or keep `localStorage` and render the table client-side from the Store API (`GET /wp-json/wc/store/v1/products?include=…`). Not tied to an account. |
| “+ Compare” / “✓ Added” on product cards (R5; “+ Add to compare” before) | `src/components/compare/compare-button.tsx` (`card`) in `product-card.tsx` | Button printed in `content-product.php` (or `woocommerce_after_shop_loop_item`, priority 15) with `data-product-id`, `data-category` (the product's first `product_cat` slug) and `data-in-stock`; skip it when `! $product->is_in_stock()` or the category is not comparable. JS toggles it. R3: shown from 640px up only; below 640px that slot holds the wishlist toggle (see “Product card”). R5: shown on every screen size, beside “Add to cart”; while four products are selected it reads “Compare full” (no plus sign, dimmed). |
| Product page action | same component (`detail`) in `buy-box.tsx`, after Order on WhatsApp | `woocommerce_single_product_summary` priority 35. |
| Header “Compare (n)”, mobile icon + count | `site-header.tsx` (`CompareCount`, `CompareIconLink`) | Menu item “Compare” → `/compare/`; JS fills the count from the cookie. Tablet header (640–1023px): icon link with a count badge before the wishlist icon. R3: phones (below 640px) show the **wishlist heart** in that place instead (search, theme, wishlist, cart, as in the client's mockup); Compare stays in the mobile menu and the compare tray. Desktop is unchanged. |
| Tray (sticky bottom bar on desktop, compact bar on phones that expands) | `src/components/compare/compare-tray.tsx` | Footer template part shown when the selection is not empty; hidden on cart, checkout, order received and the comparison page. Sets `--lz-tray-h` so the page, toasts and WhatsApp button sit above it. Contents: “Compare products · n of 4 selected · Category”, thumbnails with remove, Clear all, “Compare (n)” (disabled with “Add 1 more to compare” below 2). |
| `/compare` selection page | `src/app/compare/page.tsx` + `compare-selector.tsx` | `page-compare.php`: `<select>` of comparable `product_cat` terms with the **site's own names** (“Mice”, not “Gaming Mice”); `?category=mice` preselects. Products: `wc_get_products(['category' => [$slug], 'limit' => 100, 'status' => 'publish'])`, each card with image, name, price, stock and Add to compare / Added / Out of stock / Compare full (4). |
| `/compare/view` comparison | `src/app/compare/view/page.tsx` + `compare-table.tsx` (+ `spec-icons.ts`) | Template reading the cookie: heading “Compare products”, a product card per product (image, remove, wishlist heart, name, availability, sale price, original price, “n% off”, Add to cart via `?add-to-cart=ID` / AJAX, “Out of stock” when not purchasable, View product on desktop), **Lowest price** label, Show differences only, specification tabs and values, Back to shopping (`/category/{slug}`), Change selection (`/compare/?category={slug}`). R3 replaced the R2 table (sticky first column, sideways scroll on phones): see “Comparison page layout” below. `noindex`. |
| Spec rows per category | `src/config/compare.ts` (`ROWS` → `COMPARE_CATEGORIES`: `label` + optional alias `keys`) | Name the product attributes exactly like the labels (or an alias), e.g. Mice: Max DPI (alias DPI), Sensor, Weight, Buttons, Connectivity, Polling rate, Battery life, Warranty. Value: `$product->get_attribute($label)` (try the aliases in order); empty → “Not specified”. Warranty comes from the `warranty` field. |
| Lowest price label | `lowestPriceIds()` in `src/lib/compare.ts` | Compare `$product->get_price()` (the **current selling price**: the sale price when on sale). Label every product that ties for lowest; no label when fewer than 2 products or all prices are equal. |
| Show differences only | `specTable()` marks rows whose values differ | Print `data-differs="1"` on each specification whose values are not all equal; the switch (`role="switch"`) hides the other specifications' **tabs** (R3), and if the selected tab is hidden the first remaining one is selected. When nothing differs, show “These products have the same value for every listed specification.” |

**Comparison page layout (✅ R3).** One template, two presentations switched at **1024px**, the same product order
(selection order) everywhere:

| Part | Below 1024px (phones, tablets) | From 1024px (desktop) |
|---|---|---|
| Controls | Bar “4 products · Keyboards” (count in the sentence-case style), then a row with **Show differences only** (switch) and **Clear all** (trash icon); both 44px tall, wrapping without overlap | One bar: count left; switch and Clear all right |
| Product cards | Horizontal **carousel**: `display: flex; overflow-x: auto; scroll-snap-type: x mandatory`, cards `scroll-snap-align: start`, 44% wide (min 152px) on phones and 30% on tablets, so about two cards and the edge of the next show; full bleed (negative margins equal to the page padding, same padding inside, `scroll-padding-inline` to match). Pagination dots under it, decorative (`aria-hidden`), one per product, shown only when the row overflows; the active dot is the first card in view, the last one at the end of the row | `display: grid; grid-template-columns: repeat(4, 1fr)`; fewer than 4 products: the first empty column is a dashed “Add a product” link to `/compare/?category={slug}`, the rest are empty dashed boxes |
| Card | Image (4:3) with remove (×, top left) and wishlist heart (top right), both 32px circles in 44px tap areas; name; stock dot + label; price; Add to cart (cart icon). R5: every card is white (`surface`). Lowest price: a 2px Bright Cyan border (R5; olive with a tinted background before; no tint now, so the blue **View product** link keeps 4.5:1) and a crown label on the top edge (the carousel has top padding so it is not cut off); R5: **View product** is an Electric Blue link on every card (the R4 Graphite exception for the olive tint is gone) | Same, plus **View product** under Add to cart |
| Specifications | Heading with a short bar (cyan since R5); **tabs** (`role="tablist"`, one `role="tab"` per specification, roving `tabindex`, ← → Home End move and select) in a horizontally scrolling row; the selected tab is Bright Cyan with Charcoal text (R5; muted olive before), the others light; the selected tab is scrolled fully into view inside the row (never the page). Icons per specification are decorative (`spec-icons.ts`, matched on the label; WordPress: an icon map keyed by attribute name, fallback a tag icon) | The same tabs in one row inside a light bar, stretching to fill it; if they do not fit (e.g. 9 keyboard tabs at 1024px) the row scrolls sideways |
| Values (`role="tabpanel"`) | A **vertical list**, one card per product: image left, product name and that specification's value right; the specification name is read out to screen readers but not shown (the tab shows it). Page scroll only, no sideways swipe | Four columns aligned under the product cards (same grid and gap): thumbnail + name, a Soft Cool Gray bar with the specification name (R5; light olive before), then the value |
| Missing value | “Not specified” in muted text | Same |
| Bottom | **Back to shopping** (← icon) and **Change selection**: side by side when both fit, otherwise stacked at full width; labels never wrap or clip (`flex-wrap`, `white-space: nowrap`) | Side by side at their natural width |

Only the carousel and the tab row scroll sideways; the page itself never does (checked 375–1440px). Anything with
`.screen-reader-text` inside the carousel sits in a `position: relative` card (see the R1 horizontal-scroll note).

**Plugin alternative.** WooCommerce has no built-in comparison. Compare plugins (for example “WPC Smart Compare for
WooCommerce” or “YITH WooCommerce Compare”) add buttons and a table, but check before choosing one that it can keep
one category at a time, cap at 4, block out-of-stock products and show a Lowest price label; each usually needs small
custom hooks and a restyle to match this design. The custom template above matches the demo exactly and is about
2–3 days of work.

## 3. Plugins (keep the list short)

| Plugin | Purpose | Needed? |
|---|---|---|
| **WooCommerce** | Store, products, cart, checkout, orders, reviews, Brands (core since 9.6; admin-only data since R2, no public brand pages), Direct bank transfer / BACS (built in; Cash on Delivery stays **disabled**). | Required |
| **LiteSpeed Cache** | Page cache, CSS/JS optimisation, WebP; Hostinger runs LiteSpeed servers. | Required |
| **Rank Math** *or* **Yoast SEO** | Sitemaps, meta, Product schema. Pick one. | Required |
| A WhatsApp order button plugin (e.g. "Click to Chat") | "Order on WhatsApp" with a pre-filled product/cart message. Could also be ~30 lines of theme PHP instead, see `whatsappLink()` in `src/config/site.ts`. | Optional |
| A wishlist plugin (e.g. "TI WooCommerce Wishlist" or "YITH WooCommerce Wishlist") | `/wishlist`, heart buttons (demo: `src/store/wishlist-store.ts`, saved in the browser). | Optional |
| A "Back In Stock Notifier"-type plugin | "Notify me" form on out-of-stock products (email or mobile), emails when restocked. Demo: `NotifyMeDialog`, requests stored locally. | Recommended |
| A forms plugin (WPForms Lite, Fluent Forms or Contact Form 7) | Contact form (`/contact`). | Required for contact |
| Mailchimp for WP *or* MailPoet | Newsletter sign-up on the home page (double opt-in). | Optional |
| ACF (Advanced Custom Fields) | Warranty and story fields (§2). Free version is enough unless a repeater is used. | Recommended |
| Reviews plugin | Not needed: WooCommerce reviews + "verified owner" label cover the demo's features. | No |
| A compare plugin (e.g. "WPC Smart Compare" or "YITH WooCommerce Compare") | Only if the custom compare templates (§1, “Product comparison”) are not built. Must support the R2 rules. | Optional |

## 4. Porting GSAP

✅ Built in Phase 6. Only **GSAP 3.15** (core + ScrollTrigger, SplitText, Flip; all free since 3.13) and **Lenis**
are used; no other animation library. Card hover, drawers and toasts are plain CSS transitions.

**Loading.** In the demo all motion code is loaded with a dynamic `import()` after hydration
(`src/components/motion/motion-controller.tsx`), so it never delays the first paint. In WordPress:

- Ship `gsap.min.js`, `ScrollTrigger.min.js`, `SplitText.min.js`, `Flip.min.js` and `lenis.min.js` **as local files**
  in the theme (`assets/vendor/`), not from a CDN.
- Enqueue them in `functions.php` with `wp_enqueue_script(…, ['in_footer' => true, 'strategy' => 'defer'])`, plus one
  file `assets/js/lzzy-motion.js` that is a port of `src/components/motion/motion-runtime.ts` (no React in it).
- Only enqueue `Flip` on shop archives. `SplitText` is not needed since R5 (it only animated the old hero slider).

**Hooks (same `data-*` attributes in PHP templates):**

| Attribute | Effect | Demo component → WP template |
|---|---|---|
| `data-anim="reveal"` | Section slides up 28px (16px on mobile) and fades in once when it enters the viewport; children with `data-anim-item` stagger 0.07s. Content already on screen at load is never hidden. Uses **IntersectionObserver** (not ScrollTrigger): no layout read per element, which keeps start-up cheap on long pages. | Home sections, rails, highlights → every template ✅ |
| ~~`data-anim="parallax"` + `data-depth`~~ | Removed in R5 with the hero slider: the R5 hero is static. | — |
| ~~`data-hero-title`~~ | Removed in R5 with the hero slider (SplitText is no longer loaded). | — |
| `data-anim="flip-grid"` + `data-flip-item` | Flip reordering when filters or sort change; new cards fade in. | `ShopView` → `archive-product.php` (wrap the loop; run Flip around the AJAX filter update) ✅ |
| `data-fly-source` / card image | A round thumbnail flies from the card or gallery to the cart icon. | `ProductCard`, `ProductGallery` → `content-product.php`, `single-product.php` ✅ |
| `data-cart-icon`, `data-cart-count` | Fly-to-cart target; the counter bounces. | Header → `header.php` ✅ |
| `data-anim="story"` + `data-story-panel`, `data-story-step`, `data-story-visual` | Desktop: the visual stays pinned (CSS `position: sticky`), panels light up one by one and the step counter follows. | `ProductStory` → `single-product.php` ✅ |
| `data-count-to="26000"` | Number counts up from 0 when visible (formatted `26,000`), via IntersectionObserver. Server HTML already has the final value. | `SpecHighlights` → `single-product.php` ✅ |
| `data-site-header` | Header hides on scroll down (after 160px) and returns on scroll up; never while a panel is open or focus is inside it. | `SiteHeader` → `header.php` ✅ |
| `data-magnetic` | Button leans up to 8px towards the cursor (mouse only). | Hero CTAs, Add to cart → templates ✅ |
| `<main>` | Fades in on client-side navigation. WordPress does full page loads, so skip this (or use the View Transitions API). | `MotionController` ✅ |

- **ScrollTrigger is only used for scrubbed effects** (the product story panels; the hero parallax went with the slider in R5). One-shot reveals and
  count-ups use IntersectionObserver; port them the same way in `lzzy-motion.js`.
- **Lenis** smooth scrolling is synced to ScrollTrigger (`lenis.on('scroll', ScrollTrigger.update)` and
  `gsap.ticker`). It stops while a drawer or modal is open, and lets menus, drawers and the filter sidebar scroll
  natively (`data-lenis-prevent` / `role="dialog"`).
- **Fly-to-cart** in WordPress hooks into WooCommerce's jQuery event:
  `jQuery(document.body).on('added_to_cart', (e, fragments, hash, $button) => { … })`. The header counter is refreshed
  through **cart fragments** (`woocommerce_add_to_cart_fragments` filter returning the `[data-cart-count]` markup).
- **Reduced motion:** with `prefers-reduced-motion: reduce` there is no Lenis, no reveals, magnetic buttons,
  count-up or Flip. Below 1024px: no story progress, shorter reveal distance.
- **Accessibility:** nothing autoplays since R5 (the hero slider with its Pause button was replaced by a static hero).

## 5. Stock setup

✅ Built in Phase 5.

1. WooCommerce → Settings → Products → Inventory: **Enable stock management**, **Low stock threshold = 5**,
   **Out of stock threshold = 0**, choose whether to hide out-of-stock items (the demo shows them with a badge and
   "Notify me", so leave "Hide out of stock items" **off**).
2. Each product: Inventory tab → Track stock quantity → set quantity.
3. "Notify me" → Back In Stock Notifier plugin.
4. The demo's cart/checkout re-checks (`getStock()`) map to WooCommerce's own validation: Woo re-validates stock when
   the cart loads and again when the order is placed, and shows notices. Headless route: the Store API returns errors
   on `POST /cart/add-item` and `POST /checkout` when stock is short.

How the demo behaves (copy this UX into the theme):

| Moment | Demo | WooCommerce |
|---|---|---|
| Add to cart | Never more than stock (counting what is already in the cart); toast explains the limit. | Core: “You cannot add that amount… we have N in stock”. |
| Mini-cart opens, then every 60 s | `useStockCheck` re-reads stock; an alert lists each change with **Update my cart**. | Cart fragments refresh on page load; for the 60 s check add a small `setInterval` calling `?wc-ajax=get_refreshed_fragments`. |
| Cart page | Same alert; Checkout is disabled until accepted. | Core cart shows an error notice and blocks “Proceed to checkout”. |
| Checkout load + Place order | Re-check; Place order is **blocked** and focus moves to the alert listing *you had 2, only 1 left* / *sold out*. One click accepts. | Core blocks the order with a notice; the one-click “accept” is ~30 lines of JS posting the new quantities to `update_cart`. |
| Demo only: `?debugStock=1` | Floating **Stock simulator** panel to lower stock live (stored in `localStorage`, `lzzy-stock-sim`). | Not ported: edit stock in the product's Inventory tab. |

## 6. Bank transfer (BACS) setup

✅ Phase 5, changed in client revision 1 (R1): **bank transfer only. Cash on Delivery is not offered anywhere** (cart,
checkout, product pages, footer, announcement bar, FAQ, emails).

1. **Gateway.** WooCommerce → Settings → **Payments**: enable **Direct bank transfer** (gateway id `bacs`) and
   **disable Cash on delivery** and every other method. Title “Bank transfer”, description “Pay via IBFT, then send
   your receipt on WhatsApp” (`PAYMENT` in `src/config/site.ts`). Instructions (shown on the thank-you page and in
   the on-hold email): “Transfer the order total and send your payment receipt on WhatsApp with your order number.
   We dispatch once the payment is verified.”
2. **Account details (R2, confirmed by the client).** In the BACS settings add one account with the values in
   `BANK_DETAILS`: Bank name **Meezan Bank**, Account name **MUHAMMAD TALHA**, Account number **01360110957614**,
   IBAN **PK52MEZN0001360110957614**, Branch **GARDEN WEST BR-KARACHI**. BACS has no branch field: put the branch in
   “Sort code” and relabel it “Branch” with the `woocommerce_bacs_account_fields` filter (or add it to the
   Instructions). **NayaPay** is not shown anywhere until the client sends verified details; do not add placeholder
   wallet numbers.
3. **Order status.** BACS orders are created **On hold** (the demo stores `status: "on-hold"`). Team flow: receipt
   arrives on WhatsApp → check it in the bank app → add the shipping charge (step 4) and set the order to
   **Processing** → add the courier and tracking number (order note to customer) → **Completed** after delivery.
   Cancel unpaid on-hold orders by hand after the period the client chooses; cancelling restocks the items.
4. **Shipping charges.** WooCommerce → Settings → **Shipping** → zone **Pakistan** (region: Pakistan). Charges depend
   on parcel weight and location and are confirmed before dispatch (Shipping policy §3), so: **no Free shipping
   method and no minimum-amount threshold** (the old Rs 10,000 rule and Rs 250 flat fee are gone). Add one **Flat
   rate** with cost **0** titled “Confirmed before dispatch” (a zero-cost flat rate shows only its title, matching the
   demo's Delivery row); the team adds the real charge to the order (Edit order → Add shipping → Recalculate) and tells
   the customer before dispatch. A weight/table-rate plugin can automate this later if the client wants.
5. **Cart: no COD or free-delivery messaging; delivery line under the Total (R2).** The mini-cart drawer, `/cart`
   and the checkout order summary show items, subtotal and **Total**, and directly beneath the Total the line
   **“Delivery: Confirmed before dispatch”** (`CartTotals` in `src/components/cart/cart-totals.tsx`, text from
   `SHIPPING.chargeNote`). No “Pay in cash” note, no free-delivery progress bar, no delivery fee, no separate Delivery
   row. In WordPress: no free-shipping bar plugin; Settings → Shipping → Options: turn **off** “Enable the shipping
   calculator on the cart page”; hide the shipping row on the cart with
   `add_filter('woocommerce_cart_ready_to_calc_shipping', fn($show) => is_cart() ? false : $show);` and in the
   checkout review (override `checkout/review-order.php` and drop the `wc_cart_totals_shipping_html()` block; the
   single zero-cost method is still selected). Print the line after the total with
   `woocommerce_cart_totals_after_order_total` (cart page), `woocommerce_review_order_after_order_total` (checkout)
   and `woocommerce_widget_shopping_cart_total` at a later priority (mini-cart): small, muted, right-aligned.
6. **Checkout fields** (classic checkout `[woocommerce_checkout]` + the `woocommerce_checkout_fields` filter, or a
   checkout field editor plugin; the block checkout makes the city select and the custom checkbox harder):

   | Demo field (`checkout-schema.ts`) | WooCommerce | Rule |
   |---|---|---|
   | Full name | `billing_first_name` (+ `billing_last_name` optional, or one field via the filter) | required, 3–60 chars |
   | Mobile number | `billing_phone` | required, `03XXXXXXXXX` or `+923XXXXXXXXX` (`woocommerce_after_checkout_validation`) |
   | Email | `billing_email` | optional |
   | City (+ “Other”) | `billing_city` as a select of `CITIES` + Other with a free-text field | required |
   | **Province** (R1) | `billing_state` (and `shipping_state`). WooCommerce already lists Pakistan's states: PB Punjab, SD Sindh, KP Khyber Pakhtunkhwa, BA Balochistan, IS Islamabad Capital Territory, GB Gilgit-Baltistan, JK “Azad Kashmir” (the demo says “Azad Jammu and Kashmir”); remove `TA` (FATA) with the `woocommerce_states` filter (confirm the list in the installed version's `i18n/states.php`). Codes are in `PROVINCES` (`src/config/cities.ts`). | **required**, placed **after City and before Address**: set priorities city 70, state 80, `address_1` 85 in `woocommerce_default_address_fields`, label “Province” (`woocommerce_get_country_locale` → `PK.state`). Optional: pre-select from the city with the `CITY_PROVINCE` map (~20 lines of JS), still editable. |
   | Address | `billing_address_1` | required, 10–200 chars |
   | Nearest landmark | `billing_address_2` relabelled | optional |
   | Order notes | `order_comments` | optional |
   | **Bank transfer checkbox** (R1) | custom required checkbox, see step 7 | must be ticked |

7. **Order summary checkbox and button (R1).** Under the order review, above Place order, print a required checkbox
   with `woocommerce_review_order_before_submit`: “I understand **Cash on Delivery is not available** and this order
   is paid by bank transfer before dispatch.” Validate it in `woocommerce_checkout_process` (`wc_add_notice(…, 'error')`
   when missing). Button text via `woocommerce_order_button_text` → “Place order · Bank transfer”. Keep the button
   disabled until ticked with ~10 lines of JS (bind with delegation and re-apply after the `updated_checkout` event,
   because WooCommerce re-renders that area). Under the button (`woocommerce_review_order_after_submit`): “Tick the box
   above to place your order.” (shown while unticked, error colour) and “You'll get bank details + a WhatsApp link to
   send your receipt next.” Style the box like the demo: red-tinted border while unticked, Bright Cyan when ticked (R5; olive before). On
   phones the demo shows the box and button after the Payment section (the summary itself stays collapsible at the top).
8. **Order-received page** (`checkout/thankyou.php`, R1, R2): BACS already prints “Our bank details” via
   `woocommerce_thankyou_bacs`; restyle it like the demo's card: heading **“Complete your payment”** (R2), subheading
   “Bank transfer details”, then amount, bank, account title, account number, IBAN, **branch** (R2), payment
   reference = order number, copy buttons. Add the **Send receipt on WhatsApp** button
   with a `woocommerce_thankyou` hook: `wa.me/{WHATSAPP_NUMBER}?text=` + “Hi Lzzy Tech, I have paid {total} by bank
   transfer for order {number}. Here is my payment receipt:” (`receiptWhatsAppLink` in `src/lib/whatsapp.ts`). Next
   steps: Transfer → Send receipt → Dispatch (after verification, tracking number shared, 2–5 working days). Payment
   line: “Bank transfer · awaiting your receipt”. Delivery address shows “City, Province”.
9. **General settings:** currency **Pakistani rupee (PKR)**, 0 decimals, thousand separator `,`, currency position
   “Left with space”. WooCommerce's default PKR symbol is `₨`; to match the demo's `Rs 24,900`, filter
   `woocommerce_currency_symbol` to return `Rs` for `PKR`.
10. **WhatsApp messages** (`src/lib/whatsapp.ts`): product and cart messages say “Payment: Bank transfer”; the cart
    message says the total excludes delivery (“delivery charges to be confirmed”) and includes the province.
11. Demo checkout for reference: order summary sticky on desktop (with the checkbox and button under “Edit cart”),
    collapsible on mobile. “Send this order on WhatsApp” pre-fills the cart and the details typed so far
    (`cartWhatsAppLink`). Order numbers look like `LZ-123456`; WooCommerce uses its own order ids (a “Sequential
    Order Numbers” plugin can add a prefix).

## 7. Hostinger tips

- hPanel → Websites → install **WordPress** with the WooCommerce preset.
- Use **PHP 8.2+** (hPanel → Advanced → PHP Configuration).
- Enable the free **SSL** and force HTTPS.
- **LiteSpeed Cache** plugin on; turn on image WebP conversion and lazy load in its settings.
- **Daily backups** (included on Business and higher plans) and take a manual backup before plugin updates.
- Build on a **staging site** first (hPanel → WordPress → Staging), push to live when approved.
- Upload images as WebP, 1600×1600 for products, 1600×1200 for category covers (see `scripts/image-prompts.md`).
- Cloudflare is optional; if used, keep LiteSpeed Cache's page cache and use Cloudflare only for DNS/CDN.

## 8. Two conversion routes (decide with the client)

### A. WooCommerce theme (default plan)

Port the components into a custom classic or block theme; everything runs on ordinary WordPress hosting.

- **Pros:** one system to host and update; every WooCommerce plugin works (payments, shipping, wishlist, notify-me,
  SEO); client edits products and pages in the normal admin; cheapest Hostinger plan works.
- **Cons:** React components become PHP templates (markup and Tailwind classes carry over, logic is rewritten);
  animations move to `lzzy-motion.js`; filters use WooCommerce's query args and page reloads unless an AJAX filter
  plugin is added.
- **Effort:** roughly 3–4 weeks for one developer (theme + templates 2 weeks, checkout/stock/bank transfer 0.5–1 week,
  motion port and QA 1 week).

### B. Headless

Keep this Next.js app; point `src/lib/api.ts` at the **WooCommerce Store API** (`/wp-json/wc/store/v1`).
Host Next.js as a **Node.js web app** on Hostinger (available on Business web hosting and Cloud plans; confirm on the
client's plan) and WordPress on a subdomain such as `admin.lzzy.tech`.

- **Pros:** the demo's UI, animations and filtering stay exactly as built; fastest frontend; page code does not change
  because all data goes through `src/lib/api.ts`.
- **Cons:** two apps to host and maintain; cart/checkout must use the Store API with a `Cart-Token` header; many
  WooCommerce plugins only affect the PHP frontend (wishlist, notify-me, WhatsApp buttons need small API
  equivalents); preview and SEO plugins need extra wiring.
- **Effort:** roughly 2–3 weeks (API wiring 1 week, cart/checkout with Store API 1 week, hosting and QA 0.5–1 week).

## 9. Changelog

| Date | Phase | Change |
|---|---|---|
| 2026-12-09 | 1 · Foundation | New project `lzzy-store` created from scratch (create-next-app 15, React 19, TypeScript, Tailwind 4, App Router) with all starter content removed. Design tokens (`--lz-*` CSS variables + Tailwind 4 `@theme`), light/dark theme with no-flash inline script and header toggle, Manrope + DM Sans, inline `<Logo />` from the brand mark, brand files in `public/brand/`, icon + apple icon. Layout: announcement bar, sticky header (nav, search, theme, cart count), full-height mobile drawer, search overlay shell, charcoal footer. `src/config/site.ts` (WhatsApp number, contact, shipping). Minimal persisted cart store for the header count. Temporary design-token preview as the home page. |
| 2026-12-09 | 2 · Data | WooCommerce types (`src/types/woo.ts`), 30-product demo catalogue across 9 categories and 19 brands with specs, story panels, highlights and 87 reviews (`src/data/`), global attributes `pa_connectivity` / `pa_colour`, rolling deal-of-the-week deadline. `src/lib/api.ts` as the single data layer (filtering, sorting, facets with counts, stock re-check, COD order creation). Price helpers (`Rs 24,900`), stock helpers (in / low ≤5 / out), `?debugStock=1` stock-override storage. Product image component with placeholders and an image manifest so missing photos never 404. `scripts/image-prompts.md`. Search overlay instant results. |
| 2026-12-09 | 3 · Catalogue | Product card (hover image swap on mouse devices, slide-up add bar, wishlist heart, sale / low-stock / sold-out badges, Notify me). Shop with URL-held filters (category, brand, dual price slider + number fields, in stock, on sale, connectivity, colour), sort (featured, newest, price, rating, discount), search box, active chips with Clear all, live result count, Load more with focus management, bottom-sheet filters on mobile. `/categories`, `/category/[slug]` and `/brand/[slug]` with charcoal heroes, `/brands`, `/deals` with the Deal of the week countdown. Wishlist, notify, recently viewed and toast stores; accessible `Sheet` dialog; aria-live toasts; breadcrumbs with BreadcrumbList JSON-LD. |
| 2026-12-09 | 4 · Product page | Statically generated product pages: swipeable gallery with thumbnails, hover zoom and a keyboard/swipe lightbox; buy box with live stock re-check (and `?debugStock` overrides), quantity stepper capped at stock, Add to cart, Buy now, Order on WhatsApp, Notify me; delivery / COD / warranty / replacement info; “At a glance” highlights; story section (sticky on desktop); ARIA tabs for Description, Specifications and Reviews (rating breakdown, local-only review form); related products; recently viewed; Product and BreadcrumbList JSON-LD; per-product metadata. |
| 2026-12-09 | 5 · Cart and checkout | Mini-cart drawer (header bag icon, “View cart” toast) and `/cart` page: free-delivery progress, stepper capped at stock, remove with **Undo** toast, Rs 250 delivery under Rs 10,000, WhatsApp order link. Stock re-checks when the cart opens and every 60 s; checkout on load and on Place order with a blocking alert, a per-item diff and one-click accept. COD checkout with react-hook-form + zod (Pakistani mobile format, optional email, searchable city combobox with “Other”, address, landmark, notes), sticky / collapsible summary. `/order-success` with an animated check mark and next steps. `?debugStock=1` stock simulator panel. |
| 2026-12-09 | 6 · Motion | GSAP 3.15 (ScrollTrigger, SplitText, Flip) + Lenis, loaded after hydration. Hero slider (3 slides, SplitText headline reveal, mouse and scroll parallax, autoplay with pause, progress bars). Reveal-on-scroll with stagger, count-up highlights, story panel progress on desktop, header hide/show, magnetic buttons, fly-to-cart with counter bounce, Flip reordering on shop filters/sort, page fade on navigation. Reduced-motion and mobile variants. Lenis pauses for drawers and modals. Home page now starts with the hero, featured products, categories and the deal banner. |
| 2026-12-09 | 7 · Pages | Full home page: trust strip, new arrivals, “Build your setup” bundle (tick items, live total and stock, one button adds all), brand strip, accessible reviews carousel, newsletter form. Site-wide WhatsApp floating button. New pages: `/contact` (validated form with WhatsApp hand-off, store details, ComputerStore JSON-LD), `/about`, `/faq` (Details accordion, FAQPage JSON-LD), `/wishlist` (add all in stock, clear with Undo), `/privacy`, `/terms`, `/shipping-returns`, custom 404. Wishlist heart with count in the header (640px+). |
| 2026-12-09 | 8 · Polish and QA | SEO: per-page metadata with matching Open Graph tags, `sitemap.xml`, `robots.txt`, brand and per-product Open Graph images, metadata always in `<head>`. Performance: reveals and count-ups moved from ScrollTrigger to IntersectionObserver, motion starts later at idle, star ratings are one masked element (home DOM 2,474 → 1,743 elements). Lighthouse mobile now 92–96 Performance and 100 Accessibility on every page tested, in light and dark. Contrast tokens adjusted for AA (see Design tokens). Keyboard pass (skip link, focus rings everywhere, focus trapped in drawers and returned on Escape), 375px and dark-mode pass on all 20 routes, 44px tap areas for breadcrumbs and the quantity field, no layout shift on cart/checkout/wishlist/order pages, focus moves reliably to the stock alert and the contact confirmation. |
| 2026-12-09 | Images | Generated all 60 product photos (`public/products/<slug>-1.webp` studio + `-2.webp` hover) and 9 category covers (`public/categories/<slug>.webp`). Image manifest lists 69 files. WordPress: `-1` = Product image, `-2` = first gallery image, category cover = category thumbnail. |
| 2026-12-17 | R1 · Client revision 1 | From `requirment/` (PDF, checkout DOCX, four policy DOCX). **Payment:** bank transfer only (WooCommerce BACS); every Cash on Delivery message, label, radio and button removed site-wide (announcement, hero, trust strip, product buy box incl. “Buy now, pay on delivery”, cart, checkout, order page, footer, mobile menu, FAQ, about, metadata, OG images, WhatsApp texts, demo reviews). `createOrder` sends `payment_method: "bacs"`, order `on-hold`. **Checkout:** single “Bank Transfer” option; required checkbox under “Edit cart” with helper texts; “Place order · Bank transfer” disabled until ticked; required **Province** after City (7 provinces/territories, pre-filled from the city), saved on the order and in WhatsApp messages. **Order page:** bank details card (placeholders in `BANK_DETAILS`, copy buttons) + “Send receipt on WhatsApp”. **Delivery:** no free-delivery threshold, progress bar or Rs 250 fee; cart shows subtotal + total only; checkout/order show “Delivery: Confirmed before dispatch”. 7-day replacement claims removed. **Location:** Lahore → Karachi (footer “Karachi, Pakistan”, about, warranty rows, contact page + JSON-LD). **Nav:** “Contact” replaced by a **Support** dropdown (Privacy, Shipping, Terms, Return, Contact), same links in the mobile menu. **Footer:** Help column has Shipping policy + Return policy; Facebook and Instagram links. **Pages:** `/privacy`, `/terms` replaced with client text; new `/shipping` and `/returns`; `/shipping-returns` redirects to `/shipping`; sitemap updated. |
| 2026-12-17 | R1 fix · Horizontal scroll | Home could be scrolled sideways on desktop (and on mobile). Cause: the review cards and mobile brand chips are `position: static` inside sideways-scrolling rows, so their `.sr-only` text (absolutely positioned) used `<body>` as its containing block and escaped the row's `overflow`; it only showed once the GSAP reveal cleared the cards' `transform`. Fix: `relative` on each review card (`reviews-carousel.tsx`) and brand chip (`brand-strip.tsx`). Support dropdown panel is now right-aligned under “Support” (`right-0`) instead of centred. Safety net: `html, body { overflow-x: clip }` in `globals.css` (clip, not hidden, so the sticky header, drawers and Lenis are unaffected). **When porting:** any slide or chip inside a horizontal scroller that contains `.screen-reader-text` / `.sr-only` must be `position: relative`. |
| 2026-12-18 | R2 · Client revision 2 | From `requirment/Lzzy_Tech_Confiremd_Requirements_and_some_changes.docx` and `requirment/LzzyTech Product Comparison Module.docx`. **Bank:** client's Meezan Bank account in `BANK_DETAILS` (title, number, IBAN, new `branch`), shown on the order page under “Complete Your Payment”; NayaPay left out until verified; bank transfer only. **Contact:** email lzzytechpk@gmail.com, phone/WhatsApp 0327 6644558 (`WHATSAPP_NUMBER` 923276644558), Instagram `lzzytechpk`; footer, contact, about and JSON-LD follow `site.ts`; email wraps after the @. **Delivery:** “Delivery: Confirmed before dispatch” directly beneath the Total in the cart drawer, cart page and checkout summary (and order page); `CartTotals` lost its `showDelivery` Delivery row. **Brands removed** from the menu, footer, home (BrandStrip deleted), shop filter and chips, search copy, sitemap and `getCollectionData`; `/brands` and `/brand/[slug]` deleted and 308-redirected to `/shop`; product pages show the brand as plain text; hero secondary buttons now open Compare. **Deals:** empty state “No deals are available right now.” + **Shop All Products** when nothing is on sale. **Pagination:** numbered pages with Previous / Next and the current page marked, replacing Load more; page kept in the URL with all filters; focus and scroll handled. **Categories:** 9 flat PC component categories (`CATEGORY_DEFS` moved to `src/data/category-defs.ts`), icons, image prompts, empty-category message. **Compare module:** `src/config/compare.ts`, `src/lib/compare.ts`, `src/lib/compare-actions.ts`, `src/store/compare-store.ts`, components in `src/components/compare/` (button, tray, selector, table), routes `/compare` and `/compare/view`, header “Compare (n)” + mobile icon, Add to Compare on cards and product pages, sitemap entry. Compare buttons start their accessible name with the visible text (WCAG 2.5.3). Checked: lint, typecheck, build; new R2 suite 99/99 and earlier suites updated; axe WCAG 2.1 AA clean on every new page in light and dark (the only remaining flag is the pre-existing product-page story panels, dimmed until scrolled to); no sideways scroll at 375–1440px with 4 products compared. |
| 2026-12-18 | R2 confirmation | Client answered the R2 open questions. **Deals:** every demo sale price removed (`sale: null` for all 30 seeds in `catalogue-content.ts`), so nothing is on sale: `/deals` shows the empty state with **Shop all products** (its discount intro and the metadata wording no longer promise deals), the home page has no Deal of the week, product cards and pages show regular prices only, and the shop hides the **On sale** filter and the **Biggest discount** sort while nothing in view is on sale (`CollectionData.onSale`). The client adds real deals later based on stock. **About:** the “brands we trust” count was replaced by “2–5 working days to deliver” (from `SHIPPING.deliveryDays`); `getBrands()` removed. **Sentence case:** “Shop all products”, “Compare products”, “Clear all”, “Add to compare” / “Added to compare”, “Show differences only”, “Lowest price”, “n% off”, “Complete your payment”, and the payment method title “Bank transfer” (checkout, order page, WhatsApp messages). Kept as the client wrote them: category names (e.g. “Graphics Cards (GPU)”), the tagline “Your Setup. Your Standard.”, “Delivery: Confirmed before dispatch”, and policy body text. **Confirmed, unchanged:** Accessories not comparable, PC categories empty, sticky bottom compare bar, “Compare mice” / “Compare headsets” hero buttons. Checked: lint, typecheck, build; R2 suite 104/104, R1 84/84, Phase 3–8 suites pass, deals empty state 6/6; axe clean on changed pages (light and dark). |
| 2026-12-29 | R3 · Client revision 3 | From `requirment/Lzzy_Tech_Website_UI_Fixes.docx`, `requirment/Lzzy_Tech_Product_Comparison_Mobile_Desktop_Requirements (3).docx` and `requirment/Lzzy_Tech_Category_Additions.pdf`. **Demo notices removed** (fix 1): the footer disclaimer “Demo storefront. Product names belong to their owners; no brand partnership implied.”, the newsletter note “Demo store: your address stays in this browser.”, the contact form's demo line and the review form's demo line; a submitted review now reads “Awaiting approval”; no empty space is left behind. **Wishlist on phones** (fix 2): below 640px the header shows the wishlist heart where the compare icon was (the compare icon stays at 640–1023px; desktop unchanged), and product cards show “Add to wishlist” / “Saved” with the same heart icon where “Add to compare” sits on larger screens; the image-corner heart moves into that row, so each phone card has one wishlist control (`WishlistButton` variants `text` and `compact`). **Desktop image view** (fix 3): the gallery lightbox is rendered in a portal on `<body>`; inside the sticky gallery column (its own stacking context) the header, buy box buttons, stars and the WhatsApp button were painted over it. The mobile swipe gallery is unchanged. **Comparison page:** `compare-table.tsx` rebuilt to the client's mockups (see “Comparison page layout”): phones and tablets get a product carousel with dots, sideways-scrolling specification tabs (selected tab muted olive) and a vertical card per product for the selected specification; desktop keeps four product columns, with the tabs in one row and the values aligned under each product; the count reads “4 products · Keyboards”; bottom buttons “Back to shopping” and “Change selection”. All compare rules are unchanged. **Categories:** PS5, Steering Wheels, Speakers, Power Banks, Chargers, Earbuds & Earphones, Smart Watches & Smart Bands, WiFi Routers as flat categories (names as in the client's PDF), with icons, compare spec rows, image prompts, empty-category pages, sitemap entries and shop filter options (`getCollectionData(…, { allCategories: true })`, “Show all 26 categories”). Checked: lint, typecheck, build; R3 suite 129/129 at 375–1440px; no sideways page scroll on 10 routes × 6 widths (375–1440px); axe WCAG 2.1 AA clean on the changed pages in light and dark. Two older flags remain, untouched: the home reviews carousel (`li role="group"` inside its list) and the product story panels' contrast while dimmed. |
| 2026-12-29 | R4 · Client revision 4 | From `requirment/Lzzy_Tech_Category_and_Footer_Changes (1).pdf` (“Website Visual Refinements”; despite the file name no categories were added). Visual only: layout, section order, copy, product data, navigation, logo, checkout, compare, cart and stock logic are unchanged. **Category hero** (all 26 category pages): the large category icon on the right is gone; breadcrumbs, the “Category” label, title, description and product count stay, and the right side is plain Graphite (`CollectionHero` no longer takes a `decoration`; the deals page never had one and there are no brand pages). **Build your setup:** Graphite panel with white text, product cards a shade lighter (`charcoal-2`) with a subtle white border (olive once ticked), Pure White image tiles, Muted Olive checkboxes and **Add N items to cart**. **Colours:** warm ivory removed: page, cards, forms, navigation, image tiles and the intro band of the Support pages are Pure White; borders Stone Gray; text on white Graphite, small supporting details `#6E7068`; all text on Graphite sections Pure White (the faint `ivory-muted` text colour is gone); Muted Olive `#74795E` for every primary button (`btn-primary`, `btn-on-dark`; `btn-olive` removed), text links and selected states (current nav item, page number, product tab, compare tab, ticked boxes). Olive text is used only on pure white: on the tinted lowest-price compare card **View product** is Graphite. Logo colours pinned (`--lz-logo-olive`); sale and success colours and the dark theme unchanged; category covers without a photo are Graphite tiles; share images use white text. **Type:** families and sizes unchanged; body text medium (500); names, nav, labels and links semibold; headings, prices and buttons bold; nothing lighter than medium. **Footer:** all text Pure White, olive icons and an olive hover underline, bottom row padded clear of the WhatsApp button. Checked: lint, typecheck, build; R4 suite 213/213 (colour and weight of every visible text element on 27 page views, all 26 category heroes, the bundle at 1366 and 375px, footer text against the WhatsApp button at six screen sizes, logo colours in both themes); no sideways page scroll on 14 routes × 6 widths (375–1440px); axe WCAG 2.1 AA clean in light and dark on 25 page views plus the lightbox, mobile menu, search, cart drawer and add-to-cart toast. Two older flags remain, untouched: the home reviews carousel (`li role="group"` inside its list) and the product story panels' contrast while dimmed. Not changed: the 60 demo product photos keep their cream backdrop inside the white tiles (`scripts/image-prompts.md` now asks for pure white). |
| 2026-12-30 | R5 · Client revision 5 | From `requirment/Lzzy Tech Redesign.pdf` with `LzzyTech Cyan and Charcoal Logo.png` and `LzzyTech Cyan and White Logo.png`. **Palette** (“Colour system (R5)”): Off-White `#F7F4F1` pages, Charcoal `#15191C` text and dark surfaces, Bright Cyan `#00AEC5` accents (`#00798A` for cyan text on light), Electric Blue `#2563EB` actions and links (`#5B9BF8` links in dark mode), Vivid Purple `#7C3AED` secondary accents, Soft Cool Gray `#EEF1F4` panels; Tailwind's default colours are off; every `olive` class renamed. Dark mode: Charcoal surfaces, Off-White text; the product page becomes the charcoal design in dark mode only. **Logo:** the client's PNGs in `public/logo/` (not `public/brand/`, which the old brand-page redirect catches), charcoal version in light, white version in dark and on the footer, no box; favicon, Apple icon, 512px site icon and Open Graph cards recoloured; old olive logo files removed. **Header:** product search field in the announcement bar (`/shop?q=`; 16px text on phones so iPhones do not zoom in on focus), header search icon removed, purple cart badge. **Home:** static light hero with real product photos (GSAP slider removed), trust row, category tiles, featured products with chips; “Build your setup”, reviews, newsletter and the deal panel became light cards. **Product card:** one shared card, heart on the image at every size (replaces the R3 phone row), rating only with reviews, “Compare” + gradient “Add to cart”, true-only badges (Bestseller tag, New 30 days, discount, Only N left), no Sold out. **Listings:** sold-out products hidden everywhere and left out of category counts (`isListed()`). **Shop by Category:** new page with three anchored groups and real counts. **Category:** Charcoal banner with the `category-banner` slot. **Compare:** palette per the mockup, white product cards with a 2px cyan border on the lowest price (no tint); the bar also on `/compare/view` with a jump to the table. **Support pages:** new intro, numbered icon cards, shipping step flow, two-column returns, “On this page”, contact with a blue WhatsApp card; wording, dates, fields and WhatsApp number unchanged. **Footer:** rebuilt; Brands and Track your order removed; YouTube and TikTok icons without links. **Product, checkout, order placed:** recoloured; gradient Add to cart and Place order, purple step squares, filled order-placed check. **Missing assets:** five background images named in the PDF are not supplied; slots wired in `public/backgrounds/` (“Background images (R5)”). Checked: lint, typecheck, build; R5 suite 84/84 (themes and their memory, logos, bar search, card rules at 375, 768 and 1440px, sold-out hiding and category counts, footer, every compare function, contact form and WhatsApp number, support pages, checkout, order placed); search field and footer layout 20/20 at 320–1440px; no sideways page scroll on 20 routes × 4 widths (375–1440px); axe WCAG 2.1 AA clean in light and dark on 31 page views plus the lightbox, mobile menu, 404 search, cart drawer and add-to-cart toast. Two older flags remain, untouched: the home reviews carousel (`li role="group"` inside its list) and the product story panels' contrast while dimmed. |
| 2026-12-30 | R5 fix · Vercel | Production logs showed `ENOENT … public/logo/lzzy-tech-logo-white.png` on `/shop` and `/deals`: `src/lib/og.tsx` read the logo when the module loaded, every page loads it through the `opengraph-image` metadata, and on Vercel the server functions of dynamic pages have no `public/` folder (reproduced locally: both pages returned 500 with `public/` moved away). The logo is now read only while a social image is drawn (the two image routes are prerendered at build time), `next.config.ts` adds the file to those routes for on-demand renders (`outputFileTracingIncludes`), and a missing file draws the card without the logo instead of failing. The background slots had the same flaw for when the files arrive (checked per request): `next.config.ts` now lists `public/backgrounds` at build time (`LZ_BACKGROUNDS`). Checked: lint, typecheck, build; with `public/` moved away `/shop`, `/deals` and the social images load without errors; a test file in `public/backgrounds` reached `/shop`; R5 suite 84/84. |
