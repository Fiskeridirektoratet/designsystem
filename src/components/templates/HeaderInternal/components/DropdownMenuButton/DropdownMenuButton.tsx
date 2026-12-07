import React, { useRef } from "react";

import { IconWrapper } from "@fdir-react/components/assets";
import { closeMenu } from "@fdir-react/helpers/keyboardNavigation";
import useClickOutside from "@fdir-react/hooks/useClickOutside";
import { Cancel, Hamburger } from "@fdir-react/icons";

import type { DropdownMenuItemProps } from "./DropdownMenu/DropdownMenuItem/DropdownMenuItem";

import { DropdownMenu } from "./DropdownMenu/DropdownMenu";

type DropdownMenuButtonProps = {
  userName?: string;
  logoutLabel?: string;
  logoutUri?: string;
  navigationItems: DropdownMenuItemProps[];
};

export const DropdownMenuButton = ({
  userName,
  logoutLabel,
  logoutUri,
  navigationItems,
}: DropdownMenuButtonProps) => {
  const ref = useRef(null);
  const buttonRef = useRef(null);
  const [isDropdownMenuOpen, setIsDropdownMenuOpen] = React.useState(false);
  useClickOutside(ref, () => setIsDropdownMenuOpen(false));

  const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsDropdownMenuOpen(false);
    }
  };

  return (
    <div className="fdir-header-internal__dropdown-menu-button-container">
      <div
        ref={ref}
        onBlur={handleBlur}
        tabIndex={-1}
        onKeyDownCapture={(e) => {
          closeMenu(e, () => {
            setIsDropdownMenuOpen(false);
            if (buttonRef && buttonRef.current) {
              (buttonRef.current as HTMLElement)?.focus();
            }
          });
        }}
      >
        <button
          aria-label="Åpne dropdown meny"
          type="button"
          className="fdir-header-internal__button fdir-button-v1 fdir-button-v1--no-label fdir-button-v1--ghost fdir-button-v1--dark"
          aria-haspopup="menu"
          aria-expanded={isDropdownMenuOpen}
          ref={buttonRef}
          onClick={() => setIsDropdownMenuOpen((prev) => !prev)}
        >
          <span className="fdir-button-v1--icon">
            <IconWrapper source={isDropdownMenuOpen ? Cancel : Hamburger} variant="dark" />
          </span>
        </button>
        <DropdownMenu
          visible={isDropdownMenuOpen}
          logoutUri={logoutUri}
          logoutLabel={logoutLabel}
          userName={userName}
          setIsDropdownMenuOpen={setIsDropdownMenuOpen}
        >
          {navigationItems}
        </DropdownMenu>
      </div>
    </div>
  );
};
