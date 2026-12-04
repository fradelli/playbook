import { Alert, AlertDescription, AlertTitle } from "@fradelli/ui/alert";
import { Button } from "@fradelli/ui/button";
import { ButtonGroup, ButtonGroupText } from "@fradelli/ui/button-group";
import { Card, CardContent } from "@fradelli/ui/card";
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@fradelli/ui/item";
import { ZoomIn, ZoomOut } from "@fradelli/ui/lucide-icons";
import { Fragment, useMemo, useRef, useState } from "react";
import { FilterCard, SelectField } from "../components/FilterBar";
import { EmptyNote, PageHeader, RoadmapStatus, StatusLegend, TextLink, Title } from "../components/pieces";
import { TaskPanel } from "../components/TaskPanel";
import { dependencyGraph } from "../graph/dependencies";
import { useRoadmapContext } from "../lib/context";
import { STATUS_LABEL } from "../lib/roadmap";
import { queryHref, replaceQuery } from "../lib/route";

const eligibility = (canStart: boolean) => (canStart ? "Eligible to start" : "Not eligible to start");

export function GraphPage() {
  const { data, index, route } = useRoadmapContext();
  const focus = route.query.get("focus") ?? "";
  const project = route.query.get("project") ?? "all";
  const epic = route.query.get("epic") ?? "all";
  const depth = Math.max(1, Math.min(6, Number(route.query.get("depth")) || 1));
  const selected = route.query.get("task");
  const graph = useMemo(() => dependencyGraph(data.tasks, focus, depth, project, epic), [data.tasks, focus, depth, project, epic]);
  const [zoom, setZoom] = useState(1);
  const viewport = useRef<HTMLDivElement>(null);
  // Keep enough drawing surface when a refresh removes nodes, so the browser cannot clamp scroll.
  const extentKey = `${focus}/${project}/${epic}/${depth}`;
  // Adjusted during render with state, not by writing a ref, so the render stays pure.
  const [kept, setKept] = useState({ key: extentKey, width: graph.width, height: graph.height });
  const extent =
    kept.key !== extentKey
      ? { key: extentKey, width: graph.width, height: graph.height }
      : { key: extentKey, width: Math.max(kept.width, graph.width), height: Math.max(kept.height, graph.height) };
  if (extent.key !== kept.key || extent.width !== kept.width || extent.height !== kept.height) setKept(extent);
  const listOnly = route.query.get("view") === "list";
  const candidates = data.tasks.filter((task) => (project === "all" || task.project === project) && (epic === "all" || task.epic === epic));
  const selectHref = (id: string) => queryHref(route, { task: id });
  const relation = (ids: string[]) =>
    ids.length
      ? ids.map((id, position) => (
          <Fragment key={id}>
            {position ? ", " : ""}
            <TextLink href={selectHref(id)}>{id}</TextLink>
            {!index.tasksById.has(id) ? " (not found)" : !graph.positions.has(id) ? " (outside view)" : ""}
          </Fragment>
        ))
      : "None";

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Dependencies" }]}
        heading="Task dependency graph"
        info="Inspect prerequisites and dependents around one task. Arrows point from a prerequisite to its dependent."
      />
      <FilterCard>
        <SelectField
          id="graph-project"
          label="Project scope"
          value={project}
          options={[{ value: "all", label: "All projects" }, ...data.projects.map((item) => ({ value: item.id, label: item.name }))]}
          onChange={(value) => replaceQuery(route, { project: value, epic: "", focus: "", task: "", depth: "" })}
        />
        <SelectField
          id="graph-epic"
          label="Epic scope"
          value={epic}
          options={[
            { value: "all", label: "All epics" },
            ...data.epics
              .filter((item) => project === "all" || item.project === project)
              .map((item) => ({ value: item.id, label: `${item.id} · ${item.title}` })),
          ]}
          onChange={(value) => replaceQuery(route, { epic: value, focus: "", task: "", depth: "" })}
        />
        <SelectField
          id="graph-focus"
          label="Focus task"
          value={focus}
          options={[{ value: "", label: "Choose a task" }, ...candidates.map((task) => ({ value: task.id, label: `${task.id} · ${task.title}` }))]}
          onChange={(value) => replaceQuery(route, { focus: value, depth: "" })}
        />
      </FilterCard>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <Button variant="outline" onClick={() => replaceQuery(route, { view: listOnly ? "" : "list" })}>
          {listOnly ? "Show graph and list" : "Use list only"}
        </Button>
        <Button variant="outline" disabled={!focus || depth >= 6} onClick={() => replaceQuery(route, { depth: String(depth + 1) })}>
          Expand neighborhood
        </Button>
        <Button variant="outline" disabled={depth <= 1} onClick={() => replaceQuery(route, { depth: "1" })}>
          Reset neighborhood
        </Button>
        <span className="text-xs text-muted-foreground">
          Depth {depth} · {graph.nodes.length} tasks · {graph.omitted} connections outside this view
        </span>
      </div>
      {!focus ? (
        <EmptyNote>Choose a focus task, or open the dependency graph from a task panel.</EmptyNote>
      ) : !index.tasksById.has(focus) ? (
        <Alert variant="warning">
          <AlertTitle>Focus task no longer exists</AlertTitle>
          <AlertDescription>
            {focus} was removed or renamed.{" "}
            <Button variant="outline" onClick={() => replaceQuery(route, { focus: "", task: "" })}>
              Dismiss missing focus
            </Button>
          </AlertDescription>
        </Alert>
      ) : (
        <>
          {graph.cycle || graph.missing.length ? (
            <Alert variant="warning">
              <AlertTitle>Invalid dependency data</AlertTitle>
              <AlertDescription>
                {graph.cycle
                  ? "A dependency cycle prevents a trustworthy graph layout. Inspect the list and correct the task dependencies."
                  : `Missing prerequisites: ${graph.missing.join(", ")}. Correct the task references.`}
              </AlertDescription>
            </Alert>
          ) : null}
          {!listOnly && !graph.cycle && !graph.missing.length ? (
            <Card size="sm" surface="solid" className="mb-4">
              <CardContent>
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <ButtonGroup aria-label="Zoom">
                    <Button
                      variant="outline"
                      size="icon"
                      aria-label="Zoom out"
                      disabled={zoom <= 0.5}
                      onClick={() => setZoom((value) => Math.max(0.5, value - 0.25))}
                    >
                      <ZoomOut aria-hidden="true" />
                    </Button>
                    <ButtonGroupText className="tabular-nums">{Math.round(zoom * 100)}%</ButtonGroupText>
                    <Button
                      variant="outline"
                      size="icon"
                      aria-label="Zoom in"
                      disabled={zoom >= 2}
                      onClick={() => setZoom((value) => Math.min(2, value + 0.25))}
                    >
                      <ZoomIn aria-hidden="true" />
                    </Button>
                  </ButtonGroup>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setZoom(1);
                      viewport.current?.scrollTo(0, 0);
                    }}
                  >
                    Reset viewport
                  </Button>
                </div>
                <div
                  ref={viewport}
                  role="region"
                  aria-label="Scrollable dependency graph"
                  tabIndex={0}
                  className="max-h-[60vh] overflow-auto rounded-md border border-border"
                >
                  <svg
                    width={extent.width * zoom}
                    height={extent.height * zoom}
                    viewBox={`0 0 ${extent.width} ${extent.height}`}
                    className="dependency-graph"
                    aria-label={`Dependencies around ${focus}`}
                  >
                    <defs>
                      <marker
                        id="dependency-arrow"
                        viewBox="0 0 10 10"
                        refX="9"
                        refY="5"
                        markerWidth="8"
                        markerHeight="8"
                        orient="auto-start-reverse"
                      >
                        <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
                      </marker>
                    </defs>
                    {graph.edges.map((edge) => {
                      const from = graph.positions.get(edge.from)!;
                      const to = graph.positions.get(edge.to)!;
                      return (
                        <path
                          key={`${edge.from}-${edge.to}`}
                          d={`M${from.x + 252},${from.y + 48} C${from.x + 276},${from.y + 48} ${to.x - 24},${to.y + 48} ${to.x},${to.y + 48}`}
                          fill="none"
                          stroke="currentColor"
                          markerEnd="url(#dependency-arrow)"
                        >
                          <title>
                            {edge.from} is a prerequisite of {edge.to}
                          </title>
                        </path>
                      );
                    })}
                    {graph.nodes.map((task) => {
                      const point = graph.positions.get(task.id)!;
                      return (
                        <a
                          key={task.id}
                          href={selectHref(task.id)}
                          aria-label={`${task.id}: ${task.title}. ${STATUS_LABEL[task.status]}. ${eligibility(task.canStart)}`}
                        >
                          <g transform={`translate(${point.x},${point.y})`}>
                            <rect width="252" height="100" rx="8" className={task.id === focus ? "graph-focus" : ""} />
                            <text x="12" y="22" className="font-semibold">
                              {task.id}
                              {task.id === focus ? " · focus" : ""}
                            </text>
                            <text x="12" y="43">
                              {task.title.length > 32 ? `${task.title.slice(0, 31)}…` : task.title}
                            </text>
                            <text x="12" y="65">
                              {STATUS_LABEL[task.status]}
                            </text>
                            <text x="12" y="85">
                              {eligibility(task.canStart)}
                            </text>
                            <title>{task.title}</title>
                          </g>
                        </a>
                      );
                    })}
                  </svg>
                </div>
                <p className="mt-3 text-xs text-muted-foreground">
                  Legend: arrow = prerequisite → dependent. Outlined node = focus. Status and eligibility are labelled on every node.
                  Scroll to pan; zoom controls change scale.
                </p>
              </CardContent>
            </Card>
          ) : null}
          <section aria-labelledby="dependency-list-heading" className="mt-4">
            <h2 id="dependency-list-heading" className="mb-3 font-heading text-lg font-semibold">
              Dependency list
            </h2>
            <p className="mb-3 text-xs text-muted-foreground">
              All direct relationships of the visible tasks, including those outside the chosen scope or depth.
            </p>
            <ItemGroup className="gap-2">
              {graph.nodes.map((task) => (
                <Item key={task.id} role="listitem" variant="outline" size="sm" className="items-start">
                  <ItemContent className="min-w-0">
                    <ItemTitle className="flex-wrap">
                      <TextLink href={selectHref(task.id)}>
                        {task.id} · <Title text={task.title} />
                      </TextLink>
                      <RoadmapStatus status={task.status} />
                    </ItemTitle>
                    <ItemDescription className="line-clamp-none">{eligibility(task.canStart)}</ItemDescription>
                    <ItemDescription className="line-clamp-none break-words">
                      <strong className="text-foreground">Prerequisites: </strong>
                      {relation(task.dependsOn)}
                    </ItemDescription>
                    <ItemDescription className="line-clamp-none break-words">
                      <strong className="text-foreground">Dependents: </strong>
                      {relation(task.unblocks)}
                    </ItemDescription>
                  </ItemContent>
                  {task.id !== focus ? (
                    <ItemActions className="basis-full sm:basis-auto">
                      <Button asChild variant="outline" size="sm">
                        <a href={queryHref(route, { focus: task.id, depth: "1" })}>Focus on {task.id}</a>
                      </Button>
                    </ItemActions>
                  ) : null}
                </Item>
              ))}
            </ItemGroup>
          </section>
          <StatusLegend />
        </>
      )}
      <TaskPanel taskId={selected} onClose={() => replaceQuery(route, { task: "" })} fallbackFocus={() => document.getElementById("graph-focus")?.focus()} />
    </>
  );
}
