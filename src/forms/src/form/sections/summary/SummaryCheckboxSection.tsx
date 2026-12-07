import { getObjectPath } from "@fdir-react/forms/src/utils/objectUtils.ts";
import { SummaryRow } from "@fdir-react/index";

import type { SummarySectionProps } from "../types";

const SummaryCheckboxSection = ({ formState, section }: SummarySectionProps): React.JSX.Element => {
  const parts = section.name.split(".");
  const formValue = getObjectPath(formState, parts, undefined);
  const label = section.title ?? section.name ?? "checkboxNoTitle";
  const detail =
    Array.isArray(formValue) && formValue.length > 1 ? (
      <ul>
        {formValue.map((item, index) => (
          <li key={index}>{String(item)}</li>
        ))}
      </ul>
    ) : (
      String(formValue)
    );

  return <SummaryRow label={label} detail={detail} />;
};

export default SummaryCheckboxSection;
