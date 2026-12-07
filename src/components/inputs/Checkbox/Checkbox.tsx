import type { ChangeEvent, ReactElement, Ref, ReactNode } from "react";
import React, { useRef, useState, useEffect } from "react";

import clsx from "clsx";

import { HelperText } from "../../guidance/HelperText/HelperText";
import { SwitchChecked } from "./SwitchSvg/SwitchChecked";
import { SwitchUnchecked } from "./SwitchSvg/SwitchUnchecked";

export interface CheckboxProps {
  /**
   * Beskrivelse for valgene
   */
  label: ReactNode;
  /**
   * Navn på gruppen
   */
  name: string;
  /**
   * id for gruppen
   */
  id: string;
  /** Huket av som default */
  defaultChecked?: boolean;
  /**
   * Value når huket av
   */
  value: string;
  /**
   * Disabled
   */
  disabled?: boolean;
  /**
   * Skal checkboxen stå for seg selv.
   */
  singleMode?: boolean;
  /**
   * Skal denne checkboxen stiles som et multiselect listeelement.
   */
  isMultiSelectOption?: boolean;
  /**
   * Juster checkbox til å ikke være sentrert. Lar tekst flyte under. Nyttig i tilfeller hvor <code>label<code> går over flere linjer
   */
  notCenteredMode?: boolean;
  /**
   * Skal teksten bryte hvor som helst? Nyttig i forbindelse med f.eks filnavn
   */
  breakLabelTextAnywhere?: boolean;
  /** Hjelpetekst som vises under checkbox */
  helperText?: string;
  /** Valgfri <code>role</code> f.eks <code>option</code> når checkbox blir brukt i søk med flere resultat */
  role?: string;
  /** Er komponenten i en error state */
  error?: boolean;
  /** Kreves for kompabilitet med react-hook-form */
  inputRef?: Ref<HTMLInputElement>;
  /** Callback for når checkbox mister fokus */
  onBlur?: React.FocusEventHandler<HTMLInputElement>;
  /** Callback for når checkbox endres */
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  /** Klassenavn for egendefinert css */
  className?: string;
  /** Label for aria. Bør alltid settes. Dersom undefined bruker standardverdi. */
  ariaLabel?: string;
}

export const Checkbox = ({
  id,
  label,
  inputRef,
  name,
  onBlur,
  onChange,
  defaultChecked = false,
  value,
  disabled,
  singleMode,
  notCenteredMode,
  isMultiSelectOption,
  breakLabelTextAnywhere,
  helperText,
  error,
  role,
  className,
  ariaLabel,
}: CheckboxProps): ReactElement => {
  const labelRef = useRef(null);
  const [checked, setChecked] = useState(defaultChecked);
  const [isUsingKeyboard, setIsUsingKeyboard] = useState(false);

  useEffect(() => {
    setChecked(defaultChecked);
  }, [defaultChecked]);

  return (
    <>
      <label
        ref={labelRef}
        className={clsx(
          "fdir-checkbox",
          {
            "fdir-checkbox--multiSelectOption": isMultiSelectOption,
            "fdir-checkbox--checked": checked,
            "fdir-checkbox--disabled": disabled,
            "fdir-checkbox--error": error,
            singleMode,
            notCenteredMode,
          },
          className,
        )}
        htmlFor={id}
        onKeyDownCapture={() => setIsUsingKeyboard(true)}
        onMouseOver={() => setIsUsingKeyboard(false)}
        onFocus={() => setIsUsingKeyboard(true)}
      >
        <input
          id={id}
          name={name}
          aria-label={typeof label === "string" ? label : (ariaLabel ?? "Avmerkingsboks")}
          className={clsx({
            "fdir-checkbox--error": error,
          })}
          ref={inputRef}
          type="checkbox"
          onBlur={onBlur}
          onChange={(e: ChangeEvent<HTMLInputElement>) => {
            // Don't trigger showing focus state upon checking the checkbox
            // with a mouse... unfortunately cannot combine :focus-visible
            // and :focus-within...
            if (!isUsingKeyboard) {
              e.target.blur();
            }
            setChecked(!checked);
            if (onChange && e.nativeEvent.type !== "click") {
              onChange(e);
            }
          }}
          onClick={(e: React.MouseEvent<HTMLInputElement, MouseEvent>) => {
            setChecked(!checked);
            // After storybook 8, userEvent click no longer activates onChange.
            if (onChange) {
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              onChange(e as any);
            }
          }}
          checked={checked}
          value={value}
          disabled={disabled}
          role={role}
        />
        <span className="fdir-checkbox__switch">
          {checked ? <SwitchChecked /> : <SwitchUnchecked disabled={disabled} />}
        </span>
        {label && (
          <span
            className={clsx("fdir-checkbox-label fdir-text-in-click-surface", {
              "fdir-checkbox-label--break-anywhere": breakLabelTextAnywhere,
              "fdir-checkbox-label--disabled": disabled,
            })}
          >
            {label}
          </span>
        )}
      </label>
      {helperText && <HelperText text={helperText} isError={error} isDisabled={disabled} />}
    </>
  );
};
