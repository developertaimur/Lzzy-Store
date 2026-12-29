import type { ReactNode } from "react";
import { BadgeCheck, Landmark, PackageCheck } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

/**
 * Shipping policy, section 2: the client's four order steps as a step-by-step flow (PDF 12.2 A). Each step
 * keeps the exact sentence from requirment/Shipping Policy.docx; the short labels name the step for scanning.
 */
const STEPS: { label: string; text: string; icon: ReactNode }[] = [
  {
    label: "Order and bank transfer",
    text: "The customer places an order and completes the bank transfer.",
    icon: <Landmark className="size-5" strokeWidth={1.75} />,
  },
  {
    label: "Receipt on WhatsApp",
    text: "The customer shares the payment receipt through WhatsApp.",
    icon: <WhatsAppIcon className="size-5" />,
  },
  {
    label: "Payment verification",
    text: "Our team manually verifies the payment.",
    icon: <BadgeCheck className="size-5" strokeWidth={1.75} />,
  },
  {
    label: "Processing",
    text: "Once payment is successfully verified, the order moves into processing.",
    icon: <PackageCheck className="size-5" strokeWidth={1.75} />,
  },
];

export function OrderSteps() {
  return (
    <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:mt-6">
      {STEPS.map((step, index) => (
        <li key={step.label} className="flex gap-3 rounded-xl border border-line bg-bg p-4 dark:bg-surface-2">
          <span aria-hidden="true" className="icon-tile size-10 rounded-lg">
            {step.icon}
          </span>
          <div className="min-w-0">
            <p className="text-xs font-bold tracking-eyebrow text-accent-fg uppercase">Step {index + 1}</p>
            <p className="mt-0.5 font-display text-[15px] font-bold">{step.label}</p>
            <p className="mt-1 text-sm leading-relaxed">{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
