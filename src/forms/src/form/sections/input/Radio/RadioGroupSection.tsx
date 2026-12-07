import type { UseFormReturn } from "react-hook-form";

import type { InputOption, FormState } from "../../../structure";
import type SectionProps from "../../types";

import { formatSectionMessage } from "../../../../utils/i18n";
import { getValidationForField } from "../../../../utils/validationUtils";
import RadioGroup from "./RadioGroupElement";

const RadioGroupSection = ({
  section,
  subSections,
  form,
  formContext,
}: SectionProps): React.JSX.Element => {
  const { control } = formContext as UseFormReturn<FormState>;
  const { errorMessage, error, validated } = getValidationForField(form, section);

  if (section.input?.options) {
    const options = section.input.options.map((option: InputOption) => {
      let value = "";
      if (typeof option.value === "string") {
        value = option.value;
      }
      if (typeof option.value === "number") {
        value = option.value.toString();
      }

      return {
        label: option.useInternationalisation
          ? formatSectionMessage(form, section, option.label)
          : option.label,
        value,
        disabled: option?.disabled ?? false,
      };
    });

    return (
      <>
        <RadioGroup
          control={control}
          name={section.name}
          label={section.title}
          error={error ?? false}
          hasValidation={!!section.input?.validation}
          validated={validated}
          validationMessage={errorMessage}
          options={options}
          inputProps={section.input?.props ?? {}}
        />
        {subSections}
      </>
    );
  }
  return <div />;
};

export default RadioGroupSection;
