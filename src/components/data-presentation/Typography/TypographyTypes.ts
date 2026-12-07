import type { ReactNode } from "react";

export const SpacingValues = [
  "none",
  "xx-small",
  "x-small",
  "small",
  "medium",
  "large",
  "x-large",
  "xx-large",
] as const;
export type SpacingValuesTypes = (typeof SpacingValues)[number];

export const HeadingTag = ["h1", "h2", "h3", "h4"] as const;
export type HeadingTagTypes = (typeof HeadingTag)[number];
export const TypographyTag = [...HeadingTag, "div", "p", "span", "label"] as const;
export type TypographyTagTypes = (typeof TypographyTag)[number];

export const TypographyVariants = [
  "h1",
  "h2",
  "h3",
  "h3-editorial",
  "h4",
  "h4-editorial",
  "ingress",
  "body",
  "category",
  "description",
  "label",
  "span",
] as const;
export type TypographyVariantsTypes = (typeof TypographyVariants)[number];

export const TypographyStyle = ["bold", "italic", "centered", "strike-through"] as const;

export type TypographyStyleVariansTypes = (typeof TypographyStyle)[number];

export interface BaseTypographyProps {
  children?: ReactNode;
  className?: string;
}
