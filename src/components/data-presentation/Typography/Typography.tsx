import type { AriaRole } from "react";
import React from "react";

import clsx from "clsx";

import type {
  SpacingValuesTypes,
  TypographyVariantsTypes,
  TypographyStyleVariansTypes,
  TypographyTagTypes,
  BaseTypographyProps,
} from "./TypographyTypes";

type LabelProps =
  | {
      tag: "label";
      htmlFor?: string;
    }
  | {
      tag?: Exclude<TypographyTagTypes, "label">;
      htmlFor?: never;
    };

type TypographyProps = BaseTypographyProps &
  LabelProps & {
    variant?: TypographyVariantsTypes;
    style?: TypographyStyleVariansTypes;
    marginBefore?: SpacingValuesTypes;
    marginAfter?: SpacingValuesTypes;
    id?: string;
    ariaLive?: "off" | "assertive" | "polite";
    role?: AriaRole;
  };
const defaultTag = (variant: TypographyVariantsTypes) => {
  switch (variant) {
    case "ingress":
      return "div";
    case "category":
      return "span";
    case "description":
    case "body":
      return "p";
    case "h3-editorial":
      return "h3";
    case "h4-editorial":
      return "h4";
    default:
      return variant;
  }
};

/**
 *
Denne komponenten gjør det mulig å skille mellom HTML-semantikk og styling.
Dette er spesielt nyttig for overskrifter, der UU-kravet er at de alltid skal følge nivåene h1-h2-h3,
mens stilmessig ønsker man kanskje `h1` etterfulgt av `h3`.
En h2 kan styles som h3 ved å sette `variant="h3"` og `component="h2"`.

`variant` styrer hvordan teksten ser ut, mens `tag` styrer hvilken html-tag som benyttes.
Om `tag` ikke angis, settes den til det samme som `variant`.
For `category` og `description` brukes `span` hhv. `p` og `span` som default tag.

`style` angir hvilken fontstil som skal brukes, men brukes foreløpig bare sammen med `variant` `description`.

Figma-lenke https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?type=design&node-id=9148-5928&t=MQvTZg0gpvnwlffs-4
 */
export const Typography = (props: TypographyProps): React.ReactElement => {
  const {
    variant = "span",
    style,
    tag,
    children,
    className,
    marginBefore,
    marginAfter,
    id,
    htmlFor,
    ariaLive,
    role,
  } = props;

  const Tag = tag || defaultTag(variant);

  const getLiveForRole = () => {
    switch (role) {
      case "alert":
        return "assertive";
      case "status":
        return "polite";
      default:
        return ariaLive;
    }
  };

  return (
    <Tag
      id={id}
      role={role}
      aria-live={getLiveForRole()}
      {...(Tag === "label" ? { htmlFor } : {})}
      className={clsx(
        `fdir-typography--${variant}`,
        style && `fdir-typography--${variant}--${style}`,
        { [`fdir-typography-margin-start--${marginBefore}`]: marginBefore },
        { [`fdir-typography-margin-end--${marginAfter}`]: marginAfter },
        className,
      )}
    >
      {children}
    </Tag>
  );
};
