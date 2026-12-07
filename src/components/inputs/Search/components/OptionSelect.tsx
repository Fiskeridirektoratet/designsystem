import type { ReactElement, ReactNode } from "react";
import { Fragment } from "react";

import clsx from "clsx";

import type { Option, OptionGroup, OptionOrGroup } from "../../types";

import { Checkbox } from "../../Checkbox";
import { isFlatOptions, isOptionGroup } from "../../types";
import { OptionItem } from "./OptionItem";
import { optionFinder } from "./SearchBase";

export type OptionSelectProps = {
  options?: OptionOrGroup[];
  selectedOptions: Option[];
  onChange: (option: Option) => void;
  isMultiSelect?: boolean;
  onKeyDown?: (e: React.KeyboardEvent) => void;
  setOptionRef?: (i: number, node: HTMLElement | null) => void;
  formattedLabelMap?: Record<string, ReactNode>;
};

export const OptionSelect = ({
  options,
  selectedOptions,
  onChange,
  isMultiSelect,
  onKeyDown,
  setOptionRef,
  formattedLabelMap,
}: OptionSelectProps) => {
  let optionIndex = 0;

  const renderOption = (option: Option): ReactElement => {
    const i = optionIndex;
    optionIndex += 1;

    const selected = !!selectedOptions?.find(optionFinder(option));
    const id = `${option.value}:${i}`;
    let label: ReactNode = option.label;
    if (formattedLabelMap && formattedLabelMap[option.label]) {
      label = formattedLabelMap[option.label];
    }
    return isMultiSelect ? (
      <Checkbox
        key={id}
        id={id}
        label={label}
        name={option.label}
        value={option.value.toString()}
        defaultChecked={selected}
        onChange={() => onChange(option)}
        role="option"
        isMultiSelectOption
        inputRef={(node) => setOptionRef?.(i, node as unknown as HTMLElement | null)}
      />
    ) : (
      <OptionItem
        key={id}
        setRef={(node: HTMLLIElement | null) => {
          setOptionRef?.(i, node);
        }}
        item={option}
        selected={selected}
        onSelect={onChange}
        onKeyDown={onKeyDown}
        label={label}
      />
    );
  };
  const renderOptionGroup = (group: OptionGroup): ReactElement => (
    <Fragment key={group.label}>
      {isMultiSelect ? (
        <div className="fdir-os__header">{group.label}</div>
      ) : (
        <li className="fdir-os__header" tabIndex={-1} aria-hidden>
          {group.label}
        </li>
      )}
      {...group.options.map(renderOption)}
    </Fragment>
  );

  const renderContent = (): ReactElement[] | null => {
    if (!options || options.length === 0) {
      return [
        <li className="fdir-os__header" key="ingen-treff">
          Ingen treff
        </li>,
      ];
    }
    if (isFlatOptions(options)) {
      return options.map(renderOption);
    }
    if (isOptionGroup(options)) {
      return options.map(renderOptionGroup);
    }
    return null;
  };

  return isMultiSelect ? (
    <div
      className={clsx("fdir-search__result")}
      role="listbox"
      aria-label="søkeresultater"
      aria-live="polite"
      tabIndex={-1}
      onKeyDown={onKeyDown}
    >
      {renderContent()}
    </div>
  ) : (
    <ul
      className={clsx("fdir-search__result")}
      role="listbox"
      aria-label="søkeresultater"
      aria-live="polite"
    >
      {renderContent()}
    </ul>
  );
};
