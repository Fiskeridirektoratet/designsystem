import type { Form } from "@fdir-react/forms/src";

import { ButtonV1 } from "@fdir-react/index";

import type SectionProps from "../../types";

import { formatSectionMessage } from "../../../../utils/i18n";

const AddDynamicPageSection = ({ section, form }: SectionProps): React.JSX.Element => {
  const props = section?.input?.props;
  const label = props?.label;
  const addDynamicPage = props?.addDynamicPage as (form: Form) => void;

  const onClick = () => {
    if (addDynamicPage) {
      const twoColumnHeader = document.querySelector(
        ".fdir-two-col__content-padding",
      ) as HTMLDivElement | null;

      addDynamicPage(form);
      twoColumnHeader?.scrollIntoView(true);
    }
  };

  return (
    <ButtonV1
      onClick={onClick}
      label={formatSectionMessage(form, section, label as string)}
      className="fdir-forms-array-page-button"
      type="button"
    />
  );
};

export default AddDynamicPageSection;
