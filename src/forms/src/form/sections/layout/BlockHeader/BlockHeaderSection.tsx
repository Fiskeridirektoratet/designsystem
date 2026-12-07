import type SectionProps from "../../types";

import { formatSectionTitle } from "../../../../utils/i18n";
import BlockHeader from "./BlockHeaderElement";

export const BlockHeaderSection = ({ section, form }: SectionProps) => {
  const text =
    section?.input?.props?.text && typeof section.input.props.text === "string"
      ? section.input.props.text
      : (formatSectionTitle(form, section) ?? "");
  const tag: "h1" | "h2" | "h3" | "h4" | "p" | "span" | undefined =
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (section?.input?.props?.tag as any) || undefined;
  const padded = (section?.input?.props?.padded &&
    typeof section.input.props.padded === "boolean") as boolean;

  return (
    <BlockHeader padded={padded} tag={tag}>
      {text}
    </BlockHeader>
  );
};
