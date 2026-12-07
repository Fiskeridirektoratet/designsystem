import type { ReactNode } from "react";

import { isEmptyNode } from "@fdir-react/helpers/isEmptyNode.ts";
import clsx from "clsx";

import styles from "./OverviewLayout.module.scss";

export interface OverviewLayoutProps {
  a: ReactNode;
  b: ReactNode;
}

export const OverviewLayout = ({ a, b }: OverviewLayoutProps): ReactNode => {
  return (
    <div className={clsx(styles.root, isEmptyNode(a) && styles["root--reverse"])}>
      <div className={clsx(!isEmptyNode(a) ? styles.columnA : styles.columnAEmpty)}>{a}</div>
      <div className={clsx(styles.columnB, isEmptyNode(a) && styles["columnB--left-align"])}>
        {b}
      </div>
    </div>
  );
};
