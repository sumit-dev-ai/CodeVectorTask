import { z } from "zod";

export const getProductsSchema = z.object({
  limit: z.coerce
    .number()
    .int()
    .positive()
    .max(100)
    .default(20),

  category: z.coerce
    .number()
    .int()
    .positive()
    .optional(),

  cursor: z.string().optional(),

  snapshot: z.iso.datetime().optional(),
});

export type GetProductsQuery =z.infer<typeof getProductsSchema>;