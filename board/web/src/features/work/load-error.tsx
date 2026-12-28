import { Alert, AlertDescription } from "@fradelli/ui/alert";
import { Button } from "@fradelli/ui/button";

/** Says what could not be loaded, and offers another try. */
export function LoadError({ subject, onRetry }: { subject: string; onRetry: () => void }) {
  return (
    <Alert role="alert" variant="destructive">
      <AlertDescription className="flex flex-wrap items-center gap-3">
        {subject} could not be loaded.
        <Button variant="outline" onClick={onRetry}>
          Try again
        </Button>
      </AlertDescription>
    </Alert>
  );
}
