/**
 * FAQ content, grouped. Plain text answers (links are added by the page where useful).
 * WordPress: an "FAQ" page built from core Details blocks, or an ACF repeater (question / answer / group).
 */
export type FaqItem = { q: string; a: string };
export type FaqGroup = { id: string; title: string; items: FaqItem[] };

export const FAQ_GROUPS: FaqGroup[] = [
  {
    id: "orders",
    title: "Orders and payment",
    items: [
      {
        q: "How do I pay?",
        a: "By bank transfer (IBFT) only. Cash on Delivery is not available. After you place your order you see our bank details; transfer the total, then send your payment receipt on WhatsApp.",
      },
      {
        q: "When is my order confirmed?",
        a: "Once we have verified your payment. We check every receipt by hand, then your order moves into processing. Orders are not processed or dispatched until the payment is verified.",
      },
      {
        q: "Can I order on WhatsApp instead?",
        a: "Yes. Every product page, the cart and the checkout have an “Order on WhatsApp” button. It opens a chat with your items and total already written, so you only need to add your name and address. Payment is by bank transfer either way.",
      },
      {
        q: "Can I change or cancel my order?",
        a: "Message us on WhatsApp with your order number (it starts with LZ-) before the parcel is dispatched and we will help.",
      },
    ],
  },
  {
    id: "delivery",
    title: "Delivery",
    items: [
      {
        q: "How long does delivery take?",
        a: "Usually 2–5 working days after your payment is verified. Remote areas can take a little longer.",
      },
      {
        q: "How much is delivery?",
        a: "Shipping charges depend on the parcel weight and your location. We tell you the charge before your order is dispatched.",
      },
      {
        q: "Do you deliver to my city?",
        a: "We deliver nationwide through our courier partners, including smaller towns. If your city is not in the checkout list, choose “Other city” and type it in.",
      },
      {
        q: "How do I track my order?",
        a: "Once your order is dispatched we share the courier name and tracking number on the contact details you gave at checkout.",
      },
      {
        q: "Do I need to record an unboxing video?",
        a: "Yes, please. Record one continuous, unedited video while opening the parcel, showing the sealed parcel, the shipping label and the product. We may ask for it if you report a damaged, faulty, incorrect or missing item.",
      },
    ],
  },
  {
    id: "warranty",
    title: "Warranty and returns",
    items: [
      {
        q: "What warranty do products have?",
        a: "Most products have a 1 year local warranty (the exact period is on each product page). Claims are handled by us in Karachi, not sent abroad.",
      },
      {
        q: "What if my item arrives faulty or wrong?",
        a: "Report it on the same day it is delivered, through our Contact page or WhatsApp, and keep your unboxing video. Every claim is inspected before it is approved.",
      },
      {
        q: "Can I return something I simply do not want?",
        a: "No. We do not accept returns for a change of mind. This does not affect valid claims for faulty, incorrect or materially misdescribed products.",
      },
    ],
  },
  {
    id: "products",
    title: "Products and stock",
    items: [
      {
        q: "Are your products original?",
        a: "Yes. We buy from authorised distributors and importers, and every item is checked before dispatch.",
      },
      {
        q: "An item is out of stock. When will it be back?",
        a: "Tap “Notify me” on the product page and leave your WhatsApp number or email. We will message you once when it is back.",
      },
      {
        q: "Can you help me choose?",
        a: "Happily. Send us a WhatsApp message with what you play or work on and your budget, and we will suggest two or three options.",
      },
    ],
  },
];
