import createClient from "openapi-fetch";
import type { components, paths } from "./generated/board-api";

type ApiProblem = components["schemas"]["ApiProblem"];

export const client = createClient<paths>();

/** A refusal of the API, or `network_error` when no answer came. The pages choose the text by `code`. */
export class ApiError extends Error {
  constructor(
    readonly code: string,
    readonly retryAfterSeconds: number | null = null,
    /** The IDs of the items that cause the refusal. */
    readonly itemKeys: readonly string[] = [],
  ) {
    super(code);
    this.name = "ApiError";
  }
}

const sessionEndListeners = new Set<() => void>();

/** Calls the listener when the API refuses an operation because the session ended. Returns the unsubscribe function. */
export function onSessionEnd(listener: () => void): () => void {
  sessionEndListeners.add(listener);

  return () => sessionEndListeners.delete(listener);
}

type Answer<T> = { data?: T; error?: ApiProblem; response: Response };

/** Returns the data of an answer, or throws an `ApiError`. */
export async function readAnswer<T>(request: Promise<Answer<T>>): Promise<T> {
  let answer: Answer<T>;

  try {
    answer = await request;
  } catch {
    throw new ApiError("network_error");
  }

  if (answer.response.ok) {
    return answer.data as T;
  }

  // A proxy in front of the API can answer with a body that is not a problem.
  const code = answer.error?.code ?? "unexpected_answer";

  if (code === "invalid_session") {
    sessionEndListeners.forEach((listener) => listener());
  }

  throw new ApiError(code, Number(answer.response.headers.get("Retry-After")) || null, answer.error?.itemKeys ?? []);
}
