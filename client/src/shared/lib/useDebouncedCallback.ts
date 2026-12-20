import { useCallback, useEffect, useRef } from "react";

const DEFAULT_DELAY_MS = 400;

export function useDebouncedCallback<TArgs extends unknown[]>(callback: (...args: TArgs) => void, delay = DEFAULT_DELAY_MS) {
  const callbackRef = useRef(callback);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    callbackRef.current = callback;
  });

  useEffect(
    () => () => {
      clearTimeout(timerRef.current);
    },
    [],
  );

  const cancel = useCallback(() => {
    clearTimeout(timerRef.current);
  }, []);

  const run = useCallback(
    (...args: TArgs) => {
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        callbackRef.current(...args);
      }, delay);
    },
    [delay],
  );

  return { run, cancel };
}
