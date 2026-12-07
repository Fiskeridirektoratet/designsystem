import { ExternalLink } from "@fdir-react/icons";
import { IconWrapper } from "@fdir-react/index";
import clsx from "clsx";

import type { ListItemProps } from "./types";

import { Typography } from "../../data-presentation/Typography";

/**
 * @deprecated
 * All List-components will be replaced by the upcoming {@link LinkPanel} component
 */
export function ListItem({
  title,
  titleLevel = "h4",
  description,
  displayIcon,
  actionIcon,
  onClick,
  href,
  external,
  extraContent,
}: ListItemProps) {
  const isLink = !!href;
  const classes = clsx("fdir-list__item", {
    "with-icon": displayIcon,
    "with-description": description,
    "with-hover": true,
    "with-extraContent": extraContent,
  });
  const externalIcon = external && <IconWrapper source={ExternalLink} />;
  const leftIcon = <div className="fdir-list__item-display-icon">{displayIcon}</div>;
  const heading = (
    <div className="fdir-list__item-heading">
      <Typography
        variant={titleLevel}
        className={clsx("fdir-list__item-heading-title", {
          "fdir-heading--link": isLink || !!onClick,
        })}
        marginBefore="none"
        marginAfter="none"
      >
        {title}
      </Typography>
      {description && (
        <Typography variant="description" marginAfter="none" marginBefore="none">
          {description}
        </Typography>
      )}
    </div>
  );
  const rightIcon = (
    <div className="fdir-list__item-action-icon">{!external ? actionIcon : externalIcon}</div>
  );

  const linkTarget = isLink && external ? "_blank" : undefined;

  const body = extraContent && <div className="fdir-list__item-extraContent">{extraContent}</div>;

  const content = isLink ? (
    <a className={classes} href={href} target={linkTarget} rel="noreferrer">
      {leftIcon} {heading} {body} {rightIcon}
    </a>
  ) : (
    <button className={classes} onClick={onClick}>
      {leftIcon} {heading} {body} {rightIcon}
    </button>
  );

  return <li className="fdir-list__item-wrapper">{content}</li>;
}

ListItem.defaultProps = {
  external: false,
};
