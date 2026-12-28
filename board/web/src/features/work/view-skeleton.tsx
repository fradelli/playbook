import { LoadingRegion } from "@fradelli/ui/loading-region";
import { Skeleton } from "@fradelli/ui/skeleton";

export function ViewSkeleton() {
  return (
    <LoadingRegion label="Loading the work" className="flex flex-col gap-3">
      <Skeleton className="h-6 w-60" />
      <Skeleton className="h-14 w-full" />
      <Skeleton className="h-14 w-full" />
      <Skeleton className="h-14 w-full" />
    </LoadingRegion>
  );
}
