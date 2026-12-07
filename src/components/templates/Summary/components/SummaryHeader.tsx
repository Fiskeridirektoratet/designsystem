import type { ReactNode } from "react";

import { IconWrapper } from "@fdir-react/components/assets";
import { ButtonV1 } from "@fdir-react/components/buttons";
import { Typography } from "@fdir-react/components/data-presentation";
import { ChevronUp, Delete, Edit } from "@fdir-react/icons";

export type SummaryHeadingLevel = "h1" | "h2" | "h3" | "h4";

type Props = {
  /** If no title, don't render header with buttons. */
  title?: ReactNode;
  editBtnLabel?: string;
  editBtnEvent?: () => void;
  deleteBtnEvent?: () => void;
  toggleCollapse?: () => void;
  button?: ReactNode;
  headingLevel?: SummaryHeadingLevel;
};

export const SummaryHeader = ({
  title,
  editBtnLabel,
  editBtnEvent,
  deleteBtnEvent,
  button,
  toggleCollapse,
  headingLevel,
}: Props) => {
  // Default h2 as summary header, since we often have a h1 in the ingress.
  const headerTitle =
    typeof title === "string" ? (
      <Typography tag={headingLevel ?? "h2"} className="fdir-summary_summary-header-title">
        {title}
      </Typography>
    ) : (
      title
    );
  return title ? (
    <div className="fdir-summary_summary-header">
      {toggleCollapse ? (
        <button className="fdir-summary_summary-header--collapsable" onClick={toggleCollapse}>
          <IconWrapper source={ChevronUp} />
          {headerTitle}
        </button>
      ) : (
        headerTitle
      )}
      {deleteBtnEvent && (
        <div className="fdir-summary_summary-header_delete-button-container">
          <ButtonV1 ghost icon={Delete} onClick={deleteBtnEvent} />
        </div>
      )}
      {button ||
        (editBtnEvent && (
          <ButtonV1
            className="fdir-summary_summary-header_edit-button"
            onClick={editBtnEvent}
            label={editBtnLabel ?? "Endre"}
            icon={Edit}
            iconLeft={false}
          />
        ))}
    </div>
  ) : null;
};
