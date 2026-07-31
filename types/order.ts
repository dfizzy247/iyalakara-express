import type { CartLine } from "@/lib/utils/cart";

export interface CheckoutDetails {
  name: string;
  address: string;
  phone: string;
}

export interface OrderConfirmation {
  orderId: string;
  items: CartLine[];
  subtotal: number;
  delivery: CheckoutDetails;
  submittedAt: string;
}
