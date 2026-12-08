"use client";

import { useRef, useState, type FormEvent } from "react";
import { BellRing } from "lucide-react";
import { isEmail, isPkMobile, normalisePhone } from "@/lib/validation";
import { useNotifyStore } from "@/store/notify-store";
import { Sheet } from "@/components/ui/sheet";

/** One instance in the layout; opened from any "Notify me" button via useNotifyStore. */
export function NotifyMeDialog() {
  const target = useNotifyStore((s) => s.target);
  const close = useNotifyStore((s) => s.close);
  const save = useNotifyStore((s) => s.save);
  const inputRef = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [doneFor, setDoneFor] = useState<number | null>(null);

  const done = target !== null && doneFor === target.id;

  const onClose = () => {
    close();
    setError("");
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!target) return;
    const contact = value.trim();
    if (!isEmail(contact) && !isPkMobile(contact)) {
      setError("Enter an email address or a mobile number like 03001234567.");
      inputRef.current?.focus();
      return;
    }
    save(target.id, isEmail(contact) ? contact.toLowerCase() : normalisePhone(contact));
    setError("");
    setValue("");
    setDoneFor(target.id);
  };

  return (
    <Sheet
      open={target !== null}
      onClose={onClose}
      side="center"
      title="Notify me when it is back"
      description={target?.name}
      initialFocus={done ? undefined : inputRef}
    >
      {done ? (
        <div className="flex flex-col items-center py-4 text-center" role="status">
          <span className="flex size-14 items-center justify-center rounded-pill bg-surface text-olive">
            <BellRing aria-hidden="true" className="h-6 w-6" strokeWidth={1.75} />
          </span>
          <p className="mt-4 font-display text-lg font-bold">You are on the list</p>
          <p className="mt-1 text-sm text-muted">We will message you as soon as it is back in stock.</p>
          <button type="button" className="btn btn-primary mt-6 w-full" onClick={onClose} autoFocus>
            Done
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate>
          <p className="text-sm text-muted">
            Leave your email or mobile number. We will let you know once, when new stock arrives. No spam.
          </p>
          <label htmlFor="notify-contact" className="mt-5 block text-sm font-medium">
            Email or mobile number
          </label>
          <input
            ref={inputRef}
            id="notify-contact"
            type="text"
            inputMode="email"
            autoComplete="email"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? "notify-error" : undefined}
            className="mt-2 h-12 w-full rounded-card border border-line bg-surface px-4 text-base text-ink placeholder:text-muted focus:border-olive aria-invalid:border-sale"
            placeholder="you@example.com or 03001234567"
          />
          {error && (
            <p id="notify-error" className="mt-2 text-sm text-sale">
              {error}
            </p>
          )}
          <button type="submit" className="btn btn-primary mt-5 w-full">
            Notify me
          </button>
        </form>
      )}
    </Sheet>
  );
}
