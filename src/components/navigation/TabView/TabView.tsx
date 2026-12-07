import type { ReactElement, ReactNode } from "react";
import { useLayoutEffect, useRef, useState } from "react";

import type { BaseIconProps } from "@fdir-react/components/assets/icons/types";
import type { AnchorTabCallback } from "@fdir-react/components/inputs";

import { IconWrapper } from "@fdir-react/components/assets";
import clsx from "clsx";

import { TabDropdown } from "./TabDropdown";

export interface TabOptions {
  key: number;
  label: string;
  /** @deprecated Consult UX about better option */
  disabled?: boolean;
  /** Skal fanen ha et ikon? Husk å bruke small varianten av ikon */
  icon?: (iconProps: BaseIconProps<string>) => ReactElement | React.JSX.Element;
  /**
   * href can be either string, or a wrapping callback, that takes a ReactNode child, and returns a ReactNode wrapping said child.
   * This is needed on Min side, where we use react-router links, which are not strings but ReactNodes.
   */
  href?: string | AnchorTabCallback;
}

export interface TabOptionsWithOnClick extends TabOptions {
  onClick: () => void;
}

export interface TabView {
  activeTab: number;
  setActiveTab: (key: number) => void;
  tabs: TabOptions[];
  useAnchorTabs?: boolean;
}

/**
 * <h2>Retningslinjer for faner</h2>
 * De enkelte fanene kan vises med og uten ikon (i størrelsen Small), både på store skjermer og mobil.
 *
 * Desktop-komponenten støtter 8 faner som er en røft estimat for hvor mange det er plass til i bredden.
 * Forhåpentligvis vil det sjeldent være aktuelt med flere enn dette. På tablet og mobil bør en se på de
 * ulike tilfellene om det er plass til faner horisontalt, eller om de skal legges i mobilversjonen av komponenten.
 *
 * I begge visninger skal det være 8 piksler mellom fanene. Desktop-versjonen ivaretar dette. Skjul faner som er
 * flere enn nødvendig for hvert tilfelle.
 *
 * Har en behov for å tegne ut åpen visning av faner på mobil, må dette gjøres manuelt. På mobil skal fanelisten,
 * som er satt sammen av select list, pakkes i en hvit kontainer med 12 piksler på alle sider, som bruker Shadow Medium.
 *
 * Dersom listen med akrfane-knapper blir lengre enn skjem-bredde, vil den automatisk gå i mobilvisning. Dersom det er veldig lange arkfaner,
 * vil den potensielt gå til mobilvisning veldig tidlig. Det er derfor viktig å ta dette med i bretrakningen når en implementerer,
 * for å unngå at den går til mobilvisning for tidlig.
 */
export const TabView = (props: TabView): React.JSX.Element => {
  const { activeTab, setActiveTab, tabs, useAnchorTabs } = props;
  const [isMobileState, setIsMobileState] = useState<boolean>(false);

  const checkBreakpointReached = (): boolean => window.innerWidth <= 460; // TODO: Standardise breakpoints. Is missing breakpoint definitions in figma. 460 was agreed between UX and Dev.
  let isReachingMobileBreakpoint = checkBreakpointReached();

  let dynamicTabsWidthDesktop: number | null = null;
  const tabsContainerRef = useRef<HTMLDivElement | null>(null);
  const tabsDesktopRef = useRef<HTMLDivElement | null>(null);

  /**
   * Resize to mobile if the (length of all tabs) overflows its parent container, or mobile breakpint is reached.
   * Otherwise, resize to desktop.
   */
  const handleResize = () => {
    if (tabsContainerRef.current) {
      const tabsContainerWidth = tabsContainerRef.current.clientWidth;

      if (tabsDesktopRef.current) {
        dynamicTabsWidthDesktop = tabsDesktopRef.current.scrollWidth;
      }

      isReachingMobileBreakpoint = checkBreakpointReached();

      const shouldDisplayMobileView =
        (dynamicTabsWidthDesktop && dynamicTabsWidthDesktop >= tabsContainerWidth) ||
        isReachingMobileBreakpoint;

      setIsMobileState(shouldDisplayMobileView);
    }
  };

  useLayoutEffect(() => {
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* Render desktop variant of component. */
  const makeDesktop = (): ReactNode => {
    /* Make Tabs (Arkfaner) buttons/anchors from TabOptions list. */
    const makeTabButton = (tab: TabOptions) => {
      const { key, label, disabled, icon } = tab;
      const isActive = activeTab === key;
      const onClick = () => setActiveTab(key);
      const cls = clsx("fdir-tab-view2__desktop__tab", {
        "fdir-tab-view2__desktop__tab--active": isActive,
        "fdir-tab-view2__desktop__tab--disabled": disabled,
        "fdir-tab-view2__desktop__tab--no-icon": !icon,
      });

      const iconAndLabel = (
        <>
          {icon ? (
            <IconWrapper source={icon} variant={disabled ? "disabled-light" : "light"} />
          ) : null}
          {label}
        </>
      );

      /* Render Anchors instead of buttons */
      if (useAnchorTabs && tab.href && typeof tab.href === "string") {
        return (
          <a
            key={key}
            href={tab.href}
            onClick={(e) => {
              if (disabled) {
                e.preventDefault();
              }
            }}
            className={cls}
            aria-disabled={disabled}
            aria-label={label}
            aria-selected={tab.key === activeTab}
            role="tab"
          >
            {iconAndLabel}
          </a>
        );
      } else if (useAnchorTabs && tab.href && typeof tab.href !== "string") {
        /* Render Anchors when they are provided as ReactNode callbacks instead of strings. */
        return tab.href(iconAndLabel, cls, key, disabled, tab.key === activeTab);
      }

      /* Render buttons as default, if not href is specified */
      return (
        <button
          key={key}
          name={`fdir-tab-view-desktop-button-${key}`}
          className={cls}
          onClick={!disabled ? onClick : undefined}
          disabled={disabled}
          aria-disabled={disabled}
          aria-label={label}
          aria-selected={tab.key === activeTab}
          role="tab"
        >
          {icon ? (
            <IconWrapper source={icon} variant={disabled ? "disabled-light" : "light"} />
          ) : null}
          {label}
        </button>
      );
    };

    return (
      <div className="fdir-tab-view2__desktop" ref={tabsDesktopRef} role="tablist">
        {tabs.map(makeTabButton)}
      </div>
    );
  };

  const makeMobile = (): ReactNode => {
    const tabsWithClickHandler: TabOptionsWithOnClick[] = tabs.map((tab) => {
      const { key, label, disabled, icon, href } = tab;
      const onClick = (): void => setActiveTab(key);
      return {
        key,
        label,
        disabled,
        icon,
        onClick,
        href,
      };
    });

    return (
      <TabDropdown
        options={tabsWithClickHandler}
        activeTab={activeTab}
        useAnchorTabs={useAnchorTabs}
      />
    );
  };

  return (
    <div
      key={`isMobileState-${isMobileState}`}
      className={`fdir-tab-view2 ${isReachingMobileBreakpoint ? "mobile" : ""}`}
      ref={tabsContainerRef}
    >
      {isMobileState ? makeMobile() : makeDesktop()}
    </div>
  );
};
