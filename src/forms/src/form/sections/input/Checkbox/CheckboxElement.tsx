import type { Control, FieldValues } from "react-hook-form";
import { Controller } from "react-hook-form";

import { Checkbox as CheckboxElement } from "@fdir-react/index";

import { getElementId } from "../../../../utils/objectUtils";

interface CheckboxProps {
  inputProps: Record<string, unknown>;
  control: Control<FieldValues>;
  name: string;
  label: string;
  singleMode?: boolean;
  validationMessage?: string;
  error?: boolean;
}

const Checkbox = (props: CheckboxProps): React.JSX.Element => (
  <Controller
    control={props.control}
    name={props.name}
    render={({ field: { onChange, ref, value } }) => (
      <CheckboxElement
        label={props.label}
        name={props.name}
        id={getElementId("checkbox", props.name)}
        inputRef={ref}
        defaultChecked={value}
        value={value}
        onChange={onChange}
        singleMode={props.singleMode}
        helperText={props.validationMessage}
        error={props.error ?? false}
        {...props.inputProps}
      />
    )}
  />
);

export default Checkbox;
