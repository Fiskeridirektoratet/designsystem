import type { HTMLAttributes } from "react";
import type { FieldValues, UseFormRegister } from "react-hook-form";

import type {
  TextFieldChangeEvent,
  TextFieldProps,
  ValidationTextFieldProps,
} from "@fdir-react/index";

import { TextField, ValidationTextField } from "@fdir-react/index";

import { getElementId } from "../../../../utils/objectUtils";

interface FormsTextFieldBaseProps {
  inputProps: Record<string, unknown>;
  register: UseFormRegister<FieldValues>;
  error?: boolean;
  type?: string;
  inputmode?: HTMLAttributes<HTMLInputElement>["inputMode"];
  hasValidation?: boolean;
  validated?: boolean;
  validationMessage?: string;
  onChange?: (event: TextFieldChangeEvent) => void;
  name: string;
  multiline?: boolean;
  required?: boolean;
  inCollapse?: boolean;
  label?: string;
  currentValue?: string;
  renderLabel?: boolean;
}

interface FormTextFieldWithValueProps extends FormsTextFieldBaseProps {
  defaultValue?: never;
  value: string;
}

interface FormTextFieldWithDefaultValueProps extends FormsTextFieldBaseProps {
  defaultValue: string;
  value?: never;
}

type FormTextFieldProps =
  | FormTextFieldWithDefaultValueProps
  | FormTextFieldWithValueProps
  | (FormsTextFieldBaseProps & { value?: never; defaultValue?: never });

const Text = (props: FormTextFieldProps): React.JSX.Element => {
  const { name, ref, onChange } = props.register(props.name, {
    required: props.required ?? false,
  });

  const defaultValue = props.defaultValue?.toString() ?? props.currentValue;
  const isControlled = props.inputProps.value !== undefined;

  const elementId = getElementId("text", name);

  const onTextFieldChangeEvent = (e: TextFieldChangeEvent) => {
    void onChange(e);
    props.onChange?.(e);
  };

  if (props.hasValidation) {
    const validationMessage = props.inCollapse ? undefined : props.validationMessage;
    const validationTextFieldProps: ValidationTextFieldProps = {
      id: elementId,
      name: props.name,
      type: props.type,
      required: props.required,
      inputmode: props.inputmode,
      label: props.label || "",
      multiline: props.multiline,
      onChange: onTextFieldChangeEvent,
      fullWidth: Boolean(props.inputProps.fullWidth),
      inputRef: ref,
      validatorMessage: validationMessage ?? "",
      error: props.error ?? false,
      validated: props.validated ?? false,
      defaultValue,
      renderLabel: props.renderLabel,
      ...props.inputProps,
    };
    return <ValidationTextField {...validationTextFieldProps} />;
  }

  const commonTextFieldProps: TextFieldProps = {
    id: elementId,
    name: props.name,
    type: props.type,
    required: props.required,
    inputmode: props.inputmode,
    label: props.label || "",
    multiline: props.multiline,
    onChange: onTextFieldChangeEvent,
    fullWidth: Boolean(props.inputProps.fullWidth),
    inputRef: ref,
    ...props.inputProps,
  };

  if (isControlled) {
    return <TextField {...commonTextFieldProps} value={props.inputProps.value as string} />;
  }

  return <TextField {...commonTextFieldProps} defaultValue={defaultValue} />;
};

export default Text;
