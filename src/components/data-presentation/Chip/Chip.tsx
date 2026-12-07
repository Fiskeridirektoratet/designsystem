import type { ReactElement, ReactNode } from "react";

import type { BaseIconProps } from "@fdir-react/components/assets/icons/types";

import { IconWrapper } from "@fdir-react/components/assets";
import { CancelSmall } from "@fdir-react/icons";
import clsx from "clsx";

export interface ChipProps {
  /**
   * The type of chip to render.
   * - 'display' -mer info kommer.
   * - 'toggle' -mer info kommer.
   * - 'feedback' -mer info kommer.
   */
  type: "display" | "toggle" | "feedback";
  /**
   * This is only relevant for 'toggle' type chips.
   * When true, the chip cannot be interacted with.
   */
  disable?: boolean;
  /**
   * The text to display inside the chip.
   * This could be anything from a label to a status message.
   * If text is of type JSX-element it will remove font-weight styling.
   */
  text: ReactNode;
  /**
   * Indicates whether the action related to the chip has been completed or not.
   * This is used in 'toggle' and 'feedback' type chips.
   * - For 'feedback', 'done' indicates that the task is complete.
   * - For 'toggle', 'done' represents whether the chip is in an active (done) state.
   */
  done?: boolean;
  /**
   * For 'display' type chips, determines if the chip is searchable.
   * If true, this chip will be a part of the user search-input.
   */
  search?: boolean;
  /**
   * For 'display' type chips, determines if the chip can be removed.
   * If true, a remove action will be available (`CancelSmall`-icon).
   * This property does not apply to 'toggle' or 'feedback' chips.
   */
  removable?: boolean;
  /**
   * The callback function to execute when the chip is clicked (when the remove action is triggered).
   * This is generally used for `removable`-chips to handle their removal.
   */
  onClick?: () => void;
  /**
   * Optional classname for custom styling
   */
  className?: string;
  /** Valgfritt ikon som vises forran teksten */
  icon?: (props: BaseIconProps<string>) => ReactElement;
}

export const Chip = ({
  text,
  done,
  type,
  disable,
  onClick,
  removable,
  search,
  className,
  icon,
}: ChipProps) => {
  const isStringType = typeof text === "string";
  const isRemovable = search ? true : removable;

  const classes = clsx(
    className,
    "fdir-chip",
    `fdir-chip--${type}`,
    type === "toggle" ? `fdir-chip--${disable ? "disable" : ""}` : "",
    type === "feedback" ? `fdir-chip--feedback--${done ? "done" : ""}` : "",
    type === "toggle" ? `fdir-chip--toggle--${done ? "done" : ""}` : "",
    type === "display" ? `fdir-chip--display--${search ? "search" : ""}` : "",
    {
      "fdir-chip--string-type": isStringType,
      "fdir-chip--with-icon": icon,
    },
  );

  const renderClosebutton = () =>
    isRemovable && (
      <button className="fdir-chip--close-btn" onClick={onClick} aria-label="Lukk">
        <IconWrapper source={CancelSmall} />
      </button>
    );

  return (
    <div className={classes}>
      {icon && <IconWrapper source={icon} />}
      {text}
      {type === "display" && renderClosebutton()}
    </div>
  );
};
