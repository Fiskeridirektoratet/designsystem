import { ButtonV1 } from "@fdir-react/index";

import type SectionProps from "../../types";

import { getTemplateDefaultValues } from "../../../../utils/formDataUtils";
import { formatSectionMessage } from "../../../../utils/i18n";

const AddNewListSection = ({ section, form }: SectionProps): React.JSX.Element => {
  const props = section?.input?.props;
  const append = props?.listAppend as (data: Record<string, unknown>) => void;
  const label = props?.label ?? section.title ?? "fdir-forms.lists.addItem";

  const onClick = () => {
    if (append) {
      append(getTemplateDefaultValues(section, form));
    }
  };

  return (
    <ButtonV1
      onClick={onClick}
      label={formatSectionMessage(form, section, label as string)}
      className="fdir-forms-section-list-button"
      type="button"
    />
  );
};

export default AddNewListSection;
