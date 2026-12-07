import type { Option } from "../types";
import type { SearchBaseProps } from "./components/SearchBase";

import { SearchBase } from "./components/SearchBase";

export type MultiSelectSearchProps = SearchBaseProps & {
  /** Returns array of entire options from the selected item */
  onResultSelectItem?: (option: Option[]) => void;

  /** Default selected items */
  defaultSelectedItems?: Option[];

  /** Default selected items */
  noChips?: boolean;
};

export const MultiSelectSearch = (props: MultiSelectSearchProps) => (
  <SearchBase
    {...props}
    isMultiSelect
    searchOnKeyPress={props.searchOnKeyPress ?? true}
    feedbackOnEmptySearch
  />
);
