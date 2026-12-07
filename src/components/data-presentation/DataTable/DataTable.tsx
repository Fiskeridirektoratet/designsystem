import type { Dispatch, ReactElement, ReactNode } from "react";
import React, { useEffect, useRef, useState } from "react";

import { Typography } from "@fdir-react/components/data-presentation";
import { WaveLoader } from "@fdir-react/components/feedback";
import useScrollEffect from "@fdir-react/hooks/useScrollEffect";
import useWidthEffect from "@fdir-react/hooks/useWidthEffect";
import clsx from "clsx";

import type { TooltipProps } from "../../guidance/Tooltip";

import { useMediaQueries } from "../../../hooks";
import { PaginationOld } from "../../deprecated/Pagination";
import { Tooltip } from "../../guidance/Tooltip";
import { Grid, GridItem } from "../../layout/Grid";
import { DataTableHeader, type DataTableHeaderProps } from "./components/DataTableHeader";
import { DataTableTh } from "./DataTableTh";

export interface DataTableColumn<T> {
  title?: string;
  titleShortForm?: string;
  toolTip?: string;
  selector: keyof T;
  render?: (row: T) => ReactNode;
  footer?: (rows: Array<T>) => ReactNode;
  renderIf?: boolean;
  alignRight?: boolean;
  alignCenter?: boolean;
  styleOverride?: unknown;
  buttonColumn?: boolean;
}

type Pagination = {
  mode: "API" | "default" | "manual";
  pageSizes?: Array<number>;
  onPageSelectionHover?: (page: number) => void;
};

export type APIPagination<T> = Pagination & {
  mode: "API";
  totalNumberOfElements: number;
  queryFunction: (pageToQuery: number, numberOfElementsToQuery: number) => Promise<Array<T>>;
  initialPageSize: number;
};

type DefaultPagination = Pagination & {
  mode: "default";
  initialPageSize: number;
};

type ManualPagination = Pagination & {
  mode: "manual";
  currentPageNumber: number;
  pageSize: number;
  totalNumberOfPages: number;
  totalNumberOfElements: number;
  onPageSizeChange: (pageSize: number, page: number) => void;
  onPageChange: (pageSize: number, page: number) => void;
};

export interface DataTableProps<T> {
  /** Array med kolonnedefinisjoner. Hvert objekt kan ha følgende props:
   * - title: node som representerer kolonnens overskrift.
   * - titleShortForm: Kortere overskrift, brukes når compact = true.
   * - selector: Angir hvilken property på data-objektet som inneholder verdien som skal vises.
   * - render: Overstyrer kolonnens innhold med en egendefinert funksjon. Mottar gjeldende rad som argument.
   * - footer: Funksjon for å rendre en footer-kolonne.
   * - renderIf: Skjuler en kolonne når false. Defaulter til true.
   * - alignRight: Tekstinnhold til høyrejustert når true. Defaulter til false.
   * - alignCenter: Tekstinnhold til midtjustert når true. Defaulter til false.
   * - styleOverride: css styling som leggest til på th og td */
  columns: DataTableColumn<T>[];
  /** Brukes for å deklarere hvilke kolonner (spesifisert av `selector` i `columns`) som skal vises ved initial render. */
  visibleColumns?: DataTableColumn<T>["selector"][];
  /**
   * Funksjon for å sette tilstanden til `visibleColumns`.
   * Trengs kun dersom ekstern state brukes for å definere `visibleColumns`
   * og denne staten skal holdes i sync med DataTables interne state for synlige
   * kolonner */
  setVisibleColumns?: Dispatch<React.SetStateAction<(keyof T)[]>>;
  /** Radene i tabellen. Angis som array av objekter. */
  data: Array<T>;
  /** Angir den propertyen på raden som skal brukes som key. */
  rowKeySelector: keyof T;
  /** Funksjon som kjøres når en rad klikkes på.
   * Funksjonen mottar 2 argument: objektet raden representerer, og klikk-eventet. */
  onRowClick?: (row: T) => void;
  /** Funksjon som kjøres når en kolonnetittel klikkes på.
   * Funksjonen mottar 2 argument: objektet kolonnen representerer, og klikk-eventet. */
  onColumnSort?: (column: DataTableColumn<T>, e: React.MouseEvent) => void;
  /** Funksjon som kjøres når en rad blir pekt på. */
  onRowHover?: (row: T) => void;
  /** Funksjon for å evaluere om en gitt rad skal være klikkbar. Defaulter til true når onRowClick er angitt. */
  rowIsClickable?: (row: T) => boolean;
  /** Funksjon for å evaluere om en gitt rad er valgt. */
  rowIsSelected?: (row: T) => boolean;
  /** Aktiverer kompakt visning.
   * Som standard aktiveres dette automatisk på mobile flater. */
  compact?: boolean;
  /** Maks høyde på tabellen */
  /** @deprecated Ta kontakt med DS */
  maxHeight?: string;
  /** Aktiverer styling tilpasset hvit bakgrunn. Brukes når DataTable ligger i en hvit boks. */
  /** @deprecated Komponenten styrer dette selv */
  onWhiteBackground?: boolean;
  /** Ekstra klassenavn. * */
  className?: string;
  /** Slå på paginering.
   * API-modus overlater håndtering av visning av data til forbuker, mens ved innebygget håndterer komponenten visning av data selv. */
  paginationOptions?: APIPagination<T> | DefaultPagination | ManualPagination;
  /** Viser header over tabellen som gir mulighet til å søke i tabellen og å vise/skjule valgfrie kolonner.
   */
  headerOptions?: DataTableHeaderProps<T>;
  /** Feilmelding som vises i stedenfor tabell med data */
  errorMessage?: string;
  /** Show same colour background on all rows */
  /** @deprecated Komponenten styrer dette selv */
  uniformBackground?: boolean;
  /** Where the tooltip should appear on hover */
  alignToolTip?: TooltipProps;
  /** enable nowrap on text-wrap */
  /** @deprecated Komponenten styrer dette selv */
  noTextWrap?: boolean;
  /** enable loading state */
  /** Her kan det vurderes å bruke keepPreviousData/placeholderData fra SWR/TanStack,
   *  som gir en bedre brukeropplevelse ved lasting av data i tabeller.
   */
  isLoading?: boolean;
  /** If the loader should be in center */
  /** Her kan det vurderes å bruke keepPreviousData/placeholderData fra SWR/TanStack,
   *  som gir en bedre brukeropplevelse ved lasting av data i tabeller.
   */
  centerLoader?: boolean;
  /** The number of rows the loader should fill. Ideally this is equivalent to the data size that you are expecting. */
  /** Her kan det vurderes å bruke keepPreviousData/placeholderData fra SWR/TanStack,
   *  som gir en bedre brukeropplevelse ved lasting av data i tabeller.
   */
  loaderNumRows?: number;
}

function renderColumn<T>(row: T, colDef: DataTableColumn<T>, rowKeySelector: keyof T) {
  const key = `${JSON.stringify(row[rowKeySelector])}-${JSON.stringify(colDef.selector)}`;
  const cssClass = () =>
    clsx("fdir-data-table_cell", {
      "fdir-data-table_align-right": colDef.alignRight,
      "fdir-data-table_align-center-data": colDef.alignCenter,
      "fdir-data-table_button-column": colDef.buttonColumn,
    });

  if (typeof colDef.render === "function") {
    const style = colDef.styleOverride ? { style: colDef.styleOverride } : {};
    return (
      <td {...style} key={key} className={cssClass()}>
        {colDef.render(row)}
      </td>
    );
  }
  const rowData = row[colDef.selector];
  let rowValue: T[keyof T] | string = rowData;
  if (Array.isArray(rowData)) {
    rowValue = rowData.join(", ");
  }

  const style = colDef.styleOverride ? { style: colDef.styleOverride } : {};
  return (
    <td {...style} key={key} className={cssClass()}>
      {rowValue as string}
    </td>
  );
}

function renderColumnFooter<T>(rows: Array<T>, colDef: DataTableColumn<T>) {
  const key = `${JSON.stringify(colDef.selector)}-foot`;
  const cssClass = () =>
    clsx("fdir-data-table_footer-cell", {
      "fdir-data-table_align-right": colDef.alignRight,
      "fdir-data-table_align-center-data": colDef.alignCenter,
    });

  if (typeof colDef.footer === "function") {
    return (
      <td key={key} className={cssClass()}>
        {colDef.footer(rows)}
      </td>
    );
  }
  return <td key={key} className={cssClass()} aria-label={key} />;
}

function shouldRender<T>(colDef: DataTableColumn<T>): boolean {
  return colDef.renderIf !== false;
}

function handleRowClick<T>(row: T, _event: React.MouseEvent, customClickHandler: (r: T) => void) {
  if (customClickHandler) {
    customClickHandler(row);
  }
}

function handleRowHover<T>(row: T, hoverHandler: (r: T) => void) {
  if (hoverHandler) {
    hoverHandler(row);
  }
}

function ErrorMessageBody({ message, nrOfColumns }: { message: string; nrOfColumns: number }) {
  return (
    <tbody className="fdir-data-table__error-message">
      <tr>
        <td colSpan={nrOfColumns}>{message}</td>
      </tr>
    </tbody>
  );
}

function Table<T>({
  onWhiteBackground = true,
  className,
  columns,
  data,
  rowKeySelector,
  onColumnSort,
  onRowClick,
  onRowHover,
  rowIsClickable,
  rowIsSelected,
  errorMessage,
  uniformBackground = true,
  alignToolTip,
  noTextWrap = true,
  isLoading,
  centerLoader,
  loaderNumRows,
}: DataTableProps<T>) {
  const hasFooter = columns.filter((col) => typeof col.footer === "function").length > 0;
  const scrollableDivRef = useRef<HTMLDivElement>(null);
  const [overflow, setOverflow] = useState(false);
  const [gradientLeft, setGradientLeft] = useState(false);
  const [gradientRight, setGradientRight] = useState(true);

  useWidthEffect(() => {
    if (scrollableDivRef.current) {
      setOverflow(scrollableDivRef.current.scrollWidth > scrollableDivRef.current.clientWidth);
    }
  }, [scrollableDivRef]);

  useScrollEffect(() => {
    if (scrollableDivRef.current) {
      setGradientLeft(scrollableDivRef.current.scrollLeft > 0);
      setGradientRight(
        scrollableDivRef.current.scrollLeft <
          scrollableDivRef.current.scrollWidth - scrollableDivRef.current.clientWidth,
      );
    }
  }, [scrollableDivRef]);

  return (
    <div
      tabIndex={-1}
      className={clsx("fdir-data-table__gradient-container", {
        "fdir-data-table__gradient-container-right": gradientRight,
        "fdir-data-table__gradient-container-left": gradientLeft,
      })}
    >
      <div
        className={clsx({
          "fdir-data-table__gradient": overflow,
          "fdir-data-table__gradient-left": gradientLeft,
        })}
      />
      <div
        className={clsx({
          "fdir-data-table__gradient": overflow,
          "fdir-data-table__gradient-right": gradientRight,
        })}
      />
      <div tabIndex={0} ref={scrollableDivRef} className="fdir-data-table__scrollable-wrapper">
        <table
          className={clsx(
            "fdir-data-table",
            { "fdir-data-table--on-white": onWhiteBackground },
            { "fdir-data-table__no-text-wrap": noTextWrap },
            { "fdir-data-table__overflow": overflow },
            className,
          )}
        >
          <thead>
            <tr>
              {columns.map(
                (col: DataTableColumn<T>, index) =>
                  shouldRender(col) && (
                    <DataTableTh
                      key={`${col.title}-${index}`}
                      col={col}
                      onColumnSort={onColumnSort}
                      toolTip={
                        <Tooltip align={alignToolTip?.align} value={col.toolTip} toolTipPortal />
                      }
                    />
                  ),
              )}
            </tr>
          </thead>
          {errorMessage ? (
            <ErrorMessageBody
              message={errorMessage}
              nrOfColumns={columns.filter(shouldRender).length}
            />
          ) : (
            <tbody>
              {!isLoading &&
                data &&
                data.map((row: T) => {
                  const clickable =
                    !!onRowClick &&
                    (typeof rowIsClickable === "undefined" ||
                      (typeof rowIsClickable === "function" && rowIsClickable(row)));

                  const selected = rowIsSelected ? rowIsSelected(row) : false;
                  const onMouseEnter = onRowHover
                    ? () => clickable && handleRowHover(row, onRowHover)
                    : undefined;
                  return (
                    <tr
                      className={clsx({
                        "fdir-data-table__row--clickable": clickable,
                        "fdir-data-table__row--uniform-background": uniformBackground,
                        "fdir-data-table__row--selected": selected,
                      })}
                      key={JSON.stringify(row[rowKeySelector])}
                      onClick={(e) => clickable && handleRowClick(row, e, onRowClick)}
                      onMouseEnter={onMouseEnter}
                    >
                      {columns.map(
                        (column) =>
                          shouldRender(column) && renderColumn(row, column, rowKeySelector),
                      )}
                    </tr>
                  );
                })}
              {isLoading && (!loaderNumRows || (loaderNumRows && loaderNumRows <= 1)) && (
                <tr>
                  <td
                    colSpan={centerLoader ? columns.length : undefined}
                    aria-label="loading"
                    key="loader-row"
                  >
                    <WaveLoader />
                  </td>
                </tr>
              )}
              {isLoading &&
                loaderNumRows &&
                Array.from({ length: loaderNumRows }, (_, i) => i).map((i) => (
                  <tr key={`loader-row-${i}`}>
                    {i === 0 && (
                      <td
                        colSpan={centerLoader ? columns.length : undefined}
                        rowSpan={i === 0 ? loaderNumRows : 1}
                        aria-label="loading-placeholder"
                        key={`loader-placeholder-1${i}`}
                      >
                        <WaveLoader />
                      </td>
                    )}
                  </tr>
                ))}
            </tbody>
          )}

          {hasFooter && !errorMessage && (
            <tfoot>
              <tr>
                {columns.map((column) => shouldRender(column) && renderColumnFooter(data, column))}
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    </div>
  );
}

export function CompactTable<T>({
  columns,
  data,
  onRowClick,
  onRowHover,
  rowKeySelector,
  className,
  uniformBackground = true,
}: DataTableProps<T>) {
  const heading = (colDef: DataTableColumn<T>) => colDef.titleShortForm || colDef.title;

  return (
    <table
      className={clsx(
        "fdir-compact-table",
        { "fdir-data-table--clickable": onRowClick },
        className,
      )}
    >
      <tbody>
        {data.map((row: T) => {
          const onClick = onRowClick
            ? (event: React.MouseEvent<HTMLTableRowElement>) =>
                handleRowClick(row, event, onRowClick)
            : undefined;

          const onMouseEnter = onRowHover ? () => handleRowHover(row, onRowHover) : undefined;
          return (
            <tr
              key={JSON.stringify(row[rowKeySelector])}
              onClick={onClick}
              onMouseEnter={onMouseEnter}
            >
              <td>
                <table className="fdir-compact-table__row-table">
                  <tbody>
                    {columns.map(
                      (colDef: DataTableColumn<T>) =>
                        shouldRender(colDef) && (
                          <tr
                            key={colDef.title}
                            className={clsx({
                              "fdir-data-table__row--uniform-background": uniformBackground,
                            })}
                          >
                            <th scope="row">
                              <Typography variant="category">{heading(colDef)}</Typography>
                            </th>
                            {renderColumn(row, colDef as DataTableColumn<T>, rowKeySelector)}
                          </tr>
                        ),
                    )}
                  </tbody>
                </table>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

function getDataByPageNumberAndPageSize<T>(data: Array<T>, pageNumber: number, pageSize: number) {
  return data.slice(
    pageNumber === 1 ? pageNumber - 1 : (pageNumber - 1) * pageSize,
    pageNumber * pageSize,
  );
}

function parseVisibleColumns<T>(
  columns: DataTableColumn<T>[],
  visibleColumns: (keyof T)[],
): DataTableColumn<T>[] {
  return columns.filter((column) => visibleColumns.includes(column.selector));
}

export function DataTable<T>({
  data,
  compact,
  paginationOptions,
  headerOptions,
  columns,
  visibleColumns,
  setVisibleColumns,
  maxHeight,
  ...remainingProps
}: DataTableProps<T>): ReactElement {
  const { isMobile } = useMediaQueries();

  const initialPageSize =
    paginationOptions && Object.hasOwn(paginationOptions, "initialPageSize")
      ? (paginationOptions as DefaultPagination)?.initialPageSize
      : (paginationOptions as ManualPagination)?.pageSize;

  function initialSetData(inData: Array<T>) {
    if (paginationOptions) {
      return getDataByPageNumberAndPageSize(inData, 1, initialPageSize);
    }
    return inData;
  }

  const [displayData, setDisplayData] = useState(initialSetData(data));

  const [visibleColumnsInternal, setVisibleColumnsInternal] = useState(
    columns.map((col) => col.selector),
  );

  useEffect(() => {
    setVisibleColumnsInternal((prev) => visibleColumns ?? prev);
  }, [visibleColumns]);

  const [paginationPageSize, setPaginationPageSize] = useState(
    paginationOptions ? initialPageSize : undefined,
  );
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    if (paginationOptions && paginationPageSize) {
      setDisplayData(getDataByPageNumberAndPageSize(data, 1, paginationPageSize));
    } else {
      setDisplayData(data);
    }
  }, [data, paginationPageSize, paginationOptions]);

  async function handlePaginationChange(pageSize: number, newPage: number) {
    if (
      paginationOptions?.mode &&
      paginationOptions.mode === "API" &&
      paginationOptions.queryFunction
    ) {
      setDisplayData(await paginationOptions.queryFunction(newPage, pageSize));
    } else {
      setDisplayData(getDataByPageNumberAndPageSize(data, newPage, pageSize));
    }
  }

  const handleSearch = (text: string) => {
    setCurrentPage(1);
    if (headerOptions?.searchFunction) {
      headerOptions.searchFunction(text);
    }
  };

  const useCompact = compact === undefined ? isMobile : compact;

  const renderTable = () =>
    useCompact ? (
      <CompactTable
        {...remainingProps}
        columns={parseVisibleColumns<T>(columns, visibleColumnsInternal)}
        data={displayData}
      />
    ) : (
      <Table
        {...remainingProps}
        columns={parseVisibleColumns<T>(columns, visibleColumnsInternal)}
        data={displayData}
      />
    );

  return (
    <Grid>
      {headerOptions && (
        <GridItem>
          <DataTableHeader
            columns={columns}
            visibleColumns={visibleColumnsInternal}
            setVisibleColumns={setVisibleColumns ?? setVisibleColumnsInternal}
            searchFunction={headerOptions.searchFunction ? handleSearch : undefined}
            onCloseSearch={headerOptions.onCloseSearch}
            onCloseFilter={headerOptions.onCloseFilter}
            searchPlaceholder={headerOptions.searchPlaceholder}
            filterContent={headerOptions.filterContent}
            exportContent={headerOptions.exportContent}
          />
        </GridItem>
      )}
      <GridItem>
        {maxHeight ? (
          <div className="fdir-data-table-wrapper" style={{ maxHeight }}>
            {renderTable()}
          </div>
        ) : (
          renderTable()
        )}
      </GridItem>
      {paginationOptions && (
        <GridItem>
          <PaginationOld
            pageNr={currentPage}
            initialPageSize={paginationPageSize}
            pageSizes={paginationOptions.pageSizes}
            totalNumberOfElements={
              paginationOptions.mode === "API" || paginationOptions.mode === "manual"
                ? paginationOptions.totalNumberOfElements
                : data.length
            }
            onPageSizeChange={async (pageSize, newPage) => {
              if (Object.hasOwn(paginationOptions, "onPageSizeChange")) {
                (paginationOptions as ManualPagination).onPageSizeChange(pageSize, newPage);
              }
              setPaginationPageSize(pageSize);
              await handlePaginationChange(pageSize, newPage);
            }}
            onPageChange={async (pageSize, newPage) => {
              if (Object.hasOwn(paginationOptions, "onPageChange")) {
                (paginationOptions as ManualPagination).onPageChange(pageSize, newPage);
              }
              setCurrentPage(newPage);
              await handlePaginationChange(pageSize, newPage);
            }}
            onPageSelectionHover={paginationOptions.onPageSelectionHover}
          />
        </GridItem>
      )}
    </Grid>
  );
}
