import { useEffect, useState } from "react";

import type { ButtonV1Props } from "@fdir-react/components/buttons";
import type { SelectListSingleProps, SelectListMultiProps } from "@fdir-react/components/inputs";

import { ChevronDownSmall } from "@fdir-react/components/assets/icons/base";
import { ButtonV1 } from "@fdir-react/components/buttons";
import { SelectListMulti, SelectListSingle } from "@fdir-react/components/inputs";

import "./DropdownSystem.scss";
import clsx from "clsx";

type DropdownSystemSpecificProps = {
  anchorList?: "left" | "right";
  multiSelect?: boolean;
} & ButtonV1Props;

export type DropdownFilterMultiSelectProps = DropdownSystemSpecificProps & SelectListMultiProps;

export type DropdownFilterSingleSelectProps = DropdownSystemSpecificProps & SelectListSingleProps;

let ref: HTMLDivElement | null = null;

const isMultiSelect = (
  props: DropdownFilterSingleSelectProps | DropdownFilterMultiSelectProps,
): props is DropdownFilterMultiSelectProps =>
  Object.hasOwn(props, "multiSelect") && (props as unknown as { multiSelect: boolean }).multiSelect;

/**
 * Figma lenke: https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=35984-28947&m=dev
 * @experimental Denne komponenten er under utvikling og kan inneholde store endringer før den er stabil.
 */

export const DropdownSystem = (
  props: DropdownFilterSingleSelectProps | DropdownFilterMultiSelectProps,
) => {
  const [isClosed, setIsClosed] = useState(true);

  const { anchorList = "left" } = props;

  const onClick = (e: PointerEvent) => {
    if (!ref) {
      return;
    }
    let foundMatch = false;
    for (const child of ref.children) {
      foundMatch = child === e.target || child.contains(e.target as Node);
      if (foundMatch) {
        break;
      }
    }
    if (!foundMatch) {
      setIsClosed(true);
    }
  };

  useEffect(() => {
    if (isClosed) {
      window.removeEventListener("click", onClick);
    } else {
      window.addEventListener("click", onClick);
    }
  }, [isClosed]);

  const toggleClosed = () => {
    setIsClosed((pv) => !pv);
  };

  return (
    <div
      className="fdir-dropdown-filter"
      ref={(node) => {
        ref = node;
      }}
    >
      <div className="fdir-dropdown-filter-button-wrapper">
        <ButtonV1
          className={clsx("fdir-dropdown-filter__button", {
            "fdir-dropdown-filter__button--active": !isClosed,
          })}
          onClick={toggleClosed}
          {...props}
          icon={props.icon ?? ChevronDownSmall}
        />
        <div className={clsx("fdir-dropdown-filter-list-container", `anchor-${anchorList}`)}>
          {isMultiSelect(props) ? (
            <SelectListMulti isClosed={isClosed} {...props} />
          ) : (
            <SelectListSingle isClosed={isClosed} {...props} />
          )}
        </div>
      </div>
    </div>
  );
};
