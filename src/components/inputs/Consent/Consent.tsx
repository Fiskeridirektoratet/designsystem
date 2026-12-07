import type { ReactElement } from "react";

import { Typography } from "@fdir-react/components/data-presentation/Typography";
import clsx from "clsx";

import type { CheckboxProps } from "../Checkbox";

import { HelperText } from "../../guidance/HelperText/HelperText";
import { Checkbox } from "../Checkbox";

export interface ConsentProps extends Omit<
  CheckboxProps,
  "label" | "singleMode" | "consentMode" | "notCenteredMode" | "breakLabelTextAnywhere"
> {
  /** Tekst som vises til høyre for checkbox */
  checkboxLabel: string;
  /** Beskrivende tekst for hva som godkjennes. Vises over checkbox */
  description: string;
}

/**
 * <h2>Retningslinjer for Consent</h2>
 *
 * Komponenten er laget primært til bruk i skjema når vi ber om samtykker.
 * Denne komponenten bruker ett element fra <a href="https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=35810-13607&m=dev" target="_blank">Check list</a> som har sine definerte stiler. Check list-elementet er pakket i en beholder for å knytte til seg tilhørende tekst.
 */

export const Consent = ({
  checkboxLabel,
  name,
  id,
  defaultChecked,
  value,
  disabled,
  helperText,
  error,
  inputRef,
  onBlur,
  onChange,
  description,
}: ConsentProps): ReactElement => (
  <div
    className={clsx("fdir-consent", {
      "fdir-consent--error": error,
    })}
  >
    <Typography className="fdir-consent-description">{description}</Typography>
    <Checkbox
      label={checkboxLabel}
      name={name}
      id={id}
      defaultChecked={defaultChecked}
      value={value}
      disabled={disabled}
      inputRef={inputRef}
      onBlur={onBlur}
      onChange={onChange}
    />
    {helperText && <HelperText text={helperText} isError={error} />}
  </div>
);
