import type { ReactNode } from "react";
import React, { useState } from "react";

import type { SearchBaseProps } from "@fdir-react/components/inputs/Search/components/SearchBase";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { fn } from "storybook/test";

import type { Option, OptionGroup, OptionOrGroup } from "../types";
import type { MultiSelectSearchProps } from "./MultiSelectSearch";

import { isFlatOptions } from "../types";
import { MultiSelectSearch } from "./MultiSelectSearch";

const meta: Meta<typeof MultiSelectSearch> = {
  title: "Inputs/MultiSelectSearch",
  component: MultiSelectSearch,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=48764-92645&m=dev",
    },
  },
  decorators: [
    (Story) => (
      <div
        style={{
          maxWidth: "400px",
          minHeight: "200px",
        }}
      >
        <Story />
      </div>
    ),
  ],
  args: {
    onSearch: undefined,
    onBlur: undefined,
    onChange: undefined,
    onResultSelect: undefined,
    onResultSelectItem: undefined,
    validatorExpression: undefined,
    customIcon: undefined,
  },
} satisfies Meta<typeof MultiSelectSearch>;

export default meta;
type Story = StoryObj<typeof meta>;

const standardOptions = [
  { label: "Katt 🐱", value: 1 },
  { label: "Hund 🐶", value: "2" },
  { label: "Menneske 👤", value: "customValue" },
  { label: "Dodo 🦤", value: 4 },
  { label: "Kamel 🐫", value: 5 },
  { label: "Hval 🐋", value: 6 },
  { label: "Øgle 🦎", value: 7 },
];

const groupedOptions = [
  {
    label: "Dyr",
    options: standardOptions,
  },
  {
    label: "Ting",
    options: [
      { label: "Bil 🚗", value: 8 },
      { label: "Båt 🛥️", value: "9" },
      { label: "Datamaskin 💻", value: "customValue10" },
      { label: "Krone 👑", value: 11 },
      { label: "Fotball ⚽️", value: 12 },
      { label: "Håndegg 🏈", value: 13 },
    ],
  },
] satisfies OptionGroup[];

const defaultSelectedItems = [
  { label: "Hund 🐶", value: "2" },
  { label: "Kamel 🐫", value: 5 },
  { label: "Krone 👑", value: 11 },
];

const formattedLabelMap = {
  "Hund 🐶": (
    <p>
      <b>Doggos</b> are nice
    </p>
  ),
};

const manyOptions = groupedOptions.flatMap((object) => object.options);

const filterOptions = (s: string, os: Option[]): Option[] =>
  os.filter((o) => o.label.toLowerCase().includes(s.toLowerCase()));

const filterOptionOrGroups =
  (oog?: OptionOrGroup[]) =>
  (s?: string): OptionOrGroup[] | undefined => {
    if (!s || s.length === 0 || !oog) {
      return oog;
    }
    if (isFlatOptions(oog)) {
      return filterOptions(s, oog);
    }

    return (oog as OptionGroup[]).map((og) => ({
      ...og,
      options: filterOptions(s, og.options),
    }));
  };

const Wrapper = ({ args, children }: { args: SearchBaseProps; children: ReactNode }) => {
  const search = filterOptionOrGroups(args.searchResults);
  const [searchResults, setSearchResults] = useState<OptionOrGroup[] | undefined>(search());
  const onSearch = (s: string) => {
    setSearchResults(search(s));
    args.onSearch?.(s);
  };
  const childrenWithProps = React.Children.map(children, (child) =>
    React.isValidElement(child) && typeof child.type !== "string"
      ? React.cloneElement(child, { searchResults, onSearch } as Partial<unknown>)
      : child,
  );

  return (
    <div>
      {childrenWithProps}
      <h1>Annet innhold</h1>
      <p>Innholdet blir liggende bak søkeresultatene</p>
    </div>
  );
};

export const Default: Story = {
  render: (args: MultiSelectSearchProps) => (
    <Wrapper args={args}>
      <MultiSelectSearch {...args} />
    </Wrapper>
  ),

  args: {
    id: "multiSelectSearch",
    label: "Søk etter noe",
    placeholder: "skriv hva enn du vil",
    searchResults: manyOptions,
    onSearch: fn(),
  },
};

export const Simple: Story = {
  render: (args: MultiSelectSearchProps) => {
    const [search, setSearch] = useState("");
    return (
      <MultiSelectSearch
        onSearch={setSearch}
        searchResults={(args.searchResults as Option[]).filter(
          (o) => !search || o.label.toLowerCase().includes(search.toLowerCase()),
        )}
      />
    );
  },
  args: {
    searchResults: [
      { label: "Katt 🐱", value: "Meow" },
      { label: "Hund 🐶", value: "Woof" },
      { label: "Menneske 👤", value: "My hovercraft is full of eels" },
    ],
  },
  parameters: {
    controls: {
      include: ["searchResults"],
    },
  },
};

export const WithAlwaysOpenResultsBox = {
  render: (args: MultiSelectSearchProps) => (
    <Wrapper args={args}>
      <MultiSelectSearch id="withAlwaysOpenResultsBox" {...args} />
    </Wrapper>
  ),

  args: {
    ...Default.args,
    id: "withAlwaysOpenResultsBox",
    isResultsListBoxOpenAlways: true,
    searchResults: standardOptions,
    onResultSelect: fn(),
  },
};

export const WithGroups: Story = {
  render: (args: MultiSelectSearchProps) => (
    <Wrapper args={args}>
      <MultiSelectSearch id="withGroups" {...args} />
    </Wrapper>
  ),

  args: {
    ...Default.args,
    id: "withGroups",
    searchResults: groupedOptions,
    onResultSelectItem: fn(),
  },
};

type MultiSelectStory = StoryObj<typeof MultiSelectSearch>;

export const WithGroupsAndMultiselect: MultiSelectStory = {
  args: {
    ...Default.args,
    id: "withGroupsAndMultiselect",
    searchResults: groupedOptions,
    onResultSelectItem: fn(),
    onResultSelect: fn(),
  },

  render: (args) => (
    <Wrapper args={args}>
      <MultiSelectSearch id="withGroupsAndMultiselect" {...args} />
    </Wrapper>
  ),
};
export const WithChipsAndMultiselect: MultiSelectStory = {
  args: {
    ...Default.args,
    id: "withChipsAndMultiselect",
    searchResults: manyOptions,
    onResultSelectItem: fn(),
    onResultSelect: fn(),
  },

  render: (args) => (
    <Wrapper args={args}>
      <MultiSelectSearch id="withChipssAndMultiselect" wideChips {...args} />
    </Wrapper>
  ),
};
export const WithChipsAndMultiselectAndLabelFormatting: MultiSelectStory = {
  args: {
    ...Default.args,
    id: "withChipsAndMultiselect",
    searchResults: manyOptions,
    onResultSelectItem: fn(),
    onResultSelect: fn(),
    formattedLabelMap,
  },

  render: (args) => (
    <Wrapper args={args}>
      <MultiSelectSearch id="withChipssAndMultiselect" wideChips {...args} />
    </Wrapper>
  ),
};

const filterSearchResults = (term: string) =>
  groupedOptions
    .map((g) => ({
      ...g,
      options: g.options.filter((o) =>
        o.label.toLocaleLowerCase().startsWith(term.toLocaleLowerCase()),
      ),
    }))
    .filter((g) => g.options.length > 0);

export const WithGroupsAndMultiselectAndDefault: MultiSelectStory = {
  render: (args: MultiSelectSearchProps) => {
    const [filtered, setFiltered] = useState(groupedOptions);
    const [selectedState, setSelectedState] = useState<Option[]>(defaultSelectedItems);

    const renderSelectedStateForTests = () => (
      <div>
        <h1>Selected state for testing purposes</h1>
        {selectedState.map((o, i) => (
          <p key={i}>test-element-{o.label}</p>
        ))}
      </div>
    );

    return (
      <Wrapper args={args}>
        <MultiSelectSearch
          {...args}
          id="withGroupsAndMultiselect"
          onSearch={(val) => {
            setFiltered(filterSearchResults(val));
            fn();
          }}
          searchResults={filtered}
          onResultSelectItem={(arg) => {
            setSelectedState(arg);
            fn();
          }}
        />
        {renderSelectedStateForTests()}
      </Wrapper>
    );
  },

  args: {
    ...Default.args,
    id: "withGroupsAndMultiselect",
    defaultSelectedItems,
    searchResults: groupedOptions,
    onResultSelectItem: fn(),
  },
};
