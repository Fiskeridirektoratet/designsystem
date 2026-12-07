import React, { useEffect, useState } from "react";

import {
  ChevronLeftSmall,
  ChevronRightSmall,
  MoreSmall,
} from "@fdir-react/components/assets/icons/base";
import { ButtonV1 } from "@fdir-react/components/buttons";

export interface PaginationProps {
  pageNr?: number;
  pageSize?: number;
  mobilePageSize?: number;
  totalItems?: number;
  onPageChange?: (page: number) => void;
  pagesArray?: number[];
  arrayPageSize?: number;
  descending?: boolean;
}

/**
 * Renders a pagination component with customizable page size and total items.
 *
 * If the screen resolution is below 360px only the arrows are shown.
 *
 * @param {PaginationProps} props - The properties for the Pagination component.
 * @param {number}  [props.pageNr=1] - The current page number.
 * @param {number} [props.pageSize=10] - The number of items per page.
 * @param {number} [props.mobilePageSize=5] - The number of items per page for mobile devices.
 * @param {number} [props.totalItems=0] - The total number of items.
 * @param {Function} [props.onPageChange] - The function to call when the page is changed.
 * @param {number[]} [props.pagesArray] - An array of specific page numbers to show in the pagination component.
 * @param {number} [props.arrayPageSize] - The number of items per page when using pagesArray.
 * @param {boolean} [props.descending] - Set this to true to flip navigation buttons. I.e right button should go from 2010 to 2009
 * @returns {React.ReactElement} The Pagination component.
 */
export function Pagination({
  pageNr = 1,
  pageSize = 10,
  mobilePageSize = 5,
  totalItems = 0,
  onPageChange = () => {},
  pagesArray = [],
  arrayPageSize,
  descending = false,
}: PaginationProps): React.ReactElement {
  const [isMobile, setIsMobile] = useState(false);
  const [showOnlyArrows, setShowOnlyArrows] = useState(false);

  const checkScreenResolution = () => {
    setIsMobile(window.innerWidth < 640);
    setShowOnlyArrows(window.innerWidth < 420);
  };

  useEffect(() => {
    checkScreenResolution();
    window.addEventListener("resize", checkScreenResolution);
    return () => window.removeEventListener("resize", checkScreenResolution);
  }, []);

  const effectivePageSize = arrayPageSize || (isMobile ? mobilePageSize : pageSize);
  const totalPages =
    pagesArray.length > 0 ? pagesArray.length : Math.ceil(totalItems / effectivePageSize);
  const maxPages = 5;

  const handleClick = (page: number) => {
    onPageChange(page);
  };

  let pages: number[];
  if (showOnlyArrows) {
    pages = [];
  }
  // If pagesArray is provided, use it to determine the pages to show
  // If pagesArray is provided and the viewport is mobile, only show 3 pages instead of 5
  else if (pagesArray.length > 0 && isMobile) {
    const startIndex = pagesArray.indexOf(pageNr);
    if (startIndex === 0) {
      pages = pagesArray.slice(0, 3);
    } else if (pagesArray.length === 2) {
      pages = pagesArray;
    } else if (startIndex === pagesArray.length - 1) {
      pages = pagesArray.slice(startIndex - 2, startIndex + 1);
    } else {
      pages = pagesArray.slice(startIndex - 1, startIndex + 2);
    }
  } else if (pagesArray.length > 0) {
    const currentPageIndex = pagesArray.indexOf(pageNr);
    if (pagesArray.length <= maxPages) {
      pages = pagesArray;
    } else if (currentPageIndex < 3) {
      pages = pagesArray.slice(0, maxPages - 2);
      pages.push(pagesArray[pagesArray.length - 1]);
    } else if (currentPageIndex >= pagesArray.length - 3) {
      pages = [pagesArray[0]].concat(
        pagesArray.slice(pagesArray.length - maxPages + 2, pagesArray.length),
      );
    } else {
      pages = [pagesArray[0], pagesArray[currentPageIndex], pagesArray[pagesArray.length - 1]];
    }
  }
  // If pagesArray is not provided, use totalItems to determine the pages to show
  else if (totalPages <= maxPages) {
    pages = Array.from({ length: totalPages }, (_, index) => index + 1);
  } else if (pageNr < 3 || pageNr === 3) {
    pages = Array.from({ length: maxPages - 2 }, (_, index) => index + 1);
    pages.push(totalPages);
  } else if (pageNr === totalPages - 2 || pageNr >= totalPages - 1) {
    pages = [1];
    pages.push(...Array.from({ length: maxPages - 2 }, (_, index) => totalPages - index).reverse());
  } else {
    pages = [1, pageNr, totalPages];
  }

  return (
    <div className="fdir-pagination-buttons">
      <div className="fdir-pagination-buttons--arrows">
        <ButtonV1
          icon={ChevronLeftSmall}
          onClick={() => handleClick(descending ? pageNr + 1 : pageNr - 1)}
          disabled={pageNr === 1 || (pagesArray.length > 0 && pageNr === pagesArray[0])}
          ariaProps={{ "aria-label": "Forrige side" }}
        />
      </div>
      <div className="fdir-pagination-buttons--numbers">
        {pages.map((pageNumber, index) => (
          <React.Fragment key={pageNumber}>
            {pageNumber > 1 && pageNumber - pages[index - 1] > 1 && (
              <ButtonV1 icon={MoreSmall} disabled ghost ariaProps={{ "aria-label": "Mer" }} />
            )}
            <ButtonV1
              label={`${pageNumber}`}
              className={`${pageNr === pageNumber ? "fdir-secondary-button--active" : ""}`}
              onClick={() => handleClick(pageNumber)}
              ghost
              ariaProps={{ "aria-label": `Side ${pageNumber}` }}
            />
          </React.Fragment>
        ))}
      </div>
      <div className="fdir-pagination-buttons--arrows">
        <ButtonV1
          icon={ChevronRightSmall}
          onClick={() => handleClick(descending ? pageNr - 1 : pageNr + 1)}
          disabled={
            pageNr === totalPages ||
            (pagesArray.length > 0 && pageNr === pagesArray[pagesArray.length - 1])
          }
          ariaProps={{ "aria-label": "Neste side" }}
        />
      </div>
    </div>
  );
}
