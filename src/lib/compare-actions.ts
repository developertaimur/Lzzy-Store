import { COMPARE_MAX, COMPARE_MIN } from "@/config/compare";
import { useCompareStore } from "@/store/compare-store";
import { toast } from "@/store/toast-store";
import { compareCategory } from "./compare";
import { getStockState } from "./stock";
import type { CartProduct } from "./cart-actions";

/** What the compare button needs to know about a product. */
export type CompareProduct = CartProduct & { category: string };

const nameOf = (slug: string | null) => compareCategory(slug)?.name ?? "another category";

function announceAdded(product: CompareProduct) {
  const count = useCompareStore.getState().ids.length;
  toast(`${product.name} added to compare (${count} of ${COMPARE_MAX}).`, {
    tone: "success",
    action:
      count >= COMPARE_MIN
        ? { label: "Compare now", href: "/compare/view" }
        : { label: "Choose more", href: `/compare?category=${product.category}` },
  });
}

/**
 * Adds the product to the comparison, or removes it when it is already there. Applies every rule from the client
 * spec: same category only, at most 4, no duplicates, out-of-stock products cannot be added. Each outcome is
 * announced in a toast (aria-live). Returns true when the product is in the comparison afterwards.
 */
export function toggleCompare(product: CompareProduct): boolean {
  const store = useCompareStore.getState();
  if (store.ids.includes(product.id)) {
    store.remove(product.id);
    toast(`${product.name} removed from compare.`);
    return false;
  }
  if (getStockState(product) === "out") {
    toast(`${product.name} is out of stock, so it cannot be compared.`, { tone: "error" });
    return false;
  }
  const result = store.add(product.id, product.category);
  if (result === "added") {
    announceAdded(product);
    return true;
  }
  if (result === "full") {
    toast(`You can compare up to ${COMPARE_MAX} products. Remove one to add another.`, {
      tone: "error",
      action: { label: "View comparison", href: "/compare/view" },
    });
    return false;
  }
  if (result === "other-category") {
    toast(`You are comparing ${nameOf(store.category)}. Products from different categories cannot be mixed.`, {
      tone: "error",
      action: {
        label: "Clear and add",
        onClick: () => {
          useCompareStore.getState().clear();
          useCompareStore.getState().add(product.id, product.category);
          announceAdded(product);
        },
      },
    });
    return false;
  }
  return true; // duplicate: already there
}
