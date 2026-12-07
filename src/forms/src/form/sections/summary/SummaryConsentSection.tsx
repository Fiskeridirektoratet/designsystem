import { getObjectPath } from "@fdir-react/forms/src/utils/objectUtils";
import { SummaryRow } from "@fdir-react/index";

import type { SummarySectionProps } from "../types";

const SummaryConsentSection = ({
  formState,
  section,
  key,
}: SummarySectionProps): React.JSX.Element => {
  const path = section.name.split(".");

  const label = section.title ?? section.name;
  const value = getObjectPath(formState, path, "");

  const options = section.input?.options as { label: string; value: unknown }[] | undefined;

  const detail =
    value !== undefined
      ? (options?.find((opt) => opt.value === value)?.label ??
        String(value as string | number | boolean))
      : "";

  return <SummaryRow key={key ?? `${label}-${detail}`} label={label} detail={detail} />;
};

export default SummaryConsentSection;
