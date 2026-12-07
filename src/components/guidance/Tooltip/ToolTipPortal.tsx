import type { ReactNode } from "react";
import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import "./ToolTipPortal.scss";
import useIsClient from "@fdir-react/hooks/useIsClient";

type ToolTipPortalProps = {
  children: ReactNode;
  target?: HTMLElement;
};

export const ToolTipPortal: React.FC<ToolTipPortalProps> = ({
  children,
  target = document.body,
}) => {
  const isClient = useIsClient();
  const [position, setPosition] = useState({ x: -100, y: -300 });
  const portalRef = useRef(null);

  const handleMouseMove = (event: { clientX: number; clientY: number }) => {
    setPosition({ x: event.clientX, y: event.clientY });
  };

  useEffect(() => {
    if (!isClient) {
      return () => {};
    }
    const targetElement = target || document.body;
    if (targetElement) {
      targetElement.addEventListener("mousemove", handleMouseMove);
    }

    return () => {
      if (targetElement) {
        targetElement.removeEventListener("mousemove", handleMouseMove);
      }
    };
  }, [target, isClient]);

  if (!isClient) {
    return null;
  }

  return createPortal(
    <div
      id="tooltip-portal"
      ref={portalRef}
      style={{
        top: position.y,
        left: position.x,
      }}
    >
      {children}
    </div>,
    target,
  );
};
