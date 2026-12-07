import type { Control, FieldValues } from "react-hook-form";
import { Controller } from "react-hook-form";

import type { Option, SelectEvent } from "@fdir-react/index";

import { Dropdown, HelperText } from "@fdir-react/index";

interface FormDropdownProps {
  inputProps: Record<string, unknown>;
  control: Control<FieldValues>;
  name: string;
  required?: boolean;
  error?: boolean;
  errorMessage?: string;
  label?: string;
  options: {
    value: string;
    label: string;
  }[];
  onChange?: (event: SelectEvent) => void;
  onInitCallback?: (option: Option | null) => void;
}

const FormDropdown = (props: FormDropdownProps): React.JSX.Element => {
  const { error, errorMessage } = props;
  const onChangeHandler =
    (
      controllerOnChange: (value: string | number) => void,
      onChange?: (event: SelectEvent) => void,
    ) =>
    (event: SelectEvent) => {
      const value = event?.target?.value ?? "";

      if (controllerOnChange) {
        controllerOnChange(value);
      }

      if (onChange) {
        onChange(event);
      }
    };

  return (
    <Controller
      control={props.control}
      name={props.name}
      render={({ field: { onChange, ref, value } }) => (
        <>
          <Dropdown
            inputRef={ref}
            name={props.name}
            title={props.label}
            options={props.options}
            onChange={onChangeHandler(onChange, props.onChange)}
            onInitCallback={props.onInitCallback}
            defaultValue={props.inputProps?.defaultValue ?? value}
            isError={props.error}
            {...props.inputProps}
          />
          {error && errorMessage && <HelperText text={errorMessage} isError />}
        </>
      )}
    />
  );
};

export default FormDropdown;
