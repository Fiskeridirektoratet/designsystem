import { useLayoutEffect, useState } from "react";

export default (el, requirements = []) => {
  const [width, setWidth] = useState(null);
  const [height, setHeight] = useState(null);

  useLayoutEffect(() => {
    const updateSize = () => {
      if (el.current) {
        setWidth(el.current.offsetWidth);
        setHeight(el.current.offsetHeight);
      } else if (el.innerWidth) {
        setWidth(el.innerWidth);
        setHeight(el.innerHeight);
      } else {
        setWidth(null);
        setHeight(null);
      }
    };

    window.addEventListener("resize", updateSize);
    updateSize();

    return () => window.removeEventListener("resize", updateSize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, requirements);

  return [width, height];
};
