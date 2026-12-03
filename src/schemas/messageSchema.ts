import { z } from "zod";

export const messageSchema = z.object({
  content: z
    .string()
    .min(10, { error: "content must be of atleast 10 characters" })
    .max(200, "content must be below 200 characters"),
});
