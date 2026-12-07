import React from "react";
import type { FieldValues, UseFormRegister } from "react-hook-form";

import type { TextFieldChangeEvent } from "@fdir-react/index";

import { formatTimeValue } from "@fdir-react/components/inputs/TimePickerV3/utils/timeValueFormatterUtil";
import { HelperText, TimePickerV3 } from "@fdir-react/index";

interface TimePickerProps {
  title: string;
  currentValue?: string;
  onChange?: (e: TextFieldChangeEvent) => void;
  onBlur?: () => void;
  error?: boolean;
  errorMessage?: string;
  disabled?: boolean;
  name: string;
  register: UseFormRegister<FieldValues>;
}

const TimePickerSection = ({
  title,
  currentValue,
  onChange: propsOnChange,
  onBlur,
  error,
  errorMessage,
  disabled,
  name: propsName,
  register,
}: TimePickerProps): React.JSX.Element => {
  const defaultValue = currentValue ? formatTimeValue(currentValue, false) : undefined;

  const { ref, onChange } = register(propsName, {
    required: false,
  });

  const onTimePickerChangeEvent = (e: TextFieldChangeEvent) => {
    void onChange(e);
    propsOnChange?.(e);
  };

  return (
    <>
      <TimePickerV3
        inputRef={ref}
        label={title}
        onChange={onTimePickerChangeEvent}
        onBlur={onBlur}
        isError={error}
        defaultValue={defaultValue}
        isDisabled={disabled}
      />
      {error && errorMessage && <HelperText text={errorMessage} isError />}
    </>
  );
};

export default TimePickerSection;
