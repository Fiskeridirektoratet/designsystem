import React from "react";

import { SummaryRow } from "@fdir-react/index";

import type { SummarySectionProps } from "../types";

import { formatTimeValue } from "../../../../../components/inputs/TimePickerV3/utils/timeValueFormatterUtil";
import { getObjectPath } from "../../../utils/objectUtils";

const SummaryTimePickerSection = ({
  formState,
  section,
  key,
}: SummarySectionProps): React.JSX.Element => {
  const path = section.name.split(".");
  const showSeconds = (section.input?.props?.showSeconds ?? false) as boolean;
  const value = getObjectPath(formState, path, "") as string;
  const finalValue = formatTimeValue(value, showSeconds);

  const detail = <span>{finalValue}</span>;
  const label = section.title ?? section.name ?? "textFieldNoTitle";

  return (
    <SummaryRow
      key={key ?? `${section.title ?? section.name ?? "textFieldNoTitle"}-${finalValue}`}
      {...{ label, detail }}
    />
  );
};

export default SummaryTimePickerSection;
