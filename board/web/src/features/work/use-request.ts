import { useCallback, useEffect, useState } from "react";

type Answer<T> = { load: () => Promise<T>; data: T | null; error: unknown };

/**
 * Loads data when the component opens and when `load` changes, so `load` needs `useCallback`. While a new answer is on
 * its way, `data` keeps the previous one.
 */
export function useRequest<T>(load: () => Promise<T>) {
  const [answer, setAnswer] = useState<Answer<T> | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let isCurrent = true;

    load().then(
      (data) => isCurrent && setAnswer({ load, data, error: null }),
      (error: unknown) => isCurrent && setAnswer({ load, data: null, error }),
    );

    return () => {
      isCurrent = false;
    };
  }, [load, attempt]);

  const retry = useCallback(() => {
    setAnswer(null);
    setAttempt((count) => count + 1);
  }, []);

  return {
    data: answer?.data ?? null,
    error: answer?.load === load ? answer.error : null,
    isLoading: answer?.load !== load,
    retry,
  };
}
