import React from "react";
import { useFormContext } from "react-hook-form";

import clsx from "clsx";

import type SectionProps from "./sections/types";

import { useSectionHelpers } from "../hooks/useSectionHelpers";
import { getSection, optionalSection } from "./sectionRegistry";
import SubSection from "./sections/layout/List/SubSectionElement";

const SectionInput = ({
  section,
  form,
  formState,
  formStateToCompare,
  refLookup,
}: SectionProps): React.JSX.Element => {
  const formContext = useFormContext();
  const subSections = SubSection({ section, form, formContext, formState, refLookup });
  const sectionFunction = getSection(section.input?.type ?? "");
  const className = section?.input?.props?.addPadding === true ? "fdir-two-col__col-right-row" : "";
  const sectionHelpers = useSectionHelpers({
    section,
    subSections,
    formContext,
    form,
    formState,
  });

  if (sectionFunction) {
    return (
      <div
        className={clsx("fdir-forms-section", className, {
          "fdir-forms-section-optional": optionalSection(section),
        })}
        ref={(el) => {
          if (el && refLookup?.current) {
            refLookup.current[section.name] = el;
          }
        }}
      >
        {sectionFunction({
          section,
          subSections,
          form,
          formContext,
          formState,
          formStateToCompare,
          sectionHelpers,
          refLookup,
        })}
      </div>
    );
  }

  return subSections ?? <div />;
};

export default SectionInput;
