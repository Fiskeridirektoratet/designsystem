import type { ChangeEvent } from "react";
import React, { useRef, useState } from "react";

import clsx from "clsx";

import type { TextFieldProps } from "../TextField";

/**
 * Sub-component of TextField.
 */
export const TextFieldArea = ({
  id,
  label,
  renderLabel = true,
  disabled,
  autoComplete = "off",
  required,
  onChange,
  onKeyPress,
  onClick,
  onFocus,
  onBlur,
  value,
  defaultValue,
  name,
  readOnly = false,
  placeholder,
  maxCharacters = 900,
  inputRef,
  error,
  describedBy,
  onKeyDown,
}: TextFieldProps) => {
  const textareaRef =
    (inputRef as React.MutableRefObject<HTMLTextAreaElement>) ?? useRef<HTMLTextAreaElement>(null);

  const [charCount, setCharCount] = useState(value?.length || defaultValue?.length || 0);

  const onInputChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    setCharCount(event.target.value.length);
    onChange?.(event);
  };

  const handleClick = (event: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (event.target instanceof HTMLElement && event.target.tagName !== "TEXTAREA") {
      const textarea = event.currentTarget.querySelector("textarea");
      if (textarea) {
        (textarea as HTMLTextAreaElement).focus();
      }
    }
  };

  return (
    // Solves a mouse navigation only issue
    <div className="fdir-text-area-resizable" onClick={handleClick}>
      <textarea
        onKeyDown={onKeyDown}
        id={id}
        className={clsx("fdir-text-root", "fdir-text-area", { error })}
        value={value}
        defaultValue={defaultValue}
        placeholder={placeholder}
        name={name}
        aria-label={!renderLabel && label ? label : undefined}
        onKeyPress={onKeyPress}
        onClick={onClick}
        onChange={onInputChange}
        onFocus={onFocus}
        onBlur={onBlur}
        ref={textareaRef}
        disabled={disabled}
        autoComplete={autoComplete}
        required={required}
        readOnly={readOnly}
        maxLength={maxCharacters}
        aria-describedby={describedBy}
        aria-invalid={error}
        aria-errormessage={error ? describedBy : undefined}
      />
      <div className="fdir-text-character-count">{`${charCount}/${maxCharacters}`}</div>
    </div>
  );
};
