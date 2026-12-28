import { Alert, AlertDescription } from "@fradelli/ui/alert";
import { NavigationItem } from "@fradelli/ui/navigation-item";
import { PendingButton } from "@fradelli/ui/pending-button";
import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router";
import { useSession } from "@/features/session/session-context";
import { getErrorMessage, isRoleAllowed } from "@/features/session/session.utils";
import { NAVIGATION } from "./app-layout.constants";

export function AppLayout() {
  const { state, signOutAndForget } = useSession();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (state.status !== "signed-in") {
    return null;
  }

  const { displayName, role } = state.session;

  const endSession = async () => {
    setIsSigningOut(true);
    setError(null);

    try {
      await signOutAndForget();
    } catch (failure) {
      setError(getErrorMessage(failure));
      setIsSigningOut(false);
    }
  };

  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:rounded-md focus:bg-surface-elevated focus:p-3"
      >
        Skip to content
      </a>
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-screen-2xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2 md:px-6">
          <Link to="/" aria-label="Fradelli board, home" className="rounded-md">
            <img src="/fradelli-symbol-white.svg" alt="" width="32" height="32" />
          </Link>
          <div className="flex min-w-0 flex-1 items-center justify-end gap-3 md:order-last">
            <span className="min-w-0 truncate text-sm text-muted-foreground">{displayName}</span>
            <PendingButton
              variant="outline"
              pending={isSigningOut}
              pendingLabel="Signing out"
              onClick={() => void endSession()}
            >
              Sign out
            </PendingButton>
          </div>
          <nav aria-label="Pages" className="w-full md:w-auto">
            <ul className="flex flex-wrap gap-1">
              {NAVIGATION.filter((entry) => isRoleAllowed(role, entry.minimumRole)).map((entry) => (
                <li key={entry.to}>
                  <NavigationItem asChild>
                    <NavLink to={entry.to} end={entry.to === "/"}>
                      {entry.label}
                    </NavLink>
                  </NavigationItem>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
      <main id="content" tabIndex={-1} className="mx-auto max-w-screen-2xl px-4 py-6 outline-none md:px-6">
        {error && (
          <Alert role="alert" variant="destructive" className="mb-6">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        <Outlet />
      </main>
    </>
  );
}
