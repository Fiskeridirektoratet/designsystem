import type { UseFormReturn } from "react-hook-form";

import type { TextFieldChangeEvent } from "@fdir-react/components/inputs";

import type { FormState } from "../../../structure";
import type SectionProps from "../../types";

import { getValidationForField } from "../../../../utils/validationUtils";
import TimePicker from "./TimePickerElement";

const TimePickerSection = ({
  form,
  section,
  subSections,
  sectionHelpers,
  formContext,
}: SectionProps): React.JSX.Element => {
  const { register } = formContext as UseFormReturn<FormState>;
  const showValidation = sectionHelpers?.showValidation;
  const currentValue = sectionHelpers?.getCustomValue("");
  const { error, errorMessage } = getValidationForField(form, section);
  const disabled = (section?.input?.props?.disabled ?? false) as boolean;

  const handleOnBlur = () => {
    if (showValidation) {
      showValidation(section.name);
    }
  };

  return (
    <>
      <TimePicker
        register={register}
        name={section.name}
        title={section.title || ""}
        currentValue={currentValue}
        onChange={(e: TextFieldChangeEvent) => {
          const value = e.target.value;
          sectionHelpers?.setCustomValue(value ?? "");
        }}
        onBlur={handleOnBlur}
        error={error}
        errorMessage={errorMessage}
        disabled={disabled}
      />
      {subSections}
    </>
  );
};

export default TimePickerSection;
