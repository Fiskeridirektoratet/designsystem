import type { KeyboardEvent, ReactElement, ReactNode } from "react";

import clsx from "clsx";

import type { Option } from "../../types";

type Props = {
  item: Option;
  selected: boolean;
  onSelect: (e: Option) => void;
  onKeyDown?: (e: KeyboardEvent) => void;
  setRef?: (node: HTMLLIElement | null) => void;
  label?: ReactNode;
};

export const OptionItem = ({
  item,
  selected,
  onSelect,
  setRef,
  onKeyDown,
  label,
}: Props): ReactElement => (
  <li
    className={clsx("fdir-os__option", {
      "fdir--selected": selected,
    })}
    ref={(node) => setRef?.(node)}
    tabIndex={0}
    role="option"
    aria-selected="false"
    onKeyDown={onKeyDown}
    onClick={(e) => {
      e.stopPropagation();
      onSelect(item);
    }}
    onKeyPress={(e: KeyboardEvent) => {
      if (e.key === "Enter") {
        onSelect(item);
      }
    }}
    key={item.value}
  >
    {label ?? item.label}
  </li>
);
