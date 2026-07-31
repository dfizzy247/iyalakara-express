import type { OrderConfirmation } from "@/types/order";

/**
 * In-memory order store for the demonstration API. This is intentionally not a
 * database (CLAUDE.md forbids one). It lets `GET /api/orders/:id` return an
 * order created earlier in the same running process.
 *
 * Known limitation: on a serverless deployment (Vercel) process memory is not
 * shared across invocations, so an order created by one request may not be
 * retrievable by a later one. The client already retains the last order for
 * the confirmation screen, so the user journey does not depend on this store.
 */
const orders = new Map<string, OrderConfirmation>();

export function saveOrder(order: OrderConfirmation): void {
  orders.set(order.orderId, order);
}

export function getOrder(orderId: string): OrderConfirmation | undefined {
  return orders.get(orderId);
}
