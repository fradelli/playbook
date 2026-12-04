import { Card, CardContent, CardHeader, CardTitle } from "@fradelli/ui/card";
import { cn } from "@fradelli/ui/cn";
import { Item, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@fradelli/ui/item";
import { FilterBar } from "../components/FilterBar";
import { EmptyNote, PageHeader, PriorityMark, ProjectMark, RoadmapStatus, Title } from "../components/pieces";
import type { Status } from "../data/types";
import { useRoadmapContext } from "../lib/context";
import { isFinal, STATUS_LABEL, waveLabel, wavesOf } from "../lib/roadmap";
import { applyFilters } from "./Matrix";

// Kanban columns put Blocked before In progress. The shared statusOrder (Matrix, status bar, legends) stays as the
// generator sends it.
const KANBAN_ORDER: Status[] = ["PLANNED", "READY", "BLOCKED", "IN_PROGRESS", "DONE", "CANCELLED"];

export function KanbanPage() {
  const roadmap = useRoadmapContext();
  const { data, index } = roadmap;
  const filters = roadmap.view.kanban;
  const tasks = applyFilters(roadmap, data.tasks, filters);
  const statuses = KANBAN_ORDER.filter((status) => data.statusOrder.includes(status) && (filters.showFinal || !isFinal(status)));

  return (
    <>
      <PageHeader crumbs={[{ label: "Tasks" }]} heading="Kanban" info="Columns by status, lanes by epic or by wave." />
      <FilterBar page="kanban" finalLabel="Show done and cancelled" showLane />
      <div
        className="relative grid auto-cols-[minmax(15rem,1fr)] grid-flow-col gap-3 overflow-x-auto pb-2"
        tabIndex={0}
        role="region"
        aria-label="Kanban columns, scrolls sideways"
      >
        {statuses.map((status) => {
          const column = tasks.filter((task) => task.status === status);
          const lanes = filters.lane === "epic" ? [...new Set(column.map((task) => task.epic))].sort() : wavesOf(column);
          return (
            <Card key={status} size="sm" surface="solid" className="min-h-40" aria-label={STATUS_LABEL[status]} role="region">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <h2>
                    <RoadmapStatus status={status} />
                  </h2>
                  <span className="ml-auto text-xs font-normal text-muted-foreground">{column.length}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                {column.length ? null : <EmptyNote>—</EmptyNote>}
                {lanes.map((lane) => (
                  <div key={lane} className="flex flex-col gap-2">
                    <h3 className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                      {filters.lane === "epic" ? (
                        <>
                          <ProjectMark project={index.epicsById.get(lane)?.project ?? ""} />
                          {`${lane} · ${index.epicsById.get(lane)?.title.replaceAll("`", "") ?? ""}`}
                        </>
                      ) : (
                        waveLabel(lane)
                      )}
                    </h3>
                    <ItemGroup className="gap-2">
                      {column
                        .filter((task) => (filters.lane === "epic" ? task.epic === lane : task.wave === lane))
                        .map((task) => (
                          // The card is a link, which cannot also be the list item of the ItemGroup list.
                          <div key={task.id} role="listitem">
                            <Item
                              variant="outline"
                              size="sm"
                              className={cn(task.waiting && "opacity-50")}
                              render={<a href={`#/task/${task.id}`} />}
                            >
                              <ItemContent className="min-w-0">
                                <ItemDescription className="flex flex-wrap items-center gap-1 font-mono">
                                  {task.id} · {waveLabel(task.wave)}
                                  <PriorityMark task={task} />
                                </ItemDescription>
                                <ItemTitle>
                                  <Title text={task.title} />
                                </ItemTitle>
                                {task.pending.length ? (
                                  <ItemDescription>
                                    waits for {task.pending.join(", ")}
                                    {task.crossProjectPending.length ? " (another project)" : ""}
                                  </ItemDescription>
                                ) : null}
                              </ItemContent>
                            </Item>
                          </div>
                        ))}
                    </ItemGroup>
                  </div>
                ))}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </>
  );
}
