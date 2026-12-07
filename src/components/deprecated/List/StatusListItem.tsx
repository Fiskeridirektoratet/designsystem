import type { ReactNode } from "react";
import React, { useState } from "react";

import { IconWrapper } from "@fdir-react/components/assets";
import { ChevronDown } from "@fdir-react/icons";
import classNames from "clsx";

import type { StatusCollapsableListItem } from "./types";

import { Icon } from "../../assets/icons/Icon";

const renderStatus = (status: ReactNode | undefined) => {
  if (React.isValidElement(status)) {
    return status;
  } else {
    // LEGACY REMOVE WHEN POSSIBLE
    return (
      status && (
        <span
          className={classNames("fdir-status-list-item__header-status", {
            "fdir-status-list-item__header-status--revision": status === "revision",
          })}
        >
          {status === "active" ? "Aktiv" : "Til revisjon"}
        </span>
      )
    );
  }
};

/**
 * @deprecated
 * All List-components will be replaced by the upcoming {@link LinkPanel} component
 */
export function StatusListItem({
  icon,
  type,
  name,
  status,
  children,
  onClick,
  className,
}: StatusCollapsableListItem) {
  const [open, setOpen] = useState(false);

  const getChevronLabel = () => {
    if (onClick) {
      return "Chevron som peker til høyre";
    }
    return open ? "Chevron som peker opp" : "Chevron som peker ned";
  };

  return (
    <li
      className={classNames("fdir-status-list-item", {
        "fdir-status-list-item--open": open,
        "fdir-status-list-item--not-collapsable": !!onClick,
        className: !!className,
      })}
    >
      <button
        className={classNames("fdir-status-list-item__header", {
          "fdir-status-list-item__header--not-collapsable": !!onClick,
        })}
        onClick={() => (onClick ? onClick() : setOpen(!open))}
      >
        <Icon name={icon} />
        <span className="fdir-status-list-item__header-type">
          <span className="fdir-status-list-item__header-type-def">Type:</span>
          {type}
        </span>
        <span
          className={classNames("fdir-status-list-item__header-title", {
            "fdir-status-list-item__header-title--small": !!onClick,
          })}
        >
          {name}
        </span>
        {renderStatus(status)}
        <span
          className={classNames("fdir-status-list-item__header-chevron", {
            "fdir-status-list-item__header-chevron--right": !!onClick,
            "fdir-status-list-item__header-chevron--open": open,
          })}
        >
          <IconWrapper source={ChevronDown} ariaLabel={getChevronLabel()} />
        </span>
      </button>
      <div
        className={classNames("fdir-status-list-item__info", {
          "fdir-status-list-item__info--open": open,
        })}
      >
        {children}
      </div>
    </li>
  );
}
