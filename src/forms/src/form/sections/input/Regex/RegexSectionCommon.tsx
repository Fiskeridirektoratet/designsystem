import type { ChangeEvent, HTMLAttributes } from "react";
import { useEffect, useState } from "react";
import type { FieldValues, UseFormReturn } from "react-hook-form";

import type { useSectionHelpers } from "../../../../hooks/useSectionHelpers";
import type { FormState } from "../../../structure";
import type SectionProps from "../../types";

import { getValidationForField } from "../../../../utils/validationUtils";
import Text from "../Text/TextElement";

export type NumberSectionProps = SectionProps & {
  validationRegex?: RegExp;
  type?: string;
  inputmode?: HTMLAttributes<HTMLInputElement>["inputMode"];
  sectionHelpers?: ReturnType<typeof useSectionHelpers>;
  formContext?: UseFormReturn<FieldValues, Record<string, unknown>>;
  allowedValues?: string[];
};

const RegexSectionCommon = ({
  form,
  section,
  subSections,
  formContext,
  sectionHelpers,
  validationRegex,
  inputmode,
  type,
  allowedValues = [],
  formState,
}: NumberSectionProps): React.JSX.Element => {
  const { register } = formContext as UseFormReturn<FormState>;
  const { errorMessage, error, validated } = getValidationForField(form, section);
  const { setCustomValue } = sectionHelpers as ReturnType<typeof useSectionHelpers>;
  const regex = validationRegex as RegExp;

  const currentValue = sectionHelpers?.getCustomValue("");
  const value = section?.input?.props?.value as string;
  const onChangeCallback = section?.input?.onChangeCallback as
    | ((
        val: string,
        frmState?: Record<string, unknown>,
        sctHelpers?: ReturnType<typeof useSectionHelpers>,
      ) => void)
    | undefined;

  const [previousValue, setPreviousValue] = useState(value || currentValue || "");

  useEffect(() => {
    if (value !== null && value !== undefined) {
      sectionHelpers?.setCustomValue(value);
    }
  }, [value, sectionHelpers]);

  const onChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    event.preventDefault();

    const { target } = event;

    const newValue = target.value;
    const cursorPosition = (target?.selectionStart ?? 0) - 1;

    // If the new value is empty or is in the allowed values or matches the regex, update the value
    if (newValue === "" || allowedValues.includes(newValue) || regex.test(event.target.value)) {
      target.value = newValue;
      setPreviousValue(newValue);
      onChangeCallback?.(newValue, formState, sectionHelpers);
    } else {
      target.value = previousValue;
      target.setSelectionRange(cursorPosition, cursorPosition);
      setCustomValue(previousValue);
    }
  };

  return (
    <>
      <Text
        name={section.name}
        label={section.title}
        type={type}
        required={section.input?.required}
        inputmode={inputmode}
        register={register}
        error={error}
        hasValidation={!!section.input?.validation}
        validated={validated}
        validationMessage={errorMessage}
        inputProps={section.input?.props ?? {}}
        inCollapse={section.isCollapseChild}
        onChange={onChange}
        currentValue={currentValue}
        renderLabel={section.renderLabel}
      />
      {subSections}
    </>
  );
};

export default RegexSectionCommon;
