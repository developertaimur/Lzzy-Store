# WordPress + WooCommerce conversion notes

`lzzy-store` is a frontend-only Next.js demo of the Lzzy Tech store. It is built so that every page, data field and
animation maps onto **WordPress + WooCommerce on Hostinger**. This file is the porting guide and is updated in the
same commit as every change (see the changelog at the end).

Status legend: ✅ built in the demo (phase number in brackets). All eight phases are complete. **Client revision 1**
(2026-12-17, marked R1) is applied on top: bank transfer only (no Cash on Delivery), Province at checkout, no
free-delivery or 7-day replacement claims, Karachi address, Support dropdown, and the client's four policy pages. See
“Support menu, footer and policy pages” below, §6 and the changelog.

**Design tokens.** All colors, type sizes, radii and shadows are defined once in `src/app/globals.css`: theme colors
as `--lz-*` CSS variables (`:root` = light, `.dark` = dark) and Tailwind 4 tokens in `@theme`. For a **block theme**,
copy the palette, font sizes and radii into `theme.json` (`settings.color.palette`, `settings.typography.fontSizes`)
and keep the `:root` / `.dark` variable block in `style.css` for the dark theme. For a **classic theme**, copy the
variable block into `style.css` and reuse the Tailwind classes by compiling Tailwind against the PHP templates.

**Contrast (Phase 8).** Three tokens were adjusted so small text passes WCAG AA (4.5:1) in both themes: light
`olive` `#767A5A` → `#686C4D` (text, buttons, focus ring; the logo keeps `#767A5A`), `olive-on-dark` `#8E9370` →
`#9A9F7B` (small text on charcoal panels) and dark `sale` `#C2715F` → `#CC7C69`. Use the adjusted values in
`theme.json`; keep the original brand olive for the logo and large graphics.

---

## 1. Page → WordPress mapping

| Demo route | Status | WordPress / WooCommerce equivalent | Notes |
|---|---|---|---|
| `/` | ✅ (6, 7) | Static front page → `front-page.php` (classic) or `templates/front-page.html` (block theme) | Sections become template parts: hero, trust strip, featured, categories, deal banner, new arrivals, “Build your setup” bundle, brands, reviews, newsletter. See “Home page” below. |
| `/shop` | ✅ (3) | Shop page → `woocommerce/archive-product.php` / `archive-product.html` | Filters live in the URL (see “Shop filters” below). Block theme: **Product Collection** block + **Product Filters** block (category, brand, price, stock status, attribute, active filters). Classic theme: the same widgets in a sidebar; a bottom-sheet wrapper on mobile is ~40 lines of JS. |
| `/product/[slug]` | ✅ (4) | `woocommerce/single-product.php` / `single-product.html` | WooCommerce's default product base is already `/product/`. Statically generated for all products. See “Product page” below. |
| `/categories` | ✅ (3) | Page using the **Product Categories List** block (or a custom page template looping `get_terms('product_cat')`) | |
| `/category/[slug]` | ✅ (3) | `taxonomy-product_cat.php` / `taxonomy-product_cat.html` | Woo's default base is `/product-category/`. Changing it to `category` in Settings → Permalinks clashes with blog post categories; only do it if the site has no blog. Otherwise keep the default and add a redirect. |
| `/brands` | ✅ (3) | Page with the `[product_brand_list]` shortcode or a custom loop over `product_brand` terms | Brands are part of WooCommerce core since 9.6. |
| `/brand/[slug]` | ✅ (3) | `taxonomy-product_brand.php` / `taxonomy-product_brand.html` | Default brand base is `/brand/`, which matches. |
| `/deals` | ✅ (3) | Page with the **On Sale Products** block (or `[sale_products orderby="…"]`) + a “Deal of the week” template part | Sorting by discount % needs a small `pre_get_posts` / meta query or a computed meta field. The deal banner shows the on-sale product that has a sale **end date** (General tab → Schedule); the countdown reads `date_on_sale_to`. |
| `/cart` + mini-cart drawer | ✅ (5, R1) | Cart page: **Cart block** or `[woocommerce_cart]`; drawer: **Mini-Cart block** or a custom drawer fed by cart fragments | R1: items, quantity, subtotal and total only; no COD note, no free-delivery bar, no Delivery row (§6, step 5). Cart button reads “Checkout”. |
| `/checkout` | ✅ (5, R1) | Checkout page: classic `[woocommerce_checkout]` recommended (see §6) | Direct bank transfer (BACS) is the only gateway; required Province (`billing_state`); required “bank transfer, no COD” checkbox under the order summary; button “Place order · Bank transfer”, disabled until ticked. |
| `/order-success` | ✅ (5, R1) | Checkout endpoint `order-received` → `woocommerce/checkout/thankyou.php` | URL becomes `/checkout/order-received/{id}/?key=…`. BACS prints the bank details; add the “Send receipt on WhatsApp” button (§6, step 7). |
| `/contact` | ✅ (7) | Page + forms plugin (WPForms / Fluent Forms / CF7) | Same fields and messages as `src/components/ui/contact-form.tsx`: name, mobile (PK format) or email (at least one), topic, optional order number, message. Store JSON-LD (`ComputerStore`) via Rank Math Local SEO or a small `wp_head` snippet. |
| `/wishlist` | ✅ (7) | Wishlist plugin page (`[yith_wcwl_wishlist]` or TI Wishlist) | noindex. “Add N in stock to cart” and “Clear wishlist” (with Undo) map to the plugin’s bulk actions. Header heart shows the count (plugin fragment). |
| `/about`, `/faq` | ✅ (7, R1) | Normal pages (FAQ accordion: core **Details** block) | FAQ content lives in `src/config/faq.ts` (rewritten in R1 for bank transfer, shipping charges and the return policy); FAQPage JSON-LD comes from Rank Math’s FAQ block or Yoast’s FAQ block. |
| `/privacy`, `/terms`, `/shipping`, `/returns` | ✅ (R1) | Four normal pages with the client's text; see “Policy pages” below | `/shipping-returns` (Phase 7) was split in two and now 308-redirects to `/shipping` (`next.config.ts`; WordPress: Rank Math / Redirection plugin). |
| 404 | ✅ (7) | `404.php` / `templates/404.html` | Search button (opens the search overlay), category pills and a “Popular right now” row (top-rated products). |
| WhatsApp floating button | ✅ (7) | Footer snippet or “Click to Chat” plugin | Bottom-right on every page except cart, checkout and order received (they have their own WhatsApp button). Message includes the current page URL. Hidden on phones while a toast is showing. |
| Header, footer, announcement bar | ✅ (1, R1) | `header.php` / `footer.php` or `parts/header.html` / `parts/footer.html` | Nav from Appearance → Menus (classic) or Navigation block; “Support” is a parent item with five sub-items (below). Announcement text from the Customizer or an options field: “Delivery across Pakistan in 2–5 working days · Local warranty on every product” (no COD or free-delivery wording). |
| Search overlay | ✅ (1, 2) | Product search `/?s=term&post_type=product` | Instant results (name, brand, category, price; arrow keys move through them): Store API `GET /wp-json/wc/store/v1/products?search=term&per_page=6`. In a classic theme use a small `admin-ajax`/REST endpoint, or a plugin such as FiboSearch. |
| Theme toggle (light/dark) | ✅ (1) | Same inline script printed in `wp_head` at priority 1 + the same toggle button | See `src/components/layout/theme-script.tsx`. Storage key `lzzy-theme`. |

**Support menu, footer and policy pages (✅ R1).** All in `src/config/site.ts`:

| Demo | WordPress |
|---|---|
| `MAIN_NAV`: Shop, Categories, Brands, Deals, **Support** (the top-level “Contact” link was removed) | Appearance → Menus “Primary”: a **Support** item (Custom Link `#`, or a non-clickable parent) with the five pages below as sub-items. Block theme: Navigation block submenu. The demo opens on hover or click, closes on Escape / outside click, and marks Support as current on any of its pages; in a classic theme copy the markup of `NavDropdown` (`src/components/layout/site-header.tsx`) and use a disclosure button (`aria-expanded`), not the ARIA menu role. |
| `SUPPORT_NAV`: Privacy policy `/privacy`, Shipping policy `/shipping`, Terms and conditions `/terms`, Return policy `/returns`, Contact `/contact` | The same pages as sub-items. Mobile menu: the same five links under an expandable “Support” row (`MenuGroup` in `mobile-menu.tsx`). |
| `FOOTER_NAV` Help: FAQ, Shipping policy, Return policy, Contact us, About · Legal: Privacy policy, Terms and conditions | “Footer” menus (one per column). Footer and Support menu point to the **same** pages: no duplicates. |
| `CONTACT.address` = “Karachi, Pakistan” (Lahore address removed); `CONTACT.city` = “Karachi” | WooCommerce → Settings → General → Store address: city Karachi, country Pakistan; footer contact block prints city and country only. Rank Math Local SEO / `ComputerStore` JSON-LD: `addressLocality` Karachi, `paymentAccepted` “Bank transfer”, `sameAs` = the two social URLs. |
| `SOCIALS`: Facebook `https://www.facebook.com/lzzytechpk/`, Instagram `https://www.instagram.com/lzzytech/` | Footer “Follow us” icon links (`target="_blank"`, `rel="noopener noreferrer"`, labelled “Lzzy Tech on Facebook (opens in a new tab)”). Also add both URLs to the SEO plugin's social profiles. |

**Policy pages (✅ R1).** Text is the client's, from `requirment/*.docx`, kept in the existing PageIntro + prose
layout. Create them as normal WordPress pages with the same slugs:

| Demo route | Source | WordPress |
|---|---|---|
| `/privacy` | Privacy Policy.docx | Page “Privacy policy”; set it in **Settings → Privacy** (WooCommerce links it at checkout). |
| `/terms` | Terms and conditions.docx | Page “Terms and conditions”; set it in **WooCommerce → Settings → Advanced → Terms and conditions** (WooCommerce links it under the place-order button). |
| `/shipping` | Shipping Policy.docx | Page “Shipping policy”, slug `shipping`. Delivery time comes from `SHIPPING.deliveryDays`. |
| `/returns` | Return Policy.docx | Page “Return policy”, slug `returns`. |
| `/shipping-returns` | — | 301/308 redirect to `/shipping` (Redirection plugin or Rank Math → Redirections). |

**Shop filters (✅ Phase 3).** The demo keeps every filter in the URL so a filtered view can be shared. Mapping to
WooCommerce query args (classic theme) / Store API params (headless):

| Demo URL param | WooCommerce (PHP) | Store API |
|---|---|---|
| `q=keyboard` | `s=keyboard&post_type=product` | `search=keyboard` |
| `category=mice,keyboards` | `product_cat=mice,keyboards` | `category=mice,keyboards` |
| `brand=razer` | `product_brand=razer` | `brand=razer` |
| `min=2000&max=20000` | `min_price=2000&max_price=20000` | `min_price` / `max_price` (minor units) |
| `stock=in` | `filter_stock_status=instock` (Product Filters block) | `stock_status[]=instock` |
| `sale=1` | use the On Sale block / `post__in=wc_get_product_ids_on_sale()` | `on_sale=true` |
| `connectivity=Bluetooth` | `filter_connectivity=bluetooth` (+ `query_type_connectivity=or`) | `attributes[0][attribute]=pa_connectivity&attributes[0][slug][]=bluetooth` |
| `colour=Black` | `filter_colour=black` | `attributes[1][attribute]=pa_colour&attributes[1][slug][]=black` |
| `sort=price-asc` | `orderby=price` (`price-desc`, `date`, `rating`, `popularity`) | `orderby=price&order=asc` |
| `page=2` (“Load more”) | `/page/2/` or an AJAX “load more” plugin | `page=2&per_page=12` |

Facet counts come from `getCollectionData(scope)` (Store API `/products/collection-data`). Filters apply instantly
with no reload (history.replaceState); a server request with the same URL renders the same results, so links and
the back button work.

**Product card (✅ Phase 3)** → `woocommerce/content-product.php`. Main image + first gallery image on hover (mouse
only), wishlist heart, sale % / “Only N left” / “Sold out” badges, slide-up “Add to cart” bar on desktop, round
add button on touch, “Notify me” when out of stock. Add to cart respects stock (WooCommerce does the same
server-side) and is announced in an aria-live toast.

**Product page (✅ Phase 4)** → `single-product.php` (classic) or `single-product.html` (block theme):

| Demo part | WooCommerce |
|---|---|
| Gallery: swipe, thumbnails, hover zoom, lightbox | Built in. In `functions.php`: `add_theme_support('wc-product-gallery-zoom')`, `'wc-product-gallery-lightbox'`, `'wc-product-gallery-slider'`. Restyle the thumbnails with the same classes. |
| Title, brand, rating link, price, saving badge | `woocommerce_single_product_summary` hooks (title 5, rating 10, price 10). Saving badge: filter `woocommerce_get_price_html`. |
| Stock line (in / “Only N left” / out) | `woocommerce_get_stock_html` filter; low stock uses the product’s Low stock threshold (5). |
| Quantity stepper capped at stock | Core quantity input already sets `max` to stock; add the −/+ buttons with ~20 lines of JS. |
| Add to cart | Core add-to-cart form. (The Phase 4 “Buy now, pay on delivery” button was **removed in R1**; do not add a buy-now button.) |
| Order on WhatsApp | `wa.me` link built from the product title, quantity and permalink (see `src/lib/whatsapp.ts` for the message format). |
| Delivery / bank transfer / warranty list | Static template part; warranty from the `warranty` custom field. R1: no COD, no free-delivery threshold, no 7-day replacement row. Price note: “Price includes tax. Delivery charges are confirmed before dispatch.” |
| Tabs: Description, Specifications, Reviews | Core tabs via `woocommerce_product_tabs`: rename “Additional information” to “Specifications”. Specifications = product attributes. |
| Reviews: breakdown, verified buyer, form | Core reviews (`comments.php` in the WooCommerce templates). “Verified owner” label is core (Settings → Products → Reviews). The demo form saves to this browser only; WordPress saves it as a pending comment. |
| “At a glance” numbers, story panels | ACF fields `highlights` and `story` (§2), rendered after the summary. |
| You may also like | Core related products (`woocommerce_output_related_products_args`: 4 columns). |
| Recently viewed | Core **Recently Viewed Products** block, or a cookie list (`woocommerce_recently_viewed` is set by the Recently Viewed widget). |
| Product + BreadcrumbList JSON-LD | WooCommerce prints Product schema; Rank Math / Yoast add BreadcrumbList. Disable duplicates in the SEO plugin. |
| Notify me (out of stock) | Back In Stock Notifier plugin form in place of the add-to-cart form. |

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
| `regular_price`, `sale_price` | **General** tab. Woo stores prices as strings; `sale_price` is `""` when not on sale. |
| `date_on_sale_to` | **General** tab → "Schedule" link under Sale price. Drives the countdown. |
| `manage_stock`, `stock_quantity`, `stock_status` | **Inventory** tab → "Track stock quantity", Quantity, Stock status. |
| `low_stock_amount` | **Inventory** tab → "Low stock threshold" (store default: WooCommerce → Settings → Products → Inventory). Set to 5. |
| `categories` | **Product categories** box. Category image + description: Products → Categories. |
| `tags` | **Product tags** box. |
| `brands` | **Brands** box (WooCommerce core). Brand description/logo: Products → Brands. |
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
| `getCollectionData(scope)` | Store API `GET /products/collection-data?calculate_price_range=true&calculate_attribute_counts[]=…` |
| `getCategories()`, `getBrands()` | Store API `GET /products/categories`, REST v3 `GET /products/brands` |
| `getReviews(id)` | Store API `GET /products/reviews?product_id=…` |
| `getStock(ids)` | Store API `GET /products?include=…` (read `is_in_stock`, `low_stock_remaining`) or REST v3 `stock_quantity` |
| `createOrder(payload)` | Store API `POST /cart/add-item` per line, then `POST /checkout` with `payment_method: "bacs"` (**not** `"cod"` since R1) and `billing_address.state` = the province code (e.g. `SD`). The order comes back `on-hold`; the demo's `Order` has `paymentMethod: "bacs"`, `paymentMethodTitle: "Bank Transfer"`, `status: "on-hold"`, `customer.province`, and no `deliveryFee` (`total` = products; shipping is added when confirmed). |

Sort options map to `orderby`: featured → `menu_order` (or a featured-first meta query), newest → `date`, price → `price`
(`order=asc/desc`), rating → `rating`, discount → custom (see `/deals` row above).

**Product images.** `ProductImage` shows the photo when `/public/products/<slug>-1.webp` (main) and `-2.webp` (hover)
exist, and a calm placeholder (category icon + name) otherwise. `npm run dev`/`build` regenerate
`src/data/image-manifest.ts` so missing files never 404. Prompts and the photo brief for every product are in
`scripts/image-prompts.md` ✅. All 30 products have both files (60 images) plus 9 category covers under
`/public/categories/<slug>.webp`. **WordPress mapping:** `<slug>-1.webp` → WooCommerce **Product image**
(featured); `<slug>-2.webp` → first **Product gallery** image (card hover / second gallery slide); category
covers → Products → Categories → Thumbnail.

**SEO (✅ Phase 8).** Every public page has its own title, description, canonical URL and matching Open Graph tags
(`pageMetadata()` in `src/lib/seo.ts`). Private pages (cart, checkout, order received, wishlist) are `noindex`.

| Demo | WordPress |
|---|---|
| `src/app/sitemap.ts` → `/sitemap.xml` (pages, categories, brands, products) | Rank Math / Yoast sitemaps (enable product, `product_cat`, `product_brand`; disable tags and attachments). |
| `src/app/robots.ts` → `/robots.txt` (blocks cart, checkout, order received, wishlist, `?debugStock`) | SEO plugin robots editor. WooCommerce already sends `noindex` on cart, checkout and my account. |
| `src/app/opengraph-image.tsx` (brand card) and `product/[slug]/opengraph-image.tsx` (name, brand, price) | Default social image in the SEO plugin; products use their featured image. A dynamic price card needs a plugin or a small `og:image` endpoint, which is optional. |
| Product, BreadcrumbList, FAQPage, ComputerStore JSON-LD | WooCommerce prints Product; the SEO plugin adds BreadcrumbList, FAQ (FAQ block) and LocalBusiness. Remove duplicates. |
| Metadata in `<head>` for every visitor (`htmlLimitedBots` in `next.config.ts`) | Default in WordPress. |

**Home page (✅ Phases 6–7)** → `front-page.php`. Section by section:

| Demo section | WordPress |
|---|---|
| Hero slider | ACF repeater “Hero” (eyebrow, title, body, two buttons, product) or one Cover block per slide; GSAP as in §4. Content: `HERO_SLIDES` in `src/config/home.ts`. |
| Trust strip (delivery, bank transfer, warranty, genuine products) | Columns block / template part. Content: `TRUST_ITEMS` (R1: COD and 7-day replacement items replaced). |
| Featured this week | **Product Collection** block, “Featured products” (star in the product list). |
| Shop by category | **Product Categories List** block, first 6 by menu order. |
| Deal of the week | Template part reading the on-sale product with a sale end date (see `/deals`). |
| New arrivals | **Product Collection** block, “Newest”. |
| Build your setup | ACF relationship field (products) + a small form: each ticked product posts to `?add-to-cart=ID` (or use a bundle plugin). Out-of-stock items are disabled. Content: `SETUP_BUNDLE`. |
| Brand strip | Loop over `product_brand` terms ordered by count, first 12, text only (no third-party logos). |
| Reviews | Latest 4–5★ product reviews, one per product (`get_comments(['type' => 'review', 'number' => 30])` then filter). Carousel = native scroll-snap row with prev/next buttons, no autoplay. |
| Newsletter | Mailchimp for WP or MailPoet form. The demo validates and stores the address locally only. |

## 3. Plugins (keep the list short)

| Plugin | Purpose | Needed? |
|---|---|---|
| **WooCommerce** | Store, products, cart, checkout, orders, reviews, Brands (core since 9.6), Direct bank transfer / BACS (built in; Cash on Delivery stays **disabled**). | Required |
| **LiteSpeed Cache** | Page cache, CSS/JS optimisation, WebP; Hostinger runs LiteSpeed servers. | Required |
| **Rank Math** *or* **Yoast SEO** | Sitemaps, meta, Product schema. Pick one. | Required |
| A WhatsApp order button plugin (e.g. "Click to Chat") | "Order on WhatsApp" with a pre-filled product/cart message. Could also be ~30 lines of theme PHP instead, see `whatsappLink()` in `src/config/site.ts`. | Optional |
| A wishlist plugin (e.g. "TI WooCommerce Wishlist" or "YITH WooCommerce Wishlist") | `/wishlist`, heart buttons (demo: `src/store/wishlist-store.ts`, saved in the browser). | Optional |
| A "Back In Stock Notifier"-type plugin | "Notify me" form on out-of-stock products (email or mobile), emails when restocked. Demo: `NotifyMeDialog`, requests stored locally. | Recommended |
| A forms plugin (WPForms Lite, Fluent Forms or Contact Form 7) | Contact form (`/contact`). | Required for contact |
| Mailchimp for WP *or* MailPoet | Newsletter sign-up on the home page (double opt-in). | Optional |
| ACF (Advanced Custom Fields) | Warranty and story fields (§2). Free version is enough unless a repeater is used. | Recommended |
| Reviews plugin | Not needed: WooCommerce reviews + "verified owner" label cover the demo's features. | No |

## 4. Porting GSAP

✅ Built in Phase 6. Only **GSAP 3.15** (core + ScrollTrigger, SplitText, Flip; all free since 3.13) and **Lenis**
are used; no other animation library. Card hover, drawers and toasts are plain CSS transitions.

**Loading.** In the demo all motion code is loaded with a dynamic `import()` after hydration
(`src/components/motion/motion-controller.tsx`), so it never delays the first paint. In WordPress:

- Ship `gsap.min.js`, `ScrollTrigger.min.js`, `SplitText.min.js`, `Flip.min.js` and `lenis.min.js` **as local files**
  in the theme (`assets/vendor/`), not from a CDN.
- Enqueue them in `functions.php` with `wp_enqueue_script(…, ['in_footer' => true, 'strategy' => 'defer'])`, plus one
  file `assets/js/lzzy-motion.js` that is a port of `src/components/motion/motion-runtime.ts` (no React in it).
- Only enqueue `Flip` on shop archives and `SplitText` on the front page.

**Hooks (same `data-*` attributes in PHP templates):**

| Attribute | Effect | Demo component → WP template |
|---|---|---|
| `data-anim="reveal"` | Section slides up 28px (16px on mobile) and fades in once when it enters the viewport; children with `data-anim-item` stagger 0.07s. Content already on screen at load is never hidden. Uses **IntersectionObserver** (not ScrollTrigger): no layout read per element, which keeps start-up cheap on long pages. | Home sections, rails, highlights → every template ✅ |
| `data-anim="parallax"` + `data-depth="0.08…0.75"` | Hero layers follow the mouse (desktop) and drift on scroll (ScrollTrigger scrub). | `HeroSlider` → `front-page.php` ✅ |
| `data-hero-title` | Headline revealed word by word with SplitText (`mask: "words"`) on slide change; reverted after, so the text stays plain. | `HeroSlider` → `front-page.php` ✅ |
| `data-anim="flip-grid"` + `data-flip-item` | Flip reordering when filters or sort change; new cards fade in. | `ShopView` → `archive-product.php` (wrap the loop; run Flip around the AJAX filter update) ✅ |
| `data-fly-source` / card image | A round thumbnail flies from the card or gallery to the cart icon. | `ProductCard`, `ProductGallery` → `content-product.php`, `single-product.php` ✅ |
| `data-cart-icon`, `data-cart-count` | Fly-to-cart target; the counter bounces. | Header → `header.php` ✅ |
| `data-anim="story"` + `data-story-panel`, `data-story-step`, `data-story-visual` | Desktop: the visual stays pinned (CSS `position: sticky`), panels light up one by one and the step counter follows. | `ProductStory` → `single-product.php` ✅ |
| `data-count-to="26000"` | Number counts up from 0 when visible (formatted `26,000`), via IntersectionObserver. Server HTML already has the final value. | `SpecHighlights` → `single-product.php` ✅ |
| `data-site-header` | Header hides on scroll down (after 160px) and returns on scroll up; never while a panel is open or focus is inside it. | `SiteHeader` → `header.php` ✅ |
| `data-magnetic` | Button leans up to 8px towards the cursor (mouse only). | Hero CTAs, Add to cart → templates ✅ |
| `<main>` | Fades in on client-side navigation. WordPress does full page loads, so skip this (or use the View Transitions API). | `MotionController` ✅ |

- **ScrollTrigger is only used for scrubbed effects** (hero scroll parallax, story panels). One-shot reveals and
  count-ups use IntersectionObserver; port them the same way in `lzzy-motion.js`.
- **Lenis** smooth scrolling is synced to ScrollTrigger (`lenis.on('scroll', ScrollTrigger.update)` and
  `gsap.ticker`). It stops while a drawer or modal is open, and lets menus, drawers and the filter sidebar scroll
  natively (`data-lenis-prevent` / `role="dialog"`).
- **Fly-to-cart** in WordPress hooks into WooCommerce's jQuery event:
  `jQuery(document.body).on('added_to_cart', (e, fragments, hash, $button) => { … })`. The header counter is refreshed
  through **cart fragments** (`woocommerce_add_to_cart_fragments` filter returning the `[data-cart-count]` markup).
- **Reduced motion:** with `prefers-reduced-motion: reduce` there is no Lenis, no reveals, parallax, magnetic
  buttons, count-up or Flip, and the hero does not autoplay. Below 1024px: no mouse parallax, no story progress,
  shorter reveal distance.
- **Accessibility:** hero autoplay (7s) pauses on hover, keyboard focus and with the Pause button; slides are
  `role="group"` with `aria-roledescription="slide"`.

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
   **disable Cash on delivery** and every other method. Title “Bank Transfer”, description “Pay via IBFT, then send
   your receipt on WhatsApp” (`PAYMENT` in `src/config/site.ts`). Instructions (shown on the thank-you page and in
   the on-hold email): “Transfer the order total and send your payment receipt on WhatsApp with your order number.
   We dispatch once the payment is verified.”
2. **Account details.** In the BACS settings add one account with the values in `BANK_DETAILS` (bank name, account
   title, account number, IBAN). The demo values are placeholders: get the real ones from the client.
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
5. **Cart: no COD or free-delivery messaging.** The demo's mini-cart and `/cart` show only items, quantity, subtotal
   and total: no “Pay in cash” note, no free-delivery progress bar, no Delivery row. In WordPress: no free-shipping
   bar plugin; Settings → Shipping → Options: turn **off** “Enable the shipping calculator on the cart page”; hide the
   shipping row on the cart with `add_filter('woocommerce_cart_ready_to_calc_shipping', fn($show) => is_cart() ? false : $show);`.
   The checkout and the order page show “Delivery: Confirmed before dispatch” (`CartTotals showDelivery`).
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
   send your receipt next.” Style the box like the demo: red-tinted border while unticked, olive when ticked. On
   phones the demo shows the box and button after the Payment section (the summary itself stays collapsible at the top).
8. **Order-received page** (`checkout/thankyou.php`, R1): BACS already prints “Our bank details” via
   `woocommerce_thankyou_bacs`; restyle it like the demo's “Bank transfer details” card (amount, bank, account title,
   account number, IBAN, payment reference = order number, copy buttons). Add the **Send receipt on WhatsApp** button
   with a `woocommerce_thankyou` hook: `wa.me/{WHATSAPP_NUMBER}?text=` + “Hi Lzzy Tech, I have paid {total} by bank
   transfer for order {number}. Here is my payment receipt:” (`receiptWhatsAppLink` in `src/lib/whatsapp.ts`). Next
   steps: Transfer → Send receipt → Dispatch (after verification, tracking number shared, 2–5 working days). Payment
   line: “Bank transfer · awaiting your receipt”. Delivery address shows “City, Province”.
9. **General settings:** currency **Pakistani rupee (PKR)**, 0 decimals, thousand separator `,`, currency position
   “Left with space”. WooCommerce's default PKR symbol is `₨`; to match the demo's `Rs 24,900`, filter
   `woocommerce_currency_symbol` to return `Rs` for `PKR`.
10. **WhatsApp messages** (`src/lib/whatsapp.ts`): product and cart messages say “Payment: Bank Transfer”; the cart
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
