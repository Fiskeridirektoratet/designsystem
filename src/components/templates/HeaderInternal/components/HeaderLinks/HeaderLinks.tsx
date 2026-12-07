import type { MutableRefObject } from "react";

import clsx from "clsx";

import type { HeaderLinkProps } from "./HeaderLink/HeaderLink";

import { HeaderLink } from "./HeaderLink/HeaderLink";

interface HeaderLinksProps {
  navigationItems: Array<HeaderLinkProps>;
  hideHeaderLinks: boolean;
  containerRef: MutableRefObject<HTMLElement | null>;
  ulRef: MutableRefObject<HTMLUListElement | null>;
}

export const HeaderLinks = ({
  navigationItems,
  hideHeaderLinks,
  containerRef,
  ulRef,
}: HeaderLinksProps) => (
  <nav
    aria-label="Navigeringslenker"
    id="fdir-nav-menu-container"
    ref={containerRef}
    className={clsx("fdir-header-internal__header-links-container", {
      "fdir-header-internal__header-links-container--hidden": hideHeaderLinks,
    })}
  >
    <ul ref={ulRef} id="fdir-nav-menu-items">
      {navigationItems.map((data) => {
        const { key, ...rest } = data;
        return <HeaderLink key={key || rest.label} {...rest} />;
      })}
    </ul>
  </nav>
);
