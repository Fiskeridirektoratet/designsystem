import { useCallback, useRef, useState } from "react";
import type { MouseEventHandler } from "react";

import { ButtonV1 } from "@fdir-react/components/buttons";
import useWidthEffect from "@fdir-react/hooks/useWidthEffect";
import { Search } from "@fdir-react/icons";
import { throttle } from "lodash-es";

import type { DropdownMenuItemProps } from "./components/DropdownMenuButton/DropdownMenu/DropdownMenuItem/DropdownMenuItem";
import type { HeaderLinkProps } from "./components/HeaderLinks/HeaderLink/HeaderLink";

import { DropdownMenuButton } from "./components/DropdownMenuButton/DropdownMenuButton";
import { HeaderLabel } from "./components/HeaderLabel/HeaderLabel";
import { HeaderLinks } from "./components/HeaderLinks/HeaderLinks";
import { HeaderLogo } from "./components/HeaderLogo/HeaderLogo";

export interface HeaderInternalProps {
  /** Navn på applikasjonen. */
  label: string;
  /** Uri for å navigere til startsiden. */
  homeUri: string;
  /** Beskrivende tekst for lenke til startside. */
  homeUriLabel: string;
  /** Navigasjonsmeny, vises til høyre fra logo, eller som en hamburger meny. */
  navigationItems: (HeaderLinkProps & DropdownMenuItemProps)[];
  /** Angir om menyelementet skal vises i kompakt (mobil) modus. */
  isCompact?: boolean;
  /** Fullt navn (Fornavn Etternavn) til innlogget bruker. */
  userName?: string;
  /** Uri for utlogging. */
  logoutUri: string;
  /** Alternativ tekst for 'Logg ut' lenken. */
  logoutLabel?: string;
  /** Funksjon som kjører når en trykker på søke knappen */
  onSearchClick?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
}

export function HeaderInternal({
  userName,
  homeUri,
  homeUriLabel,
  logoutUri,
  logoutLabel = "Logg ut",
  navigationItems,
  isCompact = false,
  label,
  onSearchClick,
}: HeaderInternalProps) {
  const headerContainerRef = useRef(null);
  const menuContainerRef = useRef<HTMLElement>(null);
  const menuUlRef = useRef<HTMLUListElement>(null);
  const [hideHeaderLinks, setHideHeaderLinks] = useState(isCompact);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const shouldHideHeaderLinks = useCallback(
    throttle(() => {
      if (
        isCompact === false &&
        headerContainerRef.current &&
        menuContainerRef.current &&
        menuUlRef.current
      ) {
        if (window.innerWidth <= 1180) {
          setHideHeaderLinks(true);
        } else {
          const menuContainerWidth = menuContainerRef.current.getBoundingClientRect().width ?? 0;
          const menuUlWidth = menuUlRef.current.getBoundingClientRect().width ?? 0;
          setHideHeaderLinks(menuContainerWidth < menuUlWidth);
        }
      }
    }, 100),
    [isCompact, setHideHeaderLinks],
  );

  useWidthEffect(shouldHideHeaderLinks, [headerContainerRef]);

  return (
    <header ref={headerContainerRef} className="fdir-header-internal">
      <div className="fdir-header-internal__top-container">
        <HeaderLogo />
        <div className="fdir-header-internal__line" />
        <HeaderLabel homeUri={homeUri} homeUriLabel={homeUriLabel} label={label} />
        <HeaderLinks
          containerRef={menuContainerRef}
          ulRef={menuUlRef}
          navigationItems={navigationItems}
          hideHeaderLinks={hideHeaderLinks}
        />
        <div className="fdir-header-internal__button-container">
          {onSearchClick && (
            <ButtonV1
              ariaProps={{ "aria-label": "Søk" }}
              onClick={(e) => onSearchClick(e)}
              darkMode
              ghost
              icon={Search}
              className="fdir-header-internal__button"
            />
          )}
          <DropdownMenuButton
            userName={userName}
            logoutUri={logoutUri}
            logoutLabel={logoutLabel}
            navigationItems={navigationItems}
          />
        </div>
      </div>
    </header>
  );
}
