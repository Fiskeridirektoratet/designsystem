import React from "react";

import type { BaseIconProps } from "@fdir-react/components/assets/icons/types";
import type { colorType } from "@fdir-react/components/data-presentation";

import { IconWrapper } from "@fdir-react/components/assets";
import { ChevronRightSmall } from "@fdir-react/components/assets/icons/base";
import { StatusPill } from "@fdir-react/components/deprecated";

interface CommonListPanelProps {
  title: string;
  icon?: (props: BaseIconProps<string>) => React.ReactElement;
  href?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
}

interface WithDetails extends CommonListPanelProps {
  details: string;
  status?: never;
  statusColor?: never;
}

interface WithStatus extends CommonListPanelProps {
  status: string;
  statusColor: Exclude<colorType, "gray">;
  details?: never;
}

type ListPanelProps = WithDetails | WithStatus;

/**
 * @deprecated
 * Will be replaced by upcoming `ListPanelV1` component.
 * @see https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=38148-16720&m=dev
 */

export const ListPanel = ({
  title,
  details,
  status,
  statusColor = "green",
  icon,
  href,
  onClick,
}: ListPanelProps): React.ReactElement => {
  const content = (
    <>
      {icon && (
        <div className="fdir-list-panel__icon">
          <IconWrapper source={icon} />
        </div>
      )}

      <div
        className={`fdir-list-panel__title ${!icon && "fdir-list-panel__title--no-icon"} ${
          status && "fdir-list-panel__title--status"
        }`}
      >
        {title}
      </div>

      {details && <div className="fdir-list-panel__details">{details}</div>}

      {status && !details && (
        <div className="fdir-list-panel__status">
          <StatusPill content={status} color={statusColor} />
        </div>
      )}

      <div className="fdir-list-panel__chevron">
        <IconWrapper source={ChevronRightSmall} />
      </div>
    </>
  );

  if (href) {
    const anchorProps: {
      className: string;
      href: string;
      onClick?: React.MouseEventHandler<HTMLAnchorElement>;
    } = {
      className: `fdir-list-panel ${status ? "fdir-list-panel--has-status" : ""}`,
      href,
      onClick: onClick || (() => {}),
    };

    return (
      <li className="fdir-list-panel-container">
        <a {...anchorProps}>{content}</a>
      </li>
    );
  } else {
    return (
      <li className="fdir-list-panel-container">
        <button
          onClick={onClick}
          className={`fdir-list-panel ${status ? "fdir-list-panel--has-status" : ""}`}
        >
          {content}
        </button>
      </li>
    );
  }
};
