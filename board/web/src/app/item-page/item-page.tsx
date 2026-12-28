import { Button } from "@fradelli/ui/button";
import { useCallback } from "react";
import { Link, useParams } from "react-router";
import { ApiError } from "@/api/client";
import { getWorkItem, listProjects } from "@/api/work";
import { PageMessage } from "@/components/shared/page-message/page-message";
import { useItemChanges } from "@/features/work/item-changes/item-changes-context";
import { ItemDetails } from "@/features/work/item-details/item-details";
import { ItemDetailsSkeleton } from "@/features/work/item-details/item-skeleton";
import { ItemTitleText } from "@/features/work/item-row/item-title";
import { LoadError } from "@/features/work/load-error";
import { useRequest } from "@/features/work/use-request";
import { WorkChanges } from "../work-changes/work-changes";

export function ItemPage() {
  return (
    <WorkChanges>
      <ItemContent />
    </WorkChanges>
  );
}

function ItemContent() {
  const { key = "" } = useParams();
  const { revision } = useItemChanges();
  const load = useCallback(() => getWorkItem(key), [key]);
  const { data, error, isLoading, retry } = useRequest(load, revision);
  const { data: projects } = useRequest(listProjects);

  if (error instanceof ApiError && error.code === "work_item_not_found") {
    return (
      <>
        <title>Item not found · Fradelli board</title>
        <PageMessage title="Item not found" description={`No item has the ID ${key}.`}>
          <Button asChild>
            <Link to="/work">Go to Work</Link>
          </Button>
        </PageMessage>
      </>
    );
  }

  if (error !== null) {
    return <LoadError subject="The item" onRetry={retry} />;
  }

  // After a change, the same item stays on the screen until the new one arrives.
  if (!data || (isLoading && data.summary.key !== key.toUpperCase())) {
    return <ItemDetailsSkeleton />;
  }

  return (
    <article className="flex max-w-4xl flex-col gap-4">
      <title>{`${data.summary.key} · Fradelli board`}</title>
      <div className="flex flex-col gap-1">
        <p className="font-mono text-sm text-muted-foreground">{data.summary.key}</p>
        <h1 className="font-heading text-2xl font-semibold break-words">
          <ItemTitleText title={data.summary.title} />
        </h1>
      </div>
      <ItemDetails key={data.summary.key} item={data} projects={projects ?? []} headingLevel={2} />
    </article>
  );
}
