import type SectionProps from "../form/sections/types";

export type UseSectionHelpersProps = SectionProps & {
  pageName?: string;
};

export const useSectionHelpers = ({ form, section, formContext }: UseSectionHelpersProps) => {
  const setCustomValue = (value: unknown, key?: string) => {
    if (formContext === undefined) {
      return;
    }

    const { setValue } = formContext;

    setValue(key ?? section.name, value);
    form.formStates.setManualFormDataChange(true);
  };

  const getCustomValue = (fallback: unknown, key?: string) => {
    if (formContext === undefined) {
      return fallback;
    }

    const { watch } = formContext;

    return watch(key ?? section.name) ?? fallback;
  };

  const showValidation = (name?: string) => {
    form.showSectionValidator(name ?? section.name);
  };

  return { setCustomValue, getCustomValue, showValidation };
};
