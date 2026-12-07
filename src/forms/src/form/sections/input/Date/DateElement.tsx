import React from "react";
import type { FieldValues, Control } from "react-hook-form";
import { Controller } from "react-hook-form";

import { DatepickerV2 } from "@fdir-react/index";
import { isValid, parse } from "date-fns";

import { getElementId } from "../../../../utils/objectUtils";

interface DateProps {
  inputProps: Record<string, unknown>;
  control: Control<FieldValues>;
  name: string;
  updateState: (key: string, value: Date | null) => void;
  error?: boolean;
  errorMessage?: string;
  label?: string;
}

const DateElement = (props: DateProps): React.JSX.Element => {
  const { control, error, errorMessage, label } = props;

  // Dateformat default fallback, can be overridden in section.input.props
  const defaultFormat = "dd.MM.yyyy";
  const dateFormat = (props.inputProps?.dateFormat as string) || defaultFormat;

  const onChangeHandler = (e: React.ChangeEvent<HTMLInputElement>): Date | undefined => {
    const dateValue = e?.target.value;

    if (dateValue === null || dateValue === undefined) {
      props.updateState(props.name, null);
      return undefined;
    }

    const date = new Date(dateValue);
    props.updateState(props.name, date);
    return date;
  };

  return (
    <Controller
      control={control}
      name={props.name}
      defaultValue=""
      render={({ field: { value } }) => {
        let val;

        if (["", null, undefined].includes(value)) {
          val = (props.inputProps?.startingDate as Date) || "";
        } else if (!isValid(parse(value, dateFormat, new Date()))) {
          // Can happen in certain edge cases, such as when value is automatically set to 'Invalid Date' by ReactHookForm.
          // If the value is an invalid dateobject, we dont want to set it as the value of the datepicker. Set undefined (empty) instead.
          val = undefined;
        } else {
          val = parse(value, dateFormat, new Date());
        }

        return (
          <DatepickerV2
            id={getElementId("datepicker", props.name)}
            name={props.name}
            label={label || ""}
            onChange={onChangeHandler}
            customError={error}
            customErrorMessage={errorMessage}
            value={val}
            {...props.inputProps}
          />
        );
      }}
    />
  );
};

export default DateElement;
