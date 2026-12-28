import { type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ApiError, onSessionEnd } from "@/api/client";
import { getSession, setPassword, signIn, signOut } from "@/api/session";
import { SessionContext, type SessionState } from "./session-context";

// The page cannot read the session cookie. This mark, without any secret, tells an expired session from a first visit.
const SIGNED_IN_MARK = "board.signed-in";

const isSessionEnd = (error: unknown) => error instanceof ApiError && error.code === "invalid_session";

/** Holds the session of the user, and notices when it ends. */
export function SessionProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<SessionState>({ status: "loading" });
  // An answer that arrives after a newer action, such as a sign-out, is ignored.
  const latestAction = useRef(0);

  const forget = useCallback(() => {
    latestAction.current += 1;
    localStorage.removeItem(SIGNED_IN_MARK);
    setState({ status: "signed-out", hasEnded: false });
  }, []);

  const load = useCallback(() => {
    const action = ++latestAction.current;

    return getSession().then(
      (session) => {
        if (action === latestAction.current) {
          localStorage.setItem(SIGNED_IN_MARK, "yes");
          setState({ status: "signed-in", session });
        }
      },
      (error: unknown) => {
        // onSessionEnd already handled the end of the session. Another failure keeps the page that is open.
        if (action === latestAction.current && !isSessionEnd(error)) {
          setState((current) => (current.status === "signed-in" ? current : { status: "unavailable" }));
        }
      },
    );
  }, []);

  useEffect(
    () =>
      onSessionEnd(() => {
        const wasSignedIn = localStorage.getItem(SIGNED_IN_MARK) !== null;
        localStorage.removeItem(SIGNED_IN_MARK);
        setState((current) =>
          current.status === "signed-out"
            ? current
            : { status: "signed-out", hasEnded: wasSignedIn || current.status === "signed-in" },
        );
      }),
    [],
  );

  useEffect(() => {
    void load();
  }, [load]);

  const isSignedIn = state.status === "signed-in";

  // The session can end, or the role can change, while the page is in the background.
  useEffect(() => {
    if (!isSignedIn) {
      return;
    }

    const loadWhenVisible = () => {
      if (document.visibilityState === "visible") {
        void load();
      }
    };

    document.addEventListener("visibilitychange", loadWhenVisible);

    return () => document.removeEventListener("visibilitychange", loadWhenVisible);
  }, [isSignedIn, load]);

  const value = useMemo(
    () => ({
      state,
      signInAndLoad: async (username: string, password: string) => {
        await signIn(username, password);
        await load();
      },
      signOutAndForget: async () => {
        try {
          await signOut();
        } catch (error) {
          if (!isSessionEnd(error)) {
            throw error;
          }
        }

        forget();
      },
      setPasswordAndReload: async (token: string, password: string) => {
        await setPassword(token, password);
        // The link ended the sessions of its account, which can be the one in use.
        forget();
        await load();
      },
      reload: () => {
        setState({ status: "loading" });
        void load();
      },
    }),
    [state, load, forget],
  );

  return <SessionContext value={value}>{children}</SessionContext>;
}
