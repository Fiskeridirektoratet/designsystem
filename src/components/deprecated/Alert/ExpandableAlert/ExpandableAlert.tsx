import type { ReactElement, ReactNode } from "react";
import { useState } from "react";

import { IconWrapper } from "@fdir-react/components/assets";
import { ChevronUp, ChevronDown } from "@fdir-react/icons";
import clsx from "clsx";

import { Typography } from "../../../data-presentation/Typography";

export interface ExpandableAlertProps {
  title: string;
  children: ReactNode;
  noMargin?: boolean;
  isInitiallyExpanded?: boolean;
  type?: "danger" | "warning" | "success" | "info" | "ongoing";
}

/**
 * @deprecated
 * Use the `Alert` component instead.
 */
export const ExpandableAlert = (props: ExpandableAlertProps): ReactElement => {
  const { title, children, type = "info", isInitiallyExpanded = false, noMargin } = props;
  const [isExpanded, setExpanded] = useState(isInitiallyExpanded);

  const handleButtonClick = () => setExpanded(!isExpanded);

  const renderTopButton = () => (
    <span className="fdir-expandable-alert__icon">
      {isExpanded ? <IconWrapper source={ChevronUp} /> : <IconWrapper source={ChevronDown} />}
    </span>
  );

  const renderHeader = () => (
    <div className={clsx("fdir-alert__header", "fdir-expandable-alert__header")}>
      <Typography
        className={clsx("fdir-alert__header-title", "fdir-expandable-alert__header-title")}
        tag="h3"
        variant="body"
      >
        {title}
      </Typography>
      {renderTopButton()}
    </div>
  );

  const renderContent = () => (
    <div className={clsx("fdir-alert__content", "fdir-expandable-alert__content")}>{children}</div>
  );

  return (
    <div
      className={clsx("fdir-alert", "fdir-expandable-alert", `fdir-alert--${type}`, {
        "fdir-alert--no-margin": noMargin,
        "fdir-expandable-alert--not-expanded": !isExpanded,
      })}
      role="button"
      tabIndex={0}
      onClick={() => handleButtonClick()}
      onKeyPress={(e) => e.key === "Enter" && handleButtonClick()}
    >
      {renderHeader()}
      {isExpanded && renderContent()}
    </div>
  );
};
