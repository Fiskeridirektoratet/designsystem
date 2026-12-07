import { CheckboxGroup, type CheckboxOption } from "@fdir-react/components/inputs";

import type { DataTableColumn, DataTableProps } from "../DataTable";

import { stringify } from "../../../../helpers/stringify";

interface ColumnsContentProps<T> extends Required<
  Pick<DataTableProps<T>, "visibleColumns" | "setVisibleColumns">
> {
  columns: Array<DataTableColumn<T>>;
}

export function ColumnsContent<T>({
  columns,
  setVisibleColumns,
  visibleColumns,
}: ColumnsContentProps<T>) {
  return (
    <div className="fdir-data-table-header__column-content">
      <CheckboxGroup
        name="kolonner"
        label="Synlige kolonner"
        options={columns.map((c): CheckboxOption => ({
          key: stringify(c.selector),
          value: stringify(c.selector),
          label: c.title ?? "",
        }))}
        defaultValues={visibleColumns.map((col) => stringify(col))}
        onChange={(e) => {
          const changeMe = columns.find((col) => col.selector === e.target.value);
          if (!e.target.checked && changeMe) {
            setVisibleColumns((prev) => prev.filter((col) => col !== changeMe.selector));
          } else if (e.target.checked && changeMe) {
            setVisibleColumns((prev) =>
              prev.includes(changeMe.selector) ? prev : [...prev, changeMe.selector],
            );
          }
        }}
      />
    </div>
  );
}
