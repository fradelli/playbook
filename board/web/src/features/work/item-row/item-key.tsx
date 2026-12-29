import { Badge } from "@fradelli/ui/badge";
import type { WorkItemSummary } from "@/api/work";
import { PROJECT_COLOR } from "../work.constants";

/** The ID of an item in the color of its project. The prefix of the ID says the project without the color. */
export function ItemKey({ item }: { item: WorkItemSummary }) {
  return (
    <Badge variant="outline" className={`mr-1 self-start rounded-md font-mono whitespace-nowrap ${PROJECT_COLOR[item.project] ?? ""}`}>
      {item.key}
    </Badge>
  );
}
