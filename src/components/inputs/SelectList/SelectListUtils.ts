import type { ReactElement } from "react";

import type { BaseIconProps } from "@fdir-react/components/assets";
import type { AnchorTabCallback } from "@fdir-react/components/inputs";

interface SelectListItemProps {
  value: string;
  label: string;
  disabled?: boolean;
  itemAriaLabel?: string;
  /**
   * href can be either string, or a wrapping callback, that takes a ReactNode child, and returns a ReactNode wrapping said child.
   * This is needed on Min side, where we use react-router links, which are not strings but ReactNodes.
   */
  href?: string | AnchorTabCallback;
}

export interface SelectListItemWithIconProps extends SelectListItemProps {
  icon?: (iconProps: BaseIconProps<string>) => ReactElement | React.JSX.Element;
}

interface SingleSpecificProps {
  shouldHideOnClick?: boolean;
  /** Can be used to extract the key of which item is selected. */
  onSelect?: (selectedKey: string) => void;
  /** Optionally use anchor tags instead of button tags. Used by dependent component TabDropdown. */
  useAnchors?: boolean;
  initialSelectedItem?: string;
  items: SelectListItemWithIconProps[];
}

interface MultiSpecificProps {
  /** Can be used to extract the keys of which items  selected */
  onSelect?: (selectedKey: string[]) => void;
  initialSelectedItems?: string[];
  items: SelectListItemProps[];
}

interface CommonProps {
  className?: string;
  isClosed?: boolean;
  shouldOverlapElements?: boolean;
  /** Can be used to access whether the selected item list is open or not. */
  onStateChange?: (isClosed: boolean) => void;
  /** Optionally set aria-role Tab. Required for dependent component TabDropdown. */
  isTabs?: boolean;
}

export type SelectListSingleProps = CommonProps & SingleSpecificProps;

export type SelectListMultiProps = CommonProps & MultiSpecificProps;
