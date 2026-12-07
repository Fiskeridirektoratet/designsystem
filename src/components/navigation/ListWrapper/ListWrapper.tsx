import React from "react";

import clsx from "clsx";

type ListWrapperProps = {
  /** children to be rendered */
  children: React.ReactNode;
  /** type of child */
  listType: "LinkPanel" | "ListPanel";
};

/**
 * Brukes for å sette korrekt avstand mellom listeelementer ved å sette listType til LinkPanel eller ListPanel.
 */

export const ListWrapper = ({ children, listType }: ListWrapperProps) => (
  <ul
    className={clsx("fdir-listwrapper", {
      "fdir-listwrapper__linkpanel": listType === "LinkPanel",
      "fdir-listwrapper__listpanel": listType === "ListPanel",
    })}
  >
    {children}
  </ul>
);
