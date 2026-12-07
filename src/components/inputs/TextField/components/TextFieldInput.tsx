import type { ReactElement } from "react";
import React, { useRef } from "react";

import clsx from "clsx";

import type { TextFieldProps } from "../TextField";

/**
 * Sub-component of TextField.
 */
export const TextFieldInput = ({
  id,
  label,
  icon,
  renderLabel = true,
  disabled,
  autoComplete = "off",
  required,
  onChange,
  onKeyPress,
  onClick,
  onFocus,
  onBlur,
  type,
  inputmode,
  value,
  defaultValue,
  name,
  readOnly = false,
  placeholder,
  error,
  startAdornment,
  postUnit,
  preUnit,
  inputRef: providedInputRef,
  maxCharacters,
  describedBy,
  onKeyDown,
}: TextFieldProps) => {
  const inputRef =
    (providedInputRef as React.MutableRefObject<HTMLInputElement>) ??
    useRef<HTMLInputElement>(null);

  // Allows rendering a custom icon or text at the end of input.
  const endAdornmentEl = (): ReactElement | undefined => {
    if (icon) {
      return <span className="fdir-text-icon">{icon}</span>;
    } else if (postUnit) {
      return <span className="fdir-text-unit end">{postUnit}</span>;
    }
    return undefined;
  };

  // Allows rendering custom text at the beginning of input.
  const startAdornmentEl = (): ReactElement | undefined => {
    if (startAdornment) {
      return <span className="fdir-text-start-adornment">{startAdornment}</span>;
    } else if (preUnit) {
      return <span className="fdir-text-unit start">{preUnit}</span>;
    }
    return undefined;
  };

  return (
    <>
      {startAdornmentEl()}
      <input
        id={id}
        name={name}
        type={type}
        inputMode={inputmode}
        placeholder={placeholder}
        aria-label={!renderLabel && label ? label : undefined}
        className={clsx("fdir-text-root", { error })}
        onKeyPress={onKeyPress}
        onClick={onClick}
        onFocus={onFocus}
        onKeyDown={onKeyDown}
        onChange={onChange}
        onBlur={onBlur}
        ref={inputRef}
        value={value}
        disabled={disabled}
        autoComplete={autoComplete}
        required={required}
        readOnly={readOnly}
        defaultValue={defaultValue}
        maxLength={maxCharacters}
        aria-describedby={describedBy}
        aria-invalid={error}
        aria-errormessage={error ? describedBy : undefined}
      />
      {endAdornmentEl()}
    </>
  );
};
