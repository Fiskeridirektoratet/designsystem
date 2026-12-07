import { TextButton } from "@fdir-react/components/deprecated";
import clsx from "clsx";

interface PageSizesProps {
  pageSize: number;
  pageSizes: Array<number>;
  onPageSizeClick: (size: number) => void;
}
export function PageSizes({ pageSize, pageSizes, onPageSizeClick }: PageSizesProps) {
  return (
    <>
      {pageSizes.map((size) => (
        <TextButton
          key={`select-page-size-${size}`}
          className={clsx("fdir-pagination__page-sizes", {
            "fdir-pagination__page-sizes--selected": size === pageSize,
          })}
          label={size}
          isUnderlined={size === pageSize}
          onClick={() => onPageSizeClick(size)}
          ariaLabel={`Set table page size to ${size}`}
        />
      ))}
      <small className="fdir-pagination__page-sizes-side">/side</small>
    </>
  );
}
