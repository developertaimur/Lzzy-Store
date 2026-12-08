"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { NEWSLETTER } from "@/config/home";
import { isEmail } from "@/lib/validation";

const KEY = "lzzy-newsletter";

/**
 * Newsletter sign-up. Demo: validates and stores the address in this browser only.
 * WordPress: Mailchimp for WP / MailPoet form (double opt-in), same fields and messages.
 */
export function NewsletterForm() {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const value = email.trim();
    if (!value) {
      setError("Enter your email address.");
      inputRef.current?.focus();
      return;
    }
    if (!isEmail(value)) {
      setError("Enter an email like name@example.com.");
      inputRef.current?.focus();
      return;
    }
    try {
      localStorage.setItem(KEY, JSON.stringify({ email: value, at: new Date().toISOString() }));
    } catch {
      // Private mode: the confirmation still shows.
    }
    setError(null);
    setDone(value);
  };

  return (
    <section aria-labelledby={`${id}-title`} className="container-page py-12 lg:py-20" data-anim="reveal">
      <div className="mx-auto max-w-2xl text-center">
        <p className="eyebrow">Newsletter</p>
        <h2 id={`${id}-title`} className="mt-2 text-xl lg:text-2xl">
          {NEWSLETTER.title}
        </h2>
        <p className="mt-3 text-muted">{NEWSLETTER.body}</p>

        <div aria-live="polite">
          {done ? (
            <p className="mx-auto mt-8 flex max-w-md items-center justify-center gap-2 rounded-card bg-surface px-4 py-4 text-sm">
              <CheckCircle2 aria-hidden="true" className="h-5 w-5 shrink-0 text-success" strokeWidth={1.75} />
              <span>
                You are on the list. We will write to <strong className="font-semibold">{done}</strong>.
              </span>
            </p>
          ) : null}
        </div>

        {!done && (
          <form onSubmit={onSubmit} noValidate className="mx-auto mt-8 max-w-md text-left">
            <label htmlFor={`${id}-email`} className="sr-only">
              Email address
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                ref={inputRef}
                id={`${id}-email`}
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError(null);
                }}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? `${id}-error` : `${id}-note`}
                className="h-12 min-w-0 flex-1 rounded-pill border border-line bg-bg px-5 text-base text-ink placeholder:text-muted focus:border-olive aria-invalid:border-sale"
              />
              <button type="submit" className="btn btn-primary h-12 shrink-0">
                Subscribe
              </button>
            </div>
            {error ? (
              <p id={`${id}-error`} role="alert" className="mt-2 px-5 text-sm text-sale">
                {error}
              </p>
            ) : (
              <p id={`${id}-note`} className="mt-2 px-5 text-xs text-muted">
                Demo store: your address stays in this browser.
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
