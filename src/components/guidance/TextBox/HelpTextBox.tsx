import type { ReactNode } from "react";

import clsx from "clsx";

import type { TextBoxHeader } from "./BaseTextBox";

import { BaseTextBox } from "./BaseTextBox";

export interface HelpTextBoxProps {
  text: string | ReactNode;
  className?: string;
  /**
   * @deprecated
   *
   * This prop is deprecated and should not be used.
   */
  header?: TextBoxHeader;
}

export const HelpTextBox = (boxProps: HelpTextBoxProps) => {
  const { className, text, header } = boxProps;

  return (
    <BaseTextBox
      className={clsx("fdir-help-text-box", className)}
      ariaLabel="Hjelpetekst"
      text={text}
      header={header}
    />
  );
};
