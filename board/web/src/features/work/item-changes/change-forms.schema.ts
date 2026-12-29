import { z } from "zod";

const text = (message: string, maximum: number) =>
  z.string().trim().min(1, message).max(maximum, `Use at most ${maximum} characters.`);

export const resultSchema = z.object({ result: text("Write the result.", 20000) });

export const blockSchema = z.object({
  reason: text("Write the reason.", 2000),
  action: text("Write the action.", 2000),
});

export type ResultValues = z.input<typeof resultSchema>;
export type BlockValues = z.input<typeof blockSchema>;

export const blockDefaults: BlockValues = { reason: "", action: "" };

/** The template of a task has this text where the result goes. */
const EMPTY_RESULT = "Not started.";

export const getResultDefaults = (result: string | null): ResultValues => ({
  result: result?.trim() === EMPTY_RESULT ? "" : (result ?? ""),
});
