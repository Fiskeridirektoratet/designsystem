import React from "react";
import type { FieldValues, Control } from "react-hook-form";
import { Controller } from "react-hook-form";

import { CheckboxGroup } from "@fdir-react/index";

interface FormCheckboxProps {
  inputProps?: Record<string, unknown>;
  control: Control<FieldValues>;
  name: string;
  required?: boolean;
  options: {
    key: string;
    value: string;
    label: string;
    disabled?: boolean;
  }[];
  updateState: (key: string, value: string[]) => void;
  error?: boolean;
  hasValidation?: boolean;
  validationMessage?: string;
  label?: string;
}

const FormCheckbox = (props: FormCheckboxProps): React.JSX.Element => {
  const { control, name, options, inputProps, updateState, error, validationMessage } = props;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onChangeHandler = (onChange: any) => (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event?.target?.getAttribute("value") ?? "";

    const newVal = updateState(name, [value]);
    if (onChange) {
      onChange(newVal);
    }
  };

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, ref, value } }) => (
        <CheckboxGroup
          name={name}
          options={options}
          inputRef={ref}
          {...inputProps}
          label={props.label}
          defaultValues={props.inputProps?.defaultValue ?? value}
          onChange={onChangeHandler(onChange)}
          error={error ?? false}
          infoMessage={validationMessage}
        />
      )}
    />
  );
};

export default FormCheckbox;
