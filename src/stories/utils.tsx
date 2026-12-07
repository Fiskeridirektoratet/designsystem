import type { ReactNode } from "react";

import type { AnchorTabCallback } from "..";

/**
 * Used in stories for TabView, TabDropdown, SelectList, ContentPage, which are all related.
 * This method is a simple wrapper-callback for ListOptions with href as ((children: ReactNode) => ReactNode).
 */
export const hrefCallback: AnchorTabCallback = (
  children: ReactNode,
  className: string,
  key: string | number,
  disabled?: boolean,
  active?: boolean,
) => (
  <a
    href="https://fiskeridir.no"
    key={key}
    role="tab"
    onClick={(e) => {
      if (disabled) {
        e.preventDefault();
      }
    }}
    aria-label="Arkfane lenke, for å bytte side til valgt arkfane."
    aria-disabled={disabled}
    aria-selected={active}
    className={className}
  >
    {children}
  </a>
);
