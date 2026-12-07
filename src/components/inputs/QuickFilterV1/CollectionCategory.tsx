import { useState } from "react";
import type { ReactElement, ReactNode } from "react";

import { IconWrapper } from "@fdir-react/components/assets";
import { Typography } from "@fdir-react/components/data-presentation";
import { ChevronDownSmall, ChevronUpSmall } from "@fdir-react/icons";
import clsx from "clsx";

export interface CollectionCategoryProps {
  children: ReactNode;
  label: string;
  isOpen?: boolean;
}

export const CollectionCategory = (props: CollectionCategoryProps): ReactElement => {
  const { children, label, isOpen = false } = props;
  const [isCollapsed, setCollapsed] = useState(!isOpen);

  const toggleCollapse = () => {
    setCollapsed(!isCollapsed);
    return isCollapsed;
  };

  return (
    <div className="fdir-collection-category">
      <button
        className={clsx("fdir-collection-category__button", {
          collapsed: isCollapsed,
        })}
        id="categoryToggle"
        onClick={toggleCollapse}
      >
        <div className="fdir-collection-category__button__container">
          <Typography variant="category">{label}</Typography>
          <IconWrapper source={isCollapsed ? ChevronDownSmall : ChevronUpSmall} />
        </div>
      </button>
      <div
        className={clsx("fdir-collection-category__dropdown-content", {
          collapsed: isCollapsed,
        })}
      >
        <div
          className={clsx("fdir-collection-category__children-container", {
            collapsed: isCollapsed,
          })}
        >
          {children}
        </div>
      </div>
    </div>
  );
};
