/**
 * Product comparison: which categories can be compared and which specification rows each one shows.
 * Rows follow the client's "Dynamic Category-Specific Specifications" table, plus a few useful rows the catalogue
 * already has. A row reads the product attribute whose name matches `label` or one of `keys` (case-insensitive);
 * when a product has none, the cell shows "Not specified".
 * WooCommerce: name the product attributes exactly like these labels (or a listed alias) so they line up.
 */
import type { CategorySlug } from "@/data/catalogue-types";
import { CATEGORY_DEFS } from "@/data/category-defs";

export const COMPARE_MIN = 2;
export const COMPARE_MAX = 4;
export const NOT_SPECIFIED = "Not specified";

export type CompareRow = { label: string; keys?: string[] };

const WARRANTY: CompareRow = { label: "Warranty" };
const WATER_RESISTANCE: CompareRow = { label: "Water resistance", keys: ["IP rating", "Water rating"] };

/**
 * In the client's dropdown order, then the Revision 3 categories. Accessories is left out: it mixes hubs, monitor
 * arms and cooling pads, which share no specifications. The client's "Gaming Mice" is the store's "Mice" category.
 */
const ROWS: Partial<Record<CategorySlug, CompareRow[]>> = {
  keyboards: [
    { label: "Switch type" },
    { label: "Layout" },
    { label: "Connectivity" },
    { label: "Backlight", keys: ["Backlighting", "Lighting", "RGB lighting"] },
    { label: "Polling rate" },
    { label: "Battery life" },
    { label: "Keycaps" },
    { label: "Weight" },
    WARRANTY,
  ],
  mice: [
    { label: "Max DPI", keys: ["DPI"] },
    { label: "Sensor" },
    { label: "Weight" },
    { label: "Buttons" },
    { label: "Connectivity" },
    { label: "Polling rate" },
    { label: "Battery life" },
    WARRANTY,
  ],
  headsets: [
    { label: "Driver size" },
    { label: "Connectivity" },
    { label: "Microphone" },
    { label: "Frequency response" },
    { label: "Surround" },
    { label: "Weight" },
    { label: "Compatibility" },
    WARRANTY,
  ],
  mousepads: [
    { label: "Dimensions" },
    { label: "Surface", keys: ["Material"] },
    { label: "Base" },
    { label: "Thickness" },
    { label: "Edges" },
    WARRANTY,
  ],
  controllers: [
    { label: "Connectivity" },
    { label: "Compatibility" },
    { label: "Battery life" },
    { label: "Controls" },
    { label: "Audio" },
    { label: "Weight" },
    WARRANTY,
  ],
  microphones: [
    { label: "Type", keys: ["Microphone type"] },
    { label: "Polar pattern" },
    { label: "Frequency response" },
    { label: "Sample rate" },
    { label: "Connectivity" },
    { label: "Controls" },
    WARRANTY,
  ],
  webcams: [
    { label: "Video resolution", keys: ["Resolution"] },
    { label: "Field of view" },
    { label: "Focus" },
    { label: "Microphone" },
    { label: "Connectivity" },
    { label: "Privacy", keys: ["Privacy shutter"] },
    WARRANTY,
  ],
  monitors: [
    { label: "Screen size" },
    { label: "Resolution" },
    { label: "Refresh rate" },
    { label: "Panel type", keys: ["Panel"] },
    { label: "Response time" },
    { label: "Adaptive sync" },
    { label: "Ports" },
    WARRANTY,
  ],
  "processors-cpu": [
    { label: "Cores" },
    { label: "Threads" },
    { label: "Clock speed", keys: ["Boost clock", "Max boost clock", "Base clock"] },
    { label: "Socket" },
    { label: "Cache", keys: ["L3 cache"] },
    { label: "TDP" },
    WARRANTY,
  ],
  motherboards: [
    { label: "Socket" },
    { label: "Chipset" },
    { label: "RAM support", keys: ["Memory support"] },
    { label: "Form factor" },
    WARRANTY,
  ],
  "graphics-cards-gpu": [
    { label: "VRAM", keys: ["Memory size", "Video memory"] },
    { label: "Memory type" },
    { label: "Interface" },
    { label: "Clock speed", keys: ["Boost clock", "Base clock"] },
    { label: "Recommended PSU" },
    WARRANTY,
  ],
  "ram-memory": [
    { label: "Capacity" },
    { label: "Type", keys: ["Memory type"] },
    { label: "Speed" },
    { label: "Latency", keys: ["CAS latency"] },
    WARRANTY,
  ],
  "storage-ssd-hdd": [
    { label: "Capacity" },
    { label: "Type", keys: ["Drive type"] },
    { label: "Interface" },
    { label: "Read speed" },
    { label: "Write speed" },
    WARRANTY,
  ],
  "power-supplies-psu": [
    { label: "Wattage" },
    { label: "Efficiency rating", keys: ["Efficiency", "80 Plus rating"] },
    { label: "Modular type", keys: ["Modular"] },
    WARRANTY,
  ],
  "pc-cases": [
    { label: "Form factor", keys: ["Motherboard support"] },
    { label: "Dimensions" },
    { label: "GPU clearance", keys: ["Max GPU length"] },
    WARRANTY,
  ],
  "cpu-coolers": [
    { label: "Cooler type", keys: ["Type"] },
    { label: "Compatibility", keys: ["Socket support"] },
    { label: "Fan size" },
    WARRANTY,
  ],
  "case-fans": [
    { label: "Fan size" },
    { label: "RPM", keys: ["Fan speed"] },
    { label: "Airflow" },
    { label: "Noise level" },
    WARRANTY,
  ],
  // Revision 3 categories: the usual specifications for each kind of product (no client table for these yet).
  ps5: [
    { label: "Type", keys: ["Product type"] },
    { label: "Edition" },
    { label: "Storage" },
    { label: "Compatibility" },
    WARRANTY,
  ],
  "steering-wheels": [
    { label: "Compatibility" },
    { label: "Rotation", keys: ["Rotation angle", "Max rotation"] },
    { label: "Force feedback" },
    { label: "Pedals" },
    { label: "Connectivity" },
    WARRANTY,
  ],
  speakers: [
    { label: "Type", keys: ["Speaker type"] },
    { label: "Output power", keys: ["Power output", "RMS power"] },
    { label: "Connectivity" },
    { label: "Battery life" },
    WATER_RESISTANCE,
    { label: "Weight" },
    WARRANTY,
  ],
  "power-banks": [
    { label: "Capacity" },
    { label: "Output power", keys: ["Max output"] },
    { label: "Ports" },
    { label: "Fast charging" },
    { label: "Weight" },
    WARRANTY,
  ],
  chargers: [
    { label: "Output power", keys: ["Wattage", "Max output"] },
    { label: "Ports" },
    { label: "Fast charging" },
    { label: "Compatibility" },
    WARRANTY,
  ],
  "earbuds-earphones": [
    { label: "Type", keys: ["Earphone type"] },
    { label: "Connectivity" },
    { label: "Noise cancellation", keys: ["ANC"] },
    { label: "Battery life" },
    { label: "Microphone" },
    WATER_RESISTANCE,
    WARRANTY,
  ],
  "smart-watches-smart-bands": [
    { label: "Display", keys: ["Screen size"] },
    { label: "Battery life" },
    WATER_RESISTANCE,
    { label: "Health sensors", keys: ["Sensors"] },
    { label: "Compatibility" },
    WARRANTY,
  ],
  "wifi-routers": [
    { label: "Wi-Fi standard", keys: ["WiFi standard"] },
    { label: "Speed", keys: ["Max speed"] },
    { label: "Bands" },
    { label: "Ports" },
    { label: "Coverage" },
    WARRANTY,
  ],
};

export type CompareCategory = { slug: CategorySlug; name: string; rows: CompareRow[] };

/** Categories shown in the Compare dropdown, with the store's own names (e.g. "Mice", "RAM / Memory"). */
export const COMPARE_CATEGORIES: CompareCategory[] = (Object.keys(ROWS) as CategorySlug[]).map((slug) => ({
  slug,
  name: CATEGORY_DEFS.find((c) => c.slug === slug)?.name ?? slug,
  rows: ROWS[slug] ?? [],
}));
