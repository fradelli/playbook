// Hash routes: #/ · #/projects · #/project/kaizen · #/epic/KZ-E06 · #/matrix · #/kanban · #/map · #/task/KZ-E06-T26 · #/docs · #/doc/<path>
// Query: ?a=<anchor> on any page; Projects keeps its project there, and the home its filters (?project=…&status=…&priority=…&q=…).
import { useSyncExternalStore } from "react";

export type Route = { anchor: string | null; path: string[]; query: URLSearchParams; raw: string };

export function parseRoute(hash: string): Route {
  const [path, query] = (hash || "#/").replace(/^#/, "").split("?");
  const params = new URLSearchParams(query ?? "");
  return {
    anchor: params.get("a"),
    path: path.split("/").filter(Boolean).map(decodeURIComponent),
    query: params,
    raw: path || "/",
  };
}

// A link to an anchor of the page at `page`, the path part of a route (Route.raw).
export const anchorHref = (page: string, anchor: string) => `#${page}?a=${encodeURIComponent(anchor)}`;

// A link to the current route with some query values changed. An empty value removes the key.
export function queryHref(route: Route, changes: Record<string, string>): string {
  const params = new URLSearchParams(route.query);
  for (const [key, value] of Object.entries(changes)) {
    if (value) params.set(key, value);
    else params.delete(key);
  }
  const query = params.toString();
  return `#${route.raw}${query ? `?${query}` : ""}`;
}

// Replaces query values of the current route without adding a history entry. An empty value removes the key.
export function replaceQuery(route: Route, changes: Record<string, string>) {
  window.location.replace(queryHref(route, changes));
}

const subscribe = (onChange: () => void) => {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
};

export function useHash(): string {
  return useSyncExternalStore(subscribe, () => window.location.hash);
}

// The header tab of a route.
export function tabOf(kind: string | undefined): string {
  if (kind === "projects" || kind === "matrix" || kind === "kanban" || kind === "map" || kind === "graph") return kind;
  if (kind === "docs" || kind === "doc") return "docs";
  // Project, epic, and task pages sit under Projects, as their breadcrumb says.
  if (kind === "project" || kind === "epic" || kind === "task") return "projects";
  return "home";
}
