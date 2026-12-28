# Product and category image prompts

Use these to generate the store photography. Until a file exists, the site shows a clean placeholder
(category icon + product name), so images can be added one by one.

## How to add images

1. Generate each image at **1600 × 1600** (products) or **1600 × 1200** (categories, 4:3).
2. Export as **WebP, quality ~85**.
3. Save with these exact names:
   - `public/products/<slug>-1.webp`: main studio photo (prompt below + shared style)
   - `public/products/<slug>-2.webp`: second image, shown when hovering a product card (prompt below + the image-2 view)
   - `public/categories/<slug>.webp`: category cover
4. Run `npm run dev` or `npm run build`. Both refresh `src/data/image-manifest.ts` automatically
   (or run `npm run images:manifest`).

WordPress: upload the same files to the Media Library. `-1` is the **Product image**, `-2` is the first
**Product gallery** image; category covers go in Products → Categories → Thumbnail.

## Shared style (append to every product prompt)

R4: the site's image tiles are Pure White, so new product photos use a pure white backdrop. The 60 demo
photos in `public/products` were made earlier with a warm ivory backdrop and have not been regenerated.

> Studio product photograph, single product centered, soft diffused light, pure white seamless background (#FFFFFF), subtle natural shadow under the product, high detail, sharp focus, 1:1 square, no text, no watermark, no visible brand logo, premium minimal ecommerce style.

## Image 2 (`-2.webp`, hover image)

Same prompt as image 1, but replace the view with:

> three-quarter back angle, on a charcoal wooden desk with an olive felt desk mat, shallow depth of field, lifestyle shot

## Product prompts (image 1)

| Slug | Prompt |
|---|---|
| keychron-k2-pro | Compact 75% wireless mechanical keyboard, dark grey aluminium frame, grey and charcoal keycaps with one olive escape key, three-quarter front view |
| redragon-k552-kumara | Tenkeyless gaming mechanical keyboard, black metal top plate, black floating keycaps, soft white backlight, three-quarter view |
| logitech-g-pro-x-tkl | Slim tenkeyless wireless gaming keyboard, matte black, low-profile keycaps, small volume roller top right, top-down angled view |
| royal-kludge-rk84 | 75% hot-swappable mechanical keyboard, white case, white and light grey keycaps, three-quarter view |
| fantech-maxfit61 | 60% compact mechanical keyboard, black case, black and grey keycaps, minimal, top-down angled view |
| logitech-g502-x-plus | Ergonomic wireless gaming mouse with many side buttons and aggressive angular shell, matte black, side profile three-quarter view |
| razer-deathadder-v3 | Lightweight ergonomic wired gaming mouse, matte black, braided cable curving away, three-quarter view |
| logitech-mx-master-3s | Ergonomic productivity mouse with thumb rest and side scroll wheel, graphite grey, three-quarter view |
| fantech-helios-xd3 | Symmetrical lightweight wireless gaming mouse, white, small USB receiver beside it, three-quarter view |
| redragon-m711-cobra | Classic ergonomic wired gaming mouse, black, braided cable, three-quarter view |
| hyperx-cloud-ii | Over-ear gaming headset, black with dark red accents on the aluminium frame, memory foam ear cushions, detachable mic, three-quarter view |
| steelseries-arctis-nova-3 | Lightweight over-ear gaming headset, black, suspension headband, retractable mic, three-quarter view |
| razer-blackshark-v2-x | Esports over-ear headset, black, flexible boom mic, slim frame, three-quarter view |
| fantech-mh90 | Budget over-ear headset, matte black, padded headband, foldable boom mic, three-quarter view |
| msi-g2412-24 | 24 inch flat gaming monitor, thin bezels, black stand with V base, screen showing an abstract olive and charcoal wallpaper, front three-quarter view |
| samsung-odyssey-g5-27 | 27 inch curved gaming monitor, black, slim bezels, screen showing a calm landscape wallpaper, three-quarter view |
| dell-s2721ds-27 | 27 inch flat office monitor, silver and white stand with round base, thin bezels, screen showing soft abstract wallpaper, three-quarter view |
| xiaomi-34-curved | 34 inch ultrawide curved monitor, black, wide stand, screen showing a panoramic mountain wallpaper, front view |
| logitech-c920 | Full HD webcam, black, wide horizontal body, clip mount, front three-quarter view |
| logitech-brio-300 | Compact rounded webcam, graphite grey, privacy shutter, clip mount, front three-quarter view |
| a4tech-pk-910h | Small HD webcam, black, round lens, adjustable clip, front three-quarter view |
| steelseries-qck-heavy-xxl | Extra large thick cloth mousepad, plain black, partly rolled at one corner to show thickness, top-down angled view |
| razer-gigantus-v2 | Large cloth gaming mousepad, black with subtle texture, flat, top-down angled view |
| lzzy-olive-desk-mat | Large olive green felt desk mat 90 by 40 cm with stitched edges, partly rolled, top-down angled view |
| fifine-k669 | USB condenser microphone, black metal body, mesh head, small tripod stand, three-quarter view |
| hyperx-quadcast-s | Streaming USB microphone in shock mount, cylindrical body with soft warm internal light, desk stand, three-quarter view |
| ugreen-7-in-1-usb-c-hub | USB-C hub, space grey aluminium, multiple ports (HDMI, USB-A, SD card), short cable, top-down angled view |
| north-bayou-f80 | Gas spring single monitor arm, black, clamp base, extended pose, side view |
| xbox-wireless-controller | Wireless game controller, matte carbon black, textured grips, front three-quarter view |
| cooler-master-notepal-x3 | Laptop cooling pad, black, large mesh surface with one big fan visible, slight angle, three-quarter view |

## Category covers (`public/categories/<slug>.webp`, 4:3, 1600 × 1200)

Style for every category prompt:

> Lifestyle flat lay on charcoal desk with olive accents, soft diffused light, high detail, sharp focus, 4:3, no text, no watermark, no visible brand logo, premium minimal ecommerce style.

| Slug | Subject |
|---|---|
| keyboards | a mechanical keyboard and a mouse |
| mice | two computer mice, one wireless ergonomic and one lightweight gaming mouse |
| headsets | an over-ear headset resting beside a keyboard |
| monitors | a slim monitor on a desk with a keyboard in front |
| webcams | a webcam clipped to the top edge of a monitor |
| mousepads | an olive felt desk mat with a keyboard and mouse on it |
| microphones | a USB microphone on a small stand next to headphones |
| controllers | a wireless game controller next to a laptop |
| accessories | a USB-C hub, a coiled cable and a monitor arm clamp |
| processors-cpu | a desktop processor chip lying beside its open box, a small thermal paste syringe |
| motherboards | an ATX motherboard seen from above at a slight angle, RAM slots and heatsinks visible |
| graphics-cards-gpu | a graphics card with two fans lying at an angle, backplate edge visible |
| ram-memory | two desktop RAM sticks with low-profile heat spreaders, one standing on its edge |
| storage-ssd-hdd | an M.2 NVMe SSD, a 2.5-inch SATA SSD and a 3.5-inch hard drive in a neat row |
| power-supplies-psu | a modular power supply unit with a few sleeved cables coiled beside it |
| pc-cases | a compact mid-tower PC case with a tempered glass side panel, empty and clean |
| cpu-coolers | a tower air CPU cooler with one fan, heat pipes visible, beside a small processor |
| case-fans | three 120 mm case fans stacked and fanned out, one showing the blades head-on |
| ps5 | a white games console standing upright beside a wireless controller, no logos |
| steering-wheels | a racing steering wheel clamped to the desk edge with a pedal set below |
| speakers | a pair of compact desktop speakers either side of a closed laptop |
| power-banks | two slim power banks, one charging a phone with a short braided cable |
| chargers | a compact USB-C wall charger, a two-port charger and a coiled cable |
| earbuds-earphones | an open wireless earbuds case with both buds beside a pair of wired earphones |
| smart-watches-smart-bands | a smart watch and a slim fitness band lying side by side |
| wifi-routers | a matte black Wi-Fi router with its antennas raised, a network cable beside it |
