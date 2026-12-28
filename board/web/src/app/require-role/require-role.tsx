import { Outlet } from "react-router";
import type { Role } from "@/api/session";
import { PageMessage } from "@/components/shared/page-message/page-message";
import { useSession } from "@/features/session/session-context";
import { isRoleAllowed } from "@/features/session/session.utils";

/** Explains a page that the role does not allow. The API refuses its operations anyway. */
export function RequireRole({ minimum }: { minimum: Role }) {
  const { state } = useSession();

  return state.status === "signed-in" && isRoleAllowed(state.session.role, minimum) ? (
    <Outlet />
  ) : (
    <PageMessage title="Your account cannot open this page" description="Ask an administrator for access." />
  );
}
