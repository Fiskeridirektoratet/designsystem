import type { ReactElement, Ref } from "react";
import React, { useState, useEffect } from "react";

import { Typography } from "@fdir-react/components/data-presentation";
import clsx from "clsx";

import type { RadioOption } from "../RadioButton";

import { sanitizeId } from "../../../helpers/utils";
import { HelperText } from "../../guidance/HelperText/HelperText";
import { RadioButton } from "../RadioButton";

export interface RadioGroupProps {
  /** Event for når RadioGroup mister fokus. Ikke nødvendig i standard tilfeller. */
  onBlur?: React.FocusEventHandler<HTMLInputElement>;
  /** Event for endringer i RadioGruppe-knappene. Ikke nødvendig i standard tilfeller. */
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  /** Brukes for å sette standard verdien i gruppen, dvs. eit av valgene er sjekka av som standard. */
  defaultValue?: string;
  /** Liste med enkle objekter som representerer valgene i gruppen. */
  options: RadioOption[];
  /** React Referanse for ekstern state håndtering. */
  inputRef?: Ref<HTMLInputElement>;
  /** Namn på gruppen, som brukes som identifikator på klasser ol. */
  name: string;
  /** Setter ein rød ramme. Brukes dersom komponenten skal vise feil-tilstand. */
  error?: boolean;
  /** Disabled/lese-modus. Ingen interaksjon er mulig når denne er satt. */
  disabled?: boolean;
  /** Eventuell hjelpe-info til å vise under komponenten. Dersom denne brukes sammen med "error" tilstanden, så vil informasjonen danne ein rød boks. Visst ikkje "error" også, så vises det ein grå boks. */
  helperText?: string;
  /** Synlig tittel/merkelapp for komponenten. */
  label?: string;
}

/**
 * En radiovelger eller liste lar brukerne velge ett av de tilgjengelige valgene.
 * Brukes i de tilfeller hvor det er mulig å unngå en dropdown-meny.
 */
export const RadioGroup = ({
  options,
  defaultValue,
  name,
  error,
  disabled,
  helperText,
  label,
  ...rest
}: RadioGroupProps): ReactElement => {
  const [selectedValue, setSelectedValue] = useState<string | undefined>();

  const isSelected = (value: string | undefined, isDisabled: boolean | undefined): boolean =>
    selectedValue ? selectedValue === value : !isDisabled && defaultValue === value;

  useEffect(() => {
    const option = options.find((opt) => opt.value === defaultValue);
    const optionDisabled = option ? option.disabled : false;

    if (defaultValue !== selectedValue && !optionDisabled) {
      setSelectedValue(defaultValue);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultValue]);

  // Make sure names do not contain dots
  const cleanedName = sanitizeId(name);

  return (
    <fieldset className="fdir-no-style-fieldset">
      {label && (
        <legend className="fdir-fieldset-legend">
          <Typography variant="label">{label}</Typography>
        </legend>
      )}
      <div
        className={clsx(`fdir-radio-group fdir-radio-group-${cleanedName}`, {
          "error-border": error,
        })}
      >
        {options.map((radio, index) => {
          const identifier = `${cleanedName}-${index}`;
          const radioId = `fdir-radio-input-${identifier}`;
          return (
            <RadioButton
              key={`${radio.label}-${index}`}
              selected={isSelected(radio.value, disabled || radio.disabled)}
              cleanedName={cleanedName}
              radioId={radioId}
              {...radio}
              disabled={disabled || radio.disabled}
              onSelect={() => setSelectedValue(radio.value)}
              {...rest}
            />
          );
        })}
      </div>
      {helperText && <HelperText text={helperText} isError={error} isDisabled={disabled} />}
    </fieldset>
  );
};
