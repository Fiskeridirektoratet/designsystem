import type { ChangeEvent } from "react";
import React from "react";
import type { Control, FieldValues, RefCallBack, UseFormRegister } from "react-hook-form";
import { Controller } from "react-hook-form";

import { SelectOne as FormSelectOne, HelperText } from "@fdir-react/index";

interface FormSelectOneProps {
  inputProps: Record<string, unknown>;
  defaultValue?: string;
  required?: boolean;
  control: Control<FieldValues>;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onInitCallback?: (value?: string) => void;
  register: UseFormRegister<FieldValues>;
  options: {
    value: string;
    label: string;
    disabled?: boolean;
  }[];
  name: string;
  error?: boolean;
  errorMessage?: string;
  label?: string;
}

interface SelectOneComponentProps extends FormSelectOneProps {
  inputRef: RefCallBack;
  formOnChange: (event: ChangeEvent<HTMLInputElement>) => void;
  value?: string;
}

const SelectOneComponent = (props: SelectOneComponentProps): React.JSX.Element => {
  const {
    label,
    name,
    inputRef,
    error,
    options,
    value,
    inputProps,
    onInitCallback,
    errorMessage,
    formOnChange,
  } = props;
  const disabled = inputProps.disabled;
  return (
    <>
      <FormSelectOne
        {...inputProps}
        label={label}
        name={name}
        inputRef={inputRef}
        onInitCallback={onInitCallback}
        onChange={formOnChange}
        error={(error && !disabled) ?? false}
        options={options}
        defaultValue={value}
      />
      {error && !disabled && errorMessage && <HelperText text={errorMessage} isError />}
    </>
  );
};

const ControlledSelectOne = (props: FormSelectOneProps): React.JSX.Element => {
  const { register, defaultValue } = props;
  const { ref, onChange } = register(props.name, {
    required: props.required ?? false,
  });
  return (
    <SelectOneComponent
      inputRef={ref}
      formOnChange={(event: ChangeEvent<HTMLInputElement>) => {
        void onChange?.(event);
        props.onChange?.(event);
      }}
      value={defaultValue}
      {...props}
    />
  );
};

const UncontrolledSelectOne = (props: FormSelectOneProps): React.JSX.Element => (
  <Controller
    control={props.control}
    name={props.name}
    render={({ field: { onChange, ref, value } }) => (
      <SelectOneComponent
        inputRef={ref}
        formOnChange={(event: ChangeEvent<HTMLInputElement>) => {
          onChange?.(event?.target?.value);
          props.onChange?.(event);
        }}
        value={value}
        {...props}
      />
    )}
  />
);

const SelectOne = (props: FormSelectOneProps): React.JSX.Element =>
  props.defaultValue !== undefined ? (
    <ControlledSelectOne {...props} />
  ) : (
    <UncontrolledSelectOne {...props} />
  );

export default SelectOne;
