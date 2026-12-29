import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@fradelli/ui/alert-dialog";
import { Button } from "@fradelli/ui/button";
import { type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ApiError } from "@/api/client";
import { changeWorkItem, getWorkItem, type ItemChange, type WorkItemSummary } from "@/api/work";
import { STATUS_LABEL } from "../work.constants";
import { describeWaitsFor } from "../work.utils";
import { BlockForm, PriorityForm, RaiseForm, ResultForm } from "./change-forms";
import { ItemChangesContext } from "./item-changes-context";
import { describeChange, describeConflict, getFirstNeed, getNeedOf, getRefusalText, type Need } from "./item-changes.utils";

type Step = {
  item: WorkItemSummary;
  change: ItemChange;
  /** Null when the API refused the change and there is nothing to ask. */
  need: Need | null;
  text: string;
  onEnd?: (hasChanged: boolean) => void;
};

/** How long the views show which item moved. */
const MOVED_TIME = 4000;

function describeNeed(need: Need, item: WorkItemSummary, itemKeys: readonly string[] = []): string {
  switch (need) {
    case "result":
      return `${item.key} becomes done with a result.`;
    case "block":
      return `${item.key} is blocked until someone does the action.`;
    case "priority":
      return `${item.key} is ${STATUS_LABEL[item.status].toLowerCase()}. An open item needs a priority.`;
    case "raise":
      return `${item.key} depends on items of lower priority: ${describeWaitsFor({ waitsFor: [...itemKeys] })}. They end first, so they need the same priority.`;
  }
}

const TITLE: Record<Need, string> = {
  result: "Finish the item",
  block: "Block the item",
  priority: "Open the item again",
  raise: "Raise the dependencies too?",
};

type ItemChangesProviderProps = { canChange: boolean; children: ReactNode };

/** Changes items for the page inside it, and holds the only dialog that the changes use. */
export function ItemChangesProvider({ canChange, children }: ItemChangesProviderProps) {
  const [revision, setRevision] = useState(0);
  const [step, setStep] = useState<Step | null>(null);
  const [message, setMessage] = useState("");
  const [moved, setMoved] = useState<{ key: string } | null>(null);
  const lastKey = useRef<string | null>(null);
  // Two changes in a row start from the same loaded item, and the first one already made a new version.
  const ownVersions = useRef(new Map<string, number>());

  useEffect(() => {
    const timer = setTimeout(() => setMoved(null), MOVED_TIME);

    return () => clearTimeout(timer);
  }, [moved]);

  /** Returns null after a success, or the refusal. */
  const send = useCallback(async (item: WorkItemSummary, change: ItemChange) => {
    lastKey.current = item.key;
    const version = Math.max(item.version, ownVersions.current.get(item.key) ?? 0);

    try {
      const { summary } = await changeWorkItem(item.key, version, change);
      ownVersions.current.set(summary.key, summary.version);
      setMessage(describeChange(summary, change));
      setRevision((current) => current + 1);

      if (change.kind !== "details") {
        setMoved({ key: summary.key });
      }

      return null;
    } catch (error) {
      if (!(error instanceof ApiError) || error.code !== "version_conflict") {
        return { error, text: getRefusalText(error), current: item };
      }

      setRevision((current) => current + 1);
      const current = await getWorkItem(item.key).then(({ summary }) => summary, () => null);

      return {
        error,
        text: current ? describeConflict(current) : "Another person changed the item. Load the page again.",
        current: current ?? item,
      };
    }
  }, []);

  const save = useCallback(
    async (item: WorkItemSummary, change: ItemChange) => (await send(item, change))?.text ?? null,
    [send],
  );

  /** Sends the change. When the API asks for something, the dialog asks for it. */
  const attempt = useCallback(
    async (item: WorkItemSummary, change: ItemChange, currentNeed: Need | null, onEnd?: Step["onEnd"]) => {
      const refusal = await send(item, change);

      if (!refusal) {
        setStep(null);
        onEnd?.(true);

        return null;
      }

      const need = getNeedOf(refusal.error);

      if (need && need !== currentNeed) {
        const itemKeys = refusal.error instanceof ApiError ? refusal.error.itemKeys : [];
        setStep({ item, change, need, text: describeNeed(need, item, itemKeys), onEnd });

        return null;
      }

      if (currentNeed) {
        // The form stays open with its text, and the next attempt starts from what the item is now.
        setStep((open) => open && { ...open, item: refusal.current });

        return refusal.text;
      }

      setStep({ item: refusal.current, change, need: null, text: refusal.text });
      onEnd?.(false);

      return null;
    },
    [send],
  );

  const start = useCallback(
    (item: WorkItemSummary, change: ItemChange, onEnd?: Step["onEnd"]) => {
      const need = getFirstNeed(item, change);
      lastKey.current = item.key;

      if (need) {
        setStep({ item, change, need, text: describeNeed(need, item), onEnd });
      } else {
        void attempt(item, change, null, onEnd);
      }
    },
    [attempt],
  );

  const recoverFocus = useCallback(() => {
    if (lastKey.current && document.activeElement === document.body) {
      // The page behind an open panel or confirmation can take the focus, but a person cannot see it there.
      const modals = document.querySelectorAll<HTMLElement>(":is([role=dialog], [role=alertdialog])[data-open]");

      if (modals.length > 0) {
        modals[modals.length - 1]?.focus();

        return;
      }

      const row = document.querySelector<HTMLElement>(`[data-item-key="${CSS.escape(lastKey.current)}"] a`);
      (row ?? document.querySelector<HTMLElement>("[data-board]"))?.focus();
    }
  }, []);

  const value = useMemo(
    () => ({ canChange, revision, moved: moved?.key ?? null, start, save, recoverFocus }),
    [canChange, revision, moved, start, save, recoverFocus],
  );

  const submit = (values: object) =>
    step ? attempt(step.item, { ...step.change, ...values } as ItemChange, step.need, step.onEnd) : Promise.resolve(null);

  const cancel = () => {
    setStep(null);

    // A refusal without a question already ended.
    if (step?.need) {
      step.onEnd?.(false);
    }
  };

  return (
    <ItemChangesContext value={value}>
      {children}
      <p role="status" className="sr-only">
        {message}
      </p>
      <AlertDialog open={step !== null} onOpenChange={(isOpen) => !isOpen && cancel()}>
        <AlertDialogContent
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            recoverFocus();
          }}
        >
          {step && (
            <>
              <AlertDialogHeader>
                <AlertDialogTitle>{step.need ? TITLE[step.need] : `${step.item.key} did not change`}</AlertDialogTitle>
                <AlertDialogDescription>{step.text}</AlertDialogDescription>
              </AlertDialogHeader>
              {step.need === "result" && <ResultForm item={step.item} onSubmit={submit} />}
              {step.need === "block" && <BlockForm onSubmit={submit} />}
              {step.need === "priority" && <PriorityForm onSubmit={submit} />}
              {step.need === "raise" && <RaiseForm onSubmit={() => submit({ raisesDependencies: true })} />}
              {!step.need && (
                <AlertDialogFooter>
                  <AlertDialogCancel asChild>
                    <Button variant="outline">Close</Button>
                  </AlertDialogCancel>
                </AlertDialogFooter>
              )}
            </>
          )}
        </AlertDialogContent>
      </AlertDialog>
    </ItemChangesContext>
  );
}
