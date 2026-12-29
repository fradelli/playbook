import { Badge } from "@fradelli/ui/badge";
import type { WorkItemPriority } from "@/api/work";
import { PRIORITY_COLOR } from "../work.constants";

export function PriorityBadge({ priority }: { priority: WorkItemPriority }) {
  return (
    <Badge variant="outline" className={PRIORITY_COLOR[priority]}>
      {priority.toUpperCase()}
    </Badge>
  );
}
