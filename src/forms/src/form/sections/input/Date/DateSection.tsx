import type { UseFormReturn } from "react-hook-form";

import { format } from "date-fns";

import type { FormState } from "../../../structure";
import type SectionProps from "../../types";

import { getValidationForField } from "../../../../utils/validationUtils";
import DateElement from "./DateElement";

const DateSection = ({
  form,
  section,
  subSections,
  formContext,
  sectionHelpers,
  formState,
}: SectionProps): React.JSX.Element => {
  const { control } = formContext as UseFormReturn<FormState>;
  const { error, errorMessage } = getValidationForField(form, section);

  const defaultFormat = "dd.MM.yyyy";
  const dateFormat = (section.input?.props?.dateFormat as string) || defaultFormat;

  const updateState = (_key: string, value: Date | null) => {
    // Using Date type in onChangeCallback
    if (section?.input?.onChangeCallback != null) {
      section.input.onChangeCallback(value ?? "", formState, sectionHelpers);
    }

    let savedValue = "";
    if (value !== null && !Number.isNaN(value.getTime())) {
      try {
        savedValue = format(value, dateFormat);
      } catch (e) {
        throw new Error(`Fdir-forms DateTime section - Unexpected error occured.\n${e as string}`);
      }
    }
    sectionHelpers?.setCustomValue(savedValue);
  };

  const inputProps = section.input ? { ...section.input?.props, dateFormat } : {};

  return (
    <>
      <DateElement
        control={control}
        updateState={updateState}
        name={section.name}
        inputProps={inputProps}
        error={error}
        errorMessage={errorMessage}
        label={section.title}
        key={`${section.name}-${form.schemaCreationTime}`}
      />
      {subSections}
    </>
  );
};

export default DateSection;
