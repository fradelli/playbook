// Roadmap viewer page. Reads /data.json (built by scripts/build-roadmap-view.mjs through viewer/server.mjs)
// and draws it again whenever the server reports a file change over /events.
import { Alert, AlertDescription, AlertTitle } from "@fradelli/ui/alert";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@fradelli/ui/empty";
import { Spinner } from "@fradelli/ui/spinner";
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Header, type Live } from "./components/Header";
import { TaskTooltips } from "./components/pieces";
import { useRoadmap } from "./data/live";
import { RoadmapContext, type Roadmap, type ViewState } from "./lib/context";
import { createIndex } from "./lib/roadmap";
import { parseRoute, tabOf, useHash } from "./lib/route";
import { DocumentPage, DocumentsPage } from "./pages/Documents";
import { EpicPage } from "./pages/Epic";
import { KanbanPage } from "./pages/Kanban";
import { GraphPage } from "./pages/Graph";
import { MapPage } from "./pages/Map";
import { MatrixPage } from "./pages/Matrix";
import { NotFound } from "./pages/NotFound";
import { HomePage } from "./pages/Home";
import { ProjectPage } from "./pages/Project";
import { ProjectsPage } from "./pages/Projects";
import { TaskPage } from "./pages/Task";

function stored(key: string, fallback: string): string {
  try {
    return window.localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
}

function store(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Storage may be blocked; the filter then lasts only for this page load.
  }
}

const PAGES: Record<string, () => ReactNode> = {
  projects: ProjectsPage,
  project: ProjectPage,
  epic: EpicPage,
  matrix: MatrixPage,
  kanban: KanbanPage,
  map: MapPage,
  graph: GraphPage,
  task: TaskPage,
  docs: DocumentsPage,
  doc: DocumentPage,
};

export function App() {
  const { data, error, connected, action } = useRoadmap();
  const hash = useHash();
  const route = useMemo(() => parseRoute(hash), [hash]);
  const index = useMemo(() => (data ? createIndex(data) : null), [data]);
  const main = useRef<HTMLElement>(null);
  const lastRoute = useRef<string | null>(null);
  const [view, setView] = useState<ViewState>(() => ({
    project: stored("roadmap.project", "all"),
    matrix: { epic: "all", query: "", onlyReady: false, showFinal: true, lane: "epic" },
    kanban: { epic: "all", query: "", onlyReady: false, showFinal: false, lane: "epic" },
    docs: { kind: "all", query: "" },
  }));

  // A stored project that no longer exists falls back to every project.
  const project = view.project !== "all" && index && !index.projectsById.has(view.project) ? "all" : view.project;

  const roadmap: Roadmap | null = useMemo(() => {
    if (!data || !index) return null;
    return {
      data,
      index,
      route,
      view: { ...view, project },
      setView,
      setProject: (next: string) => {
        store("roadmap.project", next);
        setView((current) => {
          const changed = { ...current, project: next };
          // An epic from another project would hide every task.
          for (const page of ["matrix", "kanban"] as const) {
            if (next !== "all" && index.epicsById.get(current[page].epic)?.project !== next) {
              changed[page] = { ...current[page], epic: "all" };
            }
          }
          return changed;
        });
      },
    };
  }, [data, index, route, view, project]);

  // A new route scrolls to its anchor or to the top, and names the browser tab after the page heading.
  const routeKey = `${route.raw}?${route.anchor ?? ""}`;
  useLayoutEffect(() => {
    if (!roadmap || routeKey === lastRoute.current) return;
    lastRoute.current = routeKey;
    if (route.anchor) document.getElementById(route.anchor)?.scrollIntoView({ block: "start" });
    else window.scrollTo(0, 0);
    if (document.activeElement?.closest("nav[aria-label='Roadmap sections']")) main.current?.focus({ preventScroll: true });
  }, [roadmap, routeKey, route.anchor]);

  useEffect(() => {
    const heading = main.current?.querySelector("h1")?.textContent;
    document.title = heading ? `${heading} · Fradelli roadmap` : "Roadmap · Fradelli";
  });

  const live: Live = data
    ? {
        text: `${connected ? "live" : "offline: run npm run roadmap:view"} · ${new Date(data.generatedAt).toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })}${data.commit ? ` · ${data.commit}` : ""}`,
        ok: connected,
      }
    : { text: connected ? "connecting" : "offline: run npm run roadmap:view", ok: false };

  const [kind] = route.path;
  let page: ReactNode;
  if (error && !data) {
    page = (
      <Empty className="border">
        <EmptyHeader>
          <EmptyTitle>
            <h1>Could not read the roadmap</h1>
          </EmptyTitle>
          <EmptyDescription>{error}</EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  } else if (!roadmap) {
    page = (
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Spinner aria-label="Loading the roadmap" />
        Loading the roadmap…
      </div>
    );
  } else {
    const Page = kind === undefined ? HomePage : PAGES[kind];
    page = (
      <RoadmapContext.Provider value={roadmap}>
        <TaskTooltips>{Page ? <Page /> : <NotFound what={`The page ${route.raw}`} />}</TaskTooltips>
      </RoadmapContext.Provider>
    );
  }

  return (
    <>
      <Header tab={tabOf(kind)} data={data} live={live} />
      <main ref={main} id="main" tabIndex={-1} className="mx-auto max-w-screen-2xl px-4 py-6 outline-none md:px-6">
        {action ? (
          <Alert variant="warning" className="mb-4">
            <AlertTitle>The viewer needs an action</AlertTitle>
            <AlertDescription>{action}</AlertDescription>
          </Alert>
        ) : null}
        {page}
      </main>
    </>
  );
}
