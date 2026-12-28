import { z } from "zod";

export const setPasswordSchema = z
  .object({
    password: z.string().min(12, "Use at least 12 characters.").max(128, "Use at most 128 characters."),
    confirmation: z.string(),
  })
  .refine((values) => values.password === values.confirmation, {
    message: "The passwords are different.",
    path: ["confirmation"],
  });

export type SetPasswordValues = z.input<typeof setPasswordSchema>;

export const setPasswordDefaults: SetPasswordValues = { password: "", confirmation: "" };
