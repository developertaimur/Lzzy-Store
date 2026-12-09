"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";
import { whatsappLink } from "@/config/site";
import { cn } from "@/lib/cn";
import { isEmail, isPkMobile } from "@/lib/validation";
import { WhatsAppIcon } from "./whatsapp-icon";

export const CONTACT_TOPICS = [
  "Product advice",
  "An existing order",
  "Warranty or replacement",
  "Business or bulk order",
  "Something else",
] as const;

const contactSchema = z
  .object({
    name: z.string().trim().min(2, "Please enter your name.").max(60, "Please use 60 characters or fewer."),
    phone: z
      .string()
      .trim()
      .refine((v) => v === "" || isPkMobile(v), "Use a Pakistani mobile number: 03XXXXXXXXX or +923XXXXXXXXX."),
    email: z.string().trim().refine((v) => v === "" || isEmail(v), "Enter a valid email address, or leave it empty."),
    topic: z.enum(CONTACT_TOPICS),
    orderNumber: z.string().trim().max(20, "Order numbers look like LZ-123456."),
    message: z
      .string()
      .trim()
      .min(10, "Please write a little more so we can help (10 characters or more).")
      .max(1000, "Please keep the message under 1,000 characters."),
  })
  .superRefine((values, ctx) => {
    if (!values.phone && !values.email) {
      ctx.addIssue({ code: "custom", path: ["phone"], message: "Add a mobile number or an email so we can reply." });
    }
  });

type ContactValues = z.infer<typeof contactSchema>;

const input =
  "w-full rounded-card border border-line bg-bg px-4 text-base text-ink placeholder:text-muted focus:border-olive aria-invalid:border-sale";

/**
 * Contact form. Demo: validates and shows a confirmation; nothing is sent. The confirmation offers to send
 * the same message on WhatsApp. WordPress: Contact Form 7 / WPForms with the same fields and messages.
 */
export function ContactForm() {
  const id = useId();
  const [sent, setSent] = useState<ContactValues | null>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", phone: "", email: "", topic: "Product advice", orderNumber: "", message: "" },
    mode: "onTouched",
  });

  const onSubmit = (values: ContactValues) => setSent(values);

  // Move focus to the confirmation once it has rendered, so screen readers announce it.
  useEffect(() => {
    if (sent) doneRef.current?.focus();
  }, [sent]);

  if (sent) {
    const text = [
      `Hi Lzzy Tech! (${sent.topic})`,
      sent.orderNumber ? `Order: ${sent.orderNumber}` : "",
      "",
      sent.message,
      "",
      `— ${sent.name}`,
    ]
      .filter((line, i, all) => line !== "" || all[i - 1] !== "")
      .join("\n");
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="rounded-card border border-line p-5 outline-none sm:p-8">
        <CheckCircle2 aria-hidden="true" className="h-8 w-8 text-success" strokeWidth={1.5} />
        <h2 className="mt-4 text-xl">Thanks, {sent.name.split(" ")[0]}. Message received.</h2>
        <p className="mt-2 text-muted">
          We reply within working hours, usually the same day, by {sent.phone ? "WhatsApp or phone" : "email"}.
          This is a demo store, so the form does not send anything. For a real answer, send it on WhatsApp.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a href={whatsappLink(text)} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            <WhatsAppIcon className="h-4.5 w-4.5" />
            Send it on WhatsApp
            <span className="sr-only">(opens WhatsApp)</span>
          </a>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => {
              reset();
              setSent(null);
            }}
          >
            Write another message
          </button>
        </div>
      </div>
    );
  }

  const describedBy = (name: keyof ContactValues, hint?: boolean) =>
    errors[name] ? `${id}-${name}-error` : hint ? `${id}-${name}-hint` : undefined;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5 sm:grid-cols-2">
      <Field id={`${id}-name`} label="Your name" error={errors.name?.message} className="sm:col-span-2">
        <input
          id={`${id}-name`}
          autoComplete="name"
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={describedBy("name")}
          className={cn(input, "h-12")}
          {...register("name")}
        />
      </Field>
      <Field
        id={`${id}-phone`}
        label="Mobile number"
        hint="03XXXXXXXXX. Mobile or email, at least one."
        error={errors.phone?.message}
      >
        <input
          id={`${id}-phone`}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="03XX XXXXXXX"
          aria-invalid={errors.phone ? true : undefined}
          aria-describedby={describedBy("phone", true)}
          className={cn(input, "h-12")}
          {...register("phone")}
        />
      </Field>
      <Field id={`${id}-email`} label="Email" optional error={errors.email?.message}>
        <input
          id={`${id}-email`}
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.com"
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={describedBy("email")}
          className={cn(input, "h-12")}
          {...register("email")}
        />
      </Field>
      <Field id={`${id}-topic`} label="Topic" error={errors.topic?.message}>
        <select
          id={`${id}-topic`}
          aria-describedby={describedBy("topic")}
          className={cn(input, "h-12 appearance-none bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10")}
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23888a80' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
          }}
          {...register("topic")}
        >
          {CONTACT_TOPICS.map((topic) => (
            <option key={topic}>{topic}</option>
          ))}
        </select>
      </Field>
      <Field id={`${id}-orderNumber`} label="Order number" optional error={errors.orderNumber?.message}>
        <input
          id={`${id}-orderNumber`}
          placeholder="LZ-123456"
          autoCapitalize="characters"
          aria-invalid={errors.orderNumber ? true : undefined}
          aria-describedby={describedBy("orderNumber")}
          className={cn(input, "h-12")}
          {...register("orderNumber")}
        />
      </Field>
      <Field id={`${id}-message`} label="Message" error={errors.message?.message} className="sm:col-span-2">
        <textarea
          id={`${id}-message`}
          rows={5}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={describedBy("message")}
          className={cn(input, "min-h-32 py-3")}
          {...register("message")}
        />
      </Field>
      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-primary h-12 w-full sm:w-auto">
          Send message
        </button>
        <p className="mt-3 text-xs text-muted">Demo store: the form validates but does not send anything.</p>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  optional = false,
  hint,
  error,
  className,
  children,
}: {
  /** The control's id; the error and hint use `${id}-error` / `${id}-hint`. */
  id: string;
  label: string;
  optional?: boolean;
  hint?: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
        {optional && <span className="ml-1 font-normal text-muted">(optional)</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-sale">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted">
            {hint}
          </p>
        )
      )}
    </div>
  );
}
