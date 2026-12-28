import type { ReactNode } from "react";
import { useSession } from "@/features/session/session-context";
import { isRoleAllowed } from "@/features/session/session.utils";
import { ItemChangesProvider } from "@/features/work/item-changes/item-changes-provider";

/** Lets the page inside it change items, when the role allows it. The API refuses the other ones anyway. */
export function WorkChanges({ children }: { children: ReactNode }) {
  const { state } = useSession();
  const canChange = state.status === "signed-in" && isRoleAllowed(state.session.role, "member");

  return <ItemChangesProvider canChange={canChange}>{children}</ItemChangesProvider>;
}
