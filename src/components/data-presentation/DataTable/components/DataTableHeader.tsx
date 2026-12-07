import type { ReactNode } from "react";
import React, { useState } from "react";

import { IconWrapper } from "@fdir-react/components/assets";
import { TextButton } from "@fdir-react/components/deprecated";
import { Popover } from "@fdir-react/components/overlays";
import { Cancel, Search, Export, Columns, Filter } from "@fdir-react/icons";
import clsx from "clsx";

import type { DataTableColumn, DataTableProps } from "../DataTable";
import type { SearchContentProps } from "./SearchContent";

import { useMediaQueries } from "../../../../hooks";
import { GridItem } from "../../../layout/Grid";
import { ColumnsContent } from "./ColumnsContent";
import { SearchContent } from "./SearchContent";

type TabType = "" | "search" | "columns" | "filter" | "export";

export type DataTableHeaderProps<T> = SearchContentProps &
  Pick<DataTableProps<T>, "visibleColumns" | "setVisibleColumns"> & {
    columns?: Array<DataTableColumn<T>>;
    exportContent?: ReactNode;
    filterContent?: ReactNode;
    onCloseSearch?: () => void;
    onCloseFilter?: () => void;
  };

interface TabButtonProps {
  label: string;
  isOpen: boolean;
  onClick: React.MouseEventHandler<HTMLButtonElement>;
  Icon: ReactNode;
}

function TabButton({ label, isOpen, onClick, Icon: CustomIcon }: TabButtonProps) {
  const { isSmallMobile } = useMediaQueries();

  return (
    <TextButton
      label={(isOpen || !isSmallMobile) && label}
      icon={isOpen ? <IconWrapper source={Cancel} variant="light" /> : CustomIcon}
      onClick={onClick}
      aria-haspopup="true"
    />
  );
}

interface TabProps {
  className?: string;
  isOpen: boolean;
  children: ReactNode;
}

function Tab({ className, isOpen, children }: TabProps) {
  return (
    <li
      className={clsx(
        "fdir-data-table-header__tab",
        {
          "fdir-data-table-header__tab--open": isOpen,
        },
        className,
      )}
    >
      {children}
    </li>
  );
}

export function DataTableHeader<T>({
  searchFunction,
  searchPlaceholder,
  columns,
  visibleColumns,
  setVisibleColumns,
  exportContent,
  filterContent,
  onCloseSearch,
  onCloseFilter,
  searchOnKeypress,
}: DataTableHeaderProps<T>) {
  const [openTab, setOpenTab] = useState<TabType>("");

  const hasSearch = !!searchFunction;
  const hasExport = !!exportContent;
  const hasColumns = !!columns;
  const hasFilter = !!filterContent;
  const hasContent = hasSearch || hasExport || hasColumns || hasFilter;

  function closeTab() {
    if (openTab === "search" && onCloseSearch) {
      onCloseSearch();
    } else if (openTab === "filter" && onCloseFilter) {
      onCloseFilter();
    }
    setOpenTab("");
  }

  function showTabContent(): ReactNode {
    if (hasSearch && openTab === "search") {
      return (
        <SearchContent
          searchFunction={searchFunction}
          searchPlaceholder={searchPlaceholder}
          searchOnKeypress={searchOnKeypress}
        />
      );
    } else if (hasFilter && openTab === "filter") {
      return filterContent;
    } else if (hasExport && openTab === "export") {
      return exportContent;
    }
    return null;
  }

  // Statisk aria-label som dekker både NB og NN.
  const tableHeaderAriaLabel = "Tabell overskrifter og funksjoner";

  return hasContent ? (
    <nav className="fdir-data-table-header" aria-label={tableHeaderAriaLabel}>
      <ul className="fdir-data-table-header__tabs">
        {hasSearch && (
          <Tab className="fdir-data-table-header__tab--search" isOpen={openTab === "search"}>
            <TabButton
              label="Søk"
              Icon={<IconWrapper source={Search} variant="light" />}
              isOpen={openTab === "search"}
              onClick={() => (openTab === "search" ? closeTab() : setOpenTab("search"))}
            />
          </Tab>
        )}

        {hasExport && (
          <Tab isOpen={openTab === "export"}>
            <TabButton
              label="Eksport"
              Icon={<IconWrapper source={Export} variant="light" />}
              isOpen={openTab === "export"}
              onClick={() => (openTab === "export" ? closeTab() : setOpenTab("export"))}
            />
          </Tab>
        )}

        {hasColumns && (
          <Tab isOpen={openTab === "columns"}>
            <TabButton
              label="Kolonner"
              Icon={<IconWrapper source={Columns} variant="light" />}
              isOpen={openTab === "columns"}
              onClick={() => (openTab === "columns" ? closeTab() : setOpenTab("columns"))}
            />
            {openTab === "columns" && visibleColumns && setVisibleColumns && (
              <Popover>
                <ColumnsContent
                  columns={columns}
                  visibleColumns={visibleColumns}
                  setVisibleColumns={setVisibleColumns}
                />
              </Popover>
            )}
          </Tab>
        )}

        {hasFilter && (
          <Tab isOpen={openTab === "filter"}>
            <TabButton
              label="Filter"
              Icon={<IconWrapper source={Filter} variant="light" />}
              isOpen={openTab === "filter"}
              onClick={() => (openTab === "filter" ? closeTab() : setOpenTab("filter"))}
            />
          </Tab>
        )}
      </ul>
      <div
        className={clsx("fdir-data-table-header__tab-content", {
          "fdir-data-table-header__tab-content--open": openTab !== "" && openTab !== "columns",
        })}
      >
        <GridItem>{showTabContent()}</GridItem>
      </div>
    </nav>
  ) : null;
}
