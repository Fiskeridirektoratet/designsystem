import React, { useState } from "react";

import { ChevronDown, ChevronUp } from "@fdir-react/icons";
import { Box, IconWrapper } from "@fdir-react/index";
import clsx from "clsx";

import type { FormSection } from "../../../structure";
import type SectionProps from "../../types";

import { formatSectionMessage, formatSectionTitle } from "../../../../utils/i18n";
import SectionInput from "../../../SectionInput";
import { optionalSection } from "../../../sectionRegistry";

const CollapseFormBoxSection = ({
  section,
  form,
  formContext,
  formState,
  formStateToCompare,
  refLookup,
}: SectionProps): React.JSX.Element => {
  const [isCollapsed, setCollapsed] = useState(section.initCollapse ?? false);

  const title = formatSectionTitle(form, section);
  const description = section.description
    ? formatSectionMessage(form, section, section.description)
    : "";

  const hasChildren = section.sections && section.sections.length > 0;
  if (!hasChildren) {
    return <p>Collapsebox must have subsections</p>;
  }

  /* Recursively tag all subsections of a collapseBox as such. */
  const recursiveSubsectionTagging = (mSection: FormSection) => {
    for (const sec of mSection.sections ?? []) {
      sec.isCollapseChild = true;

      if (sec.sections) {
        recursiveSubsectionTagging(sec);
      }
    }
  };

  // Toggle collapse
  const handleButtonClick = () => {
    setCollapsed(!isCollapsed);
  };

  // Collapse/Expand button
  const renderTopButton = () => <IconWrapper source={isCollapsed ? ChevronDown : ChevronUp} />;

  recursiveSubsectionTagging(section);

  const sectionElement = SectionInput({
    section,
    form,
    formContext,
    formState,
    formStateToCompare,
    refLookup,
  });

  return (
    <Box
      color="light"
      title={title}
      description={description}
      topButton={renderTopButton()}
      onTitleClick={handleButtonClick}
      className={clsx("fdir-forms-section", "fdir-forms-collapse-box", {
        "fdir-forms-collapse-box--collapsed": isCollapsed,
        "fdir-forms-section-optional": optionalSection(section),
      })}
    >
      {sectionElement}
    </Box>
  );
};

export default CollapseFormBoxSection;
