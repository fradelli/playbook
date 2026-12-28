import { InlineMarkdown } from "@/components/shared/markdown/markdown";

const noLink = () => null;

/** The title of an item, which can have inline code. It has no link, because it is often inside one. */
export function ItemTitleText({ title }: { title: string }) {
  return <InlineMarkdown source={title} resolveLink={noLink} />;
}
