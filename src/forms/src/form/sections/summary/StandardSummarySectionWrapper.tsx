import type { AnySummarySectionProps } from "../types";

export const StandardSummarySectionWrapper =
  (Component: (props: AnySummarySectionProps) => React.JSX.Element) =>
  (props: AnySummarySectionProps) => (
    <div
      className="fdir-summary_summary-row"
      style={
        props.sectionDepth
          ? {
              paddingLeft: `${props.sectionDepth}rem`,
              width: `calc(100% - ${props.sectionDepth}rem)`,
            }
          : {}
      }
    >
      <Component {...props} />
    </div>
  );
