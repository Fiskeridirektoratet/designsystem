import { useEffect, useRef } from "react";

/**
 * A hook that causes rerenders if given ref dependecies scroll
 */
function useScrollEffect(callback, refs) {
  const callbackRef = useRef(callback);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPositionsChanged = refs.some((ref) => {
        if (ref.current) {
          const prevScrollTop = ref.current.dataset.prevScrollTop;
          const currentScrollTop = ref.current.scrollTop;
          ref.current.dataset.prevScrollTop = currentScrollTop;

          const prevScrollLeft = ref.current.dataset.prevScrollLeft;
          const currentScrollLeft = ref.current.scrollLeft;
          ref.current.dataset.prevScrollLeft = currentScrollLeft;

          const topChanged = prevScrollTop !== currentScrollTop.toString();
          const leftChanged = prevScrollLeft !== currentScrollLeft.toString();

          return topChanged || leftChanged;
        }
        return false;
      });

      if (scrollPositionsChanged) {
        callbackRef.current();
      }
    };

    refs.forEach((ref) => {
      if (ref.current) {
        ref.current.addEventListener("scroll", handleScroll);
        ref.current.dataset.prevScrollTop = ref.current.scrollTop;
        ref.current.dataset.prevScrollLeft = ref.current.scrollLeft;
      }
    });

    callbackRef.current();

    return () => {
      refs.forEach((ref) => {
        if (ref.current) {
          ref.current.removeEventListener("scroll", handleScroll);
        }
      });
    };
  }, [refs]);
}

export default useScrollEffect;
