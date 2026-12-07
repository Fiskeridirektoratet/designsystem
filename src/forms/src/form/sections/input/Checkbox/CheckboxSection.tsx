import type { UseFormReturn } from "react-hook-form";

import type { FormState } from "../../../structure";
import type SectionProps from "../../types";

import { getValidationForField } from "../../../../utils/validationUtils";
import Checkbox from "./CheckboxElement";

type ShouldDisableArgs = Pick<SectionProps, "form" | "section" | "formState">;

const CheckboxSection = ({
  section,
  subSections,
  form,
  formContext,
  formState,
}: SectionProps): React.JSX.Element => {
  const { control } = formContext as UseFormReturn<FormState>;
  const { errorMessage, error } = getValidationForField(form, section);

  const inputProps = { ...section?.input?.props };
  const inputPropsLabel = inputProps.optionLabel as string;

  // this is translated elsewhere in fdir-forms
  const label = inputPropsLabel ?? section.title;

  const shouldDisable = inputProps.shouldDisable as (args: ShouldDisableArgs) => boolean;
  if (shouldDisable) {
    inputProps.disabled = shouldDisable({ section, form, formState });
  }

  return (
    <>
      <Checkbox
        control={control}
        name={section.name}
        label={label}
        inputProps={inputProps}
        singleMode
        error={error}
        validationMessage={error ? errorMessage : ""}
      />
      {subSections}
    </>
  );
};

export default CheckboxSection;
