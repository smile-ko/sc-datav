import { useEffect, useRef } from "react";

export function useDebounceEffect(
  effect: () => void | (() => void),
  deps: unknown[],
  delay: number
) {
  const cleanupRef = useRef<void | (() => void)>(null);

  useEffect(() => {
    const handler = setTimeout(() => {
      // Kích hoạt side effect
      cleanupRef.current = effect();
    }, delay);

    return () => {
      clearTimeout(handler);
      // Thực thi cleanup của effect trước
      if (cleanupRef.current) {
        cleanupRef.current();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, delay]);
}
