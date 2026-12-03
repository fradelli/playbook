// Text of an operational condition, shared by the home and the task panel. Absent data reads as
// "not recorded"; a missing owner is never shown as the maintainer.
import type { ReactNode } from "react";
import type { Condition, Task } from "../data/types";
import { InlineMarkdown } from "../markdown/Markdown";

export const KIND_LABEL: Record<Condition["kind"], string> = {
  decision: "Decision",
  review: "Review",
  manual_validation: "Manual check",
  external: "External condition",
};

const OWNER_LABEL = { maintainer: "you", agent: "an agent", external: "someone outside the project" } as const;

// Condition texts come from task files and may lack a final period.
const sentence = (text: string) => (/[.!?]$/.test(text.trim()) ? text.trim() : `${text.trim()}.`);

export const Unknown = ({ children }: { children: ReactNode }) => <span className="italic">{children}</span>;

export const conditionLabel = (condition: Condition) =>
  `${KIND_LABEL[condition.kind]}, ${condition.stage === "start" ? "before start" : "before completion"}`;

export function ConditionText({ condition, task }: { condition: Condition; task: Task }) {
  const owner = condition.owner ? (condition.owner.label ?? OWNER_LABEL[condition.owner.kind]) : null;
  return (
    <>
      {sentence(condition.reason)} <span className="text-foreground">Action:</span> {sentence(condition.action)}{" "}
      {owner ? <>Who acts: {owner}. </> : <Unknown>Who acts: not recorded. </Unknown>}
      {condition.evidence?.length ? (
        <>
          Evidence:{" "}
          <InlineMarkdown source={condition.evidence.map((item) => `\`${item}\``).join(", ")} fromPath={task.path} />
        </>
      ) : condition.state === "unknown" ? (
        <Unknown>State unknown.</Unknown>
      ) : null}
    </>
  );
}
