import { Card, CardContent } from "@fradelli/ui/card";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@fradelli/ui/table";
import { FilterBar } from "../components/FilterBar";
import { PageHeader, RoadmapStatus, TaskChip } from "../components/pieces";
import type { Task } from "../data/types";
import type { Filters, Roadmap } from "../lib/context";
import { inProject, useRoadmapContext } from "../lib/context";
import { countStatuses, isFinal, matchesTask, percent, waveLabel, wavesOf } from "../lib/roadmap";

export function applyFilters(roadmap: Roadmap, tasks: Task[], filters: Filters): Task[] {
  return tasks.filter(
    (task) =>
      inProject(roadmap, task) &&
      (filters.epic === "all" || task.epic === filters.epic) &&
      matchesTask(task, filters.query) &&
      (!filters.onlyReady || task.canStart) &&
      (filters.showFinal || !isFinal(task.status)),
  );
}

export function MatrixPage() {
  const roadmap = useRoadmapContext();
  const { data } = roadmap;
  const tasks = applyFilters(roadmap, data.tasks, roadmap.view.matrix);
  const counts = countStatuses(data.statusOrder, tasks);

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Tasks" }]}
        heading="Wave × status matrix"
        info="The wave is the dependency level: a task sits one wave after the highest wave of its open dependencies, across projects. A wave groups dependencies by level."
      >
        <p className="text-xs text-muted-foreground">Faded: waiting for a dependency.</p>
      </PageHeader>
      <FilterBar page="matrix" finalLabel="Show finished" />
      <Card size="sm" surface="solid" className="min-w-0">
        <CardContent>
          <Table className="min-w-[56rem]">
            <TableCaption className="sr-only">Tasks by wave and status</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead scope="col">Wave</TableHead>
                {data.statusOrder.map((status) => (
                  <TableHead key={status} scope="col">
                    <RoadmapStatus status={status} />
                  </TableHead>
                ))}
                <TableHead scope="col" className="text-right">
                  Total · done
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tasks.length ? (
                wavesOf(tasks).map((wave) => {
                  const row = tasks.filter((task) => task.wave === wave);
                  return (
                    <TableRow key={wave}>
                      <TableHead scope="row" className="align-top">
                        {waveLabel(wave)}
                      </TableHead>
                      {data.statusOrder.map((status) => (
                        <TableCell key={status} className="align-top whitespace-normal">
                          <div className="flex flex-wrap gap-1">
                            {row
                              .filter((task) => task.status === status)
                              .map((task) => (
                                <TaskChip key={task.id} task={task} />
                              ))}
                          </div>
                        </TableCell>
                      ))}
                      <TableCell className="text-right align-top tabular-nums">
                        {row.length} ·{" "}
                        {percent(
                          row.filter((task) => task.status === "DONE").length,
                          row.filter((task) => task.status !== "CANCELLED").length,
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell colSpan={data.statusOrder.length + 2} className="text-muted-foreground">
                    No task matches these filters.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
            <TableFooter>
              <TableRow>
                <TableCell>Total</TableCell>
                {data.statusOrder.map((status) => (
                  <TableCell key={status}>
                    {counts[status]} <span className="text-muted-foreground">({percent(counts[status], tasks.length)})</span>
                  </TableCell>
                ))}
                <TableCell className="text-right tabular-nums">{tasks.length}</TableCell>
              </TableRow>
            </TableFooter>
          </Table>
        </CardContent>
      </Card>
      <p className="mt-3 text-xs text-muted-foreground">
        A dependency is met when it is <RoadmapStatus status="DONE" />. Ready to start requires <RoadmapStatus status="READY" /> status
        and verified prerequisites.
      </p>
    </>
  );
}
