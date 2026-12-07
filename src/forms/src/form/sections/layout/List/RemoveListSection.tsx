import { ButtonV1 } from "@fdir-react/components/buttons/index.js";

import type SectionProps from "../../types";

import { formatSectionMessage } from "../../../../utils/i18n";

const RemoveListSection = ({ section, form }: SectionProps): React.JSX.Element => {
  const props = section?.input?.props;
  const remove = props?.listRemove as (input: number) => void;
  const index = (props?.listIndex ?? -1) as number;
  const label = props?.label ?? section.title ?? "fdir-forms.lists.removeItem";
  const onClick = () => {
    if (remove && index >= 0) {
      remove(index);
    }
  };

  return (
    <ButtonV1
      onClick={onClick}
      label={formatSectionMessage(form, section, label as string)}
      className="fdir-forms-section-list-button"
      type="button"
      negative
    />
  );
};

export default RemoveListSection;
