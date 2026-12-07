import React from "react";

import type { BackLinkProps, TabOptions } from "@fdir-react/components/navigation";

import { Typography } from "@fdir-react/components/data-presentation";
import { BackLink, TabView } from "@fdir-react/components/navigation";

import styles from "./PageIntro.module.scss";

export interface PageIntroProps {
  title: string;
  category?: string;
  breadcrumb?: BackLinkProps;
  description?: string;
  caseworker?: string;
  tabs?: TabOptions[];
  activeTab?: number;
  onTabSelected?: (tabKey: number) => void;
  useAnchorTabs?: boolean;
}

export const PageIntro = (props: PageIntroProps): React.JSX.Element => {
  const {
    title,
    category,
    breadcrumb,
    description,
    tabs,
    activeTab,
    onTabSelected,
    useAnchorTabs,
  } = props;

  return (
    <div className={styles.root} id="pageIntro">
      <div className={styles.inner}>
        {breadcrumb && (
          <BackLink
            linkLabel={breadcrumb?.linkLabel}
            href={breadcrumb.href}
            onClick={breadcrumb.onClick}
            currentPageLabel={breadcrumb?.currentPageLabel ?? category}
          />
        )}
        {category && !breadcrumb && <span className={styles.category}>{category}</span>}
        <Typography variant="h1" marginAfter="small" marginBefore="x-small">
          {title}
        </Typography>
        {description && (
          <Typography variant="description" marginBefore="none" marginAfter="x-large">
            {description}
          </Typography>
        )}
        {tabs !== undefined && (
          <TabView
            activeTab={activeTab ?? 0}
            setActiveTab={onTabSelected ?? (() => {})}
            tabs={tabs}
            useAnchorTabs={useAnchorTabs}
          />
        )}
      </div>
    </div>
  );
};
