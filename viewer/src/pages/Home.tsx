// The operational home: four sections that answer what needs the maintainer, what is in progress, what to
// start next, and what is waiting (docs/decisions/roadmap-visual-map.md, section 2). Membership and reasons
// come from scripts/roadmap-home.mjs; this page only filters and draws them. Filters and the selected task
// live in the URL. Selecting a task opens the task panel; it does not copy or start anything.
import { Badge } from "@fradelli/ui/badge";
import { Button } from "@fradelli/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@fradelli/ui/card";
import { Item, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@fradelli/ui/item";
import { ToggleGroup, ToggleGroupItem } from "@fradelli/ui/toggle-group";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { conditionLabel, ConditionText, Unknown } from "../components/conditions";
import { FilterCard, SearchField, SelectField } from "../components/FilterBar";
import {
  ChipOrId,
  EmptyNote,
  InfoTip,
  PageHeader,
  PriorityMark,
  ProjectMark,
  ProjectName,
  RoadmapStatus,
  TaskChip,
  TextLink,
  Title,
} from "../components/pieces";
import type { Condition, HomeSections, Status, Task } from "../data/types";
import { useRoadmapContext, type Roadmap } from "../lib/context";
import { matchesTask, STATUS_LABEL } from "../lib/roadmap";
import { queryHref, replaceQuery } from "../lib/route";
import { InlineMarkdown } from "../markdown/Markdown";
import { TaskPanel } from "../components/TaskPanel";

type SectionId = keyof HomeSections;

// Interface text names a status with its badge, never with the raw value.
const SECTIONS: { id: SectionId; title: string; description: ReactNode; empty: string }[] = [
  {
    id: "attention",
    title: "Needs your attention",
    description: "Open decisions, reviews, and manual checks assigned to you.",
    empty: "No open decision, review, or manual check is assigned to you.",
  },
  {
    id: "inProgress",
    title: "In progress",
    description: (
      <>
        Tasks with <RoadmapStatus status="IN_PROGRESS" /> status, with the branch and next action from the project&apos;s ACTIVE.md.
      </>
    ),
    empty: "No task is in progress.",
  },
  {
    id: "next",
    title: "Next recommended",
    description: (
      <>
        <RoadmapStatus status="READY" /> tasks with every dependency done and every start condition resolved, in priority order.
      </>
    ),
    empty: "No task is eligible to start.",
  },
  {
    id: "waiting",
    title: "Waiting",
    description: (
      <>
        Open tasks with unmet dependencies, unresolved conditions, or a <RoadmapStatus status="BLOCKED" /> status.
      </>
    ),
    empty: "No open task is waiting.",
  },
];

const LIMIT = 5;
const PRIORITIES = ["P0", "P1", "P2", "P3"];

export type HomeFilters = { project: string; status: string; priority: string; query: string };

export function homeFilters(query: URLSearchParams): HomeFilters {
  return {
    project: query.get("project") || "all",
    status: query.get("status") || "all",
    priority: query.get("priority") || "all",
    query: query.get("q") ?? "",
  };
}

const matchesFilters = (task: Task, filters: HomeFilters) =>
  (filters.project === "all" || task.project === filters.project) &&
  (filters.status === "all" || task.status === filters.status) &&
  (filters.priority === "all" || task.priority === filters.priority) &&
  matchesTask(task, filters.query);

function Line({ label, children }: { label?: string; children: ReactNode }) {
  return (
    <ItemDescription className="line-clamp-none break-words">
      {label ? <strong className="text-foreground">{label}: </strong> : null}
      {children}
    </ItemDescription>
  );
}

function ConditionLine({ condition, task }: { condition: Condition; task: Task }) {
  return (
    <Line label={conditionLabel(condition)}>
      <ConditionText condition={condition} task={task} />
    </Line>
  );
}

function Reasons({ task, section }: { task: Task; section: SectionId }) {
  const conditions = new Map([...task.startConditions, ...task.completionConditions].map((item) => [item.id, item]));
  const named = (ids: string[]) => ids.map((id) => conditions.get(id)).filter((item): item is Condition => Boolean(item));
  const { attention, inProgress, next, waiting } = task.home;

  if (section === "attention" && attention) {
    return named(attention.conditions).map((condition) => <ConditionLine key={condition.id} condition={condition} task={task} />);
  }
  if (section === "inProgress" && inProgress) {
    return (
      <>
        <Line label="Objective">{task.objective ? <InlineMarkdown source={task.objective} fromPath={task.path} /> : <Unknown>not recorded</Unknown>}</Line>
        <Line label="Branch">{inProgress.branch ? <code className="break-all">{inProgress.branch}</code> : <Unknown>not recorded</Unknown>}</Line>
        <Line label="Next action">
          {inProgress.nextAction ? (
            <InlineMarkdown source={inProgress.nextAction} fromPath={`projects/${task.project}/ACTIVE.md`} />
          ) : (
            <Unknown>not recorded</Unknown>
          )}
        </Line>
      </>
    );
  }
  if (section === "next" && next) {
    return (
      <Line label="Why">
        <RoadmapStatus status="READY" />, every dependency done, and every start condition resolved. {next.openDependentCount} open{" "}
        {next.openDependentCount === 1 ? "dependent" : "dependents"}; {next.dependencyReleaseCount} would have no other unmet dependency.
      </Line>
    );
  }
  if (section === "waiting" && waiting) {
    return (
      <>
        {waiting.pending.length ? (
          <Line label="Waiting for">
            <span className="inline-flex flex-wrap items-center gap-1 align-middle">
              {waiting.pending.map((id) => (
                <ChipOrId key={id} id={id} from={task.id} />
              ))}
            </span>
          </Line>
        ) : null}
        {named(waiting.conditions).map((condition) => (
          <ConditionLine key={condition.id} condition={condition} task={task} />
        ))}
        {waiting.unknownCause ? (
          <Line label="Blocked">
            <Unknown>No cause is recorded. Check the task and record the blocker.</Unknown>
          </Line>
        ) : null}
      </>
    );
  }
  return null;
}

function HomeTask({ task, section, roadmap, showProject }: { task: Task; section: SectionId; roadmap: Roadmap; showProject: boolean }) {
  const select = queryHref(roadmap.route, { task: task.id });
  return (
    <Item role="listitem" variant="outline" size="sm">
      <ItemContent className="min-w-0">
        <ItemTitle className="flex-wrap">
          <TaskChip task={task} href={select} />
          <PriorityMark task={task} show="label" />
          <RoadmapStatus status={task.status} />
          <TextLink href={select}>
            <Title text={task.title} />
          </TextLink>
        </ItemTitle>
        {showProject ? (
          <ItemDescription>
            <ProjectName project={task.project} />
          </ItemDescription>
        ) : null}
        <Reasons task={task} section={section} />
      </ItemContent>
    </Item>
  );
}

function Section({ id, title, description, empty, tasks, roadmap, showProject }: (typeof SECTIONS)[number] & {
  tasks: Task[];
  roadmap: Roadmap;
  showProject: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const shown = expanded ? tasks : tasks.slice(0, LIMIT);
  const headingId = `home-${id}`;
  return (
    <Card size="sm" surface="solid" className="min-w-0" aria-labelledby={headingId} role="region">
      <CardHeader>
        <CardTitle className="flex items-center gap-1">
          <h2 id={headingId}>{title}</h2>
          <InfoTip label={`About ${title}`} text={description} />
        </CardTitle>
        <CardAction>
          <Badge variant="secondary" className="tabular-nums">
            {tasks.length}
            <span className="sr-only"> {tasks.length === 1 ? "task" : "tasks"}</span>
          </Badge>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        {tasks.length ? (
          <ItemGroup className="gap-2">
            {shown.map((task) => (
              <HomeTask key={task.id} task={task} section={id} roadmap={roadmap} showProject={showProject} />
            ))}
          </ItemGroup>
        ) : (
          <EmptyNote>{empty}</EmptyNote>
        )}
        {tasks.length > LIMIT ? (
          <Button type="button" variant="outline" className="self-start" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
            {expanded ? `Show the first ${LIMIT}` : `Show all (${tasks.length})`}
          </Button>
        ) : null}
      </CardContent>
    </Card>
  );
}

// Remembers the link that selected a task, so that closing the panel returns the focus to it.
function useSelectionOpener(selected: string | null) {
  const opener = useRef<HTMLElement | null>(null);
  const previous = useRef<string | null>(null);
  if (selected !== previous.current) {
    if (selected && !previous.current) {
      const active = document.activeElement;
      opener.current = active instanceof HTMLElement && active.closest("main") ? active : null;
    }
    previous.current = selected;
  }
  return {
    restore(id: string | null) {
      window.requestAnimationFrame(() => {
        const target =
          opener.current?.isConnected ? opener.current : id ? document.querySelector<HTMLElement>(`main a[href$="task=${id}"]`) : null;
        target?.focus();
        opener.current = null;
      });
    },
  };
}

export function HomePage() {
  const roadmap = useRoadmapContext();
  const { data, index, route } = roadmap;
  const raw = homeFilters(route.query);
  // A project in the URL that no longer exists falls back to every project.
  const filters = { ...raw, project: raw.project === "all" || index.projectsById.has(raw.project) ? raw.project : "all" };
  const set = (changes: Partial<HomeFilters>) => {
    const next = { ...filters, ...changes };
    replaceQuery(route, {
      project: next.project === "all" ? "" : next.project,
      status: next.status === "all" ? "" : next.status,
      priority: next.priority === "all" ? "" : next.priority,
      q: next.query,
    });
  };
  const selected = route.query.get("task");
  const opener = useSelectionOpener(selected);
  // The search field keeps its own text while typing; the URL follows it and wins when it changes elsewhere.
  const [draft, setDraft] = useState(filters.query);
  useEffect(() => setDraft(filters.query), [filters.query]);
  // data.tasks is already in ranking order: priority, eligibility, open dependents, then ID.
  const tasks = data.tasks.filter((task) => matchesFilters(task, filters));
  const members = Object.fromEntries(SECTIONS.map(({ id }) => [id, tasks.filter((task) => task.home[id])])) as Record<SectionId, Task[]>;
  const unique = new Set(SECTIONS.flatMap(({ id }) => members[id].map((task) => task.id))).size;
  const projectOptions: { id: string; label: string; project?: string }[] = [
    { id: "all", label: "All" },
    ...data.projects.map((project) => ({ id: project.id, label: project.name, project: project.id })),
  ];

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home" }]}
        heading="What needs work now"
        info={`${unique} ${unique === 1 ? "task appears" : "different tasks appear"} below. A task can appear in more than one section, so the section counts can add up to more.`}
      />

      <FilterCard>
        <div className="flex w-full min-w-0 flex-col gap-1.5">
          <span className="text-xs font-medium text-muted-foreground" id="home-project-label">
            Project
          </span>
          <ToggleGroup
            aria-labelledby="home-project-label"
            variant="outline"
            size="sm"
            className="flex-wrap"
            value={[filters.project]}
            onValueChange={(next: unknown[]) => {
              // Exactly one value stays selected: pressing the selected one again changes nothing.
              const [chosen] = next;
              if (typeof chosen === "string") set({ project: chosen });
            }}
          >
            {projectOptions.map((option) => (
              <ToggleGroupItem key={option.id} value={option.id}>
                {option.project ? <ProjectMark project={option.project} /> : null}
                {option.label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
        <SelectField
          id="home-status"
          label="Status"
          value={filters.status}
          onChange={(status) => set({ status })}
          options={[{ value: "all", label: "All" }, ...data.statusOrder.map((status: Status) => ({ value: status, label: STATUS_LABEL[status] }))]}
        />
        <SelectField
          id="home-priority"
          label="Priority"
          value={filters.priority}
          onChange={(priority) => set({ priority })}
          options={[{ value: "all", label: "All" }, ...PRIORITIES.map((priority) => ({ value: priority, label: priority }))]}
        />
        <SearchField
          id="home-query"
          placeholder="Task ID or title"
          value={draft}
          onChange={(query) => {
            setDraft(query);
            set({ query });
          }}
        />
      </FilterCard>

      <div className="grid gap-3 xl:grid-cols-2">
        {SECTIONS.map((section) => (
          <Section key={section.id} {...section} tasks={members[section.id]} roadmap={roadmap} showProject={filters.project === "all"} />
        ))}
      </div>
      <TaskPanel
        taskId={selected}
        onClose={() => {
          replaceQuery(route, { task: "" });
          opener.restore(selected);
        }}
      />
    </>
  );
}
