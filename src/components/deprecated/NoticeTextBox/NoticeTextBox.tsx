import type { ReactNode } from "react";

import clsx from "clsx";

import { BaseTextBox } from "../../guidance/TextBox/BaseTextBox";

export interface NoticeTextBoxProps {
  text: string | ReactNode;
  className?: string;
}

/**
 * @deprecated This component is deprecated, use HelpTextBox if possible.
 */
export const NoticeTextBox = (boxProps: NoticeTextBoxProps) => {
  const { className, text } = boxProps;

  return (
    <BaseTextBox
      className={clsx("fdir-notice-text-box", className)}
      ariaLabel="Informasjonstekst"
      text={text}
    />
  );
};
