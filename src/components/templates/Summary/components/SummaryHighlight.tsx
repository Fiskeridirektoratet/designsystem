import { AttentionSmall } from "@fdir-react/components/assets/icons/base";
import { HoverTooltipWrapper } from "@fdir-react/components/guidance";
import { formatMessageFromFdirForms } from "@fdir-react/forms/src/utils/i18n";
import useIsClient from "@fdir-react/hooks/useIsClient";
import clsx from "clsx";

export const SummaryHighlight = () => {
  const isClient = useIsClient();

  return (
    <>
      <div
        className={clsx(
          "fdir-summary_summary-row_diff-attention",
          "fdir-summary_summary-row_diff-attention-none",
        )}
      >
        {isClient && (
          <HoverTooltipWrapper tooltipText={formatMessageFromFdirForms("FdirForms.FieldIsChanged")}>
            <div className="fdir-summary_summary-row_diff-attention-icon-wrapper">
              <AttentionSmall
                className="fdir-summary_summary-row_diff-attention-icon"
                primaryColor="#14426B"
              />
            </div>
          </HoverTooltipWrapper>
        )}
      </div>
      <div
        className={clsx(
          "fdir-summary_summary-row_diff-highlight",
          "fdir-summary_summary-row_highlight-last-child-diff-found",
        )}
      />
    </>
  );
};
