import { z } from "zod";

export const createProductSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Product name is required")
    .max(150, "Name cannot exceed 150 characters"),

  price: z.number().min(0, "Price cannot be negative"),

  sku: z
    .string()
    .trim()
    .min(1, "SKU is required")
    .max(100, "SKU cannot exceed 100 characters"),

  stock: z
    .number()
    .int("Stock must be an integer")
    .min(0, "Stock cannot be negative")
    .default(0),
});
