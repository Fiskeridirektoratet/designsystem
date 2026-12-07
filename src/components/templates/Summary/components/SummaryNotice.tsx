import React, { type ReactNode, useId } from "react";

import { type BaseIconProps, IconWrapper } from "@fdir-react/components/assets";
import { Typography } from "@fdir-react/components/data-presentation";
import classNames from "clsx";

type SummaryNoticeProps = {
  title: string;
  description: string;
  type: "info" | "warn" | "error";
  icon: (props: BaseIconProps<string>) => React.JSX.Element;
  headerInfo?: string;
  actions?: ReactNode;
};

export const SummaryNotice = (props: SummaryNoticeProps) => {
  const { title, description, icon, type } = props;
  const noticeId = useId();
  const titleId = `${noticeId}-title`;
  const descriptionId = `${noticeId}-description`;

  const role = ["error", "warn"].includes(type) ? "alert" : "status";

  return (
    <div
      role={role}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      className={classNames("fdir-summary-notice", `fdir-summary-notice--${type}`)}
    >
      <div className="fdir-summary-notice__header">
        <Typography id={titleId} tag="h3" variant="span" className="fdir-summary-notice__title">
          <IconWrapper
            className="fdir-summary-notice__icon"
            source={icon}
            variant="light"
            ariaHidden
          />
          <span>{title}</span>
        </Typography>
        {"actions" in props ? (
          <div className="fdir-summary-notice__actions">{props.actions}</div>
        ) : (
          <span className="fdir-summary-notice__date">{props.headerInfo ?? ""}</span>
        )}
      </div>
      <div id={descriptionId} className="fdir-summary-notice__description">
        <span>{description}</span>
      </div>
    </div>
  );
};
