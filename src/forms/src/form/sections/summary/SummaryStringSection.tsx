import React from "react";

import { SummaryRow } from "@fdir-react/index";

import type { SummarySectionProps } from "../types";

import { getObjectPath } from "../../../utils/objectUtils";

type StringFormatter = (value: string) => string;

const SummaryStringSection = ({
  formState,
  section,
  key,
}: SummarySectionProps): React.JSX.Element => {
  const path = section.name.split(".");
  const preUnit = section.input?.preUnit ?? "";
  const value = getObjectPath(formState, path, "") as string;
  const postUnit = section.input?.postUnit ?? "";
  const formatInSummary = section.input?.props?.formatInSummary as StringFormatter | undefined;
  const isPhoneNo = section.input?.props?.subType === "phone";

  let formattedValue = value;
  if (formatInSummary) {
    formattedValue = formatInSummary(value);
  } else if (isPhoneNo) {
    formattedValue = value.replace(/(\d{2})(?=\d)/g, "$1 ");
  }

  const detail = [preUnit, formattedValue, postUnit].filter(Boolean).join(" ");
  const label = section.title ?? section.name ?? "textFieldNoTitle";

  return (
    <SummaryRow
      key={key ?? `${section.title ?? section.name ?? "textFieldNoTitle"}-${detail}`}
      {...{ label, detail }}
    />
  );
};

export default SummaryStringSection;
