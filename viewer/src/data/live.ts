// Live data: loads /data.json and loads it again on every "change" from the server. The connection is the
// one that public/live.js opens before the bundle, which also reloads the page on "reload" and restarts.
import { useEffect, useState } from "react";
import type { RoadmapData } from "./types";

declare global {
  interface Window {
    roadmapEvents?: EventSource;
  }
}

export type LiveState = {
  data: RoadmapData | null;
  error: string | null;
  connected: boolean;
  // Set by the server when a manifest or bootstrap file changed and the viewer needs an install or restart.
  action: string | null;
};

export function useRoadmap(): LiveState {
  const [state, setState] = useState<LiveState>({ data: null, error: null, connected: false, action: null });

  useEffect(() => {
    const events = window.roadmapEvents ?? new EventSource("events");
    let disposed = false;

    async function load() {
      try {
        const response = await fetch("data.json", { cache: "no-store" });
        if (!response.ok) throw new Error(await response.text());
        const data = (await response.json()) as RoadmapData;
        if (!disposed) setState((previous) => ({ ...previous, data, error: null, connected: true }));
      } catch (error) {
        if (!disposed) setState((previous) => ({ ...previous, error: (error as Error).message }));
      }
    }

    const onChange = () => void load();
    const onError = () => setState((previous) => ({ ...previous, connected: false }));
    const onAction = (event: MessageEvent<string>) => {
      let text: string | null = null;
      try {
        text = (JSON.parse(event.data) as { message?: string }).message ?? null;
      } catch {
        // An empty or unexpected payload clears the notice.
      }
      setState((previous) => ({ ...previous, action: text }));
    };

    events.addEventListener("change", onChange);
    events.addEventListener("open", onChange);
    events.addEventListener("error", onError);
    events.addEventListener("action", onAction as EventListener);
    if (events.readyState === EventSource.OPEN) void load();

    return () => {
      disposed = true;
      events.removeEventListener("change", onChange);
      events.removeEventListener("open", onChange);
      events.removeEventListener("error", onError);
      events.removeEventListener("action", onAction as EventListener);
    };
  }, []);

  return state;
}
