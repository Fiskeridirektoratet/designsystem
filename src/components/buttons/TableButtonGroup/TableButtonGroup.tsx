import type { ReactNode } from "react";
import React from "react";

export type TableButtonGroupProps = {
  children: ReactNode;
  ariaLabel?: string;
};

/**
 * <h2>Retningslinjer for tabelknappegruppe</h2>
 *
 * Denne komponenten er en samling av ButtonV1.
 * Denne komponenten er bare brukt i samenheng med DataTable der den blir sotte i en column med buttonColumn = true.
 *
 *
 *
 */
export const TableButtonGroup = ({
  children,
  ariaLabel,
}: TableButtonGroupProps): React.ReactElement => (
  <div className="fdir-table-button-group--container" role="group" aria-label={ariaLabel}>
    {children}
  </div>
);
