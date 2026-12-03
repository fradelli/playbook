// Hash routes: #/ · #/epic/KZ-E06 · #/matrix · #/kanban · #/map · #/task/KZ-E06-T26 · #/docs · #/doc/<path> · ?a=<anchor>
import { useSyncExternalStore } from "react";

export type Route = { anchor: string | null; path: string[]; raw: string };

export function parseRoute(hash: string): Route {
  const [path, query] = (hash || "#/").replace(/^#/, "").split("?");
  return {
    anchor: new URLSearchParams(query ?? "").get("a"),
    path: path.split("/").filter(Boolean).map(decodeURIComponent),
    raw: path || "/",
  };
}

export const anchorHref = (route: Route, anchor: string) => `#${route.raw}?a=${encodeURIComponent(anchor)}`;

const subscribe = (onChange: () => void) => {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
};

export function useHash(): string {
  return useSyncExternalStore(subscribe, () => window.location.hash);
}

// The header tab of a route.
export function tabOf(kind: string | undefined): string {
  if (kind === "matrix" || kind === "kanban" || kind === "map") return kind;
  if (kind === "docs" || kind === "doc") return "docs";
  return "overview";
}
