// The task panel of the home (docs/decisions/roadmap-visual-map.md, sections 5 and 6). It shows one task from
// the snapshot and copies its prompt, built by scripts/roadmap-task-prompt.mjs. Nothing here writes to the
// repository: selecting a task only changes the URL, and copying only writes to the clipboard.
import { Alert, AlertDescription, AlertTitle } from "@fradelli/ui/alert";
import { Button } from "@fradelli/ui/button";
import { Checkbox } from "@fradelli/ui/checkbox";
import { Field, FieldDescription, FieldLabel } from "@fradelli/ui/field";
import { Copy, ExternalLink } from "@fradelli/ui/lucide-icons";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@fradelli/ui/sheet";
import { Textarea } from "@fradelli/ui/textarea";
import {
  createToastManager,
  Toast,
  ToastClose,
  ToastContent,
  ToastDescription,
  ToastPortal,
  ToastProvider,
  ToastTitle,
  ToastViewport,
  useToastManager,
} from "@fradelli/ui/toast";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { PromptIntent, Task } from "../data/types";
import { useRoadmapContext } from "../lib/context";
import { editorHref, isFinal, STATUS_LABEL } from "../lib/roadmap";
import { queryHref } from "../lib/route";
import { InlineMarkdown } from "../markdown/Markdown";
import { conditionLabel, ConditionText, Unknown } from "./conditions";
import { PriorityMark, ProjectName, RoadmapStatus, TaskChip, Title } from "./pieces";

const INTENT_LABEL: Record<PromptIntent, string> = {
  start: "Start this task",
  resume: "Resume from the recorded checkpoint",
  verify: "Verify or resolve the named conditions before starting",
  review_readiness: "Review readiness; the task is not authorized to start",
  investigate: "Investigate and resolve the recorded blocker",
  review_evidence: "Review the evidence; do not restart the task",
};

// The panel is a modal dialog, so the page toasts would sit behind it. The panel keeps its own.
const panelToasts = createToastManager();

function PanelToasts() {
  const { toasts } = useToastManager();
  const anchor = useRef<HTMLSpanElement>(null);
  const [dialog, setDialog] = useState<HTMLElement | null>(null);
  useEffect(() => setDialog(anchor.current?.closest("dialog") ?? null), []);
  return (
    <>
      <span ref={anchor} hidden />
      {dialog ? (
        <ToastPortal container={dialog}>
          <ToastViewport>
            {toasts.map((item) => (
              <Toast key={item.id} toast={item}>
                <ToastContent>
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <ToastTitle />
                    <ToastDescription />
                  </div>
                  <ToastClose aria-label="Close the message" />
                </ToastContent>
              </Toast>
            ))}
          </ToastViewport>
        </ToastPortal>
      ) : null}
    </>
  );
}

function Part({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-1.5 text-xs">
      <h3 id={id} className="font-heading text-sm font-semibold">
        {title}
      </h3>
      {children}
    </section>
  );
}

function Eligibility({ task }: { task: Task }) {
  if (task.canStart)
    return (
      <p>
        Eligible to start: <RoadmapStatus status="READY" />, every task dependency done, and every start condition resolved.
      </p>
    );
  const reasons: ReactNode[] = [];
  if (isFinal(task.status)) reasons.push(`Closed as ${STATUS_LABEL[task.status]}. It is not recommended again.`);
  else if (task.status === "IN_PROGRESS") reasons.push("Already in progress.");
  else if (task.status !== "READY") reasons.push(`The status is ${STATUS_LABEL[task.status]}, not Ready.`);
  if (!isFinal(task.status) && task.pending.length) reasons.push(`${task.pending.length} task ${task.pending.length === 1 ? "dependency is" : "dependencies are"} not done.`);
  const openStart = task.startConditions.filter((condition) => condition.state !== "resolved").length;
  if (!isFinal(task.status) && openStart) reasons.push(`${openStart} start ${openStart === 1 ? "condition is" : "conditions are"} not resolved.`);
  return (
    <p>
      Not recommended. {reasons.map((reason, position) => <span key={position}>{reason} </span>)}
    </p>
  );
}

function PromptCopy({ task }: { task: Task }) {
  const [fallback, setFallback] = useState(false);
  const text = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!fallback) return;
    text.current?.focus();
    text.current?.select();
  }, [fallback]);

  const copy = async () => {
    try {
      // Over --host from another computer the page is not a secure context and has no clipboard API.
      if (!window.isSecureContext || !navigator.clipboard?.writeText) throw new Error("The clipboard is not available.");
      await navigator.clipboard.writeText(task.prompt.text);
      setFallback(false);
      panelToasts.add({ title: "Prompt copied", description: `Paste it into the agent to work on ${task.id}.`, type: "success" });
    } catch {
      setFallback(true);
      panelToasts.add({ title: "Copy is not available", description: "Select the prompt text in the panel and copy it.", type: "warning" });
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs text-muted-foreground">
        Prompt: {INTENT_LABEL[task.prompt.intent]}. Copying it changes no roadmap file.
      </p>
      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={() => void copy()}>
          <Copy aria-hidden="true" data-icon="inline-start" />
          Copy prompt
        </Button>
        <Button asChild variant="outline">
          <a href={`#/task/${task.id}`}>Open full task</a>
        </Button>
      </div>
      {fallback ? (
        <Field>
          <FieldLabel htmlFor="task-panel-prompt">Prompt text</FieldLabel>
          <Textarea id="task-panel-prompt" ref={text} readOnly rows={10} value={task.prompt.text} className="font-mono text-xs" />
          <FieldDescription>The browser did not allow copying. Select the text and copy it with the keyboard or the menu.</FieldDescription>
          <Button
            type="button"
            variant="outline"
            className="self-start"
            onClick={() => {
              text.current?.focus();
              text.current?.select();
            }}
          >
            Select text
          </Button>
        </Field>
      ) : null}
    </div>
  );
}

function TaskDetails({ task }: { task: Task }) {
  const roadmap = useRoadmapContext();
  const { data, index, route } = roadmap;
  const block = data.active.find((item) => item.task === task.id);
  const conditions = [...task.startConditions, ...task.completionConditions];
  const dependents = task.unblocks.map((id) => index.tasksById.get(id)).filter((item): item is Task => Boolean(item) && !isFinal(item!.status));
  const chip = (id: string) => {
    const other = index.tasksById.get(id);
    return other ? <TaskChip key={id} task={other} from={task.id} href={queryHref(route, { task: id })} /> : <code key={id}>{id} (not found)</code>;
  };

  return (
    <>
      <SheetHeader className="pr-8">
        <SheetTitle className="break-words">
          {task.id} · <Title text={task.title} />
        </SheetTitle>
        <SheetDescription className="flex flex-wrap items-center gap-2">
          <ProjectName project={task.project} />
          <RoadmapStatus status={task.status} />
          {task.priority ? <PriorityMark task={task} /> : <span>No priority</span>}
        </SheetDescription>
      </SheetHeader>

      <PromptCopy key={task.id} task={task} />

      <Part id="panel-objective" title="Objective">
        {task.objective ? <p><InlineMarkdown source={task.objective} fromPath={task.path} /></p> : <Unknown>Not recorded.</Unknown>}
      </Part>

      <Part id="panel-eligibility" title="Eligibility">
        <Eligibility task={task} />
      </Part>

      <Part id="panel-checkpoint" title="Checkpoint">
        {block ? (
          <>
            <p>
              <strong>Branch: </strong>
              {block.branch ? <code className="break-all">{block.branch}</code> : <Unknown>not recorded</Unknown>}
            </p>
            <p>
              <strong>Next action: </strong>
              {block.nextAction ? (
                <InlineMarkdown source={block.nextAction} fromPath={`projects/${task.project}/ACTIVE.md`} />
              ) : (
                <Unknown>not recorded</Unknown>
              )}
            </p>
          </>
        ) : (
          <p>No ACTIVE block names this task.</p>
        )}
      </Part>

      <Part id="panel-conditions" title="Conditions">
        {conditions.length ? (
          <ul className="flex flex-col gap-1.5">
            {conditions.map((condition) => (
              <li key={condition.id}>
                <strong>
                  {conditionLabel(condition)} ({condition.state}):{" "}
                </strong>
                <ConditionText condition={condition} task={task} />
              </li>
            ))}
          </ul>
        ) : (
          <p>No condition is recorded.</p>
        )}
      </Part>

      <Part id="panel-dependencies" title="Task dependencies">
        <Button asChild variant="outline" className="self-start"><a href={`#/graph?focus=${encodeURIComponent(task.id)}`}>Inspect dependency graph</a></Button>
        {task.dependsOn.length ? (
          <div className="flex flex-wrap items-center gap-1">{task.dependsOn.map(chip)}</div>
        ) : (
          <p>No task dependency.</p>
        )}
      </Part>

      <Part id="panel-dependents" title={`Open dependents (${task.openDependentCount})`}>
        {dependents.length ? (
          <>
            <div className="flex flex-wrap items-center gap-1">{dependents.map((item) => chip(item.id))}</div>
            <p className="text-muted-foreground">
              {task.dependencyReleaseCount} would have no other unmet task dependency when this task is done.
            </p>
          </>
        ) : (
          <p>No open task depends on this one.</p>
        )}
      </Part>

      <Part id="panel-criteria" title="Acceptance criteria">
        {task.acceptanceCriteria === null ? (
          <Unknown>The task has no Acceptance criteria section.</Unknown>
        ) : task.acceptanceCriteria.length ? (
          <ul className="flex flex-col gap-1.5">
            {task.acceptanceCriteria.map((criterion, position) => (
              <li key={position} className="flex items-start gap-2">
                <Checkbox checked={criterion.checked} readOnly aria-label={criterion.checked ? "Done" : "Open"} className="mt-0.5" />
                <span>
                  <InlineMarkdown source={criterion.text} fromPath={task.path} />
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p>The section has no checkbox.</p>
        )}
      </Part>

      <Part id="panel-sources" title="Sources">
        <p>
          <strong>Task file: </strong>
          <code className="break-all">{task.path}</code>
          {task.repository ? (
            <>
              {" · "}
              <strong>Work happens in </strong>
              <code className="break-all">{task.repository}</code>
            </>
          ) : null}
        </p>
        <div className="flex flex-wrap gap-2">
          <Button asChild variant="outline" size="sm">
            <a href={editorHref(data, task.path)}>
              Open in editor
              <ExternalLink aria-hidden="true" data-icon="inline-end" />
            </a>
          </Button>
          {block ? (
            <Button asChild variant="outline" size="sm">
              <a href={`#/doc/projects/${task.project}/ACTIVE.md`}>Open ACTIVE</a>
            </Button>
          ) : null}
        </div>
      </Part>
    </>
  );
}

// taskId comes from the URL. A task that leaves the roadmap while selected keeps the panel open and says so.
export function TaskPanel({ taskId, onClose, fallbackFocus }: { taskId: string | null; onClose: () => void; fallbackFocus?: () => void }) {
  const { index } = useRoadmapContext();
  const task = taskId ? index.tasksById.get(taskId) : undefined;
  const missingClose = useRef<HTMLButtonElement>(null);
  const restoreMissingFocus = useRef(false);
  const dialogAnchor = useRef<HTMLSpanElement>(null);
  const fallback = useRef(fallbackFocus);
  fallback.current = fallbackFocus;
  useEffect(() => {
    const dialog = dialogAnchor.current?.closest("dialog");
    const afterClose = () => {
      // Native close fires after outside controls become focusable again.
      if (!restoreMissingFocus.current) return;
      restoreMissingFocus.current = false;
      if (!document.activeElement || document.activeElement === document.body) {
        if (fallback.current) fallback.current();
        else document.querySelector<HTMLElement>("main")?.focus();
      }
    };
    dialog?.addEventListener("close", afterClose);
    return () => dialog?.removeEventListener("close", afterClose);
  }, []);
  useEffect(() => {
    if (taskId && !task) missingClose.current?.focus();
  }, [taskId, task]);
  return (
    <Sheet
      open={Boolean(taskId)}
      onOpenChange={(open) => {
        if (!open) {
          restoreMissingFocus.current = !task;
          onClose();
        }
      }}
    >
      <SheetContent side="right" closeLabel="Close the task panel" className="w-full max-w-none sm:max-w-xl">
        <span ref={dialogAnchor} hidden />
        <ToastProvider toastManager={panelToasts}>
          {task ? (
            <TaskDetails task={task} />
          ) : taskId ? (
            <>
              <SheetHeader className="pr-8">
                <SheetTitle>{taskId} is no longer in the roadmap</SheetTitle>
                <SheetDescription>The selection came from the link or from an earlier version of the files.</SheetDescription>
              </SheetHeader>
              <Alert variant="warning">
                <AlertTitle>Task not found</AlertTitle>
                <AlertDescription>
                  The task was removed or renamed in the roadmap files after it was selected. Close the panel to return to the current view.
                </AlertDescription>
              </Alert>
              <SheetClose asChild>
                <Button ref={missingClose} type="button" variant="outline" className="self-start">
                  Close the panel
                </Button>
              </SheetClose>
            </>
          ) : null}
          <PanelToasts />
        </ToastProvider>
      </SheetContent>
    </Sheet>
  );
}
