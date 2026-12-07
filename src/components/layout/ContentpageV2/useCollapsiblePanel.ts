import { useState, useRef, useEffect, useEffectEvent } from "react";
import type { RefObject } from "react";

import type { CollapsiblePanelState } from "./types";

export interface UseCollapsiblePanelOptions {
  onClose?: () => void;
}

export interface UseCollapsiblePanelResult {
  panelRef: RefObject<HTMLDivElement | null>;
  collapsibleState: CollapsiblePanelState;
  isSticky: boolean;
}

export const useCollapsiblePanel = (
  options: UseCollapsiblePanelOptions = {},
): UseCollapsiblePanelResult => {
  const { onClose } = options;
  const [isOpen, setIsOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const handleClose = (): void => {
    setIsOpen(false);
    onClose?.();
  };

  const onDismiss = useEffectEvent((): void => handleClose());

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleClickOutside = (event: MouseEvent): void => {
      if (
        panelRef.current &&
        event.target instanceof Node &&
        !panelRef.current.contains(event.target)
      ) {
        onDismiss();
      }
    };

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        onDismiss();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    const calculateStickyPoint = (): number => {
      const header = document.querySelector("#pageIntro");
      if (!header) {
        return 0;
      }
      return header.getBoundingClientRect().bottom + window.scrollY;
    };

    let stickyPoint = calculateStickyPoint();

    const handleScroll = (): void => {
      setIsSticky(window.scrollY >= stickyPoint);
    };

    const handleResize = (): void => {
      stickyPoint = calculateStickyPoint();
      setIsSticky(window.scrollY >= stickyPoint);
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const collapsibleState: CollapsiblePanelState = {
    isOpen,
    onOpen: () => setIsOpen(true),
    onClose: handleClose,
    onToggle: () => (isOpen ? handleClose() : setIsOpen(true)),
  };

  return {
    panelRef,
    collapsibleState,
    isSticky,
  };
};
