import { SummaryRow } from "@fdir-react/index";

import type {
  AnySummarySectionProps,
  MandatoryOption,
  MandatoryOptionsSummarySectionProps,
} from "../types";

import { formatMessage } from "../../../utils/i18n";
import { getObjectPath } from "../../../utils/objectUtils";

const SummaryOptionLabelSection = (props: AnySummarySectionProps): React.JSX.Element => {
  const { form, formState, section, key } = props as MandatoryOptionsSummarySectionProps;
  const path = section.name.split(".");
  const rowValue = getObjectPath(formState, path, "") as string[];
  const targetOptions = section.input.options.filter(
    (o: MandatoryOption) => o.value?.length > 0 && rowValue.includes(o.value),
  );
  const translatedValues = targetOptions.map((o) => {
    if (o.useInternationalisation ?? true) {
      return formatMessage(form, o.label ?? "", undefined, o.label);
    }
    return o.label;
  });

  const label = section.title ?? section.name ?? "checkboxGroupNoTitle";

  return (
    <SummaryRow
      key={key ?? `${label}-${rowValue.join(",")}`}
      label={label}
      detail={(translatedValues as string[]).join(", ")}
    />
  );
};

export default SummaryOptionLabelSection;
