import React, { useRef } from "react";

import { IconWrapper } from "@fdir-react/components/assets";
import { ButtonV1 } from "@fdir-react/components/buttons";
import { closeMenu } from "@fdir-react/helpers/keyboardNavigation";
import { useClickOutside } from "@fdir-react/hooks";
import {
  LogOutSmall,
  UserSmall,
  ChevronDownSmall,
  CompanySmall,
  ChevronUpSmall,
} from "@fdir-react/icons";
import clsx from "clsx";

import type { MenuItemProps } from "./MenuItem";

interface ProfileMenuProps {
  userName: string;
  logoutLabel?: string;
  logoutUri?: string;
  children?: Array<MenuItemProps>;
}

function ProfileMenu({ userName, children, logoutLabel, logoutUri }: ProfileMenuProps) {
  return (
    <div className="fdir-profile-menu__container" data-testid="profile-menu">
      <ul className={clsx("fdir-profile-menu-options", "fdir-profile-menu-options--visible")}>
        <li className="fdir-menu-options__user" key={userName}>
          <IconWrapper source={UserSmall} /> {userName}
        </li>
        {children &&
          children.map(({ icon, label, href, isDisabled }) => (
            <li key={label}>
              <ButtonV1
                href={href}
                label={label}
                icon={(): React.JSX.Element => icon as React.JSX.Element}
                key={label}
                disabled={isDisabled}
                className="fdir-menu-options__buttons"
                darkMode
                ghost
                iconLeft
              />
            </li>
          ))}
        {logoutUri && (
          <li key={logoutLabel}>
            <ButtonV1
              href={logoutUri}
              label={logoutLabel}
              icon={LogOutSmall}
              className="fdir-menu-options__buttons"
              darkMode
              ghost
              iconLeft
            />
          </li>
        )}
      </ul>
    </div>
  );
}

interface ProfileMenuButtonProps {
  userName: string;
  organization?: string;
  logoutLabel?: string;
  logoutUri?: string;
  children?: Array<MenuItemProps>;
  useMobile: boolean;
  internal?: boolean;
}

export function ProfileMenuButton({
  userName,
  logoutUri,
  logoutLabel,
  organization,
  children,
  useMobile,
  internal,
}: ProfileMenuButtonProps) {
  const ref = useRef(null);
  const buttonRef = useRef(null);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = React.useState(false);
  useClickOutside(ref, () => setIsProfileMenuOpen(false));

  const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsProfileMenuOpen(false);
    }
  };

  const toggleProfileMenu = () => {
    setIsProfileMenuOpen(!isProfileMenuOpen);
  };

  return (
    <div
      className={clsx("fdir-profile-menu", {
        "fdir-profile-menu__mobile": useMobile,
        internal,
      })}
      data-testid="profile-menu-container"
      ref={ref}
      onBlur={handleBlur}
      tabIndex={-1}
      onKeyDownCapture={(e) => {
        closeMenu(e, () => {
          setIsProfileMenuOpen(false);
          if (buttonRef && buttonRef.current) {
            (buttonRef.current as HTMLElement)?.focus();
          }
        });
      }}
    >
      {!!organization && (
        <div
          className={clsx("fdir-profile-menu__organization-user", {
            "fdir-profile-menu__organization-user--mobile": useMobile,
          })}
        >
          {userName}
        </div>
      )}
      <button
        className="fdir-profile-menu__button"
        onClick={toggleProfileMenu}
        ref={buttonRef}
        type="button"
        aria-haspopup="true"
        aria-expanded={isProfileMenuOpen}
      >
        <span className="fdir-profile-menu__button-icon">
          {!!organization && <IconWrapper source={CompanySmall} />}
          {!organization && <IconWrapper source={UserSmall} />}
        </span>
        <span className="fdir-profile-menu__button-text">
          {!!organization && organization}
          {!organization && userName}
        </span>
        <span className="fdir-profile-menu__button-arrow">
          {isProfileMenuOpen ? (
            <IconWrapper source={ChevronUpSmall} variant="dark" />
          ) : (
            <IconWrapper source={ChevronDownSmall} variant="dark" />
          )}
        </span>
      </button>
      {isProfileMenuOpen && (
        <ProfileMenu logoutUri={logoutUri} logoutLabel={logoutLabel} userName={userName}>
          {children}
        </ProfileMenu>
      )}
    </div>
  );
}
