import type { ReactNode } from "react";

import { IconWrapper } from "@fdir-react/components/assets/icons/IconWrapper";
import { Home } from "@fdir-react/icons";
import clsx from "clsx";

const navigate = (
  e: React.MouseEvent,
  url: string,
  preventDefaultNavigation: boolean,
  onNavigate: (event: React.MouseEvent, urlTo: string) => void,
) => {
  onNavigate(e, url);
  if (preventDefaultNavigation) {
    e.preventDefault();
    return false;
  }

  return true;
};

export type MenuItemProps = {
  key?: string;
  /** Navn på menypunkt */
  label: string;
  /** URL til menypunkt */
  href: string;
  /** Tilgjengelig nav til menypunkt */
  ariaLabel?: string;
  /** Angir om et menyelement er valgt.  */
  isSelected?: boolean;
  /** Angir om et menyelement er deaktivert. */
  isDisabled?: boolean;
  /**
   * @deprecated **Dette kan gjøres i `onNavigate` funksjonen ettersom den har tilgang til eventet.**
   *
   * Deaktiverer linkfunksjonalitet. Navigasjon må da
   * håndteres i `onNavigate`, f.eks. ved hjelp av
   * `browserHistory.push(url)`.
   */
  preventDefaultNavigation?: boolean;
  /** Ikon som vises til venstre for menyelementet. */
  icon?: ReactNode;
  /** Funksjon som kalles når et menyelement velges.  */
  onNavigate?: (e: React.MouseEvent, url: string) => void;
};

export function MenuItem({
  label,
  href,
  ariaLabel,
  isSelected,
  isDisabled,
  preventDefaultNavigation = false,
  onNavigate,
}: MenuItemProps) {
  const onClick = onNavigate
    ? { onClick: (e: React.MouseEvent) => navigate(e, href, preventDefaultNavigation, onNavigate) }
    : {};

  const homeIcon = label === "Hjem" || label === "Heim";

  return (
    <li
      className={clsx(
        "fdir-header__menu-item",
        isSelected && "fdir-header__menu-item--selected",
        isDisabled && "fdir-header__menu-item--disabled",
      )}
    >
      {isDisabled ? (
        <div aria-label={ariaLabel} className="fdir-menu-item__label">
          {label}
        </div>
      ) : (
        <a
          aria-label={ariaLabel}
          href={href}
          {...onClick}
          aria-current={isSelected ? "page" : false}
        >
          <span
            className={clsx("fdir-menu-item__label", { "fdir-header__menu-item--home": homeIcon })}
          >
            {homeIcon ? (
              <IconWrapper source={Home} variant="dark" ariaLabel={label} ariaHidden={false} />
            ) : (
              label
            )}
          </span>
        </a>
      )}
    </li>
  );
}
