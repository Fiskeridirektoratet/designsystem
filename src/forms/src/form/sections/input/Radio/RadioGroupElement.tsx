import type { ChangeEvent } from "react";
import type { Control, FieldValues } from "react-hook-form";
import { Controller } from "react-hook-form";

import { RadioGroup } from "@fdir-react/index";

interface FormRadioGroupProps {
  inputProps: Record<string, unknown>;
  control: Control<FieldValues>;
  name: string;
  label?: string;
  required?: boolean;
  error?: boolean;
  hasValidation?: boolean;
  validated?: boolean;
  validationMessage?: string;
  options: {
    value: string;
    label: string;
    disabled?: boolean;
  }[];
}

const FormRadioGroup = (props: FormRadioGroupProps): React.JSX.Element => {
  const { hasValidation, validationMessage, error } = props;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onChangeHandler = (onChange: any) => (event: ChangeEvent<HTMLInputElement>) => {
    const value = event?.target?.getAttribute("value") ?? "";

    if (onChange) {
      onChange(value);
    }
  };

  /**
   * We use the "helperText" prop in RadioGroups as an validation error feedback box.
   * It is only to show IF there is validation, and an validation error.
   */
  const showHelperText = hasValidation && !!validationMessage && error;

  return (
    <Controller
      control={props.control}
      name={props.name}
      render={({ field: { onChange, ref, value } }) => (
        <RadioGroup
          name={props.name}
          label={props.label}
          options={props.options}
          inputRef={ref}
          onChange={onChangeHandler(onChange)}
          error={props.error ?? false}
          helperText={showHelperText ? validationMessage : undefined}
          defaultValue={value}
          {...props.inputProps}
        />
      )}
    />
  );
};

export default FormRadioGroup;
