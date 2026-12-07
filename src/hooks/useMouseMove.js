import { useLayoutEffect, useState } from "react";

export default (el = window, requirements = []) => {
  const [x, setX] = useState(null);
  const [y, setY] = useState(null);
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
      const handleMove = (e) => {
        const rect = el.getBoundingClientRect();

        setX(e.clientX - rect.left);
        setY(e.clientY - rect.top);
      };

      element.addEventListener("mousemove", handleMove);

      return () => element.removeEventListener("mousemove", handleMove);
    }
    return () => {};
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [element].concat(requirements));

  return [x, y];
};
