import { NextResponse } from "next/server";
import { getOrder } from "@/lib/services/order-store";

/**
 * GET /api/orders/:id
 * Returns a previously submitted order by id, or 404 when it is unknown. See
 * lib/services/order-store.ts for the serverless retrieval limitation.
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const order = getOrder(id);

  if (!order) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  return NextResponse.json(order);
}
