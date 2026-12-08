import { z } from "zod";
import { OTHER_CITY } from "@/config/cities";
import { isEmail, isPkMobile } from "@/lib/validation";

/**
 * Checkout fields and rules (react-hook-form + zod).
 * WooCommerce: `woocommerce_checkout_fields` (labels, required) + `woocommerce_after_checkout_validation` (phone format).
 */
export const checkoutSchema = z
  .object({
    fullName: z.string().trim().min(3, "Please enter your full name.").max(60, "Please use 60 characters or fewer."),
    phone: z
      .string()
      .trim()
      .min(1, "Please enter your mobile number.")
      .refine(isPkMobile, "Use a Pakistani mobile number: 03XXXXXXXXX or +923XXXXXXXXX."),
    email: z
      .string()
      .trim()
      .refine((value) => value === "" || isEmail(value), "Enter a valid email address, or leave it empty."),
    city: z.string().trim().min(1, "Please choose your city."),
    otherCity: z.string().trim(),
    address: z
      .string()
      .trim()
      .min(10, "Please enter your full address: house number, street and area.")
      .max(200, "Please keep the address under 200 characters."),
    landmark: z.string().trim().max(100, "Please keep the landmark under 100 characters."),
    notes: z.string().trim().max(300, "Please keep notes under 300 characters."),
  })
  .superRefine((values, ctx) => {
    if (values.city === OTHER_CITY && values.otherCity.length < 2) {
      ctx.addIssue({ code: "custom", path: ["otherCity"], message: "Please type your city." });
    }
  });

export type CheckoutValues = z.infer<typeof checkoutSchema>;

export const CHECKOUT_DEFAULTS: CheckoutValues = {
  fullName: "",
  phone: "",
  email: "",
  city: "",
  otherCity: "",
  address: "",
  landmark: "",
  notes: "",
};
