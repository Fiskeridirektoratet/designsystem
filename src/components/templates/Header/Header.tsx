import type { Expand, NeverType } from "@fdir-react/types/utils";

import { Logo } from "@fdir-react/components/assets";
import clsx from "clsx";

import { CompactHeader } from "./components/CompactHeader";
import { MenuItem as MenuItemComponent, type MenuItemProps } from "./components/MenuItem";
import { ProfileMenuButton } from "./components/ProfileMenu";

export type MenuItem = Omit<MenuItemProps, "isCompact">;

interface CommonHeaderProps {
  /** Uri for å navigere til startsiden. */
  homeUri?: string;
  /** Beskrivende tekst for lenke til startside. */
  homeUriLabel?: string;
  /** Navigasjonsmeny, vises under logo. */
  navigationItems: Expand<MenuItem>[];
  /** Angir om menyelementet skal vises i kompakt (mobil) modus. */
  isCompact?: boolean;
  useMobile?: boolean;
}

interface AuthenticatedHeaderProps {
  /**
   * Fullt navn (Fornavn Etternavn) til innlogget bruker.
   * Fravær av dette feltet betyr av brukeren ikke er innlogget.
   */
  userName: string;
  /** Organisasjonen brukeren representerer */
  organization?: string;
  /** Uri for utlogging. */
  logoutUri: string;
  /** Alternativ tekst for 'Logg ut' lenken. */
  logoutLabel?: string;
  /** Innhold i menyen som dukker opp når brukeren klikker på navnet sitt. */
  UserMenuContent?: Array<MenuItem>; // TODO: Fix pascal case to camel case in prop name (breaking change)
}

type UnauthenticatedHeaderProps = Partial<NeverType<AuthenticatedHeaderProps>>;

export type HeaderProps =
  | (CommonHeaderProps & AuthenticatedHeaderProps)
  | (CommonHeaderProps & UnauthenticatedHeaderProps);

export function HeaderLogo({
  homeUri,
  homeUriLabel,
  useMobile,
}: Pick<HeaderProps, "homeUri" | "homeUriLabel" | "useMobile">) {
  return (
    <div
      className={clsx("fdir-header__logo-container", {
        "fdir-header__logo-container--mobile": useMobile,
      })}
    >
      {homeUri && homeUriLabel && (
        <a href={homeUri} aria-label={homeUriLabel}>
          <Logo />
        </a>
      )}
      {!homeUri && <Logo />}
    </div>
  );
}

interface SubMenuProps {
  navigationItems: Array<MenuItemProps>;
  useMobile: boolean;
}

function SubMenu({ navigationItems, useMobile }: SubMenuProps) {
  return (
    <nav
      className={clsx("fdir-header__navigation-menu", {
        "fdir-header__navigation-menu--mobile": useMobile,
      })}
    >
      <ul>
        {navigationItems.map((data) => {
          const { key, ...rest } = data;
          return <MenuItemComponent key={key || rest.label} {...rest} />;
        })}
      </ul>
    </nav>
  );
}

export function Header({
  userName,
  organization,
  homeUri,
  homeUriLabel,
  logoutUri,
  logoutLabel = "Logg ut",
  navigationItems,
  UserMenuContent,
  isCompact,
}: HeaderProps) {
  // This calculation addresses dynamic navigation items and applies "--mobile"
  // if it surpasses the available space. If the navigation items exceeds the
  // available space of 820 it will never show the desktop view. Agreed with UX.

  let totalCharacters = 0;

  navigationItems?.forEach((menuItems) => {
    totalCharacters += menuItems.label.length;
  });

  const availableSpace = 820;
  const assumedCharacterWidth = 10;
  const padding = 24;
  const houseWidth = 40;
  const assumedWidth =
    totalCharacters * assumedCharacterWidth +
    navigationItems.length * padding -
    padding +
    houseWidth;

  const hasNavItems = navigationItems?.length > 0;
  const useMobile = assumedWidth > availableSpace || !hasNavItems || Boolean(isCompact);

  const renderCompactHeader = () => {
    // Authenticated user
    if (userName) {
      return (
        <CompactHeader
          userName={userName}
          organization={organization}
          homeUri={homeUri}
          homeUriLabel={homeUriLabel}
          logoutUri={logoutUri}
          logoutLabel={logoutLabel}
          navigationItems={navigationItems}
          UserMenuContent={UserMenuContent}
          useMobile={useMobile}
        />
      );
    }
    // Unauthenticated user
    return (
      <CompactHeader
        navigationItems={navigationItems}
        homeUri={homeUri}
        homeUriLabel={homeUriLabel}
        useMobile={useMobile}
      />
    );
  };
  return (
    <header className={clsx("fdir-header", { "fdir-header--mobile": useMobile })}>
      <div
        className={clsx("fdir-header__top-container", {
          "fdir-header__top-container--mobile": useMobile,
        })}
      >
        <HeaderLogo homeUri={homeUri} homeUriLabel={homeUriLabel} useMobile={useMobile} />
        {hasNavItems && <SubMenu navigationItems={navigationItems} useMobile={useMobile} />}
        {userName && (
          <ProfileMenuButton
            userName={userName}
            organization={organization}
            logoutLabel={logoutLabel}
            logoutUri={logoutUri}
            useMobile={useMobile}
          >
            {UserMenuContent}
          </ProfileMenuButton>
        )}
        {hasNavItems && renderCompactHeader()}
      </div>
    </header>
  );
}
