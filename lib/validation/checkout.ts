import { z } from "zod";

export const checkoutSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name"),
  address: z.string().trim().min(10, "Enter a delivery address"),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+()\-\s]{7,15}$/, "Enter a valid phone number"),
});

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;
