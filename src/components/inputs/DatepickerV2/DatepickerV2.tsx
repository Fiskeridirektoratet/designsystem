import type { FC } from "react";
import React, { useEffect, useRef, useState } from "react";

import { Typography } from "@fdir-react/components/data-presentation";
import clsx from "clsx";
import { format } from "date-fns";

import { HelperText } from "../../guidance/HelperText/HelperText.tsx";

export interface DatepickerV2Props {
  /** Unik ID per implementerte komponent. */
  id: string;
  /** Namn for implementasjon av komponent. Viktig for a11y. */
  name: string;
  /** Tittel over dato-velger input. */
  label?: string;
  /** Ikkje lov å velge denne dato eller seinare enn dette. Obs! Klokkeslett blir inkludert i sjekk. */
  max?: Date;
  /** Ikkje lov å velge denne dato eller tidligere enn dette. Obs! Klokkeslett blir inkludert i sjekk. */
  min?: Date;
  /** Verdi må bestå av Dato objekt. Kan stå tom. Kan være ein React.useState getter. */
  value?: Date | undefined;
  /** Value setter for when using the component directly, with React state hook (useState). */
  setValue?: (val: Date | undefined) => void;
  /** OnChange provided for form-builder pattern. Should avoid if using datepickerV2 component directly. */
  onChange?: (date: React.ChangeEvent<HTMLInputElement>) => Date | undefined;
  /** If we want to throw errors that are not built in. Currently only ExceedsMax and BeforeMin are handled internally. */
  customError?: boolean;
  /** Custom errorMessage will always take priority. TODO: Combine errors instead? */
  customErrorMessage?: string;
  /** Whether or not the picker should be in a "disabled" (non-interactive) state. */
  disabled?: boolean;
  /** Callback for wether or not the datepicker contains an error */
  containsError?: (error: boolean) => void;
}

export const formatDateJS = (date: Date): string => format(date, "yyyy-MM-dd");
export const formatDateHumans = (date: Date): string => format(date, "dd.MM.yyyy");

/**
 * Stateless component (dependent on external state getter/setter).
 *
 * Minimalist datepicker component, consisting of a (aria-described) label, and a HTMLInputElement with type "date".
 *
 * In some cases it can make sense to override the dateformat.
 * We therefore allow overriding selected date format using a custom onChangeHandler, to transform the selected date as needed.
 *
 * @returns React.FunctionalComponent<DatepickerV2Props>
 */
export const DatepickerV2: FC<DatepickerV2Props> = (props) => {
  const {
    id,
    name,
    label,
    max,
    min,
    value,
    setValue,
    onChange,
    customError,
    customErrorMessage,
    disabled,
    containsError,
  } = props;
  const [hasMounted, setHasMounted] = useState(false);
  const datePickerRef = useRef<HTMLInputElement>(null);

  // Acts as initial value
  useEffect(() => {
    if (datePickerRef.current && hasMounted) {
      datePickerRef.current.value = value ? formatDateJS(value) : "";
    }
  }, [hasMounted, value]);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  const onChangeHandler = (event: React.ChangeEvent<HTMLInputElement>): Date | undefined => {
    if (disabled) {
      event.preventDefault();
      return undefined;
    }

    if (onChange) {
      return onChange(event);
    }

    const targetValue = event.target.value;
    const targetDate = new Date(targetValue);
    const final = targetValue && targetDate ? targetDate : undefined;

    if (setValue) {
      setValue(final);
    }

    return final;
  };

  // Error handling conditions
  const valueExceedsMax = max && value ? value > max : false;
  const valueBeforeMin = min && value ? value < min : false;
  const hasError = customError || valueExceedsMax || valueBeforeMin;

  if (containsError) {
    containsError(hasError);
  }

  // Custom error message priority order based on available conditions.
  let errorMessage = "";
  if (customErrorMessage) {
    errorMessage = customErrorMessage;
  } else if (valueExceedsMax) {
    errorMessage = `Valgt dato kan ikke være etter ${formatDateHumans(max as Date)}.`;
  } else if (valueBeforeMin) {
    errorMessage = `Valgt dato kan ikke være før ${formatDateHumans(min as Date)}.`;
  }

  return (
    <div>
      {label ? (
        <Typography variant="label" tag="label" htmlFor={id}>
          {label}
        </Typography>
      ) : null}
      <div className={clsx("fdir-datepicker-container-v2")}>
        <input
          className={clsx("fdir-text-root fdir-text-field", {
            error: hasError,
            "field-disabled": disabled,
            isEmpty: !value,
          })}
          data-testid="datepicker"
          type="date"
          id={id}
          name={name}
          aria-label={label}
          aria-disabled={disabled}
          aria-describedby={id}
          disabled={disabled}
          onChange={onChangeHandler}
          min={min ? formatDateJS(min) : ""}
          max={max ? formatDateJS(max) : ""}
          ref={datePickerRef}
        />
      </div>
      {hasError && !disabled && <HelperText text={errorMessage} isError id={`${id}-error-text`} />}
    </div>
  );
};
