import { useEffect, useState } from "react";

import type { SuggestionItem } from "@digdir/designsystemet-react";
import type { CheckboxOption, Option } from "@fdir-react/components/inputs";

import { Field, Label } from "@digdir/designsystemet-react";
import { CheckboxGroup, MultiSelectSearch, Suggestion } from "@fdir-react/components/inputs";

type MultipleOptionSelectProps = {
  /** Navn på feltet, brukes intern i skjult input element */
  name: string;
  /** Liste med enkle objekter som representerer valgene i gruppen. */
  options: Option[];
  /** Funksjon som kalles når et alternativ velges */
  onSelectionChange: (val: (string | number)[]) => void;
  /** Nøkkelen til evt. alternativ som skal være valgt fra start */
  defaultValues?: (string | number)[];
  /** Information to display below the input field */
  helperText?: string;
  /** Synlig tittel/merkelapp for komponenten. */
  label?: string;
  /** Prom som sier om komponenten er brukt i et skjema. Isåfall må en event stoppes for
   * at ikke react-hook-form skal ødelegge søkefunksjonaliteten */
  usedInForm?: boolean;
};

const optionFilter = (searchTerm: string) => (o: Option) =>
  !searchTerm || o.label.toLowerCase().includes(searchTerm.toLowerCase());

const getValue = (o: Option) => o.value;

export const SelectMultiple = ({
  name,
  options,
  onSelectionChange,
  defaultValues,
  label,
  helperText,
  usedInForm,
}: MultipleOptionSelectProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [opts, setOpts] = useState(options);
  const [selected, setSelected] = useState<(string | number)[]>(defaultValues ?? []);

  const [defaultSelectedItems, setDefaultSelectedItems] = useState(
    options.filter((o) => selected.includes(o.value)),
  );

  const resetDefaults = () => {
    setDefaultSelectedItems(options.filter((o) => selected.includes(o.value)));
  };

  // keep "mode" in a state to reset defaultSelected when mode changes
  // in order to preserve selection between modes
  const [mode, setMode] = useState(0);

  useEffect(() => {
    if (mode !== 0 && options.length < 6) {
      resetDefaults();
      setMode(0);
      return;
    }
    if (mode !== 1 && options.length > 5 && options.length < 10) {
      resetDefaults();
      setMode(1);
      return;
    }
    if (mode < 2 && options.length > 9) {
      resetDefaults();
      setMode(2);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, options]);

  const toggleSelectedElement = (key: string | number) => {
    setSelected((pv) => (pv?.includes(key) ? pv.filter((v) => v !== key) : [...pv, key]));
  };

  useEffect(() => {
    setOpts(options.filter(optionFilter(searchTerm)));
  }, [options, searchTerm]);

  useEffect(() => {
    onSelectionChange(selected);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected]);

  if (mode === 0) {
    return (
      <CheckboxGroup
        name={name}
        options={options as CheckboxOption[]}
        onChange={(e) => {
          toggleSelectedElement(e.target.value);
        }}
        defaultValues={defaultSelectedItems.map(getValue) as string[]}
        infoMessage={helperText}
        label={label}
      />
    );
  }

  if (mode === 1) {
    return (
      <Field>
        <Label>{label}</Label>
        <Suggestion
          suggestionProps={{
            onSelectedChange: (e) => {
              setSelected(e.map((e) => e.value));
            },
            multiple: true,
            defaultSelected: defaultSelectedItems as SuggestionItem[],
          }}
          options={options}
        />
      </Field>
    );
  }

  return (
    <MultiSelectSearch
      name={name}
      onSearch={setSearchTerm}
      searchResults={opts}
      onResultSelectItem={(selectedOptions) => {
        setSelected(selectedOptions.map((so) => so.value));
      }}
      onChange={(event) => usedInForm && event.stopPropagation()}
      defaultSelectedItems={defaultSelectedItems}
      helperText={helperText}
      label={label}
      searchOnKeyPress
    />
  );
};
