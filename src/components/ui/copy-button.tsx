"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "@/store/toast-store";

/**
 * Copies a value (e.g. an IBAN) and confirms with a toast. 44px tap target.
 * `label` names the value as it reads mid-sentence: "IBAN", "account number".
 */
export function CopyButton({ value, label }: { value: string; label: string }) {
  const sentence = label.charAt(0).toUpperCase() + label.slice(1);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      toast(`${sentence} copied.`, { tone: "success" });
    } catch {
      toast(`Could not copy the ${label}. Please select it and copy it by hand.`, { tone: "error" });
    }
  };

  return (
    <button type="button" onClick={copy} className="icon-btn -my-2 -mr-2.5 shrink-0 text-muted hover:text-ink" aria-label={`Copy ${label}`}>
      {copied ? (
        <Check aria-hidden="true" className="h-4 w-4 text-olive" strokeWidth={2} />
      ) : (
        <Copy aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
      )}
    </button>
  );
}
