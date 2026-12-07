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
  const sectionValue = getObjectPath(formState, path, "") as string;
  const targetOption = section.input.options.find(
    (option: MandatoryOption) => option.value?.length > 0 && sectionValue === option.value,
  );
  const useInternationalization = targetOption?.useInternationalisation ?? true;
  const optionLabel = targetOption?.label;

  const detail = useInternationalization
    ? formatMessage(form, optionLabel ?? "", undefined, optionLabel)
    : optionLabel;
  const label = section.title ?? "checkboxNoTitle";

  return <SummaryRow key={key ?? `${label}-${detail}`} {...{ label, detail }} />;
};

export default SummaryOptionLabelSection;
