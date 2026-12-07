import type { FormSection, FormState } from "../../structure";
import type { SummarySectionProps } from "../types";

import { getNextDepth, handleSectionKeyArray } from "../../../utils/summaryUtils";

const SummaryListSection = (
  props: SummarySectionProps,
): React.JSX.Element | React.JSX.Element[] => {
  const { form, formState, section, sectionDepth } = props;
  const { sections } = section;
  if (!sections) {
    return [];
  }

  const template = sections.find((s) => s.input && s.input.type === "template");
  if (!template) {
    return [];
  }

  const templateSections = template.sections;
  if (!templateSections) {
    return [];
  }

  const injectFieldArrayProps = (
    targetSection: FormSection,
    parentListSection: FormSection,
    index = -1,
    total = -1,
  ) => {
    const target = Object.assign(
      Object.create(Object.getPrototypeOf(targetSection)),
      targetSection,
      {
        name: `${parentListSection.name}.${index}.${targetSection.name}`,
      },
    ) as FormSection;
    const formatingValues = {
      index: (index + 1).toString(),
      total: total.toString(),
    };
    target.formatingValues = Object.assign(formatingValues, target.formatingValues ?? {});

    if (target.sections) {
      target.sections = target.sections.map((s) =>
        injectFieldArrayProps(s, parentListSection, index, total),
      );
    }

    return target;
  };

  const listedSections = formState[section.name] as FormState[];

  return listedSections
    ? listedSections.flatMap((_, i) =>
        handleSectionKeyArray(
          injectFieldArrayProps(template, section, i, listedSections.length),
          form,
          formState,
          getNextDepth(section, sectionDepth),
        ).filter((x) => !!x),
      )
    : [];
};

export default SummaryListSection;
