import type { ReactNode } from "react";
import { Fragment } from "react";

import { CloseIconButton } from "@fdir-react/components/buttons/CloseIconButton/CloseIconButton";
import clsx from "clsx";

export interface TextBoxHeader {
  headerText: string;
  close: () => void;
}

export interface TextBoxProps {
  text: string | ReactNode;
  className: string;
  ariaLabel: string;
  borderRadius?: string;
  header?: TextBoxHeader;
}

/**
 * This is customizable base component.
 * Combine with props to create a complete Box component (e.g. HelpTextBox.tsx).
 */
export const BaseTextBox = (boxProps: TextBoxProps) => {
  const { className, ariaLabel, text, header } = boxProps;

  let content;

  if (typeof text === "string") {
    const strings = text.split("\n");
    content = strings.map((t, i) => (
      <Fragment key={i}>
        <span>{t}</span>
        <br />
      </Fragment>
    ));
  } else {
    content = text;
  }

  if (content === undefined || content === null) {
    // we are not allowed to return nothing, so we return an empty box.
    content = "";
  }

  let infoHeader;
  if (header) {
    infoHeader = (
      <div className="fdir-text-box_header">
        <span className="fdir-text-box_header-text">{header.headerText}</span>
        <CloseIconButton small onClick={header.close} />
      </div>
    );
  }

  return (
    <div
      className={clsx("fdir-text-box", className, {
        "fdir-text-box--closable": header !== undefined,
      })}
      role="group"
      aria-label={ariaLabel}
    >
      {infoHeader}
      {content}
    </div>
  );
};
