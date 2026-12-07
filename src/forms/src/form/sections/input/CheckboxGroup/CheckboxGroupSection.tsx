import type { UseFormReturn } from "react-hook-form";

import type { FormState } from "../../../structure";
import type { MandatoryOption, MandatoryOptionsSectionProps } from "../../types";
import type SectionProps from "../../types";

import { formatSectionMessage } from "../../../../utils/i18n";
import { getValidationForField } from "../../../../utils/validationUtils";
import CheckboxGroup from "./CheckboxGroupElement";

const CheckboxGroupSection = (props: SectionProps): React.JSX.Element => {
  const { section, subSections, form, formContext, sectionHelpers } =
    props as MandatoryOptionsSectionProps;
  const { control } = formContext as UseFormReturn<FormState>;
  const { errorMessage, error } = getValidationForField(form, section);
  const previousValues = sectionHelpers?.getCustomValue([]);

  const updateState = (_key: string, value: string[]) => {
    const newValues: string[] = [];

    // Deselect / remove already selected
    if (previousValues.includes(value[0])) {
      previousValues.forEach((v: string) => {
        if (v !== value[0]) {
          newValues.push(v);
        }
      });
    } else {
      newValues.push(...previousValues, ...value);
    }

    sectionHelpers?.setCustomValue(newValues);

    // Return the updated state value as array for onChange
    return newValues;
  };

  return (
    <>
      <CheckboxGroup
        label={section.title}
        control={control}
        name={section.name}
        error={error ?? false}
        hasValidation={!!section.input?.validation}
        validationMessage={errorMessage}
        options={section.input.options.map((option: MandatoryOption) => ({
          key: option.key,
          label: option.useInternationalisation
            ? formatSectionMessage(form, section, option.label)
            : option.label,
          value: option.value.toString(),
          disabled: option.disabled,
        }))}
        inputProps={section.input?.props ?? {}}
        updateState={updateState}
      />
      {subSections}
    </>
  );
};

export default CheckboxGroupSection;
