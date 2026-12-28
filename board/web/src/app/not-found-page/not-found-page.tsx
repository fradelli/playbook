import { Button } from "@fradelli/ui/button";
import { Link } from "react-router";
import { PageMessage } from "@/components/shared/page-message/page-message";

export function NotFoundPage() {
  return (
    <>
      <title>Page not found · Fradelli board</title>
      <PageMessage title="Page not found" description="The address may be wrong, or the page may have moved.">
        <Button asChild>
          <Link to="/">Go to Work</Link>
        </Button>
      </PageMessage>
    </>
  );
}
