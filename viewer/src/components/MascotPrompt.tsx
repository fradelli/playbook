import { Button } from "@fradelli/ui/button";
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from "@fradelli/ui/dialog";
import { Check, Copy, Download } from "@fradelli/ui/lucide-icons";
import { useState, type ReactElement } from "react";
import { copyText } from "../lib/clipboard";

type Props = {
  title: string;
  image: string;
  prompt: string;
  references: string;
  children: ReactElement;
};

export function MascotPrompt({ title, image, prompt, references, children }: Props) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  async function copy() {
    try {
      await copyText(prompt);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }

  return (
    <Dialog onOpenChange={() => setStatus("idle")}>
      <DialogTrigger render={children} />
      <DialogContent closeLabel="Close prompt" className="max-h-[90dvh] grid-rows-[auto_minmax(0,1fr)_auto] md:max-w-3xl">
        <DialogHeader className="pr-8">
          <DialogTitle className="capitalize">{title}</DialogTitle>
          <DialogDescription>{references}</DialogDescription>
        </DialogHeader>
        <div className="grid min-h-0 gap-4 overflow-y-auto overscroll-contain rounded-md focus-visible:ring-2 focus-visible:ring-ring md:grid-cols-2" tabIndex={0} role="region" aria-label="Image and prompt">
          <img src={image} alt={title} className="h-[28dvh] w-full rounded-md bg-muted object-contain md:sticky md:top-0 md:h-[min(48dvh,26rem)]" />
          <p className="select-text text-sm leading-relaxed">{prompt}</p>
        </div>
        <div className="grid gap-2">
          <span role="status" className="text-sm empty:hidden">
            {status === "error" && "Clipboard unavailable. Select the prompt above and copy it manually."}
            {status === "copied" && <span className="sr-only">Prompt copied</span>}
          </span>
          <DialogFooter className="flex-row flex-wrap">
            <Button asChild variant="outline" size="sm">
              <a href={image} download><Download data-icon="inline-start" aria-hidden="true" />Download PNG</a>
            </Button>
            <Button size="sm" onClick={copy}>
              {status === "copied" ? <Check data-icon="inline-start" aria-hidden="true" /> : <Copy data-icon="inline-start" aria-hidden="true" />}
              {status === "copied" ? "Copied" : "Copy prompt"}
            </Button>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  );
}
