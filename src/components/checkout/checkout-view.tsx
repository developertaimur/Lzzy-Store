"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronDown, Landmark, Lock, ShoppingBag } from "lucide-react";
import { OTHER_CITY, PROVINCES, provinceForCity } from "@/config/cities";
import { PAYMENT } from "@/config/site";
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
  "w-full rounded-card border border-line bg-bg px-4 text-base text-ink placeholder:text-muted focus:border-primary aria-invalid:border-sale";

/** Same chevron as the contact form's topic select. */
const selectChevron = {
  backgroundImage:
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%237a828c' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
};

/**
 * Bank transfer checkout (no Cash on Delivery). Place order stays disabled until the shopper ticks the bank
 * transfer box under the order summary. Stock is re-checked on load, every 60 seconds, and again on "Place order";
 * if anything changed, ordering is blocked until the shopper accepts the updated cart.
 * WooCommerce: classic checkout `[woocommerce_checkout]` with Direct bank transfer (BACS) as the only gateway
 * (see WORDPRESS-NOTES.md §6).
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
    getValues,
    setValue,
    formState: { errors },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: CHECKOUT_DEFAULTS,
    mode: "onTouched",
  });
  const values = useWatch({ control });
  const city = values.city === OTHER_CITY ? values.otherCity : values.city;
  const acknowledged = values.bankTransferAck === true;
  /** Province last filled in from the city, so changing the city can update it without overwriting a manual choice. */
  const autoProvince = useRef("");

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
        province: data.province,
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
        <div className="h-96 animate-pulse rounded-card bg-surface-2" />
        <div className="h-72 animate-pulse rounded-card bg-surface-2" />
      </div>
    );
  }

  if (cart.lines.length === 0 && !placing) {
    return (
      <div className="rounded-card border border-line bg-surface px-6 py-16 text-center">
        <span className="mx-auto flex size-16 items-center justify-center rounded-pill bg-surface-2 text-ink">
          <ShoppingBag aria-hidden="true" className="h-7 w-7" strokeWidth={1.5} />
        </span>
        <p className="mt-4 font-display text-xl font-bold">Your cart is empty</p>
        <p className="mx-auto mt-2 max-w-sm">Add something to your cart to check out.</p>
        <Link href="/shop" className="btn btn-primary mt-6">
          Shop all products
        </Link>
      </div>
    );
  }

  const whatsapp = cartWhatsAppLink(
    cart.lines.map((l) => ({ name: l.product.name, quantity: l.quantity, unitPrice: l.unitPrice })),
    cart,
    { fullName: values.fullName, phone: values.phone, city, province: values.province, address: values.address },
  );

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-14"
      aria-label="Checkout"
    >
      <div className="min-w-0 space-y-5 lg:space-y-6">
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
                    onChange={(next) => {
                      field.onChange(next);
                      const guess = provinceForCity(next);
                      const current = getValues("province");
                      if (guess && (current === "" || current === autoProvince.current)) {
                        autoProvince.current = guess;
                        setValue("province", guess, { shouldDirty: true, shouldValidate: Boolean(errors.province) });
                      }
                    }}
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
            <Field id="province" label="Province" error={errors.province?.message}>
              <select
                id="province"
                autoComplete="address-level1"
                aria-invalid={errors.province ? true : undefined}
                aria-describedby={errors.province ? "province-error" : undefined}
                className={cn(input, "h-12 appearance-none bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10")}
                style={selectChevron}
                {...register("province")}
              >
                <option value="">Choose your province</option>
                {PROVINCES.map((province) => (
                  <option key={province.code} value={province.name}>
                    {province.name}
                  </option>
                ))}
              </select>
            </Field>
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
          <div className="flex items-start gap-3 rounded-card border-2 border-accent bg-accent/5 p-4">
            <input
              type="radio"
              id="payment-bacs"
              name="payment"
              value={PAYMENT.method}
              checked
              readOnly
              className="mt-1 size-4 accent-primary"
            />
            <label htmlFor="payment-bacs" className="flex-1">
              <span className="flex items-center gap-2 font-display font-bold">
                <Landmark aria-hidden="true" className="h-5 w-5 text-link" strokeWidth={1.5} />
                {PAYMENT.title}
              </span>
              <span className="mt-1 block text-sm">{PAYMENT.description}</span>
            </label>
          </div>
        </Section>
      </div>

      {/*
        Right column, sticky on desktop: summary, then the bank transfer box and Place order under "Edit cart".
        Below 1024px the wrapper is `display: contents`, so the summary sits above the form and the box and
        button come last, after the payment section.
      */}
      <div className="contents lg:sticky lg:top-[calc(var(--lz-header-h)+1.5rem)] lg:block lg:self-start">
        {/* Order summary: collapsible and shown first on mobile. */}
        <aside aria-labelledby={`${summaryId}-heading`} className="order-first lg:order-none">
          <div className="card">
            <button
              type="button"
              onClick={() => setSummaryOpen((v) => !v)}
              aria-expanded={summaryOpen}
              aria-controls={summaryId}
              className="flex min-h-14 w-full items-center justify-between gap-3 px-4 text-left lg:hidden"
            >
              <span className="flex items-center gap-2 text-sm font-semibold">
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
              <CartTotals subtotal={cart.subtotal} total={cart.total} className="mt-3 border-t border-line pt-4" />
              <Link href="/cart" className="mt-3 inline-flex min-h-tap items-center text-sm font-semibold link-underline">
                Edit cart
              </Link>
            </div>
          </div>
        </aside>
        <div className="order-last space-y-4 lg:order-none lg:mt-4">
          <label
            htmlFor="bankTransferAck"
            className={cn(
              "flex cursor-pointer items-start gap-3 rounded-card border p-4 text-sm leading-relaxed transition-colors",
              acknowledged ? "border-accent bg-accent/5" : "border-sale/50 bg-sale/5",
            )}
          >
            <input
              type="checkbox"
              id="bankTransferAck"
              aria-describedby="place-order-help"
              className="mt-1 size-4.5 shrink-0 cursor-pointer accent-primary"
              {...register("bankTransferAck")}
            />
            <span>
              I understand <strong className="font-semibold">Cash on Delivery is not available</strong> and this order
              is paid by bank transfer before dispatch.
            </span>
          </label>
          <StockAlert ref={alertRef} issues={issues} onAccept={() => { accept(); setBlocked(false); }} blocking={blocked} />
          <button
            type="submit"
            disabled={placing || issues.length > 0 || !acknowledged}
            aria-describedby="place-order-help"
            className="btn btn-gradient h-14 w-full text-base"
          >
            <Lock aria-hidden="true" className="h-4.5 w-4.5" strokeWidth={1.75} />
            {placing ? "Placing your order…" : "Place order · Bank transfer"}
          </button>
          <div id="place-order-help" className="space-y-1 text-center text-xs">
            {!acknowledged && <p className="font-semibold text-sale">Tick the box above to place your order.</p>}
            <p>You&apos;ll get bank details + a WhatsApp link to send your receipt next.</p>
          </div>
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

/** One checkout step in a white card (PDF checkout reference): the step number sits in a Vivid Purple square. */
function Section({ title, step, children }: { title: string; step: number; children: ReactNode }) {
  return (
    <div className="card p-5 sm:p-6">
      <fieldset className="space-y-5">
        <legend className="mb-5 flex items-center gap-3 font-display text-lg font-bold">
          <span
            aria-hidden="true"
            className="flex size-8 items-center justify-center rounded-lg bg-purple text-sm font-bold text-white tabular-nums"
          >
            {step}
          </span>
          {title}
        </legend>
        {children}
      </fieldset>
    </div>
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
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}
        {optional && <span className="ml-1 font-medium text-muted">(optional)</span>}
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
