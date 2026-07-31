import { NextResponse } from "next/server";
import { products } from "@/lib/data/menu";
import { getCartLines, getCartSubtotal } from "@/lib/utils/cart";
import { submitOrder } from "@/lib/services/order";
import { saveOrder } from "@/lib/services/order-store";
import { createOrderSchema } from "@/lib/validation/order";

/**
 * POST /api/orders
 * Accepts delivery details and requested items, validates them, then
 * recomputes line totals and the subtotal server-side from the catalog so the
 * client can never dictate pricing. Returns the simulated order confirmation.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = createOrderSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Validation failed",
        issues: parsed.error.issues.map((issue) => ({
          path: issue.path.join("."),
          message: issue.message,
        })),
      },
      { status: 400 }
    );
  }

  const { delivery, items } = parsed.data;

  // Reject unknown products; existence is verified against the catalog, never
  // assumed from the request.
  const validSlugs = new Set(products.map((p) => p.slug));
  const unknownSlugs = items
    .map((item) => item.productSlug)
    .filter((slug) => !validSlugs.has(slug));
  if (unknownSlugs.length > 0) {
    return NextResponse.json(
      { error: "Unknown product(s)", slugs: unknownSlugs },
      { status: 400 }
    );
  }

  // Server owns pricing: build lines and subtotal from the catalog.
  const lines = getCartLines(items);
  const subtotal = getCartSubtotal(lines);

  const order = await submitOrder(delivery, lines, subtotal);
  saveOrder(order);

  return NextResponse.json(order, { status: 201 });
}
