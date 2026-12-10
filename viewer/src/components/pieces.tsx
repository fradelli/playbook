// Small compositions of @fradelli/ui components that several pages share. Each one only arranges design
// system components with roadmap data; none of them restyles a component into another.
import { Badge } from "@fradelli/ui/badge";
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
import { Item, ItemContent, ItemDescription, ItemTitle } from "@fradelli/ui/item";
import { Info } from "@fradelli/ui/lucide-icons";
import { Progress, ProgressLabel, ProgressValue } from "@fradelli/ui/progress";
import { StatusBadge } from "@fradelli/ui/status-badge";
import { ToggleGroup, ToggleGroupItem } from "@fradelli/ui/toggle-group";
import { Tooltip, TooltipContent, TooltipTrigger } from "@fradelli/ui/tooltip";
import { Fragment, useId, type ReactNode } from "react";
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

// Exception: @fradelli/ui 0.9.0 has no lilac StatusBadge tone, so BLOCKED paints the neutral tone with the design
// system lilac tokens, in the same pattern as the other tones: subtle background, border, and foreground text.
// DS-E02-T13 adds the tone to the design system; PB-E03-T16 replaces this map with it.
const STATUS_BADGE_CLASS: Partial<Record<Status, string>> = {
  BLOCKED:
    "border-[var(--fd-primitive-color-lilac-600)] bg-[color-mix(in_oklab,var(--fd-primitive-color-lilac-600)_22%,transparent)] text-foreground",
};

export function RoadmapStatus({ status }: { status: Status }) {
  return <StatusBadge label={STATUS_LABEL[status] ?? status} tone={STATUS_TONE[status]} className={STATUS_BADGE_CLASS[status]} />;
}

// P0 stands out as a red (destructive) badge; P1 to P3 show a quieter label. Finished tasks have no priority.
// show: "all", "badge" (P0 only, next to a task chip), or "label" (P1 to P3 only).
export function PriorityMark({ task, show = "all" }: { task: Task; show?: "all" | "badge" | "label" }) {
  if (!task.priority) return null;
  if (task.priority === "P0") {
    return show === "label" ? null : (
      <Badge variant="destructive">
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

// Tooltips use a lighter glass than the design system's, so the map and the page behind them show through: the surface
// token at 50% instead of the 80% of --fd-surface-glass-background, and a 4 px blur instead of the 12 px of
// --fd-surface-glass-blur. The glass border and shadow tokens apply as they are. The popup and its arrow read one
// --tooltip-background, which turns solid when the system or the page asks for less transparency, as fd-surface-glass
// does. Tooltip has no surface option in @fradelli/ui 0.9.0, so this stays an exception until DS-E02-T13 adds one
// (PB-E03-T19).
export const GLASS_TOOLTIP = cn(
  "[--tooltip-background:color-mix(in_srgb,var(--fd-color-surface)_50%,transparent)] bg-(--tooltip-background) ring-(--fd-surface-glass-border) shadow-(--fd-surface-glass-shadow) backdrop-blur-xs",
  "*:data-side:bg-(--tooltip-background) *:data-side:fill-(--tooltip-background)",
  "[@media(prefers-reduced-transparency:reduce)]:[--tooltip-background:var(--fd-color-surface-elevated)] [@media(prefers-reduced-transparency:reduce)]:backdrop-blur-none",
  "[:root[data-fd-transparency=reduce]_&]:[--tooltip-background:var(--fd-color-surface-elevated)] [:root[data-fd-transparency=reduce]_&]:backdrop-blur-none",
);

// One Tooltip for every TaskChip inside it. Each chip is a trigger that passes its lines as the payload, so a page
// with hundreds of chips, such as the matrix, mounts one tooltip instead of one per chip. App wraps every page in it.
export function TaskTooltips({ children }: { children: ReactNode }) {
  return (
    <Tooltip>
      {({ payload }) => (
        <>
          {children}
          <TooltipContent className={GLASS_TOOLTIP}>
            <span className="flex flex-col gap-0.5">
              {((payload as string[] | undefined) ?? []).map((line) => (
                <span key={line}>{line}</span>
              ))}
            </span>
          </TooltipContent>
        </>
      )}
    </Tooltip>
  );
}

// A task ID that links to its page, or to `href`; pointing at or focusing it shows the details in the TaskTooltips
// tooltip. The ID is neutral: the status shows as a StatusBadge where there is room, and in the tooltip everywhere.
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
      <TooltipTrigger
        payload={details}
        render={(props) => (
          <Badge asChild variant="outline" className={className}>
            <a {...props} href={href ?? `#/task/${task.id}`} aria-label={details.join(". ")} />
          </Badge>
        )}
      >
        {task.id}
      </TooltipTrigger>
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

export function ProgressBar({ value, label }: { value: number; label: string }) {
  return (
    <Progress value={value}>
      <ProgressLabel className="font-normal text-muted-foreground">{label}</ProgressLabel>
      <ProgressValue />
    </Progress>
  );
}

export type Crumb = { label: ReactNode; href?: string };

// A description kept off the page: an Info button after a title shows it in a Tooltip on pointer or keyboard focus.
// The text is also linked to the button, so a screen reader announces it.
export function InfoTip({ label, text }: { label: string; text: ReactNode }) {
  const id = useId();
  return (
    <>
      <Tooltip>
        <TooltipTrigger render={<Button variant="ghost" size="icon-xs" aria-label={label} aria-describedby={id} />}>
          <Info aria-hidden="true" />
        </TooltipTrigger>
        <TooltipContent className={cn("max-w-[min(20rem,calc(100vw-1rem))]", GLASS_TOOLTIP)}>
          {/* One inline run, so a StatusBadge sits inside the sentence. */}
          <span>{text}</span>
        </TooltipContent>
      </Tooltip>
      <span id={id} className="sr-only">
        {text}
      </span>
    </>
  );
}

export function PageHeader({ crumbs, heading, info, children }: { crumbs: Crumb[]; heading: ReactNode; info?: ReactNode; children?: ReactNode }) {
  return (
    <header className="mb-4 flex flex-col gap-2">
      {/* A path of one level repeats the page title, so only nested pages show a breadcrumb. */}
      {crumbs.length > 1 ? (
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
      ) : null}
      <div className="flex min-w-0 items-center gap-1">
        <h1 className="min-w-0 font-heading text-2xl font-semibold text-balance break-words">{heading}</h1>
        {info ? <InfoTip label="About this page" text={info} /> : null}
      </div>
      {children}
    </header>
  );
}

// The number of tasks in a card, in the CardAction of its header.
export function CountBadge({ count }: { count: number }) {
  return (
    <Badge variant="secondary" className="tabular-nums">
      {count}
      <span className="sr-only"> {count === 1 ? "task" : "tasks"}</span>
    </Badge>
  );
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="mt-8 mb-3 font-heading text-lg font-semibold">{children}</h2>;
}

// A standalone text link, such as a task title in a row.
export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Button asChild variant="link" className="inline h-auto min-w-0 shrink p-0 text-left break-words whitespace-normal text-foreground">
      <a href={href}>{children}</a>
    </Button>
  );
}

// The project toggle. Without `onSelect` it shows and sets the project the pages share; Home passes its URL filter.
// `selected` without "all" is for a page that shows one project at a time. `counts` adds the number of tasks.
export function ProjectFilter({
  selected,
  onSelect,
  withAll = true,
  counts = true,
}: {
  selected?: string;
  onSelect?: (project: string) => void;
  withAll?: boolean;
  counts?: boolean;
}) {
  const roadmap = useRoadmapContext();
  const labelId = useId();
  const value = selected ?? roadmap.view.project;
  const select = onSelect ?? roadmap.setProject;
  const options: { id: string; label: string; project?: string }[] = [
    ...(withAll ? [{ id: "all", label: counts ? `All (${roadmap.data.tasks.length})` : "All" }] : []),
    ...roadmap.data.projects.map((project) => ({
      id: project.id,
      label: counts ? `${project.name} (${project.total})` : project.name,
      project: project.id,
    })),
  ];
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <span className="text-xs font-medium text-muted-foreground" id={labelId}>
        Project
      </span>
      <ToggleGroup
        aria-labelledby={labelId}
        variant="outline"
        size="sm"
        className="flex-wrap"
        value={[value]}
        onValueChange={(next: unknown[]) => {
          // Exactly one project stays selected: pressing the selected one again changes nothing.
          const [chosen] = next;
          if (typeof chosen === "string") select(chosen);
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
    <Item role="listitem" variant="outline" size="sm">
      <ItemContent className="min-w-0">
        <ItemTitle className="flex-wrap">
          <TaskChip task={task} from={from} />
          <PriorityMark task={task} show="label" />
          <RoadmapStatus status={task.status} />
          <TextLink href={`#/task/${task.id}`}>
            <Title text={task.title} />
          </TextLink>
        </ItemTitle>
        {aside ? <ItemDescription className="flex flex-wrap items-center gap-1">{aside}</ItemDescription> : null}
      </ItemContent>
    </Item>
  );
}

export function EmptyNote({ children }: { children: ReactNode }) {
  return (
    <Empty className="gap-1 p-3">
      <EmptyDescription>{children}</EmptyDescription>
    </Empty>
  );
}
