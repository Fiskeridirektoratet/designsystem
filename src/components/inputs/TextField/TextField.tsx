import type {
  ChangeEvent,
  HTMLAttributes,
  KeyboardEvent,
  ReactElement,
  ReactNode,
  Ref,
} from "react";
import React, { useId } from "react";

import { Typography } from "@fdir-react/components/data-presentation";
import { Grid, GridItem } from "@fdir-react/components/layout/Grid";
import clsx from "clsx";

import { HelperText } from "../../guidance/HelperText/HelperText";
import { TextFieldArea } from "./components/TextFieldArea";
import { TextFieldInput } from "./components/TextFieldInput";

export type TextFieldChangeEvent = ChangeEvent<HTMLInputElement | HTMLTextAreaElement>;

export interface TextFieldBaseProps {
  id?: string;
  label: string;
  renderLabel?: boolean;
  error?: boolean;
  multiline?: boolean;
  helperText?: string;
  onChange?: (value: TextFieldChangeEvent) => void;
  onKeyPress?: (e: KeyboardEvent) => void;
  onClick?: () => void;
  onFocus?: () => void;
  onBlur?: ((e: React.FocusEvent<Element>) => void) | undefined;
  children?: ReactNode;
  type?: string;
  inputmode?: HTMLAttributes<HTMLInputElement>["inputMode"];
  icon?: ReactNode;
  fullWidth?: boolean;
  name?: string;
  readOnly?: boolean;
  disabled?: boolean;
  required?: boolean;
  /** Sett til 'off' for å hindre nettleseren å gi forslag til tekst for dette feltet */
  autoComplete?: string;
  startAdornment?: ReactNode;
  postUnit?: string;
  preUnit?: string;
  textFieldClassName?: string;
  activedescendant?: string;
  placeholder?: string;
  inputRef?: Ref<HTMLInputElement | HTMLTextAreaElement>;
  maxCharacters?: number;
  describedBy?: string;
  onKeyDown?: (e: KeyboardEvent) => void;
}

interface TextFieldWithValueProps extends TextFieldBaseProps {
  defaultValue?: never;
  value: string;
}

interface TextFieldWithDefaultValueProps extends TextFieldBaseProps {
  defaultValue: string;
  value?: never;
}

export type TextFieldProps =
  | TextFieldWithDefaultValueProps
  | TextFieldWithValueProps
  | (TextFieldBaseProps & { value?: never; defaultValue?: never });

export const TextField = (props: TextFieldProps): ReactElement => {
  const {
    id,
    label,
    error,
    helperText,
    disabled,
    required = true,
    renderLabel = true,
    multiline,
    type,
    icon,
    fullWidth = true,
    textFieldClassName = "",
  } = props;

  const inputId = id || useId();
  /**
   * Create a unique id for the helper text
   * so that it can be referenced by the input (aria-describedby)
   */
  const descId = `${inputId}-desc`;

  return (
    <Grid
      columns={1}
      gap="none"
      className={clsx("fdir-text-wrapper", { "fdir-grid--hidden": type === "hidden" })}
    >
      {renderLabel && (
        <GridItem>
          <Typography
            variant="label"
            tag="label"
            className={`fdir-text-label${!required ? "-required" : ""}`}
            htmlFor={inputId}
          >
            {label}
          </Typography>
        </GridItem>
      )}
      <GridItem>
        <div
          className={clsx(
            "fdir-text-field",
            textFieldClassName,
            { fullWidth },
            { error },
            { "field-disabled": disabled },
            { "fdir-text-field--with-icon": Boolean(icon) },
          )}
        >
          {multiline ? (
            <TextFieldArea {...props} id={inputId} describedBy={helperText ? descId : undefined} />
          ) : (
            <TextFieldInput {...props} id={inputId} describedBy={helperText ? descId : undefined} />
          )}
        </div>
      </GridItem>
      {helperText && (
        <GridItem>
          <HelperText text={helperText} isError={error} isDisabled={disabled} id={descId} />
        </GridItem>
      )}
    </Grid>
  );
};
