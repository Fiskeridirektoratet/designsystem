import type { NeverType } from "@fdir-react/types/utils";

import { ButtonV1 } from "@fdir-react/components/buttons";
import { ArrowRightSmall, LogOutSmall } from "@fdir-react/icons";
import clsx from "clsx";

import type { MenuItemProps } from "./MenuItem";

interface CommonNavigationMenuProps {
  visible: boolean;
  children?: Array<MenuItemProps>;
  /** Show a variation that is for the internal header */
  internal?: boolean;
  setIsNavigationMenuOpen?: React.Dispatch<React.SetStateAction<boolean>>;
}

interface AuthenticatedNavigationMenuProps {
  userName: string;
  logoutLabel?: string;
  logoutUri?: string;
}

type UnauthorizedNavigationMenuProps = Partial<NeverType<AuthenticatedNavigationMenuProps>>;

type NavigationMenuProps =
  | (CommonNavigationMenuProps & AuthenticatedNavigationMenuProps)
  | (CommonNavigationMenuProps & UnauthorizedNavigationMenuProps);

export function NavigationMenu({
  userName,
  visible,
  children,
  logoutLabel,
  logoutUri,
  setIsNavigationMenuOpen,
  internal = false,
}: NavigationMenuProps) {
  return (
    <div
      className={clsx("fdir-navigation-menu-options", {
        "fdir-navigation-menu-options--visible": visible,
        internal,
      })}
      data-testid="menu-options"
    >
      {children && children.length > 0 && (
        <nav
          className={clsx("fdir-navigation-menu__buttons", {
            "fdir-navigation-menu__buttons--not-authenticated": !userName,
          })}
        >
          <menu className="fdir-hamburger-menu" data-testid="burger-menu-buttons">
            {children.map(
              ({ label, href, isDisabled, isSelected, preventDefaultNavigation, onNavigate }) => (
                <li key={label} className="fdir-hamburger-menu__items">
                  <ButtonV1
                    href={href}
                    label={label}
                    icon={ArrowRightSmall}
                    disabled={isDisabled}
                    className={clsx("fdir-menu-options__buttons", {
                      "fdir-menu-options__buttons--disabled": isDisabled,
                      "fdir-menu-options__buttons--selected": isSelected,
                    })}
                    darkMode
                    ghost
                    iconLeft={false}
                    onClick={(e) => {
                      if (onNavigate) {
                        onNavigate(e, href);
                      }
                      if (preventDefaultNavigation) {
                        e.preventDefault();
                      }
                      if (setIsNavigationMenuOpen) {
                        setIsNavigationMenuOpen(false);
                      }
                    }}
                  />
                </li>
              ),
            )}
          </menu>
        </nav>
      )}
      {userName && (
        <div
          className={clsx("fdir-navigation-menu__logout", {
            internal,
          })}
        >
          {internal && <span>{userName}</span>}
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
}
