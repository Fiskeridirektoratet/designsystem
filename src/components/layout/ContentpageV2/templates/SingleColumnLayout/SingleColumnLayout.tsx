import type { ReactNode } from "react";

import clsx from "clsx";

import styles from "./SingleColumnLayout.module.scss";

export interface SingleColumnLayoutProps {
  main: ReactNode;
}

export const SingleColumnLayout = ({ main }: SingleColumnLayoutProps): ReactNode => {
  return (
    <div className={styles.root}>
      <div className={clsx(styles.mainColumn)}>{main}</div>
    </div>
  );
};
