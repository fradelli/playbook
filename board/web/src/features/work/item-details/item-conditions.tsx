import { Item, ItemContent, ItemGroup } from "@fradelli/ui/item";
import type { Condition } from "@/api/work";
import { InlineMarkdown, type ResolveLink } from "@/components/shared/markdown/markdown";
import { CONDITION_LABEL } from "../work.constants";

const STATE_LABEL: Record<Condition["state"], string> = {
  pending: "Pending",
  resolved: "Resolved",
  unknown: "State not known",
};

type ItemConditionsProps = { conditions: readonly Condition[]; resolveLink: ResolveLink };

/** What the item waits for besides other items. */
export function ItemConditions({ conditions, resolveLink }: ItemConditionsProps) {
  return (
    <ItemGroup className="gap-2">
      {conditions.map((condition, position) => (
        <Item key={position} role="listitem" variant="outline" size="sm">
          <ItemContent className="min-w-0">
            <strong>
              {CONDITION_LABEL[condition.kind]}, {condition.stage === "start" ? "before the start" : "before the end"}.{" "}
              {STATE_LABEL[condition.state]}
            </strong>
            <InlineMarkdown source={condition.reason} resolveLink={resolveLink} />
            <span>
              <span className="text-muted-foreground">Action: </span>
              <InlineMarkdown source={condition.action} resolveLink={resolveLink} />
            </span>
            {condition.responsible && (
              <span>
                <span className="text-muted-foreground">Who acts: </span>
                {condition.responsible}
              </span>
            )}
            {condition.evidence.length > 0 && (
              <span className="break-words">
                <span className="text-muted-foreground">Evidence: </span>
                {condition.evidence.join(", ")}
              </span>
            )}
          </ItemContent>
        </Item>
      ))}
    </ItemGroup>
  );
}
