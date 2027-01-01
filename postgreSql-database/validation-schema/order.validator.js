import { z } from "zod";

export const createOrderSchema = z.object({
  userId: z.coerce.number().int().positive(),

  items: z
    .array(
      z.object({
        productId: z.coerce.number().int().positive(),
        quantity: z.coerce.number().int().positive(),
      }),
    )
    .min(1, "At least one product is required"),
});

export const updateOrderSchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.coerce.number().int().positive(),
        quantity: z.coerce.number().int().positive(),
      }),
    )
    .min(1)
    .optional(),
});
