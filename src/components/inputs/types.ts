import type { ReactNode } from "react";

export type Option = {
  /** Display value in UI */
  label: string;
  /** Internal id */
  value: string | number;
};

export type OptionGroup = {
  /** Display value in UI */
  label: string;
  /** Options in group */
  options: Option[];
};

export type OptionOrGroup = Option | OptionGroup;

export type SelectEvent = EventTarget & {
  target?: {
    value: string | number;
    name: string;
  };
};

export function isFlatOptions(oog: OptionOrGroup[]): oog is Option[] {
  return (oog as Option[])[0].value !== undefined;
}

export function isOptionGroup(oog: OptionOrGroup[]): oog is OptionGroup[] {
  return (oog as OptionGroup[])[0].options !== undefined;
}

/**
 * Callback type for TabView/TabDropdown/SelectList with "Anchor tabs",
 * where the anchors are not actual <a> elements, but ReactNode Links.
 */
export type AnchorTabCallback = (
  children: ReactNode,
  className: string,
  key: string | number,
  disabled?: boolean,
  selected?: boolean,
  handleClick?: () => void,
) => ReactNode;
