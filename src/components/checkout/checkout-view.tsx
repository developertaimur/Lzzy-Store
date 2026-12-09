"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Banknote, ChevronDown, Lock, ShoppingBag } from "lucide-react";
import { OTHER_CITY } from "@/config/cities";
import { createOrder } from "@/lib/api";
import { cn } from "@/lib/cn";
import { formatPKR } from "@/lib/price";
import { useCart } from "@/lib/use-cart";
import { useStockCheck } from "@/lib/use-stock-check";
import { normalisePhone } from "@/lib/validation";
import { cartWhatsAppLink } from "@/lib/whatsapp";
import { useCartStore } from "@/store/cart-store";
import { toast } from "@/store/toast-store";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { CartTotals } from "@/components/cart/cart-totals";
import { StockAlert } from "@/components/cart/stock-alert";
import { ProductImage } from "@/components/product/product-image";
import { CHECKOUT_DEFAULTS, checkoutSchema, type CheckoutValues } from "./checkout-schema";
import { CityCombobox } from "./city-combobox";

const input =
  "w-full rounded-card border border-line bg-bg px-4 text-base text-ink placeholder:text-muted focus:border-olive aria-invalid:border-sale";

/**
 * Cash on Delivery checkout. Stock is re-checked on load, every 60 seconds, and again on "Place order";
 * if anything changed, ordering is blocked until the shopper accepts the updated cart.
 * WooCommerce: classic checkout `[woocommerce_checkout]` with COD as the only gateway (see WORDPRESS-NOTES.md §6).
 */
export function CheckoutView() {
  const router = useRouter();
  const cart = useCart();
  const clear = useCartStore((s) => s.clear);
  const { issues, accept, check } = useStockCheck(true);
  const [placing, setPlacing] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const alertRef = useRef<HTMLDivElement>(null);
  /** Bumped when Place order is blocked; the effect focuses the alert once React has rendered it. */
  const [focusAlert, setFocusAlert] = useState(0);
  useEffect(() => {
    if (focusAlert) alertRef.current?.focus();
  }, [focusAlert]);
  const summaryId = useId();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: CHECKOUT_DEFAULTS,
    mode: "onTouched",
  });
  const values = useWatch({ control });
  const city = values.city === OTHER_CITY ? values.otherCity : values.city;

  const onSubmit = async (data: CheckoutValues) => {
    setPlacing(true);
    const found = await check();
    if (found.length > 0) {
      setBlocked(true);
      setPlacing(false);
      setFocusAlert((n) => n + 1);
      return;
    }
    const order = await createOrder({
      customer: {
        fullName: data.fullName,
        phone: normalisePhone(data.phone),
        email: data.email || undefined,
        city: data.city === OTHER_CITY ? data.otherCity : data.city,
        address: data.address,
        landmark: data.landmark || undefined,
        notes: data.notes || undefined,
      },
      lines: useCartStore.getState().items,
    });
    clear();
    toast(`Order ${order.number} placed.`, { tone: "success" });
    router.push("/order-success");
  };

  if (!cart.ready) {
    return (
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_400px]" aria-busy="true" aria-label="Loading checkout">
        <div className="h-96 animate-pulse rounded-card bg-surface" />
        <div className="h-72 animate-pulse rounded-card bg-surface" />
      </div>
    );
  }

  if (cart.lines.length === 0 && !placing) {
    return (
      <div className="rounded-card bg-surface px-6 py-16 text-center">
        <span className="mx-auto flex size-16 items-center justify-center rounded-pill bg-bg text-muted">
          <ShoppingBag aria-hidden="true" className="h-7 w-7" strokeWidth={1.5} />
        </span>
        <p className="mt-4 font-display text-xl font-bold">Your cart is empty</p>
        <p className="mx-auto mt-2 max-w-sm text-muted">Add something to your cart to check out.</p>
        <Link href="/shop" className="btn btn-primary mt-6">
          Shop all products
        </Link>
      </div>
    );
  }

  const whatsapp = cartWhatsAppLink(
    cart.lines.map((l) => ({ name: l.product.name, quantity: l.quantity, unitPrice: l.unitPrice })),
    cart,
    { fullName: values.fullName, phone: values.phone, city, address: values.address },
  );

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-14"
      aria-label="Checkout"
    >
      {/* Order summary: collapsible on mobile (shown first), sticky on desktop. */}
      <aside
        aria-labelledby={`${summaryId}-heading`}
        className="order-first lg:order-last lg:sticky lg:top-[calc(var(--lz-header-h)+1.5rem)] lg:self-start"
      >
        <div className="rounded-card border border-line bg-surface/60 lg:bg-transparent">
          <button
            type="button"
            onClick={() => setSummaryOpen((v) => !v)}
            aria-expanded={summaryOpen}
            aria-controls={summaryId}
            className="flex min-h-14 w-full items-center justify-between gap-3 px-4 text-left lg:hidden"
          >
            <span className="flex items-center gap-2 text-sm font-medium">
              <ShoppingBag aria-hidden="true" className="h-4.5 w-4.5" strokeWidth={1.75} />
              {summaryOpen ? "Hide" : "Show"} order summary
              <ChevronDown
                aria-hidden="true"
                className={cn("h-4 w-4 transition-transform", summaryOpen && "rotate-180")}
              />
            </span>
            <span className="price">{formatPKR(cart.total)}</span>
          </button>
          <div id={summaryId} className={cn("border-t border-line p-4 sm:p-5 lg:block lg:border-t-0", !summaryOpen && "hidden")}>
            <h2 id={`${summaryId}-heading`} className="text-lg max-lg:sr-only">
              Order summary
            </h2>
            <ul className="mt-2 divide-y divide-line lg:mt-4">
              {cart.lines.map((line) => (
                <li key={line.product.id} className="flex items-center gap-3 py-3">
                  <span className="relative size-14 shrink-0 overflow-hidden rounded-[10px]">
                    <ProductImage
                      src={line.product.images[0]?.src ?? ""}
                      alt=""
                      category={line.product.categories[0]?.slug}
                      sizes="56px"
                    />
                    <span className="absolute right-0.5 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-pill bg-ink px-1 text-[11px] font-bold text-bg tabular-nums">
                      {line.quantity}
                      <span className="sr-only"> × </span>
                    </span>
                  </span>
                  <span className="min-w-0 flex-1 text-sm leading-snug">{line.product.name}</span>
                  <span className="price shrink-0 text-sm">{formatPKR(line.lineTotal)}</span>
                </li>
              ))}
            </ul>
            <CartTotals subtotal={cart.subtotal} deliveryFee={cart.deliveryFee} total={cart.total} className="mt-3 border-t border-line pt-4" />
            <Link href="/cart" className="mt-3 inline-flex min-h-tap items-center text-sm font-medium link-underline">
              Edit cart
            </Link>
          </div>
        </div>
      </aside>

      <div className="min-w-0 space-y-10">
        <Section title="Contact" step={1}>
          <Field id="fullName" label="Full name" error={errors.fullName?.message}>
            <input
              id="fullName"
              autoComplete="name"
              aria-invalid={errors.fullName ? true : undefined}
              aria-describedby={errors.fullName ? "fullName-error" : undefined}
              className={cn(input, "h-12")}
              {...register("fullName")}
            />
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="phone" label="Mobile number" hint="We call or WhatsApp to confirm your order." error={errors.phone?.message}>
              <input
                id="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="03001234567"
                aria-invalid={errors.phone ? true : undefined}
                aria-describedby={errors.phone ? "phone-error" : "phone-hint"}
                className={cn(input, "h-12")}
                {...register("phone")}
              />
            </Field>
            <Field id="email" label="Email" optional hint="For your order confirmation." error={errors.email?.message}>
              <input
                id="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@example.com"
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={errors.email ? "email-error" : "email-hint"}
                className={cn(input, "h-12")}
                {...register("email")}
              />
            </Field>
          </div>
        </Section>

        <Section title="Delivery address" step={2}>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="city" label="City" error={errors.city?.message}>
              <Controller
                control={control}
                name="city"
                render={({ field }) => (
                  <CityCombobox
                    ref={field.ref}
                    id="city"
                    value={field.value}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                    invalid={Boolean(errors.city)}
                    describedBy={errors.city ? "city-error" : undefined}
                  />
                )}
              />
            </Field>
            {values.city === OTHER_CITY && (
              <Field id="otherCity" label="Your city" error={errors.otherCity?.message}>
                <input
                  id="otherCity"
                  autoComplete="address-level2"
                  aria-invalid={errors.otherCity ? true : undefined}
                  aria-describedby={errors.otherCity ? "otherCity-error" : undefined}
                  className={cn(input, "h-12")}
                  {...register("otherCity")}
                />
              </Field>
            )}
          </div>
          <Field id="address" label="Address" hint="House number, street, block and area." error={errors.address?.message}>
            <textarea
              id="address"
              rows={3}
              autoComplete="street-address"
              aria-invalid={errors.address ? true : undefined}
              aria-describedby={errors.address ? "address-error" : "address-hint"}
              className={cn(input, "py-3")}
              {...register("address")}
            />
          </Field>
          <Field id="landmark" label="Nearest landmark" optional error={errors.landmark?.message}>
            <input
              id="landmark"
              placeholder="e.g. near Liberty Market"
              aria-invalid={errors.landmark ? true : undefined}
              aria-describedby={errors.landmark ? "landmark-error" : undefined}
              className={cn(input, "h-12")}
              {...register("landmark")}
            />
          </Field>
          <Field id="notes" label="Order notes" optional error={errors.notes?.message}>
            <textarea
              id="notes"
              rows={2}
              placeholder="Delivery timing, gift wrap, anything else"
              aria-invalid={errors.notes ? true : undefined}
              aria-describedby={errors.notes ? "notes-error" : undefined}
              className={cn(input, "py-3")}
              {...register("notes")}
            />
          </Field>
        </Section>

        <Section title="Payment" step={3}>
          <div className="flex items-start gap-3 rounded-card border-2 border-olive bg-olive/5 p-4">
            <input
              type="radio"
              id="payment-cod"
              name="payment"
              checked
              readOnly
              className="mt-1 size-4 accent-olive"
            />
            <label htmlFor="payment-cod" className="flex-1">
              <span className="flex items-center gap-2 font-display font-bold">
                <Banknote aria-hidden="true" className="h-5 w-5 text-olive" strokeWidth={1.5} />
                Cash on Delivery
              </span>
              <span className="mt-1 block text-sm text-muted">
                Pay in cash when your order arrives. Please keep{" "}
                <span className="font-medium text-ink tabular-nums">{formatPKR(cart.total)}</span> ready. No card or
                advance payment needed.
              </span>
            </label>
          </div>
        </Section>

        <div className="space-y-4">
          <StockAlert ref={alertRef} issues={issues} onAccept={() => { accept(); setBlocked(false); }} blocking={blocked} />
          <button
            type="submit"
            disabled={placing || issues.length > 0}
            className="btn btn-primary h-14 w-full text-base"
          >
            <Lock aria-hidden="true" className="h-4.5 w-4.5" strokeWidth={1.75} />
            {placing ? "Placing your order…" : `Place order · ${formatPKR(cart.total)}`}
          </button>
          <p className="text-center text-xs text-muted">
            By placing your order you agree to our{" "}
            <Link href="/terms" className="link-underline">
              terms
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="link-underline">
              privacy policy
            </Link>
            .
          </p>
          <div className="flex items-center gap-3 text-xs text-muted" aria-hidden="true">
            <span className="h-px flex-1 bg-line" />
            or
            <span className="h-px flex-1 bg-line" />
          </div>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-outline h-12 w-full">
            <WhatsAppIcon className="h-4.5 w-4.5 text-[#1F8F4E] dark:text-[#5BC489]" />
            Send this order on WhatsApp
            <span className="sr-only">(opens WhatsApp)</span>
          </a>
        </div>
      </div>
    </form>
  );
}

function Section({ title, step, children }: { title: string; step: number; children: ReactNode }) {
  return (
    <fieldset className="space-y-5">
      <legend className="mb-5 flex items-center gap-3 font-display text-lg font-bold">
        <span
          aria-hidden="true"
          className="flex size-7 items-center justify-center rounded-pill bg-ink text-xs font-bold text-bg tabular-nums"
        >
          {step}
        </span>
        {title}
      </legend>
      {children}
    </fieldset>
  );
}

function Field({
  id,
  label,
  optional = false,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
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
