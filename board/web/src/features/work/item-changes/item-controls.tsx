import { Button } from "@fradelli/ui/button";
import type { WorkItemPriority, WorkItemSummary } from "@/api/work";
import { SelectField } from "@/components/shared/select-field/select-field";
import { PRIORITY_LABEL, STATUS_LABEL, STATUSES } from "../work.constants";
import { isFinished } from "../work.utils";
import { PRIORITIES } from "./item-changes.utils";
import { useItemChanges } from "./item-changes-context";

/** The same changes as the menu of a card. A native select also works inside the panel, where a menu would stay behind. */
export function ItemControls({ item }: { item: WorkItemSummary }) {
  const { start } = useItemChanges();

  return (
    <div className="flex flex-wrap items-end gap-3">
      <SelectField
        label="Status"
        value={item.status}
        options={STATUSES.map((value) => ({ value, label: STATUS_LABEL[value] }))}
        onChange={(status) => start(item, { kind: "status", status })}
      />
      {!isFinished(item) && (
        <SelectField
          label="Priority"
          value={item.priority ?? ""}
          options={[
            ...(item.priority ? [] : [{ value: "" as const, label: "None" }]),
            ...PRIORITIES.map((value) => ({ value, label: PRIORITY_LABEL[value] })),
          ]}
          onChange={(priority) => start(item, { kind: "priority", priority: priority as WorkItemPriority })}
        />
      )}
      {item.priority && !isFinished(item) && (
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => start(item, { kind: "order", side: "before", nextTo: null })}>
            Move to the top of {item.priority.toUpperCase()}
          </Button>
          <Button variant="outline" onClick={() => start(item, { kind: "order", side: "after", nextTo: null })}>
            Move to the bottom of {item.priority.toUpperCase()}
          </Button>
        </div>
      )}
    </div>
  );
}
