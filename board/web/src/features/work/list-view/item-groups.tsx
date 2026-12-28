import { Badge } from "@fradelli/ui/badge";
import { Progress, ProgressLabel, ProgressValue } from "@fradelli/ui/progress";
import { StatusBadge } from "@fradelli/ui/status-badge";
import { memo } from "react";
import { Link } from "react-router";
import type { EpicProgress, Project, WorkList } from "@/api/work";
import { useItemAddress } from "../item-address";
import { ItemRows } from "../item-row/item-row";
import { ItemTitleText } from "../item-row/item-title";
import { STATUS_LABEL, STATUS_TONE } from "../work.constants";
import type { WorkGrouping } from "../work-filters/work-filters.utils";
import { groupItems } from "./item-groups.utils";

function EpicHeading({ epic, headingId }: { epic: EpicProgress; headingId: string }) {
  const getItemAddress = useItemAddress();

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <h2 id={headingId} className="min-w-0 flex-1 basis-64 font-heading text-base font-semibold break-words">
        <Link
          to={getItemAddress(epic.key)}
          className="rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-focus-ring"
        >
          <span className="font-mono text-xs font-normal text-muted-foreground">{epic.key}</span>{" "}
          <ItemTitleText title={epic.title} />
        </Link>
      </h2>
      <StatusBadge label={STATUS_LABEL[epic.status]} tone={STATUS_TONE[epic.status]} />
      {epic.total > 0 && (
        <Progress value={epic.done} max={epic.total} className="w-40">
          <ProgressLabel>Done</ProgressLabel>
          <ProgressValue>{() => `${epic.done} of ${epic.total}`}</ProgressValue>
        </Progress>
      )}
    </div>
  );
}

type ItemGroupsProps = { list: WorkList; grouping: WorkGrouping; projects: readonly Project[] };

/** Every item of the list in groups. It does not draw again when only the open item changes. */
export const ItemGroups = memo(function ItemGroups({ list, grouping, projects }: ItemGroupsProps) {
  return (
    <div className="flex flex-col gap-8">
      {groupItems(list, grouping, projects).map((group) => {
        const headingId = `group-${group.id}`;

        return (
          <section key={group.id} aria-labelledby={headingId} className="flex flex-col gap-3">
            {group.epic ? (
              <EpicHeading epic={group.epic} headingId={headingId} />
            ) : (
              <div className="flex items-center gap-2">
                <h2 id={headingId} className="font-heading text-base font-semibold">
                  {group.title}
                </h2>
                <Badge variant="secondary">{group.items.length}</Badge>
              </div>
            )}
            {group.items.length > 0 && <ItemRows items={group.items} />}
          </section>
        );
      })}
    </div>
  );
});
