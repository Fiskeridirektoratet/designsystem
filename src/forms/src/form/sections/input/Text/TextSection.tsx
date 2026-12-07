import { useEffect } from "react";
import type { FieldValues, UseFormReturn } from "react-hook-form";

import type { useSectionHelpers } from "../../../../hooks/useSectionHelpers";
import type { FormState } from "../../../structure";
import type SectionProps from "../../types";

import { getValidationForField } from "../../../../utils/validationUtils";
import Text from "./TextElement";

type TextSectionProps = SectionProps & {
  multiline?: boolean;
  formContext?: UseFormReturn<FieldValues, Record<string, unknown>>;
};

const TextSection = ({
  form,
  section,
  subSections,
  formContext,
  sectionHelpers,
  multiline,
  formState,
}: TextSectionProps): React.JSX.Element => {
  const { register } = formContext as UseFormReturn<FormState>;
  const { errorMessage, error, validated } = getValidationForField(form, section);

  const currentValue = sectionHelpers?.getCustomValue("");
  const value = section?.input?.props?.value as string;
  const onChangeCallback = section?.input?.onChangeCallback as
    | ((
        val: string,
        frmState?: Record<string, unknown>,
        sctHelpers?: ReturnType<typeof useSectionHelpers>,
      ) => void)
    | undefined;

  useEffect(() => {
    const currentValue = sectionHelpers?.getCustomValue(undefined);
    if (value !== null && value !== undefined && value !== currentValue) {
      sectionHelpers?.setCustomValue(value);
    }
  }, [value, sectionHelpers]);

  return (
    <>
      <Text
        name={section.name}
        label={section.title}
        required={section.input?.required}
        renderLabel={section.renderLabel}
        multiline={multiline}
        register={register}
        error={error}
        hasValidation={!!section.input?.validation}
        validated={validated}
        validationMessage={errorMessage}
        inputProps={section.input?.props ?? {}}
        inCollapse={section.isCollapseChild}
        onChange={(e) => {
          onChangeCallback?.(e.target.value, formState, sectionHelpers);
        }}
        currentValue={currentValue}
      />
      {subSections}
    </>
  );
};

export default TextSection;
