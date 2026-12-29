import { Badge } from "@fradelli/ui/badge";
import { Button } from "@fradelli/ui/button";
import { Checkbox } from "@fradelli/ui/checkbox";
import { StatusBadge } from "@fradelli/ui/status-badge";
import { useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Link } from "react-router";
import type { ChecklistEntry, Project, WorkItem } from "@/api/work";
import { InlineMarkdown, Markdown, type ResolveLink } from "@/components/shared/markdown/markdown";
import { CopyPrompt } from "../copy-prompt/copy-prompt";
import { useItemAddress } from "../item-address";
import { ItemDependencies } from "../item-dependencies/item-dependencies";
import { useItemChanges } from "../item-changes/item-changes-context";
import { ItemControls } from "../item-changes/item-controls";
import { ItemHistory } from "../item-history/item-history";
import { ItemRows } from "../item-row/item-row";
import { ItemTitleText } from "../item-row/item-title";
import { PRIORITY_LABEL, STATUS_LABEL, STATUS_TONE, TYPE_LABEL } from "../work.constants";
import { createLinkResolver, describeReadiness, getCheckpointPath } from "../work.utils";
import { DetailsForm } from "./details-form";
import { ItemConditions } from "./item-conditions";
import { type HeadingLevel, ItemSection } from "./item-section";

type ChecklistProps = { entries: readonly ChecklistEntry[]; resolveLink: ResolveLink };

function Checklist({ entries, resolveLink }: ChecklistProps) {
  return (
    <ul className="flex flex-col gap-2 text-sm">
      {entries.map((entry, position) => (
        <li key={position} className="flex items-start gap-2">
          <Checkbox checked={entry.isChecked} readOnly aria-label={entry.isChecked ? "Done" : "Open"} className="mt-0.5" />
          <span className="min-w-0 break-words">
            <InlineMarkdown source={entry.text} resolveLink={resolveLink} />
          </span>
        </li>
      ))}
    </ul>
  );
}

type ItemDetailsProps = {
  item: WorkItem;
  projects: readonly Project[];
  /** The level under the title of the item. */
  headingLevel: HeadingLevel;
};

/** Everything about one item except its title. The page and the panel show the same content. */
export function ItemDetails({ item, projects, headingLevel }: ItemDetailsProps) {
  const { summary, parent, prompt, description, result, objective, nextAction } = item;
  const [isDrawn, setIsDrawn] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const editButton = useRef<HTMLButtonElement>(null);
  const [showsHistory, setShowsHistory] = useState(false);
  const canChange = useItemChanges().canChange && summary.type !== "epic" && !item.isArchived;
  const getItemAddress = useItemAddress();
  const resolveLink = useMemo(
    () => createLinkResolver(item.sourcePath, projects, getItemAddress),
    [item.sourcePath, projects, getItemAddress],
  );
  const readiness = describeReadiness(summary);

  /** The form has the focus and disappears, so the button that opened it takes the focus back. */
  const closeForm = () => {
    flushSync(() => setIsEditing(false));
    editButton.current?.focus();
  };

  const subtasks = item.checklist.filter((entry) => entry.kind === "subtask");
  const criteria = item.checklist.filter((entry) => entry.kind === "criterion");
  const hasDependencies = item.dependsOn.length + item.dependents.length > 0;
  const facts = [
    ["Project", projects.find((project) => project.slug === summary.project)?.name ?? summary.project],
    // The control below already shows it.
    ["Priority", !canChange && summary.priority && PRIORITY_LABEL[summary.priority]],
    ["Assignee", summary.type === "epic" ? null : (summary.assignee ?? "Nobody")],
    ["Repository", item.repository],
    ["Branch", item.branch],
  ].filter((fact): fact is [string, string] => Boolean(fact[1]));

  const renderChecklist = (title: string, entries: ChecklistEntry[]) =>
    entries.length > 0 && (
      <ItemSection
        title={`${title} (${entries.filter((entry) => entry.isChecked).length} of ${entries.length} done)`}
        level={headingLevel}
      >
        <Checklist entries={entries} resolveLink={resolveLink} />
      </ItemSection>
    );

  return (
    <div className="flex min-w-0 flex-col gap-6">
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline">{TYPE_LABEL[summary.type]}</Badge>
          <StatusBadge label={STATUS_LABEL[summary.status]} tone={STATUS_TONE[summary.status]} />
          {item.isArchived && <Badge variant="warning">Archived</Badge>}
        </div>
        {readiness && <p className="text-sm">{readiness}</p>}
        {parent && (
          <p className="text-sm break-words">
            <span className="text-muted-foreground">Part of </span>
            <Link to={getItemAddress(parent.key)} className="underline underline-offset-4">
              {parent.key} <ItemTitleText title={parent.title} />
            </Link>
          </p>
        )}
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
          {facts.map(([name, value]) => (
            <div key={name} className="contents">
              <dt className="text-muted-foreground">{name}</dt>
              <dd className="min-w-0 break-words">{value}</dd>
            </div>
          ))}
        </dl>
        {canChange && <ItemControls item={summary} />}
        {canChange &&
          (isEditing ? (
            <DetailsForm item={item} onClose={closeForm} />
          ) : (
            <Button ref={editButton} variant="outline" className="self-start" onClick={() => setIsEditing(true)}>
              Edit assignee, branch, and next action
            </Button>
          ))}
      </div>

      {prompt && <CopyPrompt prompt={prompt} />}
      {nextAction && (
        <ItemSection title="Next action" level={headingLevel}>
          <Markdown
            source={nextAction}
            resolveLink={createLinkResolver(getCheckpointPath(summary.project), projects, getItemAddress)}
          />
        </ItemSection>
      )}
      {item.conditions.length > 0 && (
        <ItemSection title="Conditions" level={headingLevel}>
          <ItemConditions conditions={item.conditions} resolveLink={resolveLink} />
        </ItemSection>
      )}
      {objective && (
        <ItemSection title="Objective" level={headingLevel}>
          <Markdown source={objective} resolveLink={resolveLink} />
        </ItemSection>
      )}
      {item.children.length > 0 && (
        <ItemSection title={`Items (${item.children.length})`} level={headingLevel}>
          <ItemRows items={item.children} />
        </ItemSection>
      )}
      {renderChecklist("Subtasks", subtasks)}
      {renderChecklist("Criteria", criteria)}
      {item.dependsOn.length > 0 && (
        <ItemSection title={`Depends on (${item.dependsOn.length})`} level={headingLevel}>
          <ItemRows items={item.dependsOn} />
        </ItemSection>
      )}
      {item.dependents.length > 0 && (
        <ItemSection title={`Dependents (${item.dependents.length})`} level={headingLevel}>
          <ItemRows items={item.dependents} />
        </ItemSection>
      )}
      {hasDependencies && (
        <ItemSection title="Drawing of the dependencies" level={headingLevel}>
          <Button
            variant="outline"
            className="self-start"
            aria-expanded={isDrawn}
            onClick={() => setIsDrawn((current) => !current)}
          >
            {isDrawn ? "Hide drawing" : "Show drawing"}
          </Button>
          {isDrawn && <ItemDependencies itemKey={summary.key} />}
        </ItemSection>
      )}
      {description && (
        <Markdown source={description} resolveLink={resolveLink} headingOffset={headingLevel - 2} />
      )}
      {result && (
        <ItemSection title="Result" level={headingLevel}>
          <Markdown source={result} resolveLink={resolveLink} headingOffset={headingLevel - 1} />
        </ItemSection>
      )}
      {summary.type !== "epic" && (
        <ItemSection title="History" level={headingLevel}>
          <Button
            variant="outline"
            className="self-start"
            aria-expanded={showsHistory}
            onClick={() => setShowsHistory((current) => !current)}
          >
            {showsHistory ? "Hide history" : "Show history"}
          </Button>
          {showsHistory && <ItemHistory itemKey={summary.key} version={summary.version} />}
        </ItemSection>
      )}
    </div>
  );
}
