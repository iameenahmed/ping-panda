import z from "zod";
import { CATEGORY_NAME_VALIDATOR } from "./category-validator";

export const REQUEST_VALIDATOR = z
  .object({
    category: CATEGORY_NAME_VALIDATOR,
    fields: z
      .record(z.string(), z.union([z.string(), z.number(), z.boolean()]))
      .optional(),
    description: z.string().optional(),
  })
  .strict();
