import { z } from "zod";
export const quoteSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.email().max(255),
  service: z.string().min(1).max(100),
  budget: z.string().max(100).optional(),
  message: z.string().trim().min(1).max(3000),
});
