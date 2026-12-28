import { Empty, EmptyContent, EmptyDescription, EmptyHeader } from "@fradelli/ui/empty";
import type { ReactNode } from "react";

type PageMessageProps = { title: string; description: string; children?: ReactNode };

/** Fills a page that has nothing else to show. `children` holds the action. */
export function PageMessage({ title, description, children }: PageMessageProps) {
  return (
    <Empty>
      <EmptyHeader>
        <h1 className="font-heading text-lg font-semibold">{title}</h1>
        <EmptyDescription>{description}</EmptyDescription>
      </EmptyHeader>
      {children && <EmptyContent>{children}</EmptyContent>}
    </Empty>
  );
}
