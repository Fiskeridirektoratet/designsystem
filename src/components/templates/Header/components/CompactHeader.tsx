import React, { useRef } from "react";

import { closeMenu } from "@fdir-react/helpers/keyboardNavigation";
import { useClickOutside } from "@fdir-react/hooks";
import { Cancel, Hamburger } from "@fdir-react/icons";
import clsx from "clsx";

import type { HeaderProps } from "../Header";

import { NavigationMenu } from "./NavigationMenu";

type CompactHeaderProps = HeaderProps & { internal?: boolean };

export function CompactHeader({
  userName,
  logoutLabel,
  logoutUri,
  navigationItems,
  useMobile,
  internal = false,
}: CompactHeaderProps) {
  const ref = useRef(null);
  const buttonRef = useRef(null);
  const [isNavigationMenuOpen, setIsNavigationMenuOpen] = React.useState(false);
  useClickOutside(ref, () => setIsNavigationMenuOpen(false));

  const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsNavigationMenuOpen(false);
    }
  };

  const toggleNavigationMenu = () => {
    setIsNavigationMenuOpen(!isNavigationMenuOpen);
  };

  const renderNavigationMenu = () => {
    // Autheticated user
    if (userName) {
      return (
        <NavigationMenu
          visible={isNavigationMenuOpen}
          logoutUri={logoutUri}
          logoutLabel={logoutLabel}
          userName={userName}
          internal={internal}
          data-testid="burger-menu-items"
          setIsNavigationMenuOpen={setIsNavigationMenuOpen}
        >
          {navigationItems}
        </NavigationMenu>
      );
    }
    // Unauthenticated user
    return (
      <NavigationMenu
        internal={internal}
        visible={isNavigationMenuOpen}
        setIsNavigationMenuOpen={setIsNavigationMenuOpen}
      >
        {navigationItems}
      </NavigationMenu>
    );
  };

  return (
    <div
      className={clsx("fdir-header--compact", {
        "fdir-header--compact__mobile": useMobile,
        internal,
      })}
    >
      <div
        className="fdir-header--compact__content"
        ref={ref}
        onBlur={handleBlur}
        tabIndex={-1}
        onKeyDownCapture={(e) => {
          closeMenu(e, () => {
            setIsNavigationMenuOpen(false);
            if (buttonRef && buttonRef.current) {
              (buttonRef.current as HTMLElement)?.focus();
            }
          });
        }}
      >
        <button
          aria-label="Meny"
          type="button"
          className={clsx("fdir-navigation-menu__open-close-button", {
            "fdir-navigation-menu__open-close-button--menu-open": isNavigationMenuOpen,
          })}
          aria-haspopup="true"
          aria-expanded={isNavigationMenuOpen}
          ref={buttonRef}
          onClick={toggleNavigationMenu}
          data-testid="burger-menu"
        >
          {isNavigationMenuOpen ? (
            <Cancel aria-hidden="true" primaryColor="white" />
          ) : (
            <Hamburger aria-hidden="true" primaryColor="white" />
          )}
        </button>
        {renderNavigationMenu()}
      </div>
    </div>
  );
}
