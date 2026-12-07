import { useLayoutEffect, useState } from "react";

export default (ref, requirements) => {
  const [ctx, setCtx] = useState(null);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useLayoutEffect(() => {
    if (ref.current) {
      const canvas = ref.current;
      setCtx(canvas.getContext("2d"));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, requirements);

  return [ctx];
};
