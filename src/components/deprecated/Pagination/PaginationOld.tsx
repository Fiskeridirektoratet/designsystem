import { useEffect, useState } from "react";

import { Grid, GridItem } from "../../layout/Grid";
import { PageSelection } from "./components/PageSelection";
import { PageSizes } from "./components/PageSizes";
import { PageState } from "./components/PageState";

function calculateNumberOfPages(totalNumberOfElements: number, pageSize: number) {
  const rest = totalNumberOfElements % pageSize;
  const numberOfCompletePages = Math.floor(totalNumberOfElements / pageSize);
  return rest === 0 ? numberOfCompletePages : numberOfCompletePages + 1;
}

function calculateNewCurrentPageNumber(
  currentPage: number,
  oldPageSize: number,
  newPageSize: number,
  totalNumberOfElements: number,
) {
  const showingFrom = totalNumberOfElements > 1 ? oldPageSize * (currentPage - 1) + 1 : 0;
  return Math.floor(showingFrom / newPageSize) + 1;
}

export interface PaginationPropsOld {
  /**
   * Totalt antall elementer.
   */
  totalNumberOfElements: number;
  /**
   * Sett hvilken side tabellen skal vise.
   */
  pageNr?: number;
  /**
   * Sett initiell sidestørrelse.
   */
  initialPageSize?: number;
  /**
   * Angi valg av sidestørrelse.
   */
  pageSizes?: Array<number>;
  /**
   * Funksjon som kjøres når sidestørrelsen blir endret.
   */
  onPageSizeChange?: (pageSize: number, newPage: number) => void;

  /**
   * Funksjon som kjøres når siden endres.
   */
  onPageChange?: (pageSize: number, page: number) => void;
  /**
   * Funksjon som kjøres når sidevalg pekes på
   */
  onPageSelectionHover?: (pageSize: number) => void;
}

export function PaginationOld({
  totalNumberOfElements,
  pageNr = 1,
  onPageSizeChange,
  onPageChange,
  onPageSelectionHover,
  initialPageSize = 10,
  pageSizes = [10, 25, 50],
}: PaginationPropsOld) {
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [currentPage, setCurrentPage] = useState(pageNr);
  const numberOfPages = calculateNumberOfPages(totalNumberOfElements, pageSize);

  useEffect(() => {
    setCurrentPage(pageNr);
  }, [pageNr]);

  useEffect(() => {
    setPageSize(initialPageSize);
  }, [initialPageSize]);

  return (
    <Grid>
      <GridItem colSpan={9} justifySelf="start" justifySelfMobile="center">
        <Grid columns={6} columnsMobile={1}>
          <GridItem colSpan={2} justifySelf="start" justifySelfMobile="center" isVerticallyCentered>
            <PageState
              pageSize={pageSize}
              totalNumberOfElements={totalNumberOfElements}
              currentPage={currentPage}
            />
          </GridItem>
          <GridItem colSpan={4} isHiddenOnMobile justifySelf="start" isVerticallyCentered>
            <PageSizes
              pageSize={pageSize}
              pageSizes={pageSizes}
              onPageSizeClick={(size) => {
                const newPage = calculateNewCurrentPageNumber(
                  currentPage,
                  pageSize,
                  size,
                  totalNumberOfElements,
                );
                setPageSize(size);
                setCurrentPage(newPage);
                if (onPageSizeChange) {
                  onPageSizeChange(size, newPage);
                }
              }}
            />
          </GridItem>
        </Grid>
      </GridItem>
      <GridItem colSpan={3} justifySelf="end" justifySelfMobile="center" isVerticallyCentered>
        <PageSelection
          numberOfPages={numberOfPages}
          currentPage={currentPage}
          onPageSelection={(page) => {
            setCurrentPage(page);
            if (onPageChange) {
              onPageChange(pageSize, page);
            }
          }}
          onMouseEnter={onPageSelectionHover}
        />
      </GridItem>
    </Grid>
  );
}
