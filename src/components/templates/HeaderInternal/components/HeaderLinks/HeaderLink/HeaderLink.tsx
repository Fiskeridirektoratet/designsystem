import type { ReactNode } from "react";

import { IconWrapper } from "@fdir-react/components/assets";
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

export type HeaderLinkProps = {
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

export const HeaderLink = ({
  label,
  href,
  ariaLabel,
  isSelected,
  isDisabled,
  preventDefaultNavigation = false,
  onNavigate,
}: HeaderLinkProps) => {
  const onClick = onNavigate
    ? { onClick: (e: React.MouseEvent) => navigate(e, href, preventDefaultNavigation, onNavigate) }
    : {};

  const homeIcon = label === "Hjem" || label === "Heim";

  return (
    <li
      className={clsx(
        "fdir-header-internal__link",
        isSelected && "fdir-header-internal__link--selected",
        isDisabled && "fdir-header-internal__link--disabled",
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
            className={clsx("fdir-header-internal__link-label", {
              "fdir-header-internal__link--home": homeIcon,
            })}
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
};
