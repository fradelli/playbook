import { ItemDescription } from "@fradelli/ui/item";
import { useCallback } from "react";
import { getNow, type Project, type WorkQuery } from "@/api/work";
import { InlineMarkdown } from "@/components/shared/markdown/markdown";
import { useItemAddress } from "../item-address";
import { ItemRow } from "../item-row/item-row";
import { useItemChanges } from "../item-changes/item-changes-context";
import { LoadError } from "../load-error";
import { useRequest } from "../use-request";
import { ViewSkeleton } from "../view-skeleton";
import { CONDITION_LABEL } from "../work.constants";
import { count, createLinkResolver, getCheckpointPath } from "../work.utils";
import { NowSection } from "./now-section";

const FILTERED_TEXT = "No item here passes the filters.";

type NowViewProps = {
  /** The filters as JSON, so the view loads again only when one changes. */
  query: string;
  isFiltered: boolean;
  projects: readonly Project[];
};

/** Answers what to do next. */
export function NowView({ query, isFiltered, projects }: NowViewProps) {
  const getItemAddress = useItemAddress();
  const { revision } = useItemChanges();
  const load = useCallback(() => getNow(JSON.parse(query) as WorkQuery), [query]);
  const { data, error, isLoading, retry } = useRequest(load, revision);

  if (error !== null) {
    return <LoadError subject="The work" onRetry={retry} />;
  }

  if (!data) {
    return <ViewSkeleton />;
  }

  return (
    <div aria-busy={isLoading} className="grid items-start gap-x-6 gap-y-8 aria-busy:opacity-60 xl:grid-cols-2">
      <div className="flex min-w-0 flex-col gap-8">
        <NowSection
          title="Needs the owner"
          description="Open decisions, reviews, and checks that name the owner."
          emptyText={isFiltered ? FILTERED_TEXT : "No decision, review, or check waits for the owner."}
          rows={data.needsOwner.map(({ item, conditions }) => (
            <ItemRow key={item.key} item={item}>
              {conditions.map((condition, position) => (
                <ItemDescription key={position} className="line-clamp-none break-words">
                  {CONDITION_LABEL[condition.kind]}:{" "}
                  <InlineMarkdown
                    source={condition.action}
                    resolveLink={createLinkResolver(getCheckpointPath(item.project), projects, getItemAddress)}
                  />
                </ItemDescription>
              ))}
            </ItemRow>
          ))}
        />
        <NowSection
          title="In progress"
          description="What someone started, with the next action."
          emptyText={isFiltered ? FILTERED_TEXT : "Nobody is working on an item."}
          rows={data.inProgress.map(({ item, branch, nextAction }) => (
            <ItemRow key={item.key} item={item}>
              <ItemDescription className="line-clamp-none break-words">
                {nextAction ? (
                  <InlineMarkdown
                    source={nextAction}
                    resolveLink={createLinkResolver(getCheckpointPath(item.project), projects, getItemAddress)}
                  />
                ) : (
                  "No next action is recorded."
                )}
              </ItemDescription>
              {branch && <ItemDescription className="line-clamp-none font-mono break-all">{branch}</ItemDescription>}
            </ItemRow>
          ))}
        />
      </div>
      <div className="flex min-w-0 flex-col gap-8">
        <NowSection
          title="Can start"
          description="Ready, with every dependency done and every start condition resolved."
          emptyText={
            isFiltered ? FILTERED_TEXT : "Nothing can start. Finish a dependency, or make a planned item ready."
          }
          rows={data.canStart.map((item) => (
            <ItemRow key={item.key} item={item} />
          ))}
        />
        <NowSection
          title="Holding others"
          description="Open items that others wait for, the ones with more waiting first."
          emptyText={isFiltered ? FILTERED_TEXT : "No open item holds another."}
          rows={data.holding.map(({ item, releases }) => (
            <ItemRow key={item.key} item={item}>
              <ItemDescription className="line-clamp-none">
                Holds {count(item.openDependents, "item")}
                {releases > 0 && `, and ${releases} ${releases === 1 ? "waits" : "wait"} only for this one`}
              </ItemDescription>
            </ItemRow>
          ))}
        />
      </div>
    </div>
  );
}
