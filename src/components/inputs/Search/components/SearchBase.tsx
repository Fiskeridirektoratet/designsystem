import type { ChangeEvent, FocusEvent, KeyboardEvent, ReactElement, ReactNode, Ref } from "react";
import React, { useEffect, useRef, useState } from "react";

import type { BaseIconProps } from "@fdir-react/components/assets/icons/types";

import { IconWrapper } from "@fdir-react/components/assets";
import { WaveLoader } from "@fdir-react/components/feedback";
import { FilterChips } from "@fdir-react/components/inputs/Search/components/FilterChips";
import { Search } from "@fdir-react/icons";
import clsx from "clsx";

import type { TextFieldChangeEvent } from "../../TextField";
import type { Option, OptionOrGroup } from "../../types";

import { useClickOutside } from "../../../../hooks";
import { TextField } from "../../TextField";
import { OptionSelect } from "./OptionSelect";

/** Tekstinput med tilhørende knapp og metoder for søking.
 * Som standard trigges søk når søk-knappen trykkes, og når enter-tasten trykkes.
 * */

export type SearchBaseProps = {
  id?: string;
  name?: string;
  className?: string;
  /** Funksjon som skal kalles når søk trigges.
   * Kalles med ett argument: Den gjeldende søkestrengen. */
  onSearch?: (search: string) => void;
  onBlur?: (e: FocusEvent) => void;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  renderLabel?: boolean;
  children?: ReactNode;
  /** Trigger søk på hvert tastetrykk */
  searchOnKeyPress?: boolean;
  searchResults?: OptionOrGroup[];
  /** Returns only the value from the selected item */
  onResultSelect?: (value: string | number) => void;
  /** Search field is invalid due to results rather than query
   * (no results, error fetching results, etc.) */
  invalidResult?: boolean;
  /** Validate search query string.
   * Search will not be triggered if invalid */
  validatorExpression?: (search: string) => boolean;
  /** Message to show when either query or result is invalid */
  validatorMessage?: string;
  /** Information to display below the input field */
  helperText?: string;
  /** Force the search result box to be kept open */
  isResultsListBoxOpenAlways?: boolean;
  /** Valgfri boolsk verdi som kontrollerer om resultatlisten er åpen ved første visning. */
  isResultsListBoxOpenInitially?: boolean;
  /** Kalles når resultatlisten vises/skjules, med boolsk-tilstand og name som parameter */
  onResultListBoxOpenChange?: (value?: boolean, name?: string) => void;
  /** Show loading state */
  isLoading?: boolean;
  /** Show feedback if search returned no hits */
  feedbackOnEmptySearch?: boolean;
  disabled?: boolean;
  /** Search results shown in external component */
  usesExternalResultDisplay?: boolean;
  placeholder?: string;

  /** Custom icon to replace the magnification glass */
  customIcon?: (props: BaseIconProps<string>) => React.JSX.Element;
  shouldClear?: boolean;

  /** Selected items are displayed in full length and as "Chip" */
  wideChips?: boolean;

  /** useCustomSearchResultElement can be used if you want to style the result elements of multiSelect */
  formattedLabelMap?: Record<string, ReactNode>;
  /** Valgri referanse til input-feltet */
  inputRef?: Ref<HTMLInputElement | HTMLTextAreaElement>;
  /** Initial search value. */
  defaultValue?: string;
};

type InternalProps = {
  isMultiSelect?: boolean;
  /** Returns array of entire options from the selected item */
  onResultSelectItem?: (option: Option[]) => void;
  /** Default selected item */
  defaultSelectedItem?: Option;
  /** Default selected items */
  defaultSelectedItems?: Option[];
  /** Default selected items */
  noChips?: boolean;
};

export const optionFinder = (optionToFind: Option) => (o: Option) => o.value === optionToFind.value;

export const SearchBase = ({
  id,
  name,
  onSearch,
  onBlur,
  onChange,
  className,
  label,
  renderLabel = true,
  searchOnKeyPress,
  validatorExpression,
  validatorMessage,
  searchResults,
  onResultSelect,
  helperText,
  onResultSelectItem,
  invalidResult = false,
  isResultsListBoxOpenAlways = false,
  isResultsListBoxOpenInitially = false,
  onResultListBoxOpenChange,
  isLoading = false,
  defaultSelectedItem,
  defaultSelectedItems,
  noChips,
  children,
  disabled = false,
  isMultiSelect,
  feedbackOnEmptySearch,
  usesExternalResultDisplay = false,
  placeholder,
  customIcon,
  shouldClear,
  wideChips,
  formattedLabelMap,
  inputRef: providedInputRef,
  defaultValue,
}: SearchBaseProps & InternalProps): ReactElement => {
  const inputRef =
    (providedInputRef as React.MutableRefObject<HTMLInputElement>) ??
    useRef<HTMLInputElement>(null);

  const optionRefs = useRef<(HTMLElement | null)[]>([]);
  // Get only non-null search options when they have been filtered by input
  const getRefs = () => optionRefs.current.filter((r): r is HTMLElement => !!r);
  // Track if user is tabbing to manage focus/blur correctly
  const isTabbingRef = useRef(false);

  // Actual search string used to search
  const [searchString, setSearchString] = useState(defaultValue ?? "");
  // String displayed in search field (option.label when selected)
  const [displaySearchString, setDisplaySearchString] = useState(defaultValue ?? "");
  const [selectedItems, setSelectedItems] = useState<Option[]>([]);
  const [isValidQuery, setIsValidQuery] = useState(true);
  // State of dropdown search results box
  const [isResultsListBoxOpen, setIsResultsListBoxOpen] = useState(isResultsListBoxOpenInitially);
  const searchRef = useRef(null);

  useEffect(() => {
    if (shouldClear) {
      setDisplaySearchString("");
      setSearchString("");
      setSelectedItems([]);
      setIsValidQuery(true);
      setIsResultsListBoxOpen(false);
      onResultListBoxOpenChange?.(false, name);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldClear]);

  const closeResultBox = () => {
    setIsResultsListBoxOpen(false);
    onResultListBoxOpenChange?.(false, name);
  };

  const updateResultBox = (newItems?: Option[]) => {
    // newItems immediately update text from the selected item without re-render
    const i = newItems ?? selectedItems;
    const str = i?.map((o) => o.label).join(", ") ?? "";
    setDisplaySearchString(str);
  };

  useClickOutside(searchRef, () => {
    if (!isResultsListBoxOpenAlways && isResultsListBoxOpen && !usesExternalResultDisplay) {
      closeResultBox();
      updateResultBox();
    }
  });

  const openSearchResultBox = () => {
    setIsResultsListBoxOpen(true);
    onResultListBoxOpenChange?.(true, name);
    setDisplaySearchString(searchString);
  };

  const lookupSearch = () => {
    if (isValidQuery) {
      if (!usesExternalResultDisplay) {
        openSearchResultBox();
      }
      onSearch?.(isMultiSelect ? searchString : displaySearchString);
      inputRef?.current?.focus?.();
    }
  };

  const onKeyDownCapture = (e: React.KeyboardEvent) => {
    if (e.key === "Tab") {
      isTabbingRef.current = true;
    }
  };

  const handleBlurCapture = (e: React.FocusEvent) => {
    if (isResultsListBoxOpenAlways || usesExternalResultDisplay) {
      return;
    }
    if (!isResultsListBoxOpen) {
      return;
    }

    const root = searchRef.current as HTMLElement | null;
    if (!root) {
      return;
    }

    const next = e.relatedTarget as Node | null;

    if (next && root.contains(next)) {
      isTabbingRef.current = false;
      return;
    }

    if (next && isTabbingRef.current) {
      isTabbingRef.current = false;
      closeResultBox();
      updateResultBox();
      return;
    }

    if (!next && isTabbingRef.current) {
      requestAnimationFrame(() => {
        isTabbingRef.current = false;
        const active = document.activeElement;
        if (active && !root.contains(active)) {
          closeResultBox();
          updateResultBox();
        }
      });
    } else {
      isTabbingRef.current = false;
    }
  };

  const handleSearchInputChanges = (event: TextFieldChangeEvent) => {
    const isValid = validatorExpression ? validatorExpression(event.target.value) : true;

    onChange?.(event as ChangeEvent<HTMLInputElement>);

    if (searchOnKeyPress && isValid) {
      onSearch?.(event.target.value);

      if (event.target.value && !usesExternalResultDisplay) {
        openSearchResultBox();
      }
    }

    setSearchString(event.target.value);
    setDisplaySearchString(event.target.value);
    setIsValidQuery(isValid);
  };

  const onResultSelectLocal = (items: Option[], selectedItem: Option) => {
    setSelectedItems(items);
    if (onResultSelectItem) {
      onResultSelectItem(items);
    } else {
      // Fallback to just value
      onResultSelect?.(selectedItem.value);
    }
    if (!isMultiSelect) {
      closeResultBox();
      updateResultBox([items[0]]);
    }
  };

  const toggleSelected = (item: Option) => {
    const newOptions = [...selectedItems];
    const itemIndex = newOptions.findIndex(optionFinder(item));
    if (itemIndex === -1) {
      newOptions.push(item);
    } else {
      newOptions.splice(itemIndex, 1);
    }
    onResultSelectLocal(newOptions, item);
  };

  useEffect(() => {
    // If resultlist should be open, keep it open.
    if (!isResultsListBoxOpenInitially) {
      closeResultBox();
    }

    if (defaultSelectedItems) {
      setSelectedItems(defaultSelectedItems);
      updateResultBox(defaultSelectedItems);
    } else if (defaultSelectedItem) {
      setSelectedItems([defaultSelectedItem]);
      updateResultBox([defaultSelectedItem]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultSelectedItem, defaultSelectedItems]);

  const helperTextText =
    (!isValidQuery || invalidResult) && validatorMessage ? validatorMessage : helperText || "";

  const showingResults =
    !invalidResult &&
    !usesExternalResultDisplay &&
    (isResultsListBoxOpenAlways || isResultsListBoxOpen) &&
    searchResults &&
    (searchResults?.length > 0 || feedbackOnEmptySearch);

  const deselectItem = (item: Option) => {
    const filter = (pv: Option[]): Option[] =>
      [...pv].filter((maybeRemove) => maybeRemove.value !== item.value);
    onResultSelectItem?.(filter(selectedItems));
    setSelectedItems(filter);
  };

  const getIcon = (): ReactElement | undefined => {
    if (isLoading) {
      return <WaveLoader className="fdir-search__loader" ariaText="Søker" />;
    }
    if (searchOnKeyPress || onChange || disabled) {
      return <IconWrapper className="fdir-search__icon" source={customIcon ?? Search} />;
    }
    return (
      <button
        className="fdir-search__icon_button"
        type="button"
        onClick={lookupSearch}
        aria-label="Søk"
      >
        <IconWrapper source={customIcon ?? Search} />
      </button>
    );
  };

  const moveFocus = (up?: boolean) => {
    const refs = getRefs();
    if (refs.length === 0 || !inputRef?.current) {
      return;
    }

    // if the input field is focused, move focus to the first or last option depending on direction
    if (document.activeElement === inputRef.current) {
      refs[up ? refs.length - 1 : 0]?.focus();
      return;
    }

    const focusedOptionIndex = refs.findIndex((r) => r === document.activeElement);
    if (focusedOptionIndex === -1) {
      return;
    }

    // if an option is focused:
    if (up && focusedOptionIndex !== 0) {
      // if moving up and a previous option exists, focus it
      refs[focusedOptionIndex - 1]?.focus();
    } else if (!up && focusedOptionIndex !== refs.length - 1) {
      // if moving down and a previous option exists, focus it
      refs[focusedOptionIndex + 1]?.focus();
    } else {
      // else focus input field
      inputRef?.current.focus();
    }
  };

  const closeFromKeyboard = () => {
    if (isResultsListBoxOpenAlways || usesExternalResultDisplay) {
      return false;
    }
    if (!isResultsListBoxOpen) {
      return false;
    }

    closeResultBox();
    updateResultBox();
    requestAnimationFrame(() => inputRef.current?.focus?.());
    return true;
  };

  const onEscapeKey = (e: React.KeyboardEvent) => {
    if (!closeFromKeyboard()) {
      return;
    }
    e.preventDefault();
    e.stopPropagation();
  };

  const clickFocusedOption = () => {
    const element = optionRefs.current.find((r) => r === document.activeElement);
    if (!element) {
      return false;
    }
    (element as HTMLElement).click?.();
    return true;
  };

  const onArrowKey = (e: React.KeyboardEvent, up: boolean) => {
    if (!showingResults) {
      return;
    }
    e.preventDefault();
    e.stopPropagation();
    moveFocus(up);
  };

  const onSpaceKey = (e: React.KeyboardEvent) => {
    // with multiselect space interaction is handled by checkbox component
    if (isMultiSelect) {
      return;
    }
    if (!showingResults) {
      return;
    }

    const clicked = clickFocusedOption();
    // allow typing space in the input field
    if (!clicked) {
      return;
    }

    e.preventDefault();
    e.stopPropagation();
  };

  const onEnterKey = (e: React.KeyboardEvent) => {
    // with single select enter interaction is handled by OptionItem component
    if (!isMultiSelect) {
      return;
    }
    if (!showingResults) {
      return;
    }

    const clicked = clickFocusedOption();
    // enter in input field should trigger search, not select option
    if (!clicked) {
      return;
    }

    e.preventDefault();
    e.stopPropagation();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const funcs: Record<string, (ev: React.KeyboardEvent) => void> = {
      ArrowDown: (ev) => onArrowKey(ev, false),
      ArrowUp: (ev) => onArrowKey(ev, true),
      Escape: onEscapeKey,
      " ": onSpaceKey,
      Enter: onEnterKey,
    };

    funcs[e.key]?.(e);
  };

  return (
    <div
      ref={searchRef}
      onKeyDownCapture={onKeyDownCapture}
      onBlurCapture={handleBlurCapture}
      aria-keyshortcuts="ArrowDown Space ArrowUp Escape"
    >
      <div
        className={clsx("fdir-search__div", className, {
          "fdir-search__div-with-result": showingResults,
        })}
        role="search"
      >
        <TextField
          inputRef={inputRef}
          icon={getIcon()}
          type="search"
          label={label ?? ""}
          renderLabel={renderLabel}
          fullWidth
          id={id}
          name={!name ? id : name}
          value={isMultiSelect ? searchString : displaySearchString}
          onKeyDown={onKeyDown}
          onChange={handleSearchInputChanges}
          onKeyPress={(e: KeyboardEvent) => {
            if (e.key === "Enter") {
              e.preventDefault();
              lookupSearch();
            }
          }}
          onBlur={onBlur}
          helperText={helperTextText}
          onClick={() => {
            if (!disabled && !usesExternalResultDisplay) {
              openSearchResultBox();
            }
          }}
          error={!isValidQuery || invalidResult}
          disabled={disabled}
          placeholder={placeholder}
          autoComplete="off"
        >
          {children}
        </TextField>
      </div>
      {showingResults && (
        <div className="fdir-search__result--wrapper">
          <OptionSelect
            options={searchResults}
            selectedOptions={selectedItems}
            onChange={(option: Option) =>
              isMultiSelect ? toggleSelected(option) : onResultSelectLocal([option], option)
            }
            isMultiSelect={isMultiSelect}
            onKeyDown={onKeyDown}
            setOptionRef={(i: number, node: HTMLElement | null) => {
              optionRefs.current[i] = node;
            }}
            formattedLabelMap={formattedLabelMap}
          />
        </div>
      )}
      {isMultiSelect && selectedItems?.length > 0 && !noChips && (
        <div className={clsx("fdir-search__filter-wrapper ", { wideChips })}>
          <FilterChips
            selectedItems={selectedItems}
            deselectItem={deselectItem}
            formattedLabelMap={formattedLabelMap}
          />
        </div>
      )}
    </div>
  );
};
