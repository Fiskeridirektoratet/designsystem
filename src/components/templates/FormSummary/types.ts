import type { ReactNode } from "react";

import type { TypographyTagTypes } from "@fdir-react/components/data-presentation";
import type { SummaryFileOrReactNode } from "@fdir-react/components/templates";
import type { SummaryHeadingLevel } from "@fdir-react/components/templates/Summary/components/SummaryHeader.tsx";

export interface ContentUnitType {
  pre?: string;
  post?: string;
}

export interface FormSummaryRowProps {
  contentKey: string;
  contentValue?: ReactNode;
  contentTitle?: ReactNode;
  contentType?: string;
  contentUnit?: ContentUnitType | undefined;
  files?: SummaryFileOrReactNode[];
}

export interface FormSummaryPageProps {
  editBtnLabel?: string;
  editBtnEvent?: () => void;
  className?: string;
  sectionTitle: ReactNode;
  editable: boolean;
  isCollapsable?: boolean;
  sectionData: ReactNode | FormSummaryRowProps[];
  headingLevel?: SummaryHeadingLevel;
  subHeadingLevel?: TypographyTagTypes;
}
