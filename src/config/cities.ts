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

/**
 * Provinces and territories for the required checkout "Province" field.
 * `code` is WooCommerce's built-in Pakistan state code, so the value maps straight onto `billing_state` /
 * `shipping_state` (WooCommerce's own label for JK is "Azad Kashmir").
 */
export const PROVINCES = [
  { code: "PB", name: "Punjab" },
  { code: "SD", name: "Sindh" },
  { code: "KP", name: "Khyber Pakhtunkhwa" },
  { code: "BA", name: "Balochistan" },
  { code: "IS", name: "Islamabad Capital Territory" },
  { code: "GB", name: "Gilgit-Baltistan" },
  { code: "JK", name: "Azad Jammu and Kashmir" },
] as const;

export type ProvinceName = (typeof PROVINCES)[number]["name"];

export function isProvince(value: string): boolean {
  return PROVINCES.some((p) => p.name === value);
}

/** Pre-fills the province when a listed city is chosen; the shopper can still change it. */
export const CITY_PROVINCE: Partial<Record<(typeof CITIES)[number], ProvinceName>> = {
  Karachi: "Sindh",
  Lahore: "Punjab",
  Islamabad: "Islamabad Capital Territory",
  Rawalpindi: "Punjab",
  Faisalabad: "Punjab",
  Multan: "Punjab",
  Peshawar: "Khyber Pakhtunkhwa",
  Quetta: "Balochistan",
  Hyderabad: "Sindh",
  Gujranwala: "Punjab",
  Sialkot: "Punjab",
  Bahawalpur: "Punjab",
  Sargodha: "Punjab",
  Sukkur: "Sindh",
  Larkana: "Sindh",
  Sheikhupura: "Punjab",
  Abbottabad: "Khyber Pakhtunkhwa",
  Mardan: "Khyber Pakhtunkhwa",
  Gujrat: "Punjab",
  Sahiwal: "Punjab",
  Okara: "Punjab",
  "Rahim Yar Khan": "Punjab",
  "Dera Ghazi Khan": "Punjab",
  Jhelum: "Punjab",
  Kasur: "Punjab",
  Chiniot: "Punjab",
  "Wah Cantt": "Punjab",
  Attock: "Punjab",
  Mansehra: "Khyber Pakhtunkhwa",
  Nawabshah: "Sindh",
  "Mirpur (AJK)": "Azad Jammu and Kashmir",
  Muzaffarabad: "Azad Jammu and Kashmir",
  Gilgit: "Gilgit-Baltistan",
  Skardu: "Gilgit-Baltistan",
  "Mingora (Swat)": "Khyber Pakhtunkhwa",
};

export function provinceForCity(city: string): ProvinceName | undefined {
  return CITY_PROVINCE[city as (typeof CITIES)[number]];
}
