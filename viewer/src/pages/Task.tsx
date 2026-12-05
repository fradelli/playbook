import { Alert, AlertDescription } from "@fradelli/ui/alert";
import { Badge } from "@fradelli/ui/badge";
import { Button } from "@fradelli/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@fradelli/ui/card";
import { Item, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@fradelli/ui/item";
import { ExternalLink } from "@fradelli/ui/lucide-icons";
import { Pagination, PaginationContent, PaginationItem, PaginationNext, PaginationPrevious } from "@fradelli/ui/pagination";
import { useEffect, useState } from "react";
import { MarkdownArticle } from "../components/Article";
import { conditionLabel, ConditionText } from "../components/conditions";
import { ChipOrId, EmptyNote, PageHeader, PriorityMark, RoadmapStatus, TaskRow, Title } from "../components/pieces";
import type { Task } from "../data/types";
import { copyText } from "../lib/clipboard";
import { projectName, useRoadmapContext } from "../lib/context";
import { editorHref, isFinal, waveLabel } from "../lib/roadmap";
import { InlineMarkdown } from "../markdown/Markdown";
import { NotFound } from "./NotFound";

// Without a clipboard the button says so instead of doing nothing; the ID stays readable in the page heading.
function CopyButton({ text }: { text: string }) {
  const [result, setResult] = useState<"copied" | "failed" | null>(null);
  useEffect(() => {
    if (!result) return;
    const timer = window.setTimeout(() => setResult(null), 1500);
    return () => window.clearTimeout(timer);
  }, [result]);
  return (
    <Button
      type="button"
      variant="outline"
      onClick={() => copyText(text).then(() => setResult("copied"), () => setResult("failed"))}
    >
      {result === "copied" ? "Copied" : result === "failed" ? "Copy not available" : "Copy ID"}
    </Button>
  );
}

export function TaskPage() {
  const roadmap = useRoadmapContext();
  const { data, index, route } = roadmap;
  const task = index.tasksById.get(route.path[1] ?? "");
  if (!task) return <NotFound what={`Task ${route.path[1] ?? ""}`} />;
  const epic = index.epicsById.get(task.epic);
  const dependencies = task.dependsOn.map((id) => index.tasksById.get(id)).filter((item): item is Task => Boolean(item));
  const missing = task.dependsOn.filter((id) => !index.tasksById.has(id));
  const unblocks = task.unblocks.map((id) => index.tasksById.get(id)).filter((item): item is Task => Boolean(item));
  const siblings = data.tasks.filter((item) => item.epic === task.epic).sort((a, b) => a.id.localeCompare(b.id));
  const position = siblings.indexOf(task);
  const previous = position > 0 ? siblings[position - 1] : null;
  const next = position < siblings.length - 1 ? siblings[position + 1] : null;
  const block = data.active.find((item) => item.task === task.id);
  const conditions = [...task.startConditions, ...task.completionConditions];
  const crossTag = (item: Task) =>
    item.project !== task.project ? <Badge variant="outline">{projectName(roadmap, item.project)}</Badge> : null;

  return (
    <>
      <PageHeader
        crumbs={[
          { label: "Projects", href: "#/projects" },
          { label: projectName(roadmap, task.project) },
          {
            label: (
              <>
                {task.epic} · <Title text={epic?.title ?? ""} />
              </>
            ),
            href: `#/epic/${task.epic}`,
          },
        ]}
        heading={
          <>
            {task.id} · <Title text={task.title} />
          </>
        }
      >
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <RoadmapStatus status={task.status} />
          <PriorityMark task={task} />
          <span>{waveLabel(task.wave)}</span>
          {block?.branch ? (
            <span className="break-all">
              Branch: <code>{block.branch}</code>
            </span>
          ) : null}
        </div>
      </PageHeader>

      <div className="flex flex-col gap-3">
        {block?.nextAction ? (
          <Card size="sm" surface="solid">
            <CardContent className="text-xs">
              <strong>Next action: </strong>
              <InlineMarkdown source={block.nextAction} fromPath={`projects/${task.project}/ACTIVE.md`} />
            </CardContent>
          </Card>
        ) : null}
        {task.canStart ? (
          <Alert variant="success">
            <AlertDescription>Ready to start. All task dependencies are done.</AlertDescription>
          </Alert>
        ) : null}
        {task.pending.length && !isFinal(task.status) ? (
          <Alert>
            <AlertDescription className="flex flex-wrap items-center gap-1">
              Waiting for {task.pending.map((id) => <ChipOrId key={id} id={id} from={task.id} />)}
              {task.crossProjectPending.length ? (
                <span>
                  — from another project:{" "}
                  {task.crossProjectPending
                    .map((id) => projectName(roadmap, index.tasksById.get(id)?.project ?? id.slice(0, 2)))
                    .join(", ")}
                </span>
              ) : null}
            </AlertDescription>
          </Alert>
        ) : null}
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-3">
        <Card size="sm" surface="solid" className="min-w-0">
          <CardHeader>
            <CardTitle className="text-muted-foreground">
              <h2>Depends on</h2>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {dependencies.length || missing.length || conditions.length ? (
              <ItemGroup className="gap-2">
                {dependencies.map((item) => (
                  <TaskRow key={item.id} task={item} aside={crossTag(item)} from={task.id} />
                ))}
                {missing.map((id) => (
                  <Item key={id} role="listitem" variant="outline" size="sm">
                    <ItemContent>
                      <ItemTitle className="font-mono">{id}</ItemTitle>
                      <ItemDescription>Not found in the roadmap files.</ItemDescription>
                    </ItemContent>
                  </Item>
                ))}
                {conditions.map((condition) => (
                  <Item key={condition.id} role="listitem" variant="outline" size="sm">
                    <ItemContent className="min-w-0">
                      <ItemTitle>
                        {conditionLabel(condition)} ({condition.state})
                      </ItemTitle>
                      <ItemDescription className="line-clamp-none break-words">
                        <ConditionText condition={condition} task={task} />
                      </ItemDescription>
                    </ItemContent>
                  </Item>
                ))}
              </ItemGroup>
            ) : (
              <EmptyNote>No task</EmptyNote>
            )}
          </CardContent>
        </Card>
        <Card size="sm" surface="solid" className="min-w-0">
          <CardHeader>
            <CardTitle className="text-muted-foreground">
              <h2>Direct dependents</h2>
            </CardTitle>
            <CardDescription>
              {task.openDependentCount} open · {task.dependencyReleaseCount} with this sole unmet task dependency
            </CardDescription>
          </CardHeader>
          <CardContent>
            {unblocks.length ? (
              <ItemGroup className="gap-2">
                {unblocks.map((item) => (
                  <TaskRow key={item.id} task={item} aside={crossTag(item)} from={task.id} />
                ))}
              </ItemGroup>
            ) : (
              <EmptyNote>No task depends on this one</EmptyNote>
            )}
          </CardContent>
        </Card>
        <Card size="sm" surface="solid" className="min-w-0">
          <CardHeader>
            <CardTitle className="text-muted-foreground">
              <h2>File</h2>
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-2 text-xs">
            <code className="break-all">{task.path}</code>
            {task.repository ? (
              <span>
                <span className="text-muted-foreground">Work happens in </span>
                <code className="break-all">{task.repository}</code>
              </span>
            ) : null}
            <div className="flex flex-wrap gap-2">
              <Button asChild variant="outline">
                <a href={editorHref(data, task.path)}>
                  Open in editor
                  <ExternalLink aria-hidden="true" data-icon="inline-end" />
                </a>
              </Button>
              <CopyButton text={task.id} />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6">
        <MarkdownArticle source={task.markdown} path={task.path} />
      </div>

      <Pagination aria-label="Tasks of the epic" className="mt-6">
        <PaginationContent className="w-full justify-between">
          <PaginationItem>
            {previous ? (
              <PaginationPrevious
                href={`#/task/${previous.id}`}
                text={previous.id}
                aria-label={`Previous task: ${previous.id} · ${previous.title.replaceAll("`", "")}`}
              />
            ) : null}
          </PaginationItem>
          <PaginationItem>
            {next ? (
              <PaginationNext
                href={`#/task/${next.id}`}
                text={next.id}
                aria-label={`Next task: ${next.id} · ${next.title.replaceAll("`", "")}`}
              />
            ) : null}
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </>
  );
}
