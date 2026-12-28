import { createContext, use } from "react";
import type { Session } from "@/api/session";

export type SessionState =
  | { status: "loading" | "unavailable" }
  | { status: "signed-in"; session: Session }
  | { status: "signed-out"; hasEnded: boolean };

export type SessionContextValue = {
  state: SessionState;
  signInAndLoad: (username: string, password: string) => Promise<void>;
  signOutAndForget: () => Promise<void>;
  setPasswordAndReload: (token: string, password: string) => Promise<void>;
  reload: () => void;
};

export const SessionContext = createContext<SessionContextValue | null>(null);

export function useSession(): SessionContextValue {
  const value = use(SessionContext);

  if (!value) {
    throw new Error("useSession needs a SessionProvider.");
  }

  return value;
}
