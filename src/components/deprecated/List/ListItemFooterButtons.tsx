import { Typography } from "@fdir-react/components/data-presentation";
import { H4 } from "@fdir-react/components/deprecated";
import clsx from "clsx";

import type { ListItemFooterButtonsProps } from "./types";

/**
 * @deprecated
 * All List-components will be replaced by the upcoming {@link LinkPanel} component
 */
export function ListItemFooterButtons({
  title,
  description,
  displayIcon,
  actionIcon,
  leftButton,
  righButton,
}: ListItemFooterButtonsProps) {
  const classes = clsx("fdir-list__item", {
    "with-icon": displayIcon,
    "with-description": description,
    "with-footer": leftButton ?? righButton,
  });

  const leftIcon = <div className="fdir-list__item-display-icon">{displayIcon}</div>;
  const rightIcon = <div className="fdir-list__item-action-icon">{actionIcon}</div>;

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

  const content = (
    <div className={classes}>
      {leftIcon}
      {heading}
      {rightIcon}
      {(leftButton ?? righButton) ? (
        <div className="fdir-list__item-footer">
          <div>{leftButton}</div>
          <div>{righButton}</div>
        </div>
      ) : null}
    </div>
  );

  return <li className="fdir-list__item-wrapper">{content}</li>;
}
