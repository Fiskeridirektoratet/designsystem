import type { ReactElement } from "react";
import React from "react";

import { IconWrapper } from "@fdir-react/components/assets";
import { TextButton } from "@fdir-react/components/deprecated";
import { ChevronLeftSmall, ChevronRightSmall } from "@fdir-react/icons";

import { Grid, GridItem } from "../../../layout/Grid";

const maximumNumberOfPagesToShow = 7;

interface PageSelectionProps {
  numberOfPages: number;
  currentPage: number;
  onPageSelection: (page: number) => void;
  onMouseEnter?: (page: number) => void;
}

type PageSelectionButtonProps = Pick<PageSelectionProps, "currentPage" | "onPageSelection"> & {
  pageNumber: number;
  onMouseEnter?: React.MouseEventHandler<HTMLButtonElement>;
};

function PageSelectionButton({
  pageNumber,
  currentPage,
  onPageSelection,
  onMouseEnter,
}: PageSelectionButtonProps) {
  return (
    <TextButton
      className="fdir-pagination__page-selection-button"
      label={pageNumber}
      ariaLabel={`Navigate to page ${pageNumber}.`}
      onClick={() => onPageSelection(pageNumber)}
      isUnderlined={currentPage === pageNumber}
      isDisabled={currentPage === pageNumber}
      onMouseEnter={onMouseEnter}
    />
  );
}
/**
 * This code contains some magical numbers which are used to show the correct page selection buttons based on the UI design.
 * The constraints are that a maximum of 7 pages can be selected from.
 * If there are 7 or less pages, all 7 selections are available.
 * If there are more than 7 pages, and the current page is the 5th or later, but not one of the last 4, show the first page, last page, current, previous and next page selections.
 * If there are more than 7 pages, and the current page is one of the 4 first, show the first 5 selections, and the last page selection.
 * If there are more than 7 pages, and the current page is one of the 4 last, show the last 5 selections, and the first page selection.
 *
 * Separators in the form of dots are added where there is a jump in ascending or descending page selection numbers.
 */
function assembleVisiblePageSelectionButtons(
  numberOfPages: number,
  currentPage: number,
  onPageSelection: (page: number) => void,
  onMouseEnter?: (page: number) => void,
): Array<ReactElement> {
  const pages: Array<ReactElement> = [];
  function addPageSelectionButtonForPage(pageNumber: number) {
    pages.push(
      <PageSelectionButton
        pageNumber={pageNumber}
        currentPage={currentPage}
        onPageSelection={onPageSelection}
        onMouseEnter={() => (onMouseEnter ? onMouseEnter(pageNumber) : null)}
      />,
    );
  }

  function addPageSelectionSeparator() {
    pages.push(<span aria-hidden="true">...</span>);
  }

  if (numberOfPages <= maximumNumberOfPagesToShow) {
    for (let i = 1; i <= numberOfPages; i += 1) {
      addPageSelectionButtonForPage(i);
    }
  } else if (currentPage > 4 && currentPage < numberOfPages - 3) {
    addPageSelectionButtonForPage(1);

    addPageSelectionSeparator();

    for (let i = currentPage - 1; i <= currentPage + 1; i += 1) {
      addPageSelectionButtonForPage(i);
    }
    addPageSelectionSeparator();

    addPageSelectionButtonForPage(numberOfPages);
  } else if (currentPage <= Math.floor(numberOfPages / 2)) {
    for (let i = 1; i <= maximumNumberOfPagesToShow - 2; i += 1) {
      addPageSelectionButtonForPage(i);
    }

    addPageSelectionSeparator();

    addPageSelectionButtonForPage(numberOfPages);
  } else if (currentPage > Math.floor(numberOfPages / 2)) {
    addPageSelectionButtonForPage(1);

    addPageSelectionSeparator();

    for (let i = numberOfPages - (maximumNumberOfPagesToShow - 3); i <= numberOfPages; i += 1) {
      addPageSelectionButtonForPage(i);
    }
  }

  return pages;
}

export function PageSelection({
  numberOfPages,
  currentPage,
  onPageSelection,
  onMouseEnter,
}: PageSelectionProps) {
  const pages = assembleVisiblePageSelectionButtons(
    numberOfPages,
    currentPage,
    onPageSelection,
    onMouseEnter,
  );

  return (
    <nav>
      <Grid
        className="fdir-pagination__page-selection"
        columns={9}
        columnsMobile={9}
        columnGap="xs"
      >
        <GridItem isVerticallyCentered colSpan={1} colSpanMobile={1}>
          <TextButton
            icon={<IconWrapper source={ChevronLeftSmall} />}
            className="fdir-pagination__page-selection-button"
            isIconExtraPadded
            ariaLabel="Navigate to previous page."
            onClick={() => onPageSelection(currentPage - 1)}
            isDisabled={numberOfPages <= 1 || currentPage === 1}
            onMouseEnter={() => (onMouseEnter ? onMouseEnter(currentPage - 1) : null)}
          />
        </GridItem>
        {pages.map((page, index) => (
          <GridItem key={`page-selection-${index}`} colSpan={1} colSpanMobile={1}>
            {page}
          </GridItem>
        ))}
        <GridItem colSpan={1} colSpanMobile={1}>
          <TextButton
            icon={<IconWrapper source={ChevronRightSmall} />}
            className="fdir-pagination__page-selection-button"
            ariaLabel="Navigate to next page."
            onClick={() => onPageSelection(currentPage + 1)}
            onMouseEnter={() => (onMouseEnter ? onMouseEnter(currentPage + 1) : null)}
            isDisabled={numberOfPages <= 1 || currentPage === numberOfPages}
          />
        </GridItem>
      </Grid>
    </nav>
  );
}
