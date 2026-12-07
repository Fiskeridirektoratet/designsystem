import type { ReactElement, ReactNode } from "react";
import React, { isValidElement } from "react";

import { StatusV1 } from "@fdir-react/components/data-presentation";

export type StatusGroupProps = {
  /** StatusV1 blir rendret som children med spesifikk styling */
  children: ReactNode;
  /** UU forklaring for gruppen. */
  ariaLabel?: string;
};

/**
  StatusGroupV1 er en hjelpe komponentent. Den er brukt for å style flere statuser (meta data) i RightPaneV1
  */

/**
 * @deprecated Replaced with {@link MetaDataGroupV1}
 */

export const StatusGroupV1 = ({ children, ariaLabel }: StatusGroupProps): React.ReactElement => {
  const statusChildren: ReactElement<typeof StatusV1>[] = [];

  const isStatusV1 = (obj: unknown): obj is ReactElement<typeof StatusV1> =>
    isValidElement(obj) && obj.type === StatusV1;

  React.Children.forEach(children, (child) => {
    if (isStatusV1(child)) {
      statusChildren.push(child as ReactElement<typeof StatusV1>);
    }
  });

  return (
    <div className="fdir-status-group" role="group" aria-label={ariaLabel}>
      <div className="fdir-status-group__children-container">{...statusChildren}</div>
    </div>
  );
};
