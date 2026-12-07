import type { ReactNode } from "react";
import { useLayoutEffect, useRef } from "react";

import { IconWrapper } from "@fdir-react/components/assets";
import { ClosePanel, OpenPanel } from "@fdir-react/components/assets/icons/base";
import { isEmptyNode } from "@fdir-react/helpers/isEmptyNode.ts";
import { mobileDeviceWidth, tabletDeviceWidth } from "@fdir-react/helpers/mediaQueryConstants.ts";
import clsx from "clsx";

import type { CollapsiblePanelState } from "../../types";

import styles from "./TwoColumnLayout.module.scss";

export interface TwoColumnLayoutProps {
  a: ReactNode;
  b: ReactNode;
  collapsible?: CollapsiblePanelState;
  isSticky?: boolean;
}

export const TwoColumnLayout = ({
  a,
  b,
  collapsible,
  isSticky,
}: TwoColumnLayoutProps): ReactNode => {
  const hasB = !isEmptyNode(b);
  const isCollapsible = collapsible !== undefined;
  const isOpen = collapsible?.isOpen ?? false;

  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const content = contentRef.current;
    if (!content || !isCollapsible) {
      return;
    }

    const tabletQuery = window.matchMedia(
      `(min-width: ${mobileDeviceWidth + 1}px) and (max-width: ${tabletDeviceWidth}px)`,
    );

    const updateInert = (): void => {
      content.inert = tabletQuery.matches && !isOpen;
    };

    updateInert();
    tabletQuery.addEventListener("change", updateInert);

    return () => {
      tabletQuery.removeEventListener("change", updateInert);
      content.inert = false;
    };
  }, [isCollapsible, isOpen]);

  return (
    <div className={styles.root}>
      <div className={clsx(styles.columnA)}>{a}</div>
      <div
        className={clsx(
          hasB ? styles.columnB : styles.columnBEmpty,
          isOpen && styles["columnB--expanded"],
          isSticky && styles["columnB--sticky"],
        )}
      >
        {hasB && collapsible && (
          <button
            type="button"
            className={styles.columnB__header}
            aria-expanded={isOpen}
            aria-controls={"column-b-content"}
            aria-label={isOpen ? "Lukk sidepanel" : "Åpne sidepanel"}
            onClick={collapsible.onToggle}
          >
            <IconWrapper source={isOpen ? ClosePanel : OpenPanel} />
          </button>
        )}
        <div
          ref={contentRef}
          id={"column-b-content"}
          className={clsx(styles.columnB__content, isOpen && styles["columnB--expanded"])}
        >
          {b}
        </div>
      </div>
    </div>
  );
};
