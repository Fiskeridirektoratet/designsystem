import { type ReactNode } from "react";
import { useFormContext } from "react-hook-form";

import type SectionProps from "./types";

import SectionInput from "../SectionInput";
import { sectionHasNoBox } from "../sectionRegistry";
import BoxFormSection from "./layout/BoxForm/BoxFormSection";
import CollapseBoxFormSection from "./layout/BoxFormCollapse/CollapseBoxFormSection";
import { shouldRenderSection } from "./utils";

const Section = ({
  section,
  form,
  formState,
  formStateToCompare,
  refLookup,
}: SectionProps): ReactNode => {
  const formContext = useFormContext();
  const { watch } = formContext;
  const match = watch(section.name);

  let element;
  const noBoxSection = sectionHasNoBox(section);

  if (section.isCollapse) {
    element = CollapseBoxFormSection({
      section,
      form,
      formContext,
      formState,
      refLookup,
      formStateToCompare,
    });
  } else if (noBoxSection) {
    element = SectionInput({
      section,
      form,
      formContext,
      formState,
      refLookup,
      formStateToCompare,
    });
  } else {
    element = BoxFormSection({
      section,
      form,
      formContext,
      formState,
      refLookup,
      formStateToCompare,
    });
  }

  if (!shouldRenderSection({ section, form, match, formState })) {
    return null;
  }

  return element;
};

export default Section;
