import type { KeyboardEvent, MouseEvent, ReactNode } from "react";
import { useState } from "react";

import clsx from "clsx";

type TabDeprecated = {
  /** En unik nøkkel for fanen. Brukes for å sette aktiv fane. */
  key: number | string;
  /** Visningsnavnet på fanen. */
  label: number | string;
  /** Innholdet i fanen. Brukes som et alternativ til `children`. */
  content: ReactNode;
  href?: string;
  disabled?: boolean;
};

export interface TabViewDeprecatedProps {
  /** Fanene i TabView-et. */
  tabs?: TabDeprecated[];
  /** Egendefinerte navigasjonselementer.
   * Angis som `ul`, og hvert `li`-element må inneholde et `a`-element.
   * Bruk klassenavnet `active` for å markere aktiv fane.
   * `NavList` kombineres med `children` og erstatter `tabs`.
   * (dvs: bruk enten `tabs` ELLER `NavMenu` + `children`)
   * */
  NavMenu?: ReactNode;
  /** Nodes to show above the content area. */
  children?: ReactNode;
  /** Kalles når det velges fane. */
  onTabChange?: (valgtTabKey: number | string) => void;
  /** Fjerner horisontal og vertikal padding. Brukes gjerne dersom TabViewet skal inneholde et Grid. */
  noPadding?: boolean;
  /** Fjerner bakgrunn og padding. */
  noBox?: boolean;
  /** Styrer hvilken tab som er aktiv. Brukes i kombinasjon med `tabs` */
  activeTabKey?: number | string;
  /** Innholdet i fanen. Innhold spesifisert her vises uavhengig av hvilken fane som er valgt. */
  PreContent?: ReactNode;
  /** HTML #id */
  id?: string;
}

/**
 * @deprecated
 * @see TabView
 * */
export const TabViewDeprecated = (props: TabViewDeprecatedProps) => {
  const { id, children, tabs, activeTabKey, noPadding, noBox, NavMenu, PreContent } = props;

  const [activeTabId, setActiveTabId] = useState(activeTabKey);
  const useCustomNav = !!NavMenu;
  const useTabs = !!tabs;
  const useTabContent = useTabs && !!tabs[0].content;

  const generateTabPanelId = (tab: TabDeprecated) => `tab-panel-${tab.key}`;
  const generateTabLabelId = (tab: TabDeprecated) => `tab-label-${tab.key}`;

  const rootClass = "fdir-tab-view";

  const renderTabPanels = () => {
    if (useCustomNav || !useTabContent) {
      return children;
    }
    return tabs.map((tab) => (
      <div
        role="tabpanel"
        id={generateTabPanelId(tab)}
        aria-labelledby={generateTabLabelId(tab)}
        key={tab.key}
        hidden={tab.key !== activeTabId}
      >
        {tab.content}
      </div>
    ));
  };

  const changeTab = (tab: TabDeprecated) => {
    if (!useTabContent || tab.disabled) {
      return;
    }
    props.onTabChange?.(tab.key);
    setActiveTabId(tab.key);
  };

  const renderAnchor = (tab: TabDeprecated) => (
    <a
      id={generateTabLabelId(tab)}
      key={tab.key}
      href={tab.href}
      onClick={() => changeTab(tab)}
      onMouseDown={(e: MouseEvent<HTMLAnchorElement>) => {
        if (tab.disabled) {
          e.preventDefault();
        }
      }}
      onKeyPress={(e: KeyboardEvent) => {
        if (e.key === "Enter") {
          changeTab(tab);
        }
      }}
      data-label={tab.label}
      aria-selected={tab.key === activeTabId}
      aria-controls={generateTabPanelId(tab)}
      role="tab"
      tabIndex={tab.disabled ? -1 : 0}
    >
      {tab.label}
    </a>
  );

  return (
    <div
      id={id}
      className={clsx(
        "fdir-tab-view",
        { "fdir-tab-view--no-box": noBox },
        { "fdir-tab-view--no-padding": noPadding },
      )}
    >
      <nav className={`${rootClass}--nav`}>
        {useCustomNav && NavMenu}
        {!useCustomNav && (
          <ul role="tablist">
            {tabs &&
              tabs.map((tab) => (
                <li
                  key={tab.key}
                  className={clsx({ active: tab.key === activeTabId, disabled: tab.disabled })}
                >
                  {renderAnchor(tab)}
                </li>
              ))}
          </ul>
        )}
      </nav>

      {PreContent && <div className="fdir-tab-view__pre-content">{PreContent}</div>}

      <div className="fdir-tab-view__container">
        <div className="fdir-tab-view__content">{renderTabPanels()}</div>
      </div>
    </div>
  );
};
