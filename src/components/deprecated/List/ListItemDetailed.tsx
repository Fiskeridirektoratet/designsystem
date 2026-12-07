import clsx from "clsx";

import type { ListItemProps } from "./types";

import { Typography } from "../../data-presentation/Typography";

/**
 * @deprecated
 * All List-components will be replaced by the upcoming {@link LinkPanel} component
 */
export function ListItemDetailed({
  title,
  titleLevel = "h4",
  date,
  displayIcon,
  actionIcon,
  onClick,
  href,
}: ListItemProps) {
  const isLink = !!href;
  const classes = clsx("fdir-list__item", "with-detail", {
    "with-icon": displayIcon,
    "with-hover": true,
  });
  const leftIcon = <div className="fdir-list__item-display-icon">{displayIcon}</div>;
  const heading = (
    <div className="fdir-list__item-content">
      {date && (
        <Typography variant="ingress" className="fdir-list__item-content-date">
          {date}
        </Typography>
      )}
      <Typography
        variant={titleLevel}
        className="fdir-list__item-content-title"
        marginBefore="none"
        marginAfter="none"
      >
        {title}
      </Typography>
    </div>
  );
  const rightIcon = <div className="fdir-list__item-action-icon">{actionIcon}</div>;

  const content = isLink ? (
    <a className={classes} href={href}>
      {leftIcon} {heading} {rightIcon}
    </a>
  ) : (
    <button className={classes} onClick={onClick}>
      {leftIcon} {heading} {rightIcon}
    </button>
  );

  return <li className="fdir-list__item-wrapper">{content}</li>;
}
