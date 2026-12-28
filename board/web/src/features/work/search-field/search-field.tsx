import { Button } from "@fradelli/ui/button";
import { Field, FieldLabel } from "@fradelli/ui/field";
import { Input } from "@fradelli/ui/input";
import { useEffect, useId, useState } from "react";
import { isItemKey } from "../work.utils";

const TYPING_PAUSE_MS = 250;

type SearchFieldProps = { text: string; onChange: (text: string) => void; onOpenItem: (key: string) => void };

/** Searches after a pause in the typing. The ID of an item opens it, whatever the filters are. */
export function SearchField({ text, onChange, onOpenItem }: SearchFieldProps) {
  const id = useId();
  const [draft, setDraft] = useState(text);
  const [received, setReceived] = useState(text);
  const [sent, setSent] = useState(text);
  const key = draft.trim().toUpperCase();

  // Another control or the browser history changed the text. What this field sent is not a change.
  if (text !== received) {
    setReceived(text);

    if (text !== sent) {
      setDraft(text);
      setSent(text);
    }
  }

  useEffect(() => {
    if (draft === sent) {
      return;
    }

    const timer = setTimeout(() => {
      setSent(draft);
      onChange(draft);
    }, TYPING_PAUSE_MS);

    return () => clearTimeout(timer);
  }, [draft, sent, onChange]);

  return (
    <form
      role="search"
      className="flex flex-wrap items-end gap-2"
      onSubmit={(event) => {
        event.preventDefault();

        if (isItemKey(key)) {
          onOpenItem(key);
        }
      }}
    >
      <Field className="min-w-0 flex-1">
        <FieldLabel htmlFor={id}>Search by ID or title</FieldLabel>
        <Input id={id} type="search" maxLength={200} value={draft} onChange={(event) => setDraft(event.target.value)} />
      </Field>
      {isItemKey(key) && (
        <Button type="submit" variant="outline">
          Open {key}
        </Button>
      )}
    </form>
  );
}
