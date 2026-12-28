import { createContext, use } from "react";
import type { ItemChange, WorkItemSummary } from "@/api/work";

export type ItemChanges = {
  /** False for an account that only reads. */
  canChange: boolean;
  /** Grows when an item changed, so the views load again. */
  revision: number;
  /** The item that just got another place, for a short time, so a list can show where it is. */
  moved: string | null;
  /**
   * Makes the change. It asks for what is missing, and shows a refusal, in a dialog. `onEnd` says whether the item
   * changed.
   */
  start: (item: WorkItemSummary, change: ItemChange, onEnd?: (hasChanged: boolean) => void) => void;
  /** Makes the change and returns the text of a refusal, for a form that shows it. */
  save: (item: WorkItemSummary, change: ItemChange) => Promise<string | null>;
  /** Puts the focus on the item that changed when its place in the page disappeared. */
  recoverFocus: () => void;
};

export const ItemChangesContext = createContext<ItemChanges | null>(null);

export function useItemChanges(): ItemChanges {
  const value = use(ItemChangesContext);

  if (!value) {
    throw new Error("useItemChanges needs an ItemChangesProvider.");
  }

  return value;
}
