import type { FieldValues, UseFormReturn } from "react-hook-form";

import type { InputSchemaOption } from "../../../structure";
import type SectionProps from "../../types";

import { formatSectionMessage } from "../../../../utils/i18n";
import { getValidationForField } from "../../../../utils/validationUtils";
import SelectOne from "./SelectOneElement";

const SelectOneSection = ({
  section,
  subSections,
  form,
  formContext,
  formState,
  sectionHelpers,
}: SectionProps): React.JSX.Element => {
  const { reset, control, register, watch } = formContext as UseFormReturn<
    FieldValues,
    Record<string, unknown>
  >;
  const { error, errorMessage } = getValidationForField(form, section);
  const defaultValue = watch(section.name);

  if (section.input?.options) {
    return (
      <>
        <SelectOne
          control={control}
          register={register}
          name={section.name}
          label={section.title}
          error={error}
          errorMessage={errorMessage}
          onInitCallback={(value) => section.input?.onInitCallback?.(value, sectionHelpers)}
          defaultValue={defaultValue}
          onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
            if (section.input?.resetOn && section.input?.resetOn.includes(event.target.value)) {
              reset({
                ...section.page.defaultValues,
                [section.name]: event.target.value,
              });
            }
            if (section.input?.onChangeCallback) {
              section.input?.onChangeCallback(event.target.value, formState, sectionHelpers);
            }
          }}
          options={section.input.options.map((option: InputSchemaOption) => ({
            label: formatSectionMessage(form, section, option.label),
            value: (option.value as string).toString(),
          }))}
          inputProps={section.input?.props ?? {}}
        />
        {subSections}
      </>
    );
  }
  return <div />;
};

export default SelectOneSection;
