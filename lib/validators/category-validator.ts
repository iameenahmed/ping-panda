import { z } from "zod";

export const EVENT_CATEGORY_VALIDATOR = z.object({
  name: z
    .string()
    .min(1, "Category Name is required.")
    .regex(
      /^[a-zA-Z0-9-]+$/,
      "Category Name can only contain letters, numbers, and hyphens.",
    ),
  color: z
    .string()
    .min(1, "Color is required")
    .regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, "Invalid color format"),
  emoji: z.emoji("Invalid emoji").optional(),
});

export type EventCategoryForm = z.infer<typeof EVENT_CATEGORY_VALIDATOR>;
