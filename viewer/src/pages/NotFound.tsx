import { Button } from "@fradelli/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "@fradelli/ui/empty";

export function NotFound({ what }: { what: string }) {
  return (
    <Empty className="border">
      <EmptyHeader>
        <EmptyTitle>
          <h1>Not found</h1>
        </EmptyTitle>
        <EmptyDescription>{what} does not exist in the roadmap files.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button asChild variant="outline">
          <a href="#/">Back to the overview</a>
        </Button>
      </EmptyContent>
    </Empty>
  );
}
