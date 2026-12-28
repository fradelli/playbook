import { z } from "zod";
import type { WorkItem } from "@/api/work";

export const detailsSchema = z.object({
  assigneeUsername: z.string(),
  branch: z.string().trim().max(255, "Use at most 255 characters."),
  nextAction: z.string().trim().max(4000, "Use at most 4000 characters."),
});

export type DetailsValues = z.input<typeof detailsSchema>;

/** An empty text means that there is none. */
export const getDetailsDefaults = (
  item: Pick<WorkItem, "assigneeUsername" | "branch" | "nextAction">,
): DetailsValues => ({
  assigneeUsername: item.assigneeUsername ?? "",
  branch: item.branch ?? "",
  nextAction: item.nextAction ?? "",
});
