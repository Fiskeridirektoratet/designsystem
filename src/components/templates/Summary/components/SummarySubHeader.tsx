import type { ReactNode } from "react";

import type { TypographyTagTypes } from "@fdir-react/components/data-presentation";

import { Typography } from "@fdir-react/components/data-presentation";

export interface SummarySubHeaderType {
  text: string | ReactNode;
  tag?: TypographyTagTypes;
}

export const SummarySubHeader = ({ text, tag }: SummarySubHeaderType) => (
  <Typography tag={tag ?? "h3"} className="fdir-summary_sub-header">
    {text}
  </Typography>
);
