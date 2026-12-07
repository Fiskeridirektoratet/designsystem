import type { Ref } from "react";
import React, { useState } from "react";

import clsx from "clsx";

export interface RadioOption {
  value?: string;
  label?: string;
  disabled?: boolean;
}

export interface RadioButtonProps extends RadioOption {
  selected: boolean;
  onSelect: () => void;
  radioId: string;
  cleanedName?: string;
  onBlur?: React.FocusEventHandler<HTMLInputElement>;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  inputRef?: Ref<HTMLInputElement>;
  disableHoverStyle?: boolean;
  centerControl?: boolean;
}

export const RadioButton = (props: RadioButtonProps) => {
  const [isUsingKeyboard, setIsUsingKeyboard] = useState(false);

  const cleanedClassName = `fdir-radio-group-${props.cleanedName}`;

  return (
    <label
      className={clsx(
        "fdir-radio",
        { [cleanedClassName]: props.cleanedName },
        { "fdir-radio--disabled": props.disabled },
        { "fdir-radio--selected": props.selected },
        { "fdir-radio--no-hover-style": props.disableHoverStyle },
        { "fdir-radio--center-control": props.centerControl },
      )}
      key={props.radioId}
      htmlFor={props.radioId}
      onKeyDownCapture={() => setIsUsingKeyboard(true)}
      onMouseOver={() => setIsUsingKeyboard(false)}
      onFocus={() => setIsUsingKeyboard(true)}
    >
      <span className="fdir-radio__input">
        <input
          id={props.radioId}
          onBlur={props.onBlur}
          onChange={(e) => {
            // Don't trigger showing focus state upon checking the checkbox
            // with a mouse... unfortunately cannot combine :focus-visible
            // and :focus-within...
            if (!isUsingKeyboard) {
              e.target.blur();
            }
            props.onSelect();
            if (props.onChange) {
              props.onChange(e);
            }
          }}
          onClick={(e: React.MouseEvent<HTMLInputElement, MouseEvent>) => {
            props.onSelect();
            // @storybook(8)/test userEvent.click does not activate onChange.
            if (props.onChange) {
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              props.onChange(e as any);
            }
          }}
          ref={props.inputRef}
          type="radio"
          name={props.cleanedName}
          value={props.value}
          disabled={props.disabled}
          checked={props.selected}
        />
        <span className="fdir-radio__control" />
      </span>
      {props.label && (
        <span className="fdir-radio__text fdir-text-in-click-surface">{props.label}</span>
      )}
    </label>
  );
};
