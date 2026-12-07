import React from "react";

import { SummaryRow } from "@fdir-react/index";
import { format } from "date-fns";

import type { SummarySectionProps } from "../types";

import { getObjectPath } from "../../../utils/objectUtils";

const SummaryDateSection = ({
  formState,
  section,
  key,
}: SummarySectionProps): React.JSX.Element => {
  const path = section.name.split(".");
  const value = getObjectPath(formState, path, "") as string;
  const props = section.input?.props ?? {};
  const displayFormat = props.summaryFormat as string | undefined;

  // Use data format by default
  let summaryValue = value;

  // Parse and then reformat as display format
  if (displayFormat && value) {
    summaryValue = format(new Date(value), displayFormat);
  }

  const label = section.title ?? section.name ?? "textFieldNoTitle";
  const detail = <span>{summaryValue}</span>;
  return <SummaryRow key={key ?? `${label}-${summaryValue}`} {...{ label, detail }} />;
};

export default SummaryDateSection;
