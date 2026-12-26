import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@fradelli/ui/card";
import { Button } from "@fradelli/ui/button";
import { Item, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@fradelli/ui/item";
import { FileText } from "@fradelli/ui/lucide-icons";
import { useEffect, type ReactNode } from "react";
import {
  ChipOrId,
  CountBadge,
  EmptyNote,
  PageHeader,
  PriorityMark,
  ProgressBar,
  ProjectFilter,
  ProjectMark,
  ProjectName,
  RoadmapStatus,
  SectionTitle,
  StatusBar,
  TaskChip,
  TaskRow,
  TextLink,
  Title,
} from "../components/pieces";
import type { Task } from "../data/types";
import { inProject, projectName, useRoadmapContext } from "../lib/context";
import { countStatuses, isFinal, percent, waveLabel } from "../lib/roadmap";
import { queryHref } from "../lib/route";
import { InlineMarkdown } from "../markdown/Markdown";

const cardLink = "block rounded-lg outline-none transition-colors focus-visible:ring-2 focus-visible:ring-focus-ring [&>[data-slot=card]]:h-full hover:[&>[data-slot=card]]:border-primary/50";

export function ProjectsPage() {
  const shared = useRoadmapContext();
  const { data, index, route, setProject } = shared;
  // The project of the URL wins, so a link or the back button shows it; without one, the shared filter applies.
  const linked = route.query.get("project") ?? "";
  const selected = linked === "all" || index.projectsById.has(linked) ? linked : shared.view.project;
  const view = { ...shared.view, project: selected };
  const roadmap = { ...shared, view };
  // The other pages follow the project that a link opened.
  useEffect(() => {
    if (selected !== shared.view.project) setProject(selected);
  }, [selected, shared.view.project, setProject]);
  const tasks = data.tasks.filter((task) => inProject(roadmap, task));
  const epics = data.epics.filter((epic) => inProject(roadmap, epic));
  const projects = data.projects.filter((project) => view.project === "all" || project.id === view.project);
  const counts = countStatuses(data.statusOrder, tasks);
  const counted = tasks.length - counts.CANCELLED;
  const ready = tasks.filter((task) => task.canStart);
  const blocked = tasks.filter((task) => task.status === "BLOCKED");
  const readyWaiting = tasks.filter((task) => task.status === "READY" && !task.canStart);
  const crossProject = tasks.filter((task) => !isFinal(task.status) && task.crossProjectPending.length);
  const stats = [
    { value: counts.DONE, label: `of ${counted} tasks done (${percent(counts.DONE, counted)})` },
    { value: counts.IN_PROGRESS, label: "in progress" },
    { value: ready.length, label: "ready to start" },
    { value: `${epics.filter((epic) => epic.status === "IN_PROGRESS").length} / ${epics.length}`, label: "epics in progress" },
  ];

  const groups: { title: string; list: Task[]; empty: ReactNode; aside: (task: Task) => ReactNode }[] = [
    { title: "Ready to start", list: ready, empty: "No task is eligible to start.", aside: (task) => waveLabel(task.wave) },
    { title: "Blocked", list: blocked, empty: (
        <>
          No <RoadmapStatus status="BLOCKED" /> task.
        </>
      ), aside: () => null },
    {
      title: "Waiting on another project",
      list: crossProject,
      empty: "No open task waits on another project.",
      aside: (task) => (
        <>
          waits for {task.crossProjectPending.map((id) => <ChipOrId key={id} id={id} from={task.id} />)}
        </>
      ),
    },
    {
      title: "Ready status, with prerequisites to verify",
      list: readyWaiting,
      empty: "None.",
      aside: (task) => (
        <>
          {task.pending.map((id) => (
            <ChipOrId key={id} id={id} from={task.id} />
          ))}
          {task.startConditions
            .filter((condition) => condition.state !== "resolved")
            .map((condition) => (
              <span key={condition.id}>{condition.reason}</span>
            ))}
        </>
      ),
    },
  ];

  const activeBlocks = data.active.filter((block) => inProject(roadmap, block));
  // One heading per project, in the order of the projects.
  const activeGroups = data.projects
    .map((project) => ({ project: project.id, blocks: activeBlocks.filter((block) => block.project === project.id) }))
    .filter((group) => group.blocks.length);

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Projects" }]}
        heading={view.project === "all" ? "Where every project stands" : `Where ${projectName(roadmap, view.project)} stands`}
      />
      <Card size="sm" surface="solid">
        <CardContent>
          <ProjectFilter
            selected={selected}
            onSelect={(project) => {
              window.location.hash = queryHref(route, { project });
            }}
          />
        </CardContent>
      </Card>

      <SectionTitle>Active tasks</SectionTitle>
      {activeGroups.length ? (
        <div className="flex flex-col gap-4">
          {activeGroups.map((group) => (
            <section key={group.project} aria-labelledby={`active-${group.project}`} className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <h3 id={`active-${group.project}`} className="text-sm font-semibold">
                  <ProjectName project={group.project} />
                </h3>
                <Button asChild variant="link" size="sm" className="h-auto p-0 text-foreground">
                  <a href={`#/doc/projects/${group.project}/ACTIVE.md`}>
                    <FileText aria-hidden="true" />
                    Open ACTIVE.md
                  </a>
                </Button>
              </div>
              <ItemGroup className="gap-2">
                {group.blocks.map((block, position) => {
                  const task = block.task ? index.tasksById.get(block.task) : undefined;
                  return (
                    <Item key={block.task ?? `${block.project}-${position}`} role="listitem" variant="outline">
                      <ItemContent className="min-w-0">
                        {block.branch ? (
                          <ItemDescription className="break-words">
                            <code className="break-all">{block.branch}</code>
                          </ItemDescription>
                        ) : null}
                        <ItemTitle className="flex-wrap">
                          {task ? (
                            <>
                              <TaskChip task={task} />
                              <PriorityMark task={task} show="label" />
                              <RoadmapStatus status={task.status} />
                              <TextLink href={`#/task/${task.id}`}>
                                <Title text={task.title} />
                              </TextLink>
                            </>
                          ) : (
                            <span className="text-muted-foreground">No task selected</span>
                          )}
                        </ItemTitle>
                        {block.nextAction ? (
                          <ItemDescription className="line-clamp-none">
                            <strong className="text-foreground">Next action: </strong>
                            <InlineMarkdown source={block.nextAction} fromPath={`projects/${block.project}/ACTIVE.md`} />
                          </ItemDescription>
                        ) : null}
                      </ItemContent>
                    </Item>
                  );
                })}
              </ItemGroup>
            </section>
          ))}
        </div>
      ) : (
        <EmptyNote>No ACTIVE.md block.</EmptyNote>
      )}

      <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} size="sm" surface="solid">
            <CardContent>
              <div className="font-heading text-2xl font-semibold">{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <SectionTitle>Overall progress</SectionTitle>
      <Card size="sm" surface="solid">
        <CardContent>
          <StatusBar counts={counts} />
        </CardContent>
      </Card>

      {view.project === "all" ? (
        <>
          <SectionTitle>Projects</SectionTitle>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => {
              const done = project.counts.DONE;
              const total = project.total - project.counts.CANCELLED;
              return (
                <a
                  key={project.id}
                  href={`#/project/${project.id}`}
                  className={cardLink}
                >
                  <Card size="sm" surface="solid">
                    <CardHeader>
                      <CardDescription className="flex justify-between font-mono">
                        <span>{project.prefix}</span>
                        <span className="font-sans">{project.epics} epics</span>
                      </CardDescription>
                      <CardTitle className="flex items-center gap-2">
                        <ProjectMark project={project.id} />
                        {project.name}
                      </CardTitle>
                      {project.profile ? <CardDescription>{project.profile.summary}</CardDescription> : null}
                    </CardHeader>
                    <CardContent className="flex flex-col gap-3">
                      {total ? (
                        <>
                          <ProgressBar value={Math.round((done / total) * 100)} label={`${done} of ${total} done`} />
                          <StatusBar counts={project.counts} legend={false} />
                        </>
                      ) : (
                        <EmptyNote>No tasks yet.</EmptyNote>
                      )}
                    </CardContent>
                  </Card>
                </a>
              );
            })}
          </div>
        </>
      ) : null}

      <SectionTitle>Epics</SectionTitle>
      {epics.length ? (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {epics.map((epic) => (
            <a key={epic.id} href={`#/epic/${epic.id}`} className={cardLink}>
              <Card size="sm" surface="solid">
                <CardHeader>
                  <CardDescription className="flex items-center justify-between gap-2 font-mono">
                    {epic.id}
                    <RoadmapStatus status={epic.status} />
                  </CardDescription>
                  <CardTitle>
                    <Title text={epic.title} />
                  </CardTitle>
                  <CardDescription>{epic.result}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ProgressBar
                    value={Math.round(epic.progress * 100)}
                    label={`${epic.counts.DONE} of ${epic.total - epic.counts.CANCELLED} done${epic.counts.CANCELLED ? ` · ${epic.counts.CANCELLED} cancelled` : ""}`}
                  />
                </CardContent>
              </Card>
            </a>
          ))}
        </div>
      ) : (
        <EmptyNote>No epics in this project yet.</EmptyNote>
      )}

      <SectionTitle>To decide the next step</SectionTitle>
      <div className="grid gap-3 lg:grid-cols-2">
        {groups.map((group) => (
          <Card key={group.title} size="sm" surface="solid" className="min-w-0">
            <CardHeader>
              <CardTitle>
                <h3>{group.title}</h3>
              </CardTitle>
              <CardAction>
                <CountBadge count={group.list.length} />
              </CardAction>
            </CardHeader>
            <CardContent>
              {group.list.length ? (
                <ItemGroup className="gap-2">
                  {group.list.map((task) => (
                    <TaskRow key={task.id} task={task} aside={group.aside(task)} />
                  ))}
                </ItemGroup>
              ) : (
                <EmptyNote>{group.empty}</EmptyNote>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}
