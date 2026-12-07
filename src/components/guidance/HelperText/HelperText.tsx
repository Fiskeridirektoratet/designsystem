import type { ReactElement } from "react";

import clsx from "clsx";

import { Typography } from "../../data-presentation/Typography";

export interface HelperTextProps {
  /** Text to display. */
  text: string | ReactElement;
  /** If there is an error, display the helper text in a different style. */
  isError?: boolean;
  /** Display the helper text with style for disabled state. */
  isDisabled?: boolean;
  id?: string;
}

export function HelperText({ text, isError, isDisabled, id }: HelperTextProps) {
  return (
    <Typography
      id={id}
      variant="body"
      role={isError ? "alert" : "status"}
      className={clsx("fdir-helper-text", { error: isError }, { disabled: isDisabled })}
    >
      {text}
    </Typography>
  );
}
