import { z } from "zod";

export const recommendationSchema = z.object({
  query: z
    .string()
    .trim()
    .min(3, "Query must contain at least 3 characters")
    .max(1000, "Query cannot exceed 1000 characters"),
  genre: z.string().optional(),
});