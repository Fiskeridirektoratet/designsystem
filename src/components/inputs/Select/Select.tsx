import { useEffect, useState } from "react";

import type { ButtonV1Props } from "@fdir-react/components/buttons";
import type {
  SelectListItemWithIconProps,
  SelectListSingleProps,
} from "@fdir-react/components/inputs";

import { ButtonV1 } from "@fdir-react/components/buttons";
import { Typography } from "@fdir-react/components/data-presentation";
import { HelperText, SelectListSingle } from "@fdir-react/components/inputs";
import { ChevronDown } from "@fdir-react/icons";

import "./Select.scss";
import clsx from "clsx";

let ref: HTMLDivElement | null = null;

/**
 * Figma lenke: https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=19287-13221&m=dev
 * @experimental Denne komponenten er under utvikling og kan inneholde store endringer før den er stabil.
 */

type SelectProps = ButtonV1Props &
  SelectListSingleProps & {
    placeholder?: string;
    error?: string;
  };

export const Select = (props: SelectProps) => {
  const [id] = useState(crypto.randomUUID());
  const [isClosed, setIsClosed] = useState(true);

  const [selectedItem, setSelectedItem] = useState<SelectListItemWithIconProps | undefined>(
    props.items?.find((i) => i.value === props.initialSelectedItem),
  );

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
      className={clsx("fdir-dropdown-v1", {
        "fdir-dropdown-v1--open": !isClosed,
        "fdir-dropdown-v1--error": !!props.error,
      })}
      ref={(node) => {
        ref = node;
      }}
    >
      <div className="fdir-dropdown-v1-button-wrapper">
        {props.label && (
          <Typography variant="label">
            <label htmlFor={id}>{props.label}</label>
          </Typography>
        )}
        <ButtonV1
          id={id}
          {...props}
          iconLeft={false}
          className={"fdir-dropdown-v1__button"}
          onClick={toggleClosed}
          label={selectedItem?.label ?? props.placeholder ?? ""}
          icon={props.icon ?? ChevronDown}
        />
        <div className="fdir-dropdown-v1-list-container">
          <SelectListSingle
            {...props}
            isClosed={isClosed}
            onSelect={(val) => {
              const selected = props.items?.find((i) => i.value === val);
              props.onSelect?.(val);
              if (selected) {
                setSelectedItem(selected);
              }
              setIsClosed(true);
            }}
          />
        </div>
      </div>
      {props.error && !props.disabled && <HelperText text={props.error} isError />}
    </div>
  );
};
