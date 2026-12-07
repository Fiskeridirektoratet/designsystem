import type { ReactNode } from "react";

import type { PageIntroProps } from "@fdir-react/components/layout/PageIntro/PageIntro.tsx";
import type { TabOptions } from "@fdir-react/components/navigation";

export interface TwoColumnContent {
  a: ReactNode;
  b: ReactNode;
}

export interface OverviewContent {
  a: ReactNode;
  b: ReactNode;
}

export interface SingleColumnContent {
  main: ReactNode;
}

export interface DetailExceptionOperationalPlanContent {
  header?: ReactNode;
  a: ReactNode;
  b: ReactNode;
}

export type LayoutConfig =
  | {
      template: "two-column";
      content: TwoColumnContent;
    }
  | {
      template: "overview";
      content: OverviewContent;
    }
  | {
      template: "detail-exception-operational-plan";
      content: DetailExceptionOperationalPlanContent;
    }
  | { template: "single-column"; content: SingleColumnContent };

export type TemplateName = LayoutConfig["template"];

export interface TabLayoutEntry {
  tab: TabOptions;
  layout: LayoutConfig;
}

export interface CollapsiblePanelState {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  onToggle: () => void;
}

type BaseContentpageV2Props = Omit<PageIntroProps, "tabs">;

interface ContentpageV2WithLayoutProps extends BaseContentpageV2Props {
  /** Hvilken layout skal brukes */
  /** @example { template: "two-colum", content: { a: <Node/>, b: <Node/> }} */
  layout: LayoutConfig;
  /** Liste over tabs og hvilken layout de bruker. Brukes IKKE hvis layout er definert */
  tabs?: never;
}

interface ContentpageV2WithTabsProps extends BaseContentpageV2Props {
  /** Liste over tabs og hvilken layout de bruker */
  /** @example
   * [
   * tab: {
   *         key: 0
   *         label: "Første tab"
   *         icon: AddSmall
   *         disabled: false
   *        href: (children, className) => (
   *             <Link to={"/"} className={className}>
   *               {children}
   *             </Link>
   *           )
   *     }
   *     layout: { template: "two-column", content: { a: <Node/>, b: <Node/> } }
   * ]
   *
   * */
  tabs: TabLayoutEntry[];
  /** Hvilken tab er aktiv. Defaulter til første tab hvis ingen er oppgitt */
  activeTab?: number;
  /** Kalles når bruker velger en tab */
  onTabSelected?: (tabKey: number) => void;
  /** Skal tabs rendres som anker i stedet for knapp */
  useAnchorTabs?: boolean;
  /** Hvilken layout skal brukes. Brukes IKKE hvis tabs er definert */
  layout?: never;
}

export type ContentpageV2Props = ContentpageV2WithLayoutProps | ContentpageV2WithTabsProps;
