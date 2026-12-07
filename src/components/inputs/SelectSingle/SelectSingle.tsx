import { useEffect, useState } from "react";

import type { Option, RadioOption } from "@fdir-react/components/inputs";

import { Search, Dropdown, RadioGroup } from "@fdir-react/components/inputs";

type SingleOptionSelectProps = {
  /** Navn på feltet, brukes intern i skjult input element */
  name: string;
  /** Liste med enkle objekter som representerer valgene i gruppen. */
  options: Option[];
  /** Funksjon som kalles når et alternativ velges */
  onOptionSelected: (val: string | number) => void;
  /** Nøkkelen til evt. alternativ som skal være valgt fra start */
  defaultValue?: string;
  /** Information to display below the input field */
  helperText?: string;
  /** Synlig tittel/merkelapp for komponenten. */
  label?: string;
  /** Prom som sier om komponenten er brukt i et skjema. Isåfall må en event stoppes for
   * at ikke react-hook-form skal ødelegge søkefunksjonaliteten */
  usedInForm?: boolean;
};

const optionFilter = (searchTerm: string) => (o: Option) =>
  !searchTerm || o.label.toLowerCase().includes(searchTerm);

export const SelectSingle = ({
  name,
  options,
  onOptionSelected,
  defaultValue,
  label,
  helperText,
  usedInForm,
}: SingleOptionSelectProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [opts, setOpts] = useState(options);

  useEffect(() => {
    setOpts(options.filter(optionFilter(searchTerm)));
  }, [options, searchTerm]);

  if (options.length < 6) {
    return (
      <RadioGroup
        name={name}
        options={options as RadioOption[]}
        onChange={(e) => {
          onOptionSelected(e.target.value);
        }}
        defaultValue={defaultValue}
        helperText={helperText}
        label={label}
      />
    );
  }

  if (options.length < 10) {
    return (
      <Dropdown
        name={name}
        options={options as Option[]}
        onChange={(e) => {
          if (e.target?.value) {
            onOptionSelected(e.target.value);
          }
        }}
        defaultValue={defaultValue}
        helperText={helperText}
        title={label}
      />
    );
  }

  const defaultSelectedItem = options.find((o) => o.value === defaultValue);

  return (
    <Search
      name={name}
      onSearch={setSearchTerm}
      searchResults={opts}
      onResultSelect={onOptionSelected}
      onChange={(event) => usedInForm && event.stopPropagation()}
      defaultValue={defaultSelectedItem ? undefined : defaultValue}
      defaultSelectedItem={defaultSelectedItem}
      helperText={helperText}
      label={label}
      searchOnKeyPress
    />
  );
};
