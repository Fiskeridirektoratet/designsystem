import { useId } from "react";
import type { ReactElement, Ref, SyntheticEvent } from "react";

import type { TextFieldChangeEvent } from "../TextField";

import { HelperText } from "../../guidance/HelperText/HelperText";
import { TextField } from "../TextField";

export interface TimePickerPropsV3 {
  /** Valgfri Element-ID for input-element */
  id?: string;
  /** Tittel/Label over input-elementet */
  label: string;
  /** Bool for å velge om den skal være aktiv/interagerbar eller inaktiv/ikkje-interagerbar. Får grå stiling dersom inaktiv. */
  isDisabled?: boolean;
  /** Valgfri ekstra-callback for endringer. */
  onChange?: (value: TextFieldChangeEvent) => void;
  /** Valgfri ekstra-callback for av-fokusering. */
  onBlur?: (e: SyntheticEvent) => void;
  /** Valgfri standardverdi. */
  defaultValue?: string;
  /** Valgfri hjelpe-text som rendres under input-elementet. Oftest brukt for validering-tilbakemeldinger. */
  helperText?: string;
  /** Valgfri setting av feil-tilstand, som påvirker farger. */
  isError?: boolean;
  /** ref for å styre komponenten */
  inputRef?: Ref<HTMLInputElement | HTMLTextAreaElement>;
}

/**
 * Input.type="time" - Native time-picker.
 * Baserer seg på TextField, med samme stiling.
 *
 * Font vil bli overskrevet av browser/OS settings per user. Dette er forventa i native-timepicker, akk. som native date-picker.
 *
 */
export const TimePickerV3 = ({
  id,
  label,
  onChange,
  onBlur,
  defaultValue,
  helperText,
  isDisabled = false,
  isError = false,
  inputRef,
}: TimePickerPropsV3): ReactElement => {
  const inputId = id || useId();

  return (
    <>
      <TextField
        inputRef={inputRef}
        id={inputId}
        label={label}
        type="time"
        onChange={onChange}
        onBlur={onBlur}
        disabled={isDisabled}
        fullWidth={false}
        textFieldClassName="time-picker-v3"
        defaultValue={defaultValue || ""}
      />
      {helperText && <HelperText text={helperText} isError={isError} isDisabled={isDisabled} />}
    </>
  );
};
