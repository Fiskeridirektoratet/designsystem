import { useEffect, useRef } from "react";

/**
 * A hook that rerenders if given ref dependecies change height
 */
function useHeightEffect(callback, refs) {
  const observerRef = useRef(null);
  const callbackRef = useRef(callback);

  useEffect(() => {
    observerRef.current = new ResizeObserver((entries) => {
      const heightsChanged = entries.some((entry) => {
        const prevHeight = entry.target.dataset.prevHeight;
        const currentHeight = entry.contentRect.height;
        entry.target.dataset.prevHeight = currentHeight;
        return prevHeight !== currentHeight.toString();
      });

      if (heightsChanged) {
        callbackRef.current();
      }
    });

    refs.forEach((ref) => {
      if (ref.current) {
        observerRef.current.observe(ref.current);
        ref.current.dataset.prevHeight = ref.current.offsetHeight;
      }
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [refs]);
}

export default useHeightEffect;
