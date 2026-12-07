import { type ReactNode, useState } from "react";

import { Typography } from "@fdir-react/components/data-presentation";
import clsx from "clsx";

import type { DataTableColumn } from "./DataTable";

export const DataTableTh = <T,>({
  col,
  onColumnSort,
  toolTip,
}: {
  col: DataTableColumn<T>;
  onColumnSort?: (column: DataTableColumn<T>, e: React.MouseEvent) => void;
  toolTip: ReactNode;
}) => {
  const [isHovering, setIsHovering] = useState(false);
  const handleMouseOver = () => {
    setIsHovering(true);
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
  };

  return (
    <th
      onMouseOver={handleMouseOver}
      onMouseLeave={handleMouseLeave}
      onFocus={handleMouseOver}
      onClick={(e) => onColumnSort?.(col, e)}
      style={col.styleOverride ?? undefined}
      scope="col"
      className={clsx("fdir-data-table_cell", {
        "fdir-data-table_align-right": col.alignRight,
        "fdir-data-table_align-center-header": col.alignCenter,
        "fdir-data-table_button-column": col.buttonColumn,
      })}
    >
      <span>
        <Typography variant="category">{col.title}</Typography>
      </span>
      {isHovering && col.toolTip && toolTip}
    </th>
  );
};
