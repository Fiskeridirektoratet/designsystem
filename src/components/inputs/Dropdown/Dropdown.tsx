import type { ReactElement, Ref, SyntheticEvent } from "react";
import { useEffect, useId, useRef, useState } from "react";

import type { BaseIconProps } from "@fdir-react/components/assets/icons/types";

import { IconWrapper } from "@fdir-react/components/assets";
import { Typography } from "@fdir-react/components/data-presentation";
import { ChevronDown, ChevronUp } from "@fdir-react/icons";
import clsx from "clsx";

import type { SelectEvent, Option } from "../types";

import { closeMenu, getNextCursor, selectItem } from "../../../helpers/keyboardNavigation";
import { useClickOutside } from "../../../hooks";
import { HelperText } from "../../guidance/HelperText/HelperText";

export interface DropdownProps {
  /** Navn på dropdownen, brukes intern i skjult input element */
  name: string;
  /** Liste av alternativer */
  options: Option[];
  /** Valgfri boolean: skal dropdownen være deaktivert */
  isDisabled?: boolean;
  /** Valgfri boolean: skal det vises feil-tilbakemelding */
  isError?: boolean;
  /** Valgfri placeholder tekst som brukes om ingen alternativ er valgt */
  selectLabel?: string;
  /** Valgfri tittel som vises over komponenten */
  title?: string;
  /** Valgfri forhåndsvalgt verdi */
  defaultValue?: null | string | number;
  /** Valgfri hjelpetekst som vises under dropdownen */
  helperText?: string;
  /** Valgfritt ikon som erstatter chevron. Endrer seg ikke når dropdown åpnes */
  icon?: (props: BaseIconProps<string>) => ReactElement;
  /**
   * These were made with support for react-hook-form in mind
   * https://react-hook-form.com/api/useform/register
   * inputRef binds to the hidden <input> element which a <form> would expect
   * However, the event handlers should also work with use cases outside a form.
   */
  onChange?: (e: SelectEvent) => void;
  /** List of options */
  onInitCallback?: (o: Option | null) => void;
  onBlur?: (e: SelectEvent) => void;
  inputRef?: Ref<HTMLInputElement>;
}

/**
 *
 * Dropdown er ment å brukes i skjema, helst bare i de tilfeller hvor det er for mange
 * eller for lange valg til å kunne presenteres annen komponenten for input.
 * Ved færre enn 6 valg bør Radio Group eller Select One vurderes som alternativer.
 * Denne versjonen skal ikke brukes uten label og helst med ledetekst.
 * Label forteller hva bruker skal fylle inn i det aktuelle feltet, denne bør være tydelig og holdes så kort.
 * Ledetekst bør brukes til å si noe om valg av innhold i nedtrekkslisten.
 *
 * Egendefinert implementering av nedtrekksmeny for å tillate fleksibel styling som <select>
 * og `<option>` ikke støtter. Er testet for følgende behov:
 * - navigasjon med tastatur
 * - bruk inne i `react-hook-form` / et `<form>` som kan sendes inn
 * - `onChange` og `onBlur` handlers inneholder nytting informasjon i `event.target`
 *
 *
 */
export const Dropdown = (props: DropdownProps) => {
  const {
    isDisabled,
    onChange,
    onBlur,
    options,
    selectLabel = "Velg...",
    name,
    defaultValue,
    onInitCallback,
    isError,
    title,
    icon,
    inputRef,
    helperText,
  } = props;

  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState<Option | null | undefined>(null);
  const wrapperRef = useRef(null);
  const headerRef = useRef<HTMLButtonElement>(null);
  const listboxRef = useRef<HTMLUListElement>(null);
  const [cursor, setCursor] = useState(-1);
  const [isUsingKeyboard, setIsUsingKeyboard] = useState(false);

  // For internal use only
  const dropdownId = useId();

  useClickOutside(wrapperRef, () => setIsOpen(false));

  useEffect(() => {
    const so =
      defaultValue === null || defaultValue === undefined
        ? null
        : options.find((option) => option.value === defaultValue);

    setSelectedOption((previous) =>
      (previous?.value ?? null) === (so?.value ?? null) ? previous : so,
    );

    if (onInitCallback) {
      onInitCallback(so ?? null);
    }
  }, [options, defaultValue, onInitCallback]);

  useEffect(() => {
    if (isOpen && listboxRef.current) {
      listboxRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && listboxRef.current) {
      const focusedOption = listboxRef.current.querySelector(".fdir--focused");

      if (focusedOption) {
        focusedOption.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "nearest",
        });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cursor]);

  const handleBlur = (e: SyntheticEvent) => {
    if (!isOpen && onBlur) {
      const nativeEvent = e.nativeEvent || e;
      // @ts-expect-error https://github.com/mui-org/material-ui/blob/ba2fce43a735f6085e68c2d76ab746a098488862/packages/mui-material/src/Select/SelectInput.js#L266
      const clonedEvent = new nativeEvent.constructor("blur", nativeEvent);

      Object.defineProperty(clonedEvent, "target", {
        writable: true,
        value: { value: selectedOption?.value, name },
      });

      onBlur(clonedEvent);
    }
  };

  const itemIsSelected = (item: Option): boolean => {
    if (!selectedOption) {
      return false;
    }
    return selectedOption.value === item.value;
  };

  const handleSelection = (event: SyntheticEvent, item: Option) => {
    if (itemIsSelected(item)) {
      setSelectedOption(null);
    } else {
      setSelectedOption(item);
    }
    setIsOpen(false);
    if (headerRef && headerRef.current) {
      headerRef.current.focus();
    }

    if (onChange) {
      const nativeEvent = event.nativeEvent || event;
      // @ts-expect-error https://github.com/mui-org/material-ui/blob/ba2fce43a735f6085e68c2d76ab746a098488862/packages/mui-material/src/Select/SelectInput.js#L266
      const clonedEvent = new nativeEvent.constructor("change", nativeEvent);

      Object.defineProperty(clonedEvent, "target", {
        writable: true,
        value: { value: item.value, name },
      });
      onChange(clonedEvent);

      // This one is here for the usecase in fdir-forms where a top level <form> with
      // onChange event listener is needed to update the state. For some reason it
      // needs to be after the onChange callback provided to this component by RHF controller
      // Don't move this block above the onChange callback >_<
      const input = document.getElementById(`${name}-hiddenInput`);
      // @ts-expect-error https://stackoverflow.com/questions/23892547/what-is-the-best-way-to-trigger-onchange-event-in-react-js
      input._valueTracker?.setValue(item.value);
      const ev2 = new Event("input", { bubbles: true });
      input?.dispatchEvent(ev2);
    }
  };

  return (
    <div className="fdir-dd__wrapper" ref={wrapperRef}>
      {title && (
        <Typography variant="label" className="fdir-dd__label">
          <label htmlFor={`${name}-hiddenInput`} id={dropdownId}>
            {title}
          </label>
        </Typography>
      )}
      <div>
        <button
          className={clsx(
            "fdir-dd__header",
            { "fdir-dd__header--open": isOpen },
            { "fdir-dd__header--disabled": isDisabled },
            { "fdir-dd__header--error": isError },
          )}
          disabled={isDisabled}
          aria-disabled={isDisabled}
          onClick={() => setIsOpen(!isOpen)}
          type="button"
          name={name}
          tabIndex={0}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-label={selectedOption?.label ?? selectLabel}
          ref={headerRef}
          onBlur={handleBlur}
        >
          <div
            className={clsx("fdir-dd__header__title", {
              [`fdir-dd__header__title--${selectedOption ? "selected" : "no-selection"}`]: true,
            })}
          >
            {selectedOption?.label ?? selectLabel}
          </div>
          {icon ? (
            <IconWrapper source={icon} />
          ) : (
            <IconWrapper source={isOpen ? ChevronUp : ChevronDown} />
          )}
        </button>
        <ul
          aria-labelledby={dropdownId}
          aria-hidden={isDisabled}
          ref={listboxRef}
          className={clsx("fdir-dd__list", { "fdir-dd__list--open": isOpen })}
          tabIndex={0}
          role="listbox"
          onKeyDownCapture={(e) => {
            setIsUsingKeyboard(true);
            closeMenu(e, () => {
              setIsOpen(false);
              if (headerRef && headerRef.current) {
                headerRef.current.focus();
              }
            });

            const next = getNextCursor(e, cursor, options.length - 1);
            if (e.key === "Tab" && next === cursor) {
              setIsOpen(false);
              setCursor(-1);
              return;
            }

            setCursor(next);
            selectItem(e, () => handleSelection(e, options[cursor]));
          }}
        >
          {options.map((item, index) => (
            <li
              className={clsx(
                "fdir-dd__list__item",
                { "fdir--selected": itemIsSelected(item) },
                { "fdir--focused": isUsingKeyboard && index === cursor },
              )}
              tabIndex={0}
              onClick={(e) => handleSelection(e, item)}
              onKeyDown={(e) => {
                selectItem(e, () => handleSelection(e, item));
              }}
              onMouseOver={() => setIsUsingKeyboard(false)}
              onFocus={() => setIsUsingKeyboard(true)}
              aria-selected={itemIsSelected(item)}
              role="option"
              key={item.value}
            >
              {item.label}
            </li>
          ))}
        </ul>
      </div>
      <input
        id={`${name}-hiddenInput`}
        className="fdir-dd__input-hidden"
        aria-hidden="true"
        readOnly
        name={name}
        value={selectedOption?.value ?? ""}
        ref={inputRef}
        tabIndex={-1}
      />
      {helperText && <HelperText text={helperText} isError={isError} isDisabled={isDisabled} />}
    </div>
  );
};
