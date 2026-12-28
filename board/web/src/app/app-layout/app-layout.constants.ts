import type { Role } from "@/api/session";

type NavigationEntry = { to: string; label: string; minimumRole: Role };

/** The pages that exist, in the order of the navigation. */
export const NAVIGATION: readonly NavigationEntry[] = [
  { to: "/work", label: "Work", minimumRole: "reader" },
  { to: "/administration", label: "Administration", minimumRole: "admin" },
];
