import type { Dispatch } from "react";

import type { MenuItemProps } from "@fdir-react/components/templates/Header/components/MenuItem";

import { ButtonV1 } from "@fdir-react/components/buttons";
import { LogOutSmall } from "@fdir-react/icons";
import clsx from "clsx";

import { DropdownMenuItem } from "./DropdownMenuItem/DropdownMenuItem";

interface DropdownMenuProps {
  visible: boolean;
  children?: Array<MenuItemProps>;
  setIsDropdownMenuOpen?: Dispatch<React.SetStateAction<boolean>>;
  userName?: string;
  logoutLabel?: string;
  logoutUri?: string;
}

export const DropdownMenu = ({
  userName,
  visible,
  children,
  logoutLabel,
  logoutUri,
  setIsDropdownMenuOpen,
}: DropdownMenuProps) => {
  const isAuthenticated = !!userName;

  return (
    <div
      className={clsx("fdir-header-internal__dropdown-menu-options", {
        "fdir-header-internal__dropdown-menu-options--visible": visible,
      })}
    >
      {children && children.length > 0 && (
        <nav
          className={clsx("fdir-header-internal__dropdown-menu-buttons", {
            "fdir-header-internal__dropdown-menu-buttons--not-authenticated": !isAuthenticated,
          })}
        >
          <menu
            aria-label="Dropdown meny"
            className="fdir-header-internal__dropdown-menu-items-container"
          >
            {children.map(
              ({
                label,
                href,
                isDisabled,
                isSelected,
                preventDefaultNavigation,
                onNavigate,
                key,
              }) => (
                <DropdownMenuItem
                  key={key}
                  label={label}
                  href={href}
                  isDisabled={isDisabled}
                  isSelected={isSelected}
                  preventDefaultNavigation={preventDefaultNavigation}
                  onNavigate={onNavigate}
                  setIsNavigationMenuOpen={setIsDropdownMenuOpen}
                />
              ),
            )}
          </menu>
        </nav>
      )}
      {isAuthenticated && (
        <div className="fdir-header-internal__dropdown-menu-logout">
          <span>{userName}</span>
          <ButtonV1
            href={logoutUri}
            label={logoutLabel}
            icon={LogOutSmall}
            key={logoutLabel}
            darkMode
            ghost
            iconLeft
          />
        </div>
      )}
    </div>
  );
};
