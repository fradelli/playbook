// A color sample that copies its value. Where the browser denies the clipboard, the message shows the value instead.
import { Button } from "@fradelli/ui/button";
import { useState } from "react";
import { copyText } from "../lib/clipboard";

export function useCopy() {
  const [message, setMessage] = useState("");
  const copy = async (text: string) => {
    try {
      await copyText(text);
      setMessage(`Copied ${text}`);
    } catch {
      setMessage(`Copy this value by hand: ${text}`);
    }
  };
  return { message, copy };
}

export function CopyMessage({ message }: { message: string }) {
  return (
    <p role="status" className="min-h-4 text-xs break-all text-muted-foreground">
      {message}
    </p>
  );
}

export function ColorButton({ name, value, copies, onCopy }: { name: string; value: string; copies: string; onCopy: (text: string) => void }) {
  return (
    <Button
      type="button"
      variant="outline"
      className="h-auto w-full min-w-0 flex-col items-stretch gap-1.5 p-1.5 text-left"
      aria-label={`Copy ${copies}: ${name}, ${value}`}
      onClick={() => onCopy(copies)}
    >
      <span aria-hidden="true" className="h-10 rounded-sm border border-border" style={{ background: value }} />
      <span className="truncate text-xs">{name}</span>
      <span className="truncate font-mono text-xs text-muted-foreground uppercase">{value}</span>
    </Button>
  );
}

export const swatchGrid = "grid grid-cols-[repeat(auto-fill,minmax(6rem,1fr))] gap-2";
