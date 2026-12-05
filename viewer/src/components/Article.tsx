// A Markdown document in a Card, with an "On this page" Card beside it when it has more than one heading.
import { Button } from "@fradelli/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@fradelli/ui/card";
import { cn } from "@fradelli/ui/cn";
import { useRoadmapContext } from "../lib/context";
import { anchorHref } from "../lib/route";
import { useMarkdown } from "../markdown/Markdown";

export function MarkdownArticle({ source, path }: { source: string; path: string }) {
  const { route } = useRoadmapContext();
  const { headings, body } = useMarkdown(source, path);
  const items = headings.filter((heading) => heading.level <= 3);
  const toc = items.length > 1;
  return (
    <div className={cn("grid min-w-0 gap-4", toc && "lg:grid-cols-[minmax(0,1fr)_16rem]")}>
      <Card surface="solid" className="min-w-0">
        <CardContent>{body}</CardContent>
      </Card>
      {toc ? (
        <Card size="sm" surface="solid" className="order-first self-start lg:sticky lg:top-24 lg:order-none">
          <CardHeader>
            <CardTitle className="text-xs text-muted-foreground">On this page</CardTitle>
          </CardHeader>
          <CardContent>
            <nav aria-label="On this page" className="flex max-h-[60vh] flex-col items-start overflow-y-auto">
              {items.map((heading) => (
                <Button
                  key={heading.id}
                  asChild
                  variant="link"
                  size="sm"
                  className={cn("h-auto py-1 text-left whitespace-normal text-muted-foreground hover:text-foreground", heading.level === 3 && "pl-5")}
                >
                  <a href={anchorHref(route.raw, heading.id)}>{heading.text}</a>
                </Button>
              ))}
            </nav>
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
