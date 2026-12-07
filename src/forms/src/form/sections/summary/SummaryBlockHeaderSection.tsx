import type { SummarySectionProps } from "../types";

import BlockHeader from "../layout/BlockHeader/BlockHeaderElement";

const SummaryBlockHeaderSection = ({ section, form }: SummarySectionProps) => {
  const text =
    section?.input?.props?.text && typeof section.input.props.text === "string"
      ? section.input.props.text
      : (section.title ?? "");

  const isSmall = section?.input?.props?.isSmall;
  const style = isSmall
    ? {
        paddingLeft: "1.5rem",
      }
    : {
        padding: "1rem 1rem .75rem 1rem",
      };

  const tag: "h1" | "h2" | "h3" | "h4" | "p" | "span" | undefined =
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (section?.input?.props?.tag as any) || form.schema.summarySubHeadingLevel || "h3";
  return (
    <div className="fdir-summary_summary-row" style={style} key={section.name}>
      <BlockHeader tag={tag} variant="label">
        {text}
      </BlockHeader>
    </div>
  );
};

export default SummaryBlockHeaderSection;
