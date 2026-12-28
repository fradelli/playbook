import { Button } from "@fradelli/ui/button";
import { Field, FieldDescription, FieldLabel } from "@fradelli/ui/field";
import { Copy } from "@fradelli/ui/lucide-icons";
import { Textarea } from "@fradelli/ui/textarea";
import { useEffect, useId, useRef, useState } from "react";
import type { TaskPrompt } from "@/api/work";

const INTENT_LABEL: Record<TaskPrompt["intent"], string> = {
  start: "start the task",
  resume: "resume the task",
  verify: "check what the task waits for",
  review_readiness: "review whether the task is ready",
  investigate: "investigate the block",
  review_evidence: "review the evidence",
};

/** Copies the text that hands the task to an agent. Without access to the clipboard, it shows the text. */
export function CopyPrompt({ prompt }: { prompt: TaskPrompt }) {
  const id = useId();
  const text = useRef<HTMLTextAreaElement>(null);
  const [result, setResult] = useState<"copied" | "refused" | null>(null);

  useEffect(() => {
    if (result === "refused") {
      text.current?.select();
    }
  }, [result]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(prompt.text);
      setResult("copied");
    } catch {
      setResult("refused");
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <Button onClick={() => void copy()}>
          <Copy aria-hidden="true" data-icon="inline-start" />
          Copy prompt
        </Button>
        <p role="status" className="text-xs text-muted-foreground">
          {result === "copied" ? "Copied. Paste it into the agent." : `It asks an agent to ${INTENT_LABEL[prompt.intent]}.`}
        </p>
      </div>
      {result === "refused" && (
        <Field>
          <FieldLabel htmlFor={id}>Prompt</FieldLabel>
          <Textarea id={id} ref={text} readOnly rows={10} value={prompt.text} className="font-mono text-xs" />
          <FieldDescription>The browser did not allow the copy. Copy the selected text.</FieldDescription>
        </Field>
      )}
    </div>
  );
}
