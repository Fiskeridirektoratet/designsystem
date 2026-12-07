import type { ReactElement } from "react";
import { useEffect, useState } from "react";

import type { TextFieldBaseProps, TextFieldChangeEvent } from "@fdir-react/components/inputs";

import { TextField } from "@fdir-react/components/inputs";

interface ValidationTextFieldBaseProps extends TextFieldBaseProps {
  validated?: boolean;
  disabled?: boolean;
  required?: boolean;
  validatorExpression?: (e: TextFieldChangeEvent) => boolean;
  validatorMessage: string;
}

interface ValidationFieldWithValueProps extends ValidationTextFieldBaseProps {
  defaultValue?: never;
  value: string;
}

interface ValidationTextFieldWithDefaultValueProps extends ValidationTextFieldBaseProps {
  defaultValue: string;
  value?: never;
}

export type ValidationTextFieldProps =
  | ValidationTextFieldWithDefaultValueProps
  | ValidationFieldWithValueProps
  | ValidationTextFieldBaseProps;

/**
 * @deprecated
 * Use the `TextField` component instead.
 */
export const ValidationTextField = (props: ValidationTextFieldProps): ReactElement => {
  const {
    validatorExpression,
    error,
    validated,
    validatorMessage,
    helperText,
    onChange,
    ...other
  } = props;

  const [validateFailed, setValidateFailed] = useState(error);
  const [validateSuccess, setValidateSuccess] = useState(validated && !error);

  const handleChange = (value: TextFieldChangeEvent): void => {
    if (onChange) {
      onChange(value);
    }
    const result = validatorExpression?.(value);
    setValidateSuccess(!!result);
    setValidateFailed(!result);
  };

  useEffect(() => {
    setValidateFailed(error);
    setValidateSuccess(validated);
  }, [error, validated]);

  return (
    <TextField
      onChange={validatorExpression ? handleChange : onChange}
      helperText={validateFailed ? validatorMessage || undefined : helperText || undefined}
      error={validateFailed}
      textFieldClassName={`fdir-text-input${validateSuccess ? " fdir-success" : ""}`}
      {...other}
    />
  );
};
