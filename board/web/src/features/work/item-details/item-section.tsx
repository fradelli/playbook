import { type ReactNode, useId } from "react";

export type HeadingLevel = 2 | 3;

type ItemSectionProps = { title: string; level: HeadingLevel; children: ReactNode };

export function ItemSection({ title, level, children }: ItemSectionProps) {
  const id = useId();
  const Heading = `h${level}` as const;

  return (
    <section aria-labelledby={id} className="flex min-w-0 flex-col gap-3">
      <Heading id={id} className="font-heading text-lg font-semibold">
        {title}
      </Heading>
      {children}
    </section>
  );
}
