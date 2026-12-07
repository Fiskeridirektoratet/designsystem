import { ButtonV1 } from "@fdir-react/components/buttons";
import { ArrowRightSmall } from "@fdir-react/icons";
import clsx from "clsx";

export type DropdownMenuItemProps = {
  label: string;
  href: string;
  isSelected?: boolean;
  isDisabled?: boolean;
  preventDefaultNavigation?: boolean;
  onNavigate?: (e: React.MouseEvent, url: string) => void;
  setIsNavigationMenuOpen?: React.Dispatch<React.SetStateAction<boolean>>;
};

export const DropdownMenuItem = ({
  label,
  isDisabled,
  isSelected,
  onNavigate,
  setIsNavigationMenuOpen,
  preventDefaultNavigation,
  href,
}: DropdownMenuItemProps): React.JSX.Element => (
  <li key={label} className="fdir-header-internal__dropdown-menu-item-container">
    <ButtonV1
      href={href}
      label={label}
      icon={ArrowRightSmall}
      disabled={isDisabled}
      className={clsx("fdir-header-internal__dropdown-menu-item-button", {
        "fdir-header-internal__dropdown-menu-item-button--disabled": isDisabled,
        "fdir-header-internal__dropdown-menu-item-button--selected": isSelected,
      })}
      darkMode
      ghost
      iconLeft={false}
      onClick={(e) => {
        if (onNavigate) {
          onNavigate(e, href);
        }
        if (preventDefaultNavigation) {
          e.preventDefault();
        }
        if (setIsNavigationMenuOpen) {
          setIsNavigationMenuOpen(false);
        }
      }}
    />
  </li>
);
