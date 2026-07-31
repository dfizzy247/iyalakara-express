import { z } from "zod";
import { checkoutSchema } from "./checkout";

/**
 * A single requested line: a product slug and a quantity. Prices and totals
 * are deliberately not accepted from the client; the server recomputes them
 * from the catalog so a request can never dictate what an order costs.
 */
export const orderItemSchema = z.object({
  productSlug: z.string().trim().min(1, "productSlug is required"),
  quantity: z.number().int().positive().max(99),
});

export const createOrderSchema = z.object({
  delivery: checkoutSchema,
  items: z.array(orderItemSchema).min(1, "At least one item is required"),
});

export type CreateOrderInput = z.infer<typeof createOrderSchema>;
