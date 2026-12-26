// Site header: logo, section links, global search, and the live state of the connection.
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@fradelli/ui/combobox";
import { InputGroupAddon } from "@fradelli/ui/input-group";
import { Kbd } from "@fradelli/ui/kbd";
import { NavigationItem } from "@fradelli/ui/navigation-item";
import { StatusIndicator } from "@fradelli/ui/status-indicator";
import { useEffect, useMemo, useRef, useState } from "react";
import type { RoadmapData, Status } from "../data/types";
import { matchesTask, STATUS_LABEL } from "../lib/roadmap";
import { RoadmapStatus } from "./pieces";

const TABS = [
  { id: "home", href: "#/", label: "Home" },
  { id: "projects", href: "#/projects", label: "Projects" },
  { id: "matrix", href: "#/matrix", label: "Matrix" },
  { id: "kanban", href: "#/kanban", label: "Kanban" },
  { id: "graph", href: "#/graph", label: "Dependencies" },
  { id: "map", href: "#/map", label: "Map" },
  { id: "docs", href: "#/docs", label: "Documents" },
];

// A task shows its status as a badge; an epic or a document shows its kind as text.
type Hit = { href: string; title: string; kind: string; status?: Status };

// The viewer filters the results itself; the Combobox receives them with filter={null}.
function searchHits(data: RoadmapData | null, query: string): Hit[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized || !data) return [];
  return [
    ...data.projects
      .filter((project) => project.name.toLowerCase().includes(normalized))
      .map((project) => ({ href: `#/project/${project.id}`, title: project.name, kind: "Project" })),
    ...data.tasks
      .filter((task) => matchesTask(task, normalized))
      .map((task) => ({ href: `#/task/${task.id}`, title: `${task.id} · ${task.title}`, kind: STATUS_LABEL[task.status], status: task.status })),
    ...data.epics
      .filter((epic) => `${epic.id} ${epic.title}`.toLowerCase().includes(normalized))
      .map((epic) => ({ href: `#/epic/${epic.id}`, title: `${epic.id} · ${epic.title}`, kind: "Epic" })),
    ...data.documents
      .filter((document) => `${document.title} ${document.path}`.toLowerCase().includes(normalized))
      .map((document) => ({ href: `#/doc/${document.path}`, title: document.title, kind: document.kind })),
  ].slice(0, 12);
}

function GlobalSearch({ data }: { data: RoadmapData | null }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const hits = useMemo(() => searchHits(data, query), [data, query]);

  // "/" anywhere outside a field focuses the search.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const tag = (document.activeElement as HTMLElement | null)?.tagName;
      if (event.key === "/" && !["INPUT", "SELECT", "TEXTAREA"].includes(tag ?? "")) {
        event.preventDefault();
        input.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <Combobox<Hit>
      items={hits}
      filter={null}
      value={null}
      inputValue={query}
      open={open && query.trim() !== ""}
      onOpenChange={setOpen}
      autoHighlight
      itemToStringLabel={(hit) => hit.title}
      onInputValueChange={(value) => {
        setQuery(value);
        setOpen(true);
      }}
      onValueChange={(hit) => {
        if (!hit) return;
        window.location.hash = hit.href;
        setQuery("");
        setOpen(false);
      }}
    >
      <ComboboxInput
        ref={input}
        type="search"
        aria-label="Search projects, tasks, epics, or documents"
        placeholder="Search projects, tasks, or documents"
        showTrigger={false}
        className="w-full"
      >
        <InputGroupAddon align="inline-end" className="hidden md:flex">
          <Kbd>/</Kbd>
        </InputGroupAddon>
      </ComboboxInput>
      <ComboboxContent>
        <ComboboxEmpty>Nothing found.</ComboboxEmpty>
        <ComboboxList>
          {(hit: Hit) => (
            <ComboboxItem key={hit.href} value={hit} className="justify-between gap-3 pr-2">
              <span className="min-w-0 truncate">{hit.title}</span>
              {hit.status ? (
                <span className="shrink-0">
                  <RoadmapStatus status={hit.status} />
                </span>
              ) : (
                <span className="shrink-0 text-muted-foreground">{hit.kind}</span>
              )}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}

export type Live = { text: string; ok: boolean };

export function Header({ tab, data, live }: { tab: string; data: RoadmapData | null; live: Live }) {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto grid max-w-screen-2xl grid-cols-[auto_1fr] items-center gap-x-3 gap-y-2 px-4 py-2 md:px-6 lg:grid-cols-[auto_auto_1fr]">
        <a href="#/" className="flex items-center gap-2 rounded-md" aria-label="Fradelli roadmap">
          <img src="/brand/fradelli-symbol-white.svg" alt="" width="32" height="32" />
          <span className="text-xs text-muted-foreground">roadmap</span>
        </a>
        <div className="flex min-w-0 items-center justify-end gap-3 lg:order-3">
          <div className="min-w-0 flex-1 sm:max-w-xs">
            <GlobalSearch data={data} />
          </div>
          <span role="status" aria-live="polite" className="hidden items-center gap-1.5 text-xs text-muted-foreground xl:inline-flex">
            <StatusIndicator tone={live.ok ? "success" : "destructive"} />
            {live.text}
          </span>
        </div>
        <nav aria-label="Roadmap sections" className="relative col-span-2 -mx-1 overflow-x-auto overflow-y-hidden lg:order-2 lg:col-span-1">
          <ul className="flex gap-1 px-1 py-1">
            {TABS.map((item) => (
              <li key={item.id}>
                <NavigationItem
                  href={item.href}
                  size="sm"
                  aria-current={item.id === tab ? "page" : undefined}
                  className="aria-[current=page]:bg-surface-interactive aria-[current=page]:text-foreground"
                >
                  {item.label}
                </NavigationItem>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p role="status" className="px-4 pb-1 text-xs text-muted-foreground xl:hidden">
        <span className="inline-flex items-center gap-1.5">
          <StatusIndicator tone={live.ok ? "success" : "destructive"} />
          {live.text}
        </span>
      </p>
    </header>
  );
}
