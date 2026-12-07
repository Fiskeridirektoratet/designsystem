import type { FieldValues, UseFormReturn } from "react-hook-form";
import { useFieldArray } from "react-hook-form";

import type { FormSection } from "../../../structure";
import type SectionProps from "../../types";

import { sectionIsGenerator, sectionIsTemplate } from "../../../sectionRegistry";
import { copyFormSection } from "../../../structure";
import SubSection from "./SubSectionElement";

const ListSection = ({
  section,
  form,
  formContext,
  formState,
  refLookup,
}: SectionProps): React.JSX.Element => {
  const { control } = formContext as UseFormReturn<FieldValues, Record<string, unknown>>;
  const { fields, append, remove } = useFieldArray({
    control,
    name: section.name,
  });

  const injectFieldArrayProps = (targetSection: FormSection, index = -1, total = -1) => {
    const target = targetSection;

    if (target.input) {
      const listProps = {
        listAppend: append,
        listRemove: remove,
        listIndex: index,
        generatorSection: section,
      };

      target.input.props = Object.assign(listProps, target.input?.props ?? {});
    }

    const formatingValues = {
      index: (index + 1).toString(),
      total: total.toString(),
    };

    target.formatingValues = Object.assign(formatingValues, target.formatingValues ?? {});
  };

  // Inject useFieldArray props
  const updateTemplate = (
    targetSection: FormSection,
    index = -1,
    total = -1,
    closestParent = false,
    injectFields = true,
  ) => {
    const target = targetSection;
    const subSections = target?.sections ?? [];

    target.name = `${section.name}.${index}.${target.name}`;

    if (closestParent) {
      // Inject counter into title
      if (target?.title) {
        target.title = target.title.replace("{{index}}", (index + 1).toString());
        target.title = target.title.replace("{{total}}", total.toString());
      }

      if (injectFields) {
        injectFieldArrayProps(target, index, total);
      }

      if (subSections.length > 0) {
        for (const subSection of subSections) {
          const isGenerator = sectionIsGenerator(subSection);

          updateTemplate(subSection, index, total, closestParent && !isGenerator, injectFields);
        }
      }
    }
  };

  const generateSections = () => {
    const sectionCopy = copyFormSection(section);

    sectionCopy.sections = [];

    // Keep any section that isn't a template
    // Any template section is duplicated for each list entry
    section.sections?.forEach((s) => {
      const isTemplate = sectionIsTemplate(s);

      if (isTemplate) {
        fields.forEach((_field, index) => {
          const templateCopy = copyFormSection(s);

          updateTemplate(templateCopy, index, fields.length, true);
          sectionCopy.sections?.push(templateCopy);
        });
      } else {
        const templateCopy = copyFormSection(s);

        injectFieldArrayProps(templateCopy);
        sectionCopy.sections?.push(templateCopy);
      }
    });

    return SubSection({ section: sectionCopy, form, formContext, formState, refLookup });
  };

  return generateSections();
};

export default ListSection;
