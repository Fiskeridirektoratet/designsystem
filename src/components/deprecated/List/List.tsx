import { Children } from "react";
import type { ReactElement } from "react";

import clsx from "clsx";

import type { ListItemProps } from "./types";

interface ListProps {
  children: ReactElement<ListItemProps>[];
}

/**
 * @deprecated
 * All List-components will be replaced by the upcoming {@link LinkPanel} component
 */
export function List({ children }: ListProps) {
  const normalizedChildren = Children.toArray(children) as ReactElement<ListItemProps>[];
  const isTall = normalizedChildren.filter((c) => !!c.props.description).length > 0;
  return (
    <ul
      className={clsx("fdir-list", {
        "fdir-list--tall": isTall,
      })}
    >
      {normalizedChildren}
    </ul>
  );
}
