import type { Option } from "../types";
import type { SearchBaseProps } from "./components/SearchBase";

import { SearchBase } from "./components/SearchBase";

export type SearchProps = SearchBaseProps & {
  /** Returns array of entire options from the selected item */
  onResultSelectItem?: (option: Option) => void;

  /** Default selected item */
  defaultSelectedItem?: Option;
};

export const Search = ({ onResultSelectItem, ...rest }: SearchProps) => (
  <SearchBase
    {...rest}
    // if onResultSelectItem is not defined search should fallback to searchResults
    onResultSelectItem={onResultSelectItem ? (items) => onResultSelectItem(items[0]) : undefined}
  />
);
