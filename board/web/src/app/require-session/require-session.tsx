import { Button } from "@fradelli/ui/button";
import { Spinner } from "@fradelli/ui/spinner";
import { Navigate, Outlet, useLocation } from "react-router";
import { PageMessage } from "@/components/shared/page-message/page-message";
import { useSession } from "@/features/session/session-context";
import { getSignInAddress } from "@/features/session/session.utils";

/** Shows the pages inside it only to a signed-in user. Everyone else goes to the sign-in page and comes back. */
export function RequireSession() {
  const { state, reload } = useSession();
  const { pathname, search, hash } = useLocation();

  switch (state.status) {
    case "signed-in":
      return <Outlet />;
    case "signed-out":
      return <Navigate to={getSignInAddress(pathname + search + hash)} replace />;
    case "loading":
      return (
        <main className="grid min-h-svh place-items-center">
          <Spinner aria-label="Opening the board" />
        </main>
      );
    case "unavailable":
      return (
        <main className="grid min-h-svh place-items-center">
          <PageMessage title="The board did not answer" description="Check your connection and try again.">
            <Button onClick={reload}>Try again</Button>
          </PageMessage>
        </main>
      );
  }
}
