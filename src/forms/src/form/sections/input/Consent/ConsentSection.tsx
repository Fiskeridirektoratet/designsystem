import type { UseFormReturn } from "react-hook-form";

import type { FormState } from "../../../structure";
import type SectionProps from "../../types";

import { getValidationForField } from "../../../../utils/validationUtils";
import Consent from "./ConsentElement";

type ConsentSectionProps = {
  description: string;
  checkboxLabel: string;
};

const ConsentSection = ({
  section,
  subSections,
  form,
  formContext,
}: SectionProps): React.JSX.Element => {
  const { control } = formContext as UseFormReturn<FormState>;
  const { errorMessage, error } = getValidationForField(form, section);

  const { description, checkboxLabel } = {
    ...section?.input?.props,
  } as ConsentSectionProps;

  return (
    <>
      <Consent
        control={control}
        name={section.name}
        description={description ?? ""}
        checkboxLabel={checkboxLabel ?? ""}
        error={error}
        validationMessage={error ? errorMessage : ""}
      />
      {subSections}
    </>
  );
};

export default ConsentSection;
