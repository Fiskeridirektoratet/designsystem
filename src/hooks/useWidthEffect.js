import { useEffect, useRef } from "react";

/**
 * A hook that causes rerenders if given ref dependecies change width
 */
function useWidthEffect(callback, refs) {
  const observerRef = useRef(null);
  const callbackRef = useRef(callback);

  useEffect(() => {
    observerRef.current = new ResizeObserver((entries) => {
      const widthsChanged = entries.some((entry) => {
        const prevWidth = entry.target.dataset.prevWidth;
        const currentWidth = entry.contentRect.width;
        entry.target.dataset.prevWidth = currentWidth;
        return prevWidth !== currentWidth.toString();
      });

      if (widthsChanged) {
        callbackRef.current();
      }
    });

    refs.forEach((ref) => {
      if (ref.current) {
        observerRef.current.observe(ref.current);
        ref.current.dataset.prevWidth = ref.current.offsetWidth;
      }
    });

    callbackRef.current();

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [refs]);
}

export default useWidthEffect;
