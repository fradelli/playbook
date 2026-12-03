import { Card, CardContent } from "@fradelli/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@fradelli/ui/collapsible";
import { Button } from "@fradelli/ui/button";
import { ItemGroup } from "@fradelli/ui/item";
import { ChevronRight } from "@fradelli/ui/lucide-icons";
import { MarkdownArticle } from "../components/Article";
import { ChipOrId, EmptyNote, PageHeader, RoadmapStatus, SectionTitle, StatusBar, TaskRow, Title } from "../components/pieces";
import { projectName, useRoadmapContext } from "../lib/context";
import { waveLabel, wavesOf } from "../lib/roadmap";
import { NotFound } from "./NotFound";

export function EpicPage() {
  const roadmap = useRoadmapContext();
  const { data, index, route } = roadmap;
  const epic = index.epicsById.get(route.path[1] ?? "");
  if (!epic) return <NotFound what={`Epic ${route.path[1] ?? ""}`} />;
  const tasks = data.tasks.filter((task) => task.epic === epic.id);

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Projects", href: "#/projects" }, { label: projectName(roadmap, epic.project) }]}
        heading={
          <>
            {epic.id} · <Title text={epic.title} />
          </>
        }
      >
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <RoadmapStatus status={epic.status} />
          {epic.counts.DONE} of {epic.total - epic.counts.CANCELLED} done
        </div>
      </PageHeader>
      <Card size="sm" surface="solid">
        <CardContent>
          <StatusBar counts={epic.counts} />
        </CardContent>
      </Card>

      <SectionTitle>Tasks by wave</SectionTitle>
      <div className="flex flex-col gap-3">
        {tasks.length ? (
          wavesOf(tasks).map((wave) => {
            const list = tasks.filter((task) => task.wave === wave);
            return (
              <Card key={wave} size="sm" surface="solid">
                <CardContent>
                  <Collapsible defaultOpen={wave !== "done"}>
                    <CollapsibleTrigger
                      render={
                        <Button variant="ghost" size="sm" className="group/wave -ml-2 font-semibold">
                          <ChevronRight aria-hidden="true" className="transition-transform group-data-[panel-open]/wave:rotate-90" />
                          {waveLabel(wave)} · {list.length}
                        </Button>
                      }
                    />
                    <CollapsibleContent>
                      <ItemGroup className="mt-3 gap-2">
                        {list.map((task) => (
                          <TaskRow
                            key={task.id}
                            task={task}
                            from={task.id}
                            aside={
                              task.pending.length ? (
                                <>
                                  waits for {task.pending.map((id) => <ChipOrId key={id} id={id} from={task.id} />)}
                                </>
                              ) : null
                            }
                          />
                        ))}
                      </ItemGroup>
                    </CollapsibleContent>
                  </Collapsible>
                </CardContent>
              </Card>
            );
          })
        ) : (
          <EmptyNote>No tasks in this epic.</EmptyNote>
        )}
      </div>

      <SectionTitle>Epic description</SectionTitle>
      <MarkdownArticle source={epic.markdown} path={epic.path} />
    </>
  );
}
