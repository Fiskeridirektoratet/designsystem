import { useState } from "react";

import { IconWrapper } from "@fdir-react/components/assets";
import { SelectListSingle } from "@fdir-react/components/inputs";
import { ChevronDownSmall, ChevronUpSmall } from "@fdir-react/icons";
import clsx from "clsx";

import type { TabOptionsWithOnClick } from "./TabView";

export const TabDropdown = (props: {
  activeTab: number;
  options: TabOptionsWithOnClick[];
  useAnchorTabs?: boolean;
}) => {
  const { activeTab, options, useAnchorTabs } = props;
  const [isOpen, setIsOpen] = useState(false);
  const active = options[activeTab];

  const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsOpen(false);
    }
  };

  return (
    <div className="fdir-tab-dd" onBlur={(e) => handleBlur(e)}>
      <button
        name="Nedtrekk for å velge arkfane"
        className={clsx("fdir-tab-dd__header", {
          "fdir-tab-dd__header--is-open": isOpen,
        })}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={active.label}
        tabIndex={0}
      >
        <div className={clsx("fdir-tab-dd__header__title")}>
          {active.icon ? (
            <IconWrapper
              ariaLabel="Arkfane ikon"
              variant={active.disabled ? "disabled-light" : "light"}
              source={active.icon}
            />
          ) : null}
          <span className="fdir-tab-dd__header__title__label">{active.label}</span>
        </div>
        {isOpen ? (
          <ChevronUpSmall ariaLabel="Ikon pil opp" primaryColor="#14406B" />
        ) : (
          <ChevronDownSmall ariaLabel="Ikon pil ned" primaryColor="#14406B" />
        )}
      </button>

      <SelectListSingle
        className="fdir-tab-dd__select-list"
        items={options.map((o) => ({ ...o, value: `${o.key}` }))}
        shouldHideOnClick
        shouldOverlapElements
        isClosed={!isOpen}
        initialSelectedItem={`${activeTab}`}
        onSelect={(index) => options[parseInt(index)].onClick()}
        onStateChange={(selectListClosed) => setIsOpen(!selectListClosed)}
        useAnchors={useAnchorTabs}
        isTabs
      />
    </div>
  );
};
