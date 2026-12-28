import { z } from "zod";

export const signInSchema = z.object({
  username: z.string().trim().min(1, "Type your username."),
  password: z.string().min(1, "Type your password."),
});

export type SignInValues = z.input<typeof signInSchema>;

export const signInDefaults: SignInValues = { username: "", password: "" };
