import type { Control, FieldValues } from "react-hook-form";
import { Controller } from "react-hook-form";

import { Consent as ConsentElement } from "@fdir-react/index";

import { getElementId } from "../../../../utils/objectUtils";

interface ConsentProps {
  control: Control<FieldValues>;
  name: string;
  checkboxLabel: string;
  description: string;
  validationMessage?: string;
  error?: boolean;
  disabled?: boolean;
}

const Consent = ({
  control,
  name,
  disabled,
  description,
  checkboxLabel,
  validationMessage,
  error,
}: ConsentProps): React.JSX.Element => (
  <Controller
    control={control}
    name={name}
    render={({ field: { onChange, ref, value } }) => (
      <ConsentElement
        disabled={disabled}
        description={description}
        checkboxLabel={checkboxLabel}
        name={name}
        id={getElementId("consent", name)}
        inputRef={ref}
        defaultChecked={value}
        value={value}
        onChange={onChange}
        helperText={validationMessage}
        error={error ?? false}
      />
    )}
  />
);

export default Consent;
