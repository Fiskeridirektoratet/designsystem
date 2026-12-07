import type { ReactNode } from "react";

import type { CollapsiblePanelState } from "../../types";

import { TwoColumnLayout } from "../TwoColumnLayout/TwoColumnLayout";
import styles from "./DetailExceptionOperationalPlan.module.scss";

export interface DetailExceptionOperationalPlanProps {
  header?: ReactNode;
  a: ReactNode;
  b: ReactNode;
  collapsible?: CollapsiblePanelState;
  isSticky?: boolean;
}

export const DetailExceptionOperationalPlan = ({
  header,
  a,
  b,
  collapsible,
  isSticky,
}: DetailExceptionOperationalPlanProps): ReactNode => (
  <div className={styles.root}>
    {header && (
      <div className={styles["header-border"]}>
        <div className={styles.header}>{header}</div>
      </div>
    )}
    <TwoColumnLayout a={a} b={b} collapsible={collapsible} isSticky={isSticky} />
  </div>
);
