import type { CartLine } from "@/lib/utils/cart";
import type { CheckoutDetails, OrderConfirmation } from "@/types/order";

const SIMULATED_DELAY_MS = 900;

/**
 * Mock order submission. No backend exists (CLAUDE.md constraints); this is
 * the seam ARCHITECTURE.md §3.6 reserves for a future real order API, so
 * callers depend only on this function's signature, not on how it resolves.
 */
export async function submitOrder(
  delivery: CheckoutDetails,
  items: CartLine[],
  subtotal: number
): Promise<OrderConfirmation> {
  await new Promise((resolve) => setTimeout(resolve, SIMULATED_DELAY_MS));

  return {
    orderId: `IYX-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
    items,
    subtotal,
    delivery,
    submittedAt: new Date().toISOString(),
  };
}
