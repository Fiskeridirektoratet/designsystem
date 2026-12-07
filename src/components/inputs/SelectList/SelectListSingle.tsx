import { useEffect, useState } from "react";

import type {
  SelectListItemWithIconProps,
  SelectListSingleProps,
} from "@fdir-react/components/inputs/SelectList/SelectListUtils.ts";

import { IconWrapper } from "@fdir-react/components/assets";
import clsx from "clsx";

/**
 * ### Retningslinjer for lukket liste
 * Disse listene brukes som oftest som en del av et nedtrekksvalg, men har
 * potensielt sett flere bruksområder. Hovedregel for disse listene er at de
 * skal ligge innenfor en kontainer med 12 pikser padding i alle kanter. Det
 * skal være 4 piksler mellom hvert listeelement. Kontaineren bruker Shadow Large.
 *
 * Selvom tilfellene kanskje er sjeldne så bør disse listeelementene støtte bruk
 * av ikoner. Lister som disse skal støtte både enkelt- og flervalg.
 */

export function SelectListSingle(props: SelectListSingleProps) {
  const {
    className,
    isClosed,
    shouldHideOnClick,
    shouldOverlapElements,
    items,
    initialSelectedItem,
    onSelect,
    onStateChange,
    useAnchors,
    isTabs,
  } = props;
  const [selectedItem, setSelectedItem] = useState<string | undefined>(initialSelectedItem);
  const [isSelectListClosed, setSelectListClosed] = useState<boolean>(isClosed || true);

  useEffect(() => {
    setSelectListClosed(isClosed || false);
  }, [isClosed]);

  const rootClassName = "fdir-select-list";
  const classes = clsx(
    rootClassName,
    { "fdir-select-list--closed": isSelectListClosed },
    { "fdir-select-list--overlap": shouldOverlapElements },
    className,
  );

  const handleClick = (key: string) => {
    if (shouldHideOnClick) {
      setSelectListClosed(true);
    }
    onSelect?.(key);
    onStateChange?.(!isSelectListClosed);
    setSelectedItem(key);
  };

  const renderSelectListItem = ({
    value,
    disabled,
    icon,
    label,
    itemAriaLabel,
    href,
  }: SelectListItemWithIconProps) => {
    const isSelected: boolean = selectedItem === value;
    const ariaLabel: string = itemAriaLabel ? `${value}-${itemAriaLabel}` : `${value}-${label}`;
    const itemClass = clsx("fdir-select-list__grid__item", {
      "fdir-select-list__grid__item--disabled": disabled,
      "fdir-select-list__grid__item--active": isSelected,
    });

    const iconAndLabel = (
      <>
        {icon && <IconWrapper source={icon} variant={disabled ? "disabled-light" : "light"} />}
        <span>{label}</span>
      </>
    );

    /* Render Anchor tags instead of Buttons. */
    if (useAnchors && typeof href === "string") {
      return (
        <li key={value}>
          <a
            href={href}
            onClick={(e) => {
              if (disabled) {
                e.preventDefault();
              }
              if (!disabled) {
                handleClick(value);
              }
            }}
            className={itemClass}
            aria-disabled={disabled}
            aria-label={ariaLabel}
            role={isTabs ? "tab" : undefined}
            aria-selected={isTabs ? isSelected : undefined}
          >
            {iconAndLabel}
          </a>
        </li>
      );
    } else if (useAnchors && href && typeof href !== "string") {
      return (
        <li key={value}>
          {href(iconAndLabel, itemClass, value, disabled, isSelected, () => handleClick(value))}
        </li>
      );
    }

    /* Default to Buttons if not useAnchors is truthy. */
    return (
      <li key={value}>
        <button
          className={itemClass}
          onClick={() => handleClick(value)}
          disabled={disabled}
          aria-disabled={disabled}
          aria-pressed={isSelected}
          aria-label={ariaLabel}
          role={isTabs ? "tab" : undefined}
          aria-selected={isTabs ? isSelected : undefined}
        >
          {icon && <IconWrapper source={icon} variant={disabled ? "disabled-light" : "light"} />}
          <span>{label}</span>
        </button>
      </li>
    );
  };

  return (
    <div className={classes}>
      <ul className={`${rootClassName}__grid`} role={isTabs ? "tablist" : undefined}>
        {items.map(renderSelectListItem)}
      </ul>
    </div>
  );
}
