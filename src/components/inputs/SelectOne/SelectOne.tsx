import type { ReactElement, Ref } from "react";
import React, { useEffect, useState } from "react";

import { Typography } from "@fdir-react/components/data-presentation";
import clsx from "clsx";

export interface SelectOneOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectOneProps {
  onBlur?: React.FocusEventHandler<HTMLInputElement>;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  onInitCallback?: (value?: string) => void;
  defaultValue?: string;
  controlledValue?: string | null;
  options: SelectOneOption[];
  inputRef?: Ref<HTMLInputElement>;
  name: string;
  error?: boolean;
  disabled?: boolean;
  label?: string;
}

export const SelectOne = ({
  options,
  onBlur,
  onChange,
  onInitCallback,
  defaultValue,
  controlledValue,
  inputRef,
  name,
  error,
  disabled,
  label,
}: SelectOneProps): ReactElement => {
  const [selectedValue, setSelectedValue] = useState<string | undefined>();
  const [isUsingKeyboard, setIsUsingKeyboard] = useState(false);

  const isChecked = (value: string, isOptionDisabled?: boolean): boolean => {
    if (controlledValue !== undefined) {
      return controlledValue === value;
    }
    if (selectedValue) {
      return selectedValue === value;
    }
    return !isOptionDisabled && defaultValue === value;
  };

  useEffect(() => {
    const option = options.find((opt) => opt.value === defaultValue);
    const optionDisabled = option ? option.disabled : false;

    if (defaultValue !== selectedValue && !optionDisabled) {
      setSelectedValue(defaultValue);
    }
    if (onInitCallback) {
      onInitCallback(option?.value);
    }
  }, [defaultValue, onInitCallback, options, selectedValue]);

  return (
    <fieldset className="fdir-no-style-fieldset">
      {label && (
        <legend className="fdir-fieldset-legend">
          <Typography variant="label">{label}</Typography>
        </legend>
      )}
      <div className={clsx("fdir-select-one-group", { "error-border": error, disabled })}>
        {options.map((radio) => {
          const radioId = `fdir-select-one-option__${radio.value}__${name}`;
          const checked = isChecked(radio.value, radio.disabled);
          let radioDisabled = disabled || radio.disabled;

          // Radio option should not be disabled if it is the selected value
          if (checked) {
            radioDisabled = false;
          }

          return (
            <label
              className="fdir-select-one"
              onKeyDownCapture={() => setIsUsingKeyboard(true)}
              onMouseOver={() => setIsUsingKeyboard(false)}
              onFocus={() => undefined}
              htmlFor={radioId}
              key={radioId}
            >
              <input
                id={radioId}
                className={clsx({ disabled: radioDisabled })}
                onBlur={onBlur}
                onChange={(e) => {
                  if (!isUsingKeyboard) {
                    e.target.blur();
                  }
                  setSelectedValue(e.target.value);
                  if (onChange) {
                    onChange(e);
                  }
                }}
                ref={inputRef}
                type="radio"
                name={name}
                value={radio.value}
                disabled={radioDisabled}
                checked={checked}
                onKeyDown={(e) => {
                  if (e.code === "Enter") {
                    e.stopPropagation();
                    e.preventDefault();
                  }
                }}
              />
              <span
                className={clsx("fdir-select-one__label fdir-text-in-click-surface", { disabled })}
              >
                {radio.label}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
};
