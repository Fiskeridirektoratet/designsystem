import type { RefObject } from "react";
import { useEffect } from "react";

interface HasContains {
  contains: (something: EventTarget | null) => boolean;
}

function useClickOutside(
  ref: RefObject<HasContains | null> | null,
  handler: (event: MouseEvent | TouchEvent) => void,
) {
  useEffect(() => {
    const listener = (event: MouseEvent | TouchEvent) => {
      if (!ref) {
        return;
      }

      if (!ref.current || ref.current.contains(event.target)) {
        return;
      }
      handler(event);
    };

    document.addEventListener("mousedown", listener);
    document.addEventListener("touchstart", listener);

    return () => {
      document.removeEventListener("mousedown", listener);
      document.removeEventListener("touchstart", listener);
    };
  }, [ref, handler]);
}

export default useClickOutside;
