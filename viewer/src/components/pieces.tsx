// Small compositions of @fradelli/ui components that several pages share. Each one only arranges design
// system components with roadmap data; none of them restyles a component into another.
import { Badge, type BadgeProps } from "@fradelli/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@fradelli/ui/breadcrumb";
import { Button } from "@fradelli/ui/button";
import { cn } from "@fradelli/ui/cn";
import { ColorSwatch } from "@fradelli/ui/color-swatch";
import { DistributionBar } from "@fradelli/ui/distribution-bar";
import { Empty, EmptyDescription } from "@fradelli/ui/empty";
import { Item, ItemActions, ItemContent, ItemDescription, ItemTitle } from "@fradelli/ui/item";
import { Progress, ProgressLabel, ProgressValue } from "@fradelli/ui/progress";
import { StatusBadge } from "@fradelli/ui/status-badge";
import { ToggleGroup, ToggleGroupItem } from "@fradelli/ui/toggle-group";
import { Tooltip, TooltipContent, TooltipTrigger } from "@fradelli/ui/tooltip";
import { Fragment, type ReactNode } from "react";
import type { Counts, Status, Task } from "../data/types";
import { projectName, useRoadmapContext } from "../lib/context";
import { PRIORITY_DETAIL, PROJECT_COLOR, STATUS_COLOR, STATUS_LABEL, STATUS_TONE } from "../lib/roadmap";

// Titles may carry inline code (`@fradelli/ui`); the rest is text.
export function Title({ text }: { text: string }) {
  return (
    <>
      {text.split(/`([^`]+)`/).map((part, position) =>
        position % 2 ? <code key={position}>{part}</code> : <Fragment key={position}>{part}</Fragment>,
      )}
    </>
  );
}

export function RoadmapStatus({ status }: { status: Status }) {
  return <StatusBadge label={STATUS_LABEL[status] ?? status} tone={STATUS_TONE[status]} />;
}

// P0 stands out as a badge; P1 to P3 show a quieter label. Finished tasks have no priority.
// show: "all", "badge" (P0 only, next to a task chip), or "label" (P1 to P3 only).
export function PriorityMark({ task, show = "all" }: { task: Task; show?: "all" | "badge" | "label" }) {
  if (!task.priority) return null;
  if (task.priority === "P0") {
    return show === "label" ? null : (
      <Badge variant="default">
        P0<span className="sr-only">: {PRIORITY_DETAIL.P0}</span>
      </Badge>
    );
  }
  return show === "badge" ? null : (
    <Badge variant="ghost" className="font-mono text-muted-foreground">
      {task.priority}
      <span className="sr-only">: {PRIORITY_DETAIL[task.priority]}</span>
    </Badge>
  );
}

const CHIP_VARIANT: Record<Status, BadgeProps["variant"]> = {
  PLANNED: "secondary",
  READY: "info",
  IN_PROGRESS: "warning",
  BLOCKED: "destructive",
  DONE: "success",
  CANCELLED: "outline",
};

// A task ID that links to its page, or to `href`; pointing at or focusing it shows the details in a Tooltip.
export function TaskChip({ task, from, href }: { task: Task; from?: string; href?: string }) {
  const roadmap = useRoadmapContext();
  const other = from && from.slice(0, 3) !== task.id.slice(0, 3);
  const details = [
    `${task.id} · ${STATUS_LABEL[task.status]}${task.priority ? ` · ${task.priority}` : ""}`,
    task.title,
    other ? `project: ${projectName(roadmap, task.project)}` : null,
    task.pending.length ? `waiting for: ${task.pending.join(", ")}` : null,
    task.external.length ? `external condition: ${task.external.join(", ")}` : null,
  ].filter((line): line is string => Boolean(line));
  const className = cn(
    "font-mono whitespace-nowrap",
    task.waiting && "opacity-50",
    task.status === "CANCELLED" && "line-through",
  );
  return (
    <span className="inline-flex items-center gap-1">
      <Tooltip>
        <TooltipTrigger
          render={(props) => (
            <Badge asChild variant={CHIP_VARIANT[task.status]} className={className}>
              <a {...props} href={href ?? `#/task/${task.id}`} aria-label={details.join(". ")} />
            </Badge>
          )}
        >
          {task.id}
        </TooltipTrigger>
        <TooltipContent>
          <span className="flex flex-col gap-0.5">
            {details.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </span>
        </TooltipContent>
      </Tooltip>
      <PriorityMark task={task} show="badge" />
    </span>
  );
}

export function ChipOrId({ id, from }: { id: string; from?: string }) {
  const task = useRoadmapContext().index.tasksById.get(id);
  return task ? (
    <TaskChip task={task} from={from} />
  ) : (
    <Badge variant="outline" className="font-mono">
      {id}
    </Badge>
  );
}

export function StatusBar({ counts, legend = true }: { counts: Counts; legend?: boolean }) {
  const { data } = useRoadmapContext();
  return (
    <DistributionBar
      legend={legend}
      emptyText="No tasks"
      parts={data.statusOrder.map((status) => ({
        label: STATUS_LABEL[status],
        count: counts[status],
        color: STATUS_COLOR[status],
      }))}
    />
  );
}

export function StatusLegend() {
  const { data } = useRoadmapContext();
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
      {data.statusOrder.map((status) => (
        <li key={status} className="inline-flex items-center gap-1.5">
          <ColorSwatch color={STATUS_COLOR[status]} aria-hidden="true" />
          {STATUS_LABEL[status]}
        </li>
      ))}
    </ul>
  );
}

// The project color before a project name. The name stays as text, so the swatch is decorative.
export function ProjectMark({ project }: { project: string }) {
  return <ColorSwatch color={PROJECT_COLOR[project] ?? "neutral"} aria-hidden="true" />;
}

export function ProjectName({ project }: { project: string }) {
  const roadmap = useRoadmapContext();
  return (
    <span className="inline-flex items-center gap-1.5">
      <ProjectMark project={project} />
      {projectName(roadmap, project)}
    </span>
  );
}

export function StatusMark({ status }: { status: Status }) {
  return <ColorSwatch color={STATUS_COLOR[status]} aria-hidden="true" />;
}

export function ProgressBar({ value, label }: { value: number; label: string }) {
  return (
    <Progress value={value}>
      <ProgressLabel className="font-normal text-muted-foreground">{label}</ProgressLabel>
      <ProgressValue />
    </Progress>
  );
}

export type Crumb = { label: ReactNode; href?: string };

export function PageHeader({ crumbs, heading, children }: { crumbs: Crumb[]; heading: ReactNode; children?: ReactNode }) {
  return (
    <header className="mb-4 flex flex-col gap-2">
      <Breadcrumb aria-label="Location">
        <BreadcrumbList>
          {crumbs.map((crumb, position) => (
            <Fragment key={position}>
              {position > 0 ? <BreadcrumbSeparator /> : null}
              <BreadcrumbItem>
                {crumb.href ? (
                  <BreadcrumbLink href={crumb.href}>{crumb.label}</BreadcrumbLink>
                ) : (
                  <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
                )}
              </BreadcrumbItem>
            </Fragment>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
      <h1 className="font-heading text-2xl font-semibold text-balance break-words">{heading}</h1>
      {children}
    </header>
  );
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="mt-8 mb-3 font-heading text-lg font-semibold">{children}</h2>;
}

// A standalone text link, such as a task title in a row.
export function TextLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Button asChild variant="link" className={cn("inline h-auto min-w-0 shrink p-0 text-left break-words whitespace-normal text-foreground", className)}>
      <a href={href}>{children}</a>
    </Button>
  );
}

// `selected` without "all" is for a page that shows one project at a time.
export function ProjectFilter({ selected, withAll = true }: { selected?: string; withAll?: boolean }) {
  const roadmap = useRoadmapContext();
  const value = selected ?? roadmap.view.project;
  const options = (withAll ? [{ id: "all", label: `All (${roadmap.data.tasks.length})` }] : []).concat(
    roadmap.data.projects.map((project) => ({ id: project.id, label: `${project.name} (${project.total})`, project: project.id })),
  ) as { id: string; label: string; project?: string }[];
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <span className="text-xs font-medium text-muted-foreground" id="project-filter-label">
        Project
      </span>
      <ToggleGroup
        aria-labelledby="project-filter-label"
        variant="outline"
        size="sm"
        className="flex-wrap"
        value={[value]}
        onValueChange={(next: unknown[]) => {
          // Exactly one project stays selected: pressing the selected one again changes nothing.
          const [chosen] = next;
          if (typeof chosen === "string") roadmap.setProject(chosen);
        }}
      >
        {options.map((option) => (
          <ToggleGroupItem key={option.id} value={option.id}>
            {option.project ? <ProjectMark project={option.project} /> : null}
            {option.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}

export function TaskRow({ task, aside, from }: { task: Task; aside?: ReactNode; from?: string }) {
  return (
    <Item variant="outline" size="sm">
      <ItemContent className="min-w-0">
        <ItemTitle className="flex-wrap">
          <TaskChip task={task} from={from} />
          <PriorityMark task={task} show="label" />
          <TextLink href={`#/task/${task.id}`}>
            <Title text={task.title} />
          </TextLink>
        </ItemTitle>
        {aside ? <ItemDescription className="flex flex-wrap items-center gap-1">{aside}</ItemDescription> : null}
      </ItemContent>
      <ItemActions>
        <RoadmapStatus status={task.status} />
      </ItemActions>
    </Item>
  );
}

export function EmptyNote({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <Empty className={cn("gap-1 p-3", className)}>
      <EmptyDescription>{children}</EmptyDescription>
    </Empty>
  );
}
