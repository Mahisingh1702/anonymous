//these models are for validation
import { z } from "zod";

export const userNameValidation = z
  .string()
  .min(2, "UserName must be atleast 2 characters")
  .max(20, "UserName must not be more than 20 characters")
  .regex(/^[a-zA-Z0-9_]+$/, "UserName must not contain special characters");

  //z.object -> it has multiple objects
export const signUpSchema = z.object({
  username: userNameValidation,
  email: z.email({ error: "Invalid email address" }),
  password: z
    .string()
    .min(6, { error: "password must contain atleast 6 characters" }),
});
