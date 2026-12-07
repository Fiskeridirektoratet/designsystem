import { SummaryHighlight } from "@fdir-react/components/templates/Summary/components/SummaryHighlight";
import { Typography } from "@fdir-react/index";
import clsx from "clsx";

import type { SummarySectionProps } from "../types";

import { getObjectPath } from "../../../utils/objectUtils";

type SummaryLabelsGroup = {
  title: string | undefined;
  subText: string | undefined;
};

type SummaryLabels = {
  withValue?: SummaryLabelsGroup;
  withoutValue?: SummaryLabelsGroup;
};

const SummaryTextWithPreviousValueSection = ({ formState, section, key }: SummarySectionProps) => {
  const path = section.name.split(".");
  const rowValue = getObjectPath(formState, path, "");

  const summaryLabels = (section.input?.props?.summaryLabels ?? {}) as SummaryLabels;
  const labels = rowValue ? summaryLabels.withValue : summaryLabels.withoutValue;
  const title = labels?.title ?? section.title ?? section.name ?? "textFieldNoTitle";
  const placeholder = section.input?.props?.placeholder;

  const preUnit = section.input?.preUnit;
  const value = (rowValue || placeholder) as string;
  const postUnit = section.input?.postUnit;

  return (
    <div
      key={key ?? `${title}-${String(rowValue)}`}
      className={clsx(
        "fdir-summary_summary-row",
        "fdir-summary_summary-row_show-diff-background",
        "fdir-summary_summary-row_last-child-diff-found",
      )}
    >
      <SummaryHighlight />
      <div className="fdir-summary_summary-row_upper-content">
        <Typography
          tag="span"
          variant="body"
          className="fdir-summary_summary-row_upper-content_label"
        >
          {title}
        </Typography>
        <Typography
          tag="span"
          variant="body"
          className="fdir-summary_summary-row_upper-content_detail"
        >
          {preUnit && <span>{preUnit} </span>}
          <span>{value}</span>
          {postUnit && <span> {postUnit}</span>}
        </Typography>
      </div>
      {labels?.subText && (
        <div style={{ marginTop: "-1rem" }}>
          <Typography tag="span" variant="body" className="fdir-summary_summary-row_lower-content">
            {labels.subText}
          </Typography>
        </div>
      )}
    </div>
  );
};

export default SummaryTextWithPreviousValueSection;
