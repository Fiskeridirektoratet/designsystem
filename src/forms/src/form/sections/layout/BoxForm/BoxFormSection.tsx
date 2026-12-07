import { Box, Typography } from "@fdir-react/index";
import clsx from "clsx";

import type SectionProps from "../../types";

import { formatSectionMessage, formatSectionTitle } from "../../../../utils/i18n";
import SectionInput from "../../../SectionInput";
import {
  optionalSection,
  sectionBoxClass,
  sectionHasNoBoxTitle,
  sectionProvidesLabel,
} from "../../../sectionRegistry";

const FormBoxSection = ({
  section,
  form,
  formContext,
  formState,
  formStateToCompare,
  refLookup,
}: SectionProps): React.JSX.Element => {
  const titleText = formatSectionTitle(form, section);
  const title = titleText ? (
    <Typography tag="p" variant="label">
      {titleText}
    </Typography>
  ) : null;

  const description = section.description
    ? formatSectionMessage(form, section, section.description)
    : "";

  const boxClass = sectionBoxClass(section);
  const noBoxTitle = sectionHasNoBoxTitle(section);

  return (
    <Box
      color="transparent"
      title={sectionProvidesLabel(section) || noBoxTitle ? "" : title}
      noPadding
      description={description}
      className={clsx("fdir-forms-section", "fdir-two-col__col-right-row", boxClass, {
        "fdir-forms-section-optional": optionalSection(section),
        "fdir-forms-collapse-box-child": section.isCollapseChild,
      })}
      key={titleText}
    >
      {SectionInput({
        section: Object.assign(Object.create(Object.getPrototypeOf(section)), section, {
          title: titleText ?? section.title,
        }),
        form,
        formContext,
        formState,
        refLookup,
        formStateToCompare,
      })}
    </Box>
  );
};

export default FormBoxSection;
