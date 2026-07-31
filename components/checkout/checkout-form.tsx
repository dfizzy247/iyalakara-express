"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { checkoutSchema, type CheckoutFormValues } from "@/lib/validation/checkout";
import { useCartStore } from "@/store/cart-store";
import { getCartLines, getCartSubtotal } from "@/lib/utils/cart";
import { submitOrder } from "@/lib/services/order";
import { OrderSummary } from "@/components/checkout/order-summary";
import { SubmitOrderButton } from "@/components/checkout/submit-order-button";

export function CheckoutForm() {
  const router = useRouter();
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const setLastOrder = useCartStore((state) => state.setLastOrder);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const lines = getCartLines(items);
  const subtotal = getCartSubtotal(lines);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { name: "", address: "", phone: "" },
  });

  async function onSubmit(values: CheckoutFormValues) {
    setIsSubmitting(true);
    const confirmation = await submitOrder(values, lines, subtotal);
    setLastOrder(confirmation);
    clearCart();
    router.push("/checkout/confirmation");
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-6">
      <div className="rounded-lg border border-border bg-card p-6">
        <h2 className="font-heading text-xl font-semibold text-card-foreground">
          Delivery details
        </h2>

        <div className="mt-4 flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="name" className="text-sm font-medium text-foreground">
              Full name
            </label>
            <input
              id="name"
              type="text"
              autoComplete="name"
              aria-invalid={errors.name ? "true" : "false"}
              aria-describedby={errors.name ? "name-error" : undefined}
              {...register("name")}
              className="h-11 rounded-md border border-input bg-background px-4 text-base text-foreground focus-ring"
            />
            {errors.name ? (
              <p id="name-error" role="alert" aria-live="polite" className="text-sm text-destructive">
                {errors.name.message}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="address" className="text-sm font-medium text-foreground">
              Delivery address
            </label>
            <textarea
              id="address"
              rows={3}
              autoComplete="street-address"
              aria-invalid={errors.address ? "true" : "false"}
              aria-describedby={errors.address ? "address-error" : undefined}
              {...register("address")}
              className="rounded-md border border-input bg-background px-4 py-3 text-base text-foreground focus-ring"
            />
            {errors.address ? (
              <p
                id="address-error"
                role="alert"
                aria-live="polite"
                className="text-sm text-destructive"
              >
                {errors.address.message}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="phone" className="text-sm font-medium text-foreground">
              Phone number
            </label>
            <input
              id="phone"
              type="tel"
              autoComplete="tel"
              aria-invalid={errors.phone ? "true" : "false"}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              {...register("phone")}
              className="h-11 rounded-md border border-input bg-background px-4 text-base text-foreground focus-ring"
            />
            {errors.phone ? (
              <p id="phone-error" role="alert" aria-live="polite" className="text-sm text-destructive">
                {errors.phone.message}
              </p>
            ) : null}
          </div>
        </div>
      </div>

      <OrderSummary lines={lines} subtotal={subtotal} />
      <SubmitOrderButton amount={subtotal} isSubmitting={isSubmitting} />
    </form>
  );
}
