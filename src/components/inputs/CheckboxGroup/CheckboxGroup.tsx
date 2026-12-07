import type { ReactElement, Ref } from "react";
import React from "react";

import { Typography } from "@fdir-react/components/data-presentation";

import { HelperText } from "../../guidance/HelperText/HelperText";
import { Checkbox } from "../Checkbox";

export interface CheckboxOption {
  /** Unik nøkkel for valget */
  key: string;
  /** Verdi for valget */
  value: string;
  /** Label for valget */
  label: string;
  /** Skal valget disables */
  disabled?: boolean;
}

export interface CheckboxGroupProps {
  /** Navn på gruppen */
  name: string;
  /** Liste over valg */
  options: CheckboxOption[];
  /** Label for gruppen */
  label?: string;
  /** Ekstra props som ikke er standard */
  inputProps?: Record<string, unknown>;
  /** Defaults som skal være checked */
  defaultValues?: string[];
  /** onChange callback */
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  /** Validerer feil / error */
  error?: boolean;
  /** Infomelding som vises under gruppen   */
  infoMessage?: string;
  /** Kreves for kompabilitet med react-hook-form */
  inputRef?: Ref<HTMLInputElement>;
}

/**
 * <h2>Retningslinjer for Checkbox group<h2>
 * Sjekklister brukes for de spørringer hvor flere svaralternativer er mulige. Denne komponenten er primært ment til å brukes i skjema. Sjekklister skal ha labels over første listeelement.
 */

export const CheckboxGroup = ({
  name,
  options,
  label,
  inputProps,
  defaultValues,
  onChange,
  error,
  infoMessage,
  inputRef,
}: CheckboxGroupProps): ReactElement => (
  <fieldset className="fdir-no-style-fieldset fdir-checkbox-group">
    {label && (
      <legend className="fdir-fieldset-legend">
        <Typography variant="label">{label}</Typography>
      </legend>
    )}
    {options.map((option, i) => (
      <Checkbox
        inputRef={inputRef}
        name={name}
        key={option.key}
        id={`${name}-${i}`}
        label={option.label}
        value={option.value}
        onChange={onChange}
        defaultChecked={defaultValues?.includes(option.value)}
        disabled={option.disabled}
        {...inputProps}
      />
    ))}
    {infoMessage && <HelperText text={infoMessage} isError={error} />}
  </fieldset>
);
