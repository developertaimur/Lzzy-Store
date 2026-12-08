/**
 * Delivery cities for the checkout city field (searchable), with "Other" last.
 * WooCommerce: a select for `billing_city` / `shipping_city` via the `woocommerce_checkout_fields` filter.
 */
export const OTHER_CITY = "Other";

export const CITIES = [
  "Karachi",
  "Lahore",
  "Islamabad",
  "Rawalpindi",
  "Faisalabad",
  "Multan",
  "Peshawar",
  "Quetta",
  "Hyderabad",
  "Gujranwala",
  "Sialkot",
  "Bahawalpur",
  "Sargodha",
  "Sukkur",
  "Larkana",
  "Sheikhupura",
  "Abbottabad",
  "Mardan",
  "Gujrat",
  "Sahiwal",
  "Okara",
  "Rahim Yar Khan",
  "Dera Ghazi Khan",
  "Jhelum",
  "Kasur",
  "Chiniot",
  "Wah Cantt",
  "Attock",
  "Mansehra",
  "Nawabshah",
  "Mirpur (AJK)",
  "Muzaffarabad",
  "Gilgit",
  "Skardu",
  "Mingora (Swat)",
  OTHER_CITY,
] as const;
