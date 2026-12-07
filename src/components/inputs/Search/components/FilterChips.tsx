import type { ReactElement, ReactNode } from "react";

import type { Option } from "@fdir-react/components/inputs";

import { Chip } from "@fdir-react/index";

const FilterChip = ({
  item,
  deselectItem,
  formattedLabelMap,
}: {
  item: Option;
  deselectItem: (o: Option) => void;
  formattedLabelMap?: Record<string, ReactNode>;
}) => {
  let text: string | ReactNode = item.label;
  if (formattedLabelMap && formattedLabelMap[item.label]) {
    text = formattedLabelMap[item.label];
  }
  return (
    <Chip
      removable
      key={`${item.label}:${item.value}`}
      onClick={() => deselectItem(item)}
      text={text}
      type="display"
    />
  );
};
export const FilterChips = ({
  selectedItems,
  deselectItem,
  formattedLabelMap,
}: {
  selectedItems: Option[];
  deselectItem: (o: Option) => void;
  formattedLabelMap?: Record<string, ReactNode>;
}): ReactElement => (
  <>{selectedItems.map((item) => FilterChip({ item, deselectItem, formattedLabelMap }))}</>
);
