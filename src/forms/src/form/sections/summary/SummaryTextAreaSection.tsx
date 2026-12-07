import React from "react";

import { SummaryRow } from "@fdir-react/index";

import type { SummarySectionProps } from "../types";

import { getObjectPath } from "../../../utils/objectUtils";

const SummaryTextAreaSection = ({
  formState,
  section,
  key,
}: SummarySectionProps): React.JSX.Element => {
  const path = section.name.split(".");
  const text = getObjectPath(formState, path, "") as string;
  const label = section.title ?? section.name ?? "textFieldNoTitle";

  return <SummaryRow key={key ?? `${label}-${text}`} {...{ label, text }} />;
};

export default SummaryTextAreaSection;
