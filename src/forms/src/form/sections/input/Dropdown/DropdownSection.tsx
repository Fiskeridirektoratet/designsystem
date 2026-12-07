import type { UseFormReturn } from "react-hook-form";

import type { SelectEvent } from "@fdir-react/index";

import type { InputOption, FormState } from "../../../structure";
import type SectionProps from "../../types";

import { formatSectionMessage } from "../../../../utils/i18n";
import { getValidationForField } from "../../../../utils/validationUtils";
import Dropdown from "./DropdownElement";

const DropdownSection = ({
  section,
  subSections,
  form,
  formContext,
  formState,
  sectionHelpers,
}: SectionProps): React.JSX.Element => {
  const { control } = formContext as UseFormReturn<FormState>;
  const { error, errorMessage } = getValidationForField(form, section);

  const currentValue = sectionHelpers?.getCustomValue(undefined);
  const sectionInput = section.input;
  const sectionOptions = sectionInput?.options ?? [];

  if (!sectionInput) {
    return <div />;
  }

  const mapOption = (option: InputOption) => ({
    label: option.useInternationalisation
      ? formatSectionMessage(form, section, option.label)
      : option.label,
    value: option.value as string,
  });

  const inputProps = {
    defaultValue: currentValue,
    ...section.input?.props,
  };

  return (
    <>
      <Dropdown
        name={section.name}
        label={section.title}
        control={control}
        error={error ?? false}
        errorMessage={errorMessage ?? ""}
        onInitCallback={(value) => sectionInput.onInitCallback?.(value, sectionHelpers)}
        onChange={(e: SelectEvent) => {
          if (sectionInput.onChangeCallback) {
            sectionInput.onChangeCallback(e?.target?.value ?? "", formState, sectionHelpers);
          }
        }}
        options={sectionOptions.map(mapOption)}
        inputProps={inputProps}
      />
      {subSections}
    </>
  );
};

export default DropdownSection;
