import type { ReactNode } from "react";
import React, { useState } from "react";

import { DetailExceptionOperationalPlan } from "@fdir-react/components/layout/ContentpageV2/templates/DetailExceptionOperationalPlan/DetailExceptionOperationalPlan";
import { OverviewLayout } from "@fdir-react/components/layout/ContentpageV2/templates/OverviewLayout/OverviewLayout.tsx";
import { SingleColumnLayout } from "@fdir-react/components/layout/ContentpageV2/templates/SingleColumnLayout/SingleColumnLayout.tsx";
import { PageIntro } from "@fdir-react/components/layout/PageIntro/PageIntro";
import { isEmptyNode } from "@fdir-react/helpers/isEmptyNode.ts";
import clsx from "clsx";

import type { ContentpageV2Props, LayoutConfig } from "./types";

import styles from "./ContentpageV2.module.scss";
import { TwoColumnLayout } from "./templates/TwoColumnLayout/TwoColumnLayout";
import { useCollapsiblePanel } from "./useCollapsiblePanel";

const resolveActiveLayout = (
  props: ContentpageV2Props,
  activeTab: number,
): LayoutConfig | undefined => {
  if (props.tabs !== undefined) {
    return props.tabs.find((_, index) => index === activeTab)?.layout;
  }
  return props.layout;
};

interface TemplateRendererProps {
  layout: LayoutConfig;
}

const TemplateRenderer = ({ layout }: TemplateRendererProps): ReactNode => {
  const { panelRef, collapsibleState, isSticky } = useCollapsiblePanel();

  switch (layout.template) {
    case "two-column":
      return (
        <div ref={panelRef}>
          <TwoColumnLayout
            a={layout.content.a}
            b={layout.content.b}
            collapsible={collapsibleState}
            isSticky={isSticky}
          />
        </div>
      );
    case "overview":
      return <OverviewLayout a={layout.content.a} b={layout.content.b} />;
    case "detail-exception-operational-plan":
      return (
        <div ref={panelRef}>
          <DetailExceptionOperationalPlan
            header={layout.content.header}
            a={layout.content.a}
            b={layout.content.b}
            collapsible={collapsibleState}
            isSticky={isSticky}
          />
        </div>
      );
    case "single-column":
      return <SingleColumnLayout main={layout.content.main} />;
  }
};

export const ContentpageV2 = (props: ContentpageV2Props): React.JSX.Element => {
  const { title, category, description, breadcrumb, useAnchorTabs } = props;

  const hasTabs = props.tabs !== undefined;

  const [internalActiveTab, setInternalActiveTab] = useState<number>(props.activeTab ?? 0);

  const activeTab = props.activeTab ?? internalActiveTab;

  const handleTabSelected = (tabIndex: number): void => {
    setInternalActiveTab(tabIndex);
    props.onTabSelected?.(tabIndex);
  };

  const activeLayout = resolveActiveLayout(props, activeTab);

  const hasEmptyOverview =
    activeLayout?.template === "overview" && isEmptyNode(activeLayout.content.a);

  return (
    <div className={styles.root}>
      <PageIntro
        title={title}
        category={category}
        breadcrumb={breadcrumb}
        description={description}
        tabs={hasTabs ? props.tabs?.map((entry) => entry.tab) : undefined}
        activeTab={activeTab}
        onTabSelected={handleTabSelected}
        useAnchorTabs={useAnchorTabs}
      />
      <div className={clsx(styles.content, hasEmptyOverview && styles["content--gray-background"])}>
        {activeLayout !== undefined && <TemplateRenderer layout={activeLayout} />}
      </div>
    </div>
  );
};
