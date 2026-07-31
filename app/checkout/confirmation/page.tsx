"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useCartStore, useCartHasHydrated } from "@/store/cart-store";
import { formatCurrency } from "@/lib/utils/format-currency";
import { DeliveryCountdown } from "@/components/checkout/delivery-countdown";
import { OrderStatusTimeline } from "@/components/checkout/order-status-timeline";

export default function ConfirmationPage() {
  const router = useRouter();
  const hasHydrated = useCartHasHydrated();
  const lastOrder = useCartStore((state) => state.lastOrder);

  useEffect(() => {
    if (hasHydrated && !lastOrder) {
      router.replace("/menu");
    }
  }, [hasHydrated, lastOrder, router]);

  if (!hasHydrated || !lastOrder) {
    return null;
  }

  const submittedDate = new Date(lastOrder.submittedAt);

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 lg:px-8 lg:py-16">
      <div className="flex flex-col items-center gap-3 text-center">
        <CheckCircle2 className="h-12 w-12 text-primary" aria-hidden="true" />
        <h1 className="font-heading text-3xl font-semibold text-foreground">
          Order received
        </h1>
        <p className="max-w-md text-muted-foreground">
          This is a simulated order for demonstration purposes. No real payment was
          processed and nothing will be delivered.
        </p>
      </div>

      <div className="mt-8 rounded-lg border border-border bg-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
          <div>
            <p className="text-sm text-muted-foreground">Order number</p>
            <p className="font-semibold text-card-foreground">{lastOrder.orderId}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Submitted</p>
            <p className="font-semibold text-card-foreground">
              {submittedDate.toLocaleString("en-NG", {
                dateStyle: "medium",
                timeStyle: "short",
              })}
            </p>
          </div>
        </div>

        <ul aria-label="Ordered items" className="mt-4 divide-y divide-border">
          {lastOrder.items.map((line) => (
            <li key={line.product.slug} className="flex items-center justify-between gap-4 py-3">
              <div>
                <p className="font-medium text-card-foreground">{line.product.name}</p>
                <p className="text-sm text-muted-foreground">Qty {line.quantity}</p>
              </div>
              <p className="font-semibold text-foreground">{formatCurrency(line.lineTotal)}</p>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
          <span className="text-base font-medium text-foreground">Total</span>
          <span className="text-lg font-semibold text-primary">
            {formatCurrency(lastOrder.subtotal)}
          </span>
        </div>

        <div className="mt-6 border-t border-border pt-4">
          <p className="text-sm text-muted-foreground">Delivering to</p>
          <p className="font-medium text-card-foreground">{lastOrder.delivery.name}</p>
          <p className="text-muted-foreground">{lastOrder.delivery.address}</p>
          <p className="text-muted-foreground">{lastOrder.delivery.phone}</p>
        </div>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <DeliveryCountdown />
        <OrderStatusTimeline />
      </div>

      <div className="mt-8 flex justify-center">
        <Link
          href="/menu"
          className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-6 text-base font-medium text-primary-foreground transition-colors hover:bg-iyalakara-green-900 focus-ring"
        >
          Back to menu
        </Link>
      </div>
    </div>
  );
}
