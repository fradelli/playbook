import { useCallback, useEffect, useState } from "react";

type Answer<T> = { load: () => Promise<T>; revision: number; data: T | null; error: unknown };

/**
 * Loads data when the component opens and when `load` or `revision` changes, so `load` needs `useCallback`. While a new
 * answer is on its way, `data` keeps the previous one, and `isStale` says that it answers another question.
 */
export function useRequest<T>(load: () => Promise<T>, revision = 0) {
  const [answer, setAnswer] = useState<Answer<T> | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let isCurrent = true;

    load().then(
      (data) => isCurrent && setAnswer({ load, revision, data, error: null }),
      (error: unknown) => isCurrent && setAnswer({ load, revision, data: null, error }),
    );

    return () => {
      isCurrent = false;
    };
  }, [load, revision, attempt]);

  const retry = useCallback(() => {
    setAnswer(null);
    setAttempt((count) => count + 1);
  }, []);

  const isStale = answer !== null && answer.load !== load;
  const isLoading = answer?.load !== load || answer.revision !== revision;

  return { data: answer?.data ?? null, error: isLoading ? null : answer.error, isLoading, isStale, retry };
}
