import { PAYMENT, SITE, whatsappLink } from "@/config/site";
import { formatPKR } from "./price";

/**
 * Pre-filled WhatsApp messages (wa.me links). The number is WHATSAPP_NUMBER in src/config/site.ts.
 * WordPress: the same text from a small PHP helper or a "Click to Chat" plugin template.
 */
export type WhatsAppLine = { name: string; quantity: number; unitPrice: number; slug?: string };

export function productWhatsAppLink(line: WhatsAppLine): string {
  const parts = [
    "Hi Lzzy Tech, I would like to order:",
    `• ${line.name} × ${line.quantity} = ${formatPKR(line.unitPrice * line.quantity)}`,
  ];
  if (line.slug) parts.push(`Link: ${SITE.url}/product/${line.slug}`);
  parts.push("", `Payment: ${PAYMENT.title}`, "My name and city: ");
  return whatsappLink(parts.join("\n"));
}

export function cartWhatsAppLink(
  lines: WhatsAppLine[],
  totals: { subtotal: number; total: number },
  customer?: { fullName?: string; phone?: string; city?: string; province?: string; address?: string },
): string {
  const parts = [
    "Hi Lzzy Tech, I would like to order:",
    ...lines.map((l) => `• ${l.name} × ${l.quantity} = ${formatPKR(l.unitPrice * l.quantity)}`),
    "",
    `Total: ${formatPKR(totals.total)} (delivery charges to be confirmed)`,
    `Payment: ${PAYMENT.title}`,
  ];
  const details = [
    customer?.fullName && `Name: ${customer.fullName}`,
    customer?.phone && `Phone: ${customer.phone}`,
    customer?.city && `City: ${customer.city}`,
    customer?.province && `Province: ${customer.province}`,
    customer?.address && `Address: ${customer.address}`,
  ].filter(Boolean) as string[];
  if (details.length) parts.push("", ...details);
  return whatsappLink(parts.join("\n"));
}

/** Order-success page: the customer sends their bank transfer receipt for this order. */
export function receiptWhatsAppLink(orderNumber: string, total: number): string {
  return whatsappLink(
    `Hi Lzzy Tech, I have paid ${formatPKR(total)} by bank transfer for order ${orderNumber}. Here is my payment receipt:`,
  );
}
