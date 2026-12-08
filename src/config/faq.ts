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
        a: "Cash on Delivery only. You pay the rider in cash when your parcel arrives. There is nothing to pay online and no card is needed.",
      },
      {
        q: "Will someone confirm my order?",
        a: "Yes. After you place an order we call or WhatsApp you within working hours to confirm the address and the items. Orders are dispatched only after confirmation.",
      },
      {
        q: "Can I order on WhatsApp instead?",
        a: "Yes. Every product page, the cart and the checkout have an “Order on WhatsApp” button. It opens a chat with your items and total already written, so you only need to add your name and address.",
      },
      {
        q: "Can I change or cancel my order?",
        a: "Message us on WhatsApp with your order number (it starts with LZ-) before the parcel is dispatched and we will change or cancel it. Once it is with the courier, you can refuse the delivery.",
      },
    ],
  },
  {
    id: "delivery",
    title: "Delivery",
    items: [
      {
        q: "How long does delivery take?",
        a: "2–5 working days to most cities. Lahore orders confirmed before 2 pm usually arrive the next working day.",
      },
      {
        q: "How much is delivery?",
        a: "Delivery is free on orders above Rs 10,000. Below that it is a flat Rs 250 anywhere in Pakistan.",
      },
      {
        q: "Do you deliver to my city?",
        a: "We deliver nationwide through our courier partners, including smaller towns. If your city is not in the checkout list, choose “Other city” and type it in.",
      },
      {
        q: "Can I open the parcel before paying?",
        a: "Couriers do not allow opening before payment. Please record a short unboxing video. If anything is missing or faulty, send it to us within 7 days and we will sort it out.",
      },
    ],
  },
  {
    id: "warranty",
    title: "Warranty and replacement",
    items: [
      {
        q: "What warranty do products have?",
        a: "Most products have a 1 year local warranty (the exact period is on each product page). Claims are handled by us in Lahore, not sent abroad.",
      },
      {
        q: "What if my item arrives faulty?",
        a: "Tell us within 7 days of delivery and we will replace it. Keep the box and accessories; we arrange the pickup.",
      },
      {
        q: "Can I return something I simply do not want?",
        a: "Unopened items can be returned within 7 days; you pay the return delivery. Opened items can only be returned if faulty.",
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
