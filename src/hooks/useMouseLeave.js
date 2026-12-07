import { useLayoutEffect, useState } from "react";

export default (el = window, requirements = [], callback) => {
  const [element, setElement] = useState(null);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useLayoutEffect(() => {
    if (el.current) {
      setElement(el.current);
    } else if (el) {
      setElement(el);
    }
  });

  useLayoutEffect(() => {
    if (element) {
      const onLeave = () => {
        callback();
      };

      element.addEventListener("mouseleave", onLeave);

      return () => element.removeEventListener("mouseleave", onLeave);
    }
    return () => {};
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [element].concat(requirements));
};
