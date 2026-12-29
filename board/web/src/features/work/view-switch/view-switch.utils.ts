/** Each view shows the same filters in another layout. */
export type WorkView = "now" | "board" | "list" | "map";

/** The first one is what Work opens. */
export const VIEWS: readonly { value: WorkView; label: string }[] = [
  { value: "now", label: "Now" },
  { value: "board", label: "Board" },
  { value: "list", label: "List" },
  { value: "map", label: "Map" },
];

export const readView = (address: URLSearchParams): WorkView =>
  VIEWS.find(({ value }) => value === address.get("view"))?.value ?? "now";

/** Returns the address of another view with everything else that it had. */
export function getViewAddress(address: URLSearchParams, view: WorkView): string {
  const next = new URLSearchParams(address);

  if (view === "now") {
    next.delete("view");
  } else {
    next.set("view", view);
  }

  return next.size > 0 ? `/work?${next}` : "/work";
}
