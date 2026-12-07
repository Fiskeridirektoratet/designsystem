import { useState } from "react";

import type { Option } from "@fdir-react/components/inputs";
import type SectionProps from "@fdir-react/forms/src/form/sections/types";
import type { InputOption } from "@fdir-react/forms/src/form/structure";

import { SelectMultiple } from "@fdir-react/components/inputs/SelectMultiple/SelectMultiple.tsx";
import { getValidationForField } from "@fdir-react/forms/src";
import { formatSectionMessage } from "@fdir-react/forms/src/utils/i18n";

export const SelectMultipleSection = ({ section, form, sectionHelpers }: SectionProps) => {
  const { errorMessage, error, validated } = getValidationForField(form, section);
  const [defaultValues] = useState(sectionHelpers?.getCustomValue([]));

  if (section.input?.options) {
    const options: Option[] = section.input.options.map((option: InputOption) => {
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
        key: option.key,
      };
    });

    const hasValidation = !!section.input?.validation;
    const showHelperText = validated && hasValidation && !!errorMessage && error;

    return (
      <SelectMultiple
        label={section.title}
        name={section.name}
        defaultValues={defaultValues}
        options={options}
        onSelectionChange={(val: (string | number)[]) => {
          sectionHelpers?.setCustomValue(val);
        }}
        helperText={showHelperText ? errorMessage : undefined}
        usedInForm
      />
    );
  }
  return <div />;
};
