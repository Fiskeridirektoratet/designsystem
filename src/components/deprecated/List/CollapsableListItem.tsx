import { useState } from "react";

import { Typography } from "@fdir-react/components/data-presentation";
import { H4 } from "@fdir-react/components/deprecated";
import clsx from "clsx";

import type { CollapsableListItemProps } from "./types";

/**
 * @deprecated
 * All List-components will be replaced by the upcoming {@link LinkPanel} component
 */
export function CollapsableListItem({
  title,
  description,
  displayIcon,
  actionIcon,
  expandedActionIcon,
  children,
}: CollapsableListItemProps) {
  const [isCollapsed, setCollapsed] = useState(true);

  const handleButtonClick = (): void => {
    setCollapsed(!isCollapsed);
  };

  const classes = clsx("fdir-list__item", {
    "with-icon": displayIcon,
    "with-description": description,
    "with-hover": isCollapsed,
    expanded: !isCollapsed,
  });

  const leftIcon = <div className="fdir-list__item-display-icon">{displayIcon}</div>;
  const heading = (
    <div className="fdir-list__item-heading">
      <H4
        className="fdir-list__item-heading-title"
        marginBefore="none"
        marginAfter="none"
        isClickable
      >
        {title}
      </H4>
      {description && (
        <Typography variant="description" marginAfter="none" marginBefore="none">
          {description}
        </Typography>
      )}
    </div>
  );
  const rightIcon = (
    <div className="fdir-list__item-action-icon">
      {isCollapsed ? actionIcon : expandedActionIcon}
    </div>
  );

  const buttonClasses = clsx("fdir-list__item-button", {
    expanded: !isCollapsed,
  });

  const content = (
    <div className={classes}>
      <button className={buttonClasses} onClick={handleButtonClick}>
        {leftIcon} {heading} {rightIcon}
      </button>
      {!isCollapsed && (
        <div className="fdir-list__item-collapsable">
          <div className="fdir-list__item-collapsable-seperator">
            <hr />
          </div>
          <div className="fdir-list__item-collapsable-children">{children}</div>
        </div>
      )}
    </div>
  );

  return <li className="fdir-list__item-wrapper">{content}</li>;
}
