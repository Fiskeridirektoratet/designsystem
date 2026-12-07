import type { ReactElement, ReactNode } from "react";
import React, { isValidElement } from "react";

import { MetaDataV1 } from "@fdir-react/components/data-presentation";

export type MetaDataGroupV1Props = {
  /** MetaDataV1 blir rendret som children med spesifikk styling */
  children: ReactNode;
  /** UU forklaring for gruppen. */
  ariaLabel?: string;
};

/**
 * MetaDataGroupV1 er en hjelpe komponentent. Den er brukt for å style flere MetaDataV1 i RightPaneV1
 */

export const MetaDataGroupV1 = ({
  children,
  ariaLabel,
}: MetaDataGroupV1Props): React.ReactElement => {
  const metaDataChildren: ReactElement<typeof MetaDataV1>[] = [];

  const isMetaDataV1 = (obj: unknown): obj is ReactElement<typeof MetaDataV1> =>
    isValidElement(obj) && obj.type === MetaDataV1;

  React.Children.forEach(children, (child) => {
    if (isMetaDataV1(child)) {
      metaDataChildren.push(child as ReactElement<typeof MetaDataV1>);
    }
  });

  return (
    <div className="fdir-metadata-group" role="group" aria-label={ariaLabel}>
      <div className="fdir-metadata-group__children-container">{...metaDataChildren}</div>
    </div>
  );
};
