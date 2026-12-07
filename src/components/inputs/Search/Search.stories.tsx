import type { ReactNode } from "react";
import React, { useState } from "react";

import type { SearchBaseProps } from "@fdir-react/components/inputs/Search/components/SearchBase";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { expect, fn, userEvent, waitFor, within } from "storybook/test";

import type { Option, OptionGroup, OptionOrGroup } from "../types";
import type { MultiSelectSearchProps } from "./MultiSelectSearch";
import type { SearchProps } from "./Search";

import { isFlatOptions } from "../types";
import { MultiSelectSearch } from "./MultiSelectSearch";
import { Search } from "./Search";

const meta: Meta<typeof Search> = {
  title: "Inputs/Search",
  component: Search,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?type=design&node-id=21948-9064&t=MQvTZg0gpvnwlffs-4",
    },
  },
  args: {
    onSearch: undefined,
    onBlur: undefined,
    onChange: undefined,
    onResultSelect: undefined,
    onResultSelectItem: undefined,
    validatorExpression: undefined,
    customIcon: undefined,
  },
} satisfies Meta<typeof Search>;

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
    <div style={{ maxWidth: "400px" }}>
      {childrenWithProps}
      <h1>Annet innhold</h1>
      <p>Innholdet blir liggende bak søkeresultatene</p>
    </div>
  );
};

export const Default: Story = {
  args: {
    id: "search",
    label: "Søk etter noe",
    placeholder: "skriv hva enn du vil",
    onSearch: fn(),
  },

  render: (args: SearchProps) => (
    <Wrapper args={args}>
      <Search {...args} />
    </Wrapper>
  ),
};

export const ReadOnly: Story = {
  args: {
    ...Default.args,
    id: "withDefaultItem",
    defaultSelectedItem: {
      label: "An item",
      value: "item",
    },
    disabled: true,
  },

  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    const label: HTMLInputElement = await canvas.findByText(args.label as string);
    await expect(label).toBeVisible();

    const input: HTMLInputElement = await canvas.findByPlaceholderText("skriv hva enn du vil");
    await expect(input).toBeDisabled();
  },
};

export const DefaultValue: Story = {
  args: {
    ...Default.args,
    id: "withDefaultValue",
    defaultValue: "This can be a search string from URL",
  },

  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    const label: HTMLInputElement = await canvas.findByText(args.label as string);
    await expect(label).toBeVisible();

    const input: HTMLInputElement = await canvas.findByDisplayValue(args.defaultValue as string);
    await expect(input).toBeVisible();
  },
};

export const SearchOnKeyPress: Story = {
  render: (args: SearchProps) => (
    <Wrapper args={args}>
      <Search id="searchOnKeyPress" {...args} />
    </Wrapper>
  ),

  args: {
    ...Default.args,
    id: "searchOnKeyPress",
    searchOnKeyPress: true,
  },

  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    const input: HTMLInputElement = await canvas.findByPlaceholderText("skriv hva enn du vil");
    await userEvent.click(input);
    await userEvent.type(input, "123");

    await expect(args.onSearch).toHaveBeenCalledWith("1");
    await expect(args.onSearch).toHaveBeenCalledWith("12");
    await expect(args.onSearch).toHaveBeenCalledWith("123");

    await userEvent.type(input, "{backspace}");
    await expect(args.onSearch).toHaveBeenNthCalledWith(2, "12");
  },
};

export const SearchWithValidation: Story = {
  args: {
    ...Default.args,
    id: "searchWithValidation",
    searchOnKeyPress: true,
    validatorExpression: (search: string) => search.includes("abc"),
    validatorMessage: "Søk må inneholde sekvensen abc",
  },

  render: (args: SearchProps) => (
    <Wrapper args={args}>
      <Search {...args} />
    </Wrapper>
  ),

  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    const input: HTMLInputElement = await canvas.findByPlaceholderText("skriv hva enn du vil");
    await userEvent.click(input);
    await userEvent.type(input, "1");

    // error is shown
    const error: HTMLInputElement = await canvas.findByText("Søk må inneholde sekvensen abc");
    await expect(error).toBeVisible();
    await expect(error).toHaveStyle({
      backgroundColor: "#fac7c7",
      color: "#04294d",
    });

    // no action if error
    await userEvent.type(input, "{enter}");
    await expect(args.onSearch).not.toHaveBeenCalled();

    // action on success validation
    await userEvent.type(input, "abc");
    await expect(error).not.toBeVisible();
    await expect(args.onSearch).toHaveBeenCalledWith("1abc");
  },
};

export const WithSearchResults: Story = {
  render: (args: SearchProps) => (
    <Wrapper args={args}>
      <Search id="withSearchResults" {...args} />
    </Wrapper>
  ),

  args: {
    ...Default.args,
    id: "withSearchResults",
    searchResults: standardOptions,
    onResultSelectItem: undefined,
    onResultSelect: fn(),
  },

  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const expectedOptions = args.searchResults as OptionOrGroup[];

    const input: HTMLInputElement = await canvas.findByPlaceholderText("skriv hva enn du vil");
    await userEvent.click(input);

    // list should be expanded and options visible
    const optionFirst: HTMLInputElement = await canvas.findByRole("option", {
      name: expectedOptions[0].label,
    });
    const optionSecond: HTMLInputElement = await canvas.findByRole("option", {
      name: expectedOptions[1].label,
    });
    const optionThird: HTMLInputElement = await canvas.findByRole("option", {
      name: expectedOptions[2].label,
    });

    await expect(optionFirst).toBeVisible();
    await expect(optionSecond).toBeVisible();
    await expect(optionThird).toBeVisible();

    const optionElements: HTMLElement[] = await canvas.findAllByRole("option");
    await expect(optionElements.length).toBe(expectedOptions.length);

    // select option 2
    const labelToSelect = "Hund 🐶";
    await userEvent.click(optionSecond);

    await expect(args.onResultSelect).toHaveBeenCalledWith("2");
    await expect(input.getAttribute("value")).toBe(labelToSelect);

    // dropdown is collapsed
    await expect(optionFirst).not.toBeVisible();
    await expect(optionSecond).not.toBeVisible();
    await expect(optionThird).not.toBeVisible();
  },
};

export const WithExternalResultDisplay: Story = {
  render: (args: SearchProps) => (
    <Wrapper args={args}>
      <Search id="withExternalResultDisplay" {...args} />
    </Wrapper>
  ),

  args: {
    ...Default.args,
    id: "withExternalResultDisplay",
    usesExternalResultDisplay: true,
  },

  parameters: {
    docs: {
      description: {
        story:
          "Brukes når man ikke ønsker å velge fra søkeresultatet direkte i søkefeltet men heller vise det i en ekstern komponent f.eks en datatabell." +
          "\n \n Søketermen vi også bli værende i feltet når det mister fokus.",
      },
    },
  },
};

export const WithAlwaysOpenResultsBox = {
  render: (args: SearchProps) => (
    <Wrapper args={args}>
      <Search id="withAlwaysOpenResultsBox" {...args} />
    </Wrapper>
  ),

  args: {
    ...Default.args,
    id: "withAlwaysOpenResultsBox",
    isResultsListBoxOpenAlways: true,
    searchResults: standardOptions,
    onResultSelect: fn(),
  },

  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const expectedOptions = WithAlwaysOpenResultsBox.args.searchResults;

    // list should be expanded and options visible by default
    const optionFirst: HTMLInputElement = await canvas.findByRole("option", {
      name: expectedOptions[0].label,
    });
    const optionSecond: HTMLInputElement = await canvas.findByRole("option", {
      name: expectedOptions[1].label,
    });
    const optionThird: HTMLInputElement = await canvas.findByRole("option", {
      name: expectedOptions[2].label,
    });

    await expect(optionFirst).toBeVisible();
    await expect(optionSecond).toBeVisible();
    await expect(optionThird).toBeVisible();

    // select option 2
    const labelToSelect = "Hund 🐶";
    await userEvent.click(optionSecond);

    const input: HTMLInputElement = await canvas.findByPlaceholderText("skriv hva enn du vil");
    await expect(input.getAttribute("value")).toBe(labelToSelect);

    // dropdown is not collapsed
    await expect(optionFirst).toBeVisible();
    await expect(optionSecond).toBeVisible();
    await expect(optionThird).toBeVisible();
  },
};

export const WithSelectReturningOption: Story = {
  render: (args: SearchProps) => (
    <Wrapper args={args}>
      <Search id="withSelectReturningOption" {...args} />
    </Wrapper>
  ),

  args: {
    ...Default.args,
    id: "withSelectReturningOption",
    searchResults: standardOptions,
  },
};

export const WithInvalidResult: Story = {
  render: (args: SearchProps) => (
    <Wrapper args={args}>
      <Search id="withInvalidResult" {...args} />
    </Wrapper>
  ),

  args: {
    ...Default.args,
    id: "withInvalidResult",
    searchResults: [],
    invalidResult: true,
    validatorMessage: "Ingen resultater funnet 😢",
  },

  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);

    const input: HTMLInputElement = await canvas.findByPlaceholderText("skriv hva enn du vil");

    // error is shown
    const error: HTMLInputElement = await canvas.findByText("Ingen resultater funnet 😢");
    await expect(error).toBeVisible();
    await expect(error).toHaveStyle({
      backgroundColor: "#fac7c7",
      color: "#04294d",
    });

    await userEvent.click(input);
    await userEvent.type(input, "123");
    await expect(error).toBeVisible();
  },
};

export const WithStatusLoading: Story = {
  render: (args: SearchProps) => <Search id="WithStatusLoading" {...args} />,

  args: {
    ...Default.args,
    id: "WithStatusLoading",
    searchResults: [],
    isLoading: true,
  },

  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const loader = canvasElement.getElementsByClassName("fdir-wave-loader")[0];
    await expect(loader).toBeVisible();
  },
};

export const WithDefaultSelectedItem: Story = {
  render: (args: SearchProps) => (
    <Wrapper args={args}>
      <Search id="WithDefaultSelectedItem" {...args} />
    </Wrapper>
  ),

  args: {
    ...Default.args,
    id: "WithDefaultSelectedItem",
    defaultSelectedItem: { label: "Katter 🐱", value: 1 },
    searchResults: standardOptions,
    isResultsListBoxOpenAlways: false,
    onResultSelectItem: fn(),
  },

  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    // initial state
    const input: HTMLInputElement = await canvas.findByPlaceholderText("skriv hva enn du vil");
    const selectedInput = args.defaultSelectedItem?.label;
    await waitFor(async () => {
      await expect(input.getAttribute("value")).toBe(selectedInput);
    });

    await userEvent.click(input);

    // select option 2
    const labelToSelect = { label: "Hund 🐶", value: "2" };
    const optionSecond: HTMLInputElement = await canvas.findByRole("option", {
      name: labelToSelect.label,
    });
    await userEvent.click(optionSecond);

    await expect(args.onResultSelectItem).toHaveBeenCalledWith(labelToSelect);
    await expect(input.getAttribute("value")).toBe(labelToSelect.label);
  },
};

export const WithOnChangeHandler: Story = {
  render: (args: SearchProps) => (
    <Wrapper args={args}>
      <Search id="withOnChangeHandler" {...args} />
    </Wrapper>
  ),

  args: {
    ...Default.args,
    id: "withOnChangeHandler",
    onChange: fn(),
  },

  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    const input: HTMLInputElement = await canvas.findByPlaceholderText("skriv hva enn du vil");
    await userEvent.click(input);
    await expect(args.onChange).not.toHaveBeenCalled();

    await userEvent.type(input, "1");

    await expect(args.onChange).toHaveBeenCalled();

    await userEvent.clear(input);
    await expect(args.onChange).toHaveBeenCalled();
  },
};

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

export const WithGroups: Story = {
  render: (args: SearchProps) => (
    <Wrapper args={args}>
      <Search id="withGroups" {...args} />
    </Wrapper>
  ),

  args: {
    ...Default.args,
    id: "withGroups",
    searchResults: groupedOptions,
    onResultSelectItem: fn(),
  },

  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const labels = groupedOptions.flatMap((group) => [
      group.label,
      ...group.options.map((option) => option.label),
    ]);
    const input: HTMLInputElement = await canvas.findByPlaceholderText("skriv hva enn du vil");
    await userEvent.click(input);

    const elements: HTMLInputElement[] = await Promise.all(
      labels.map(async (label) => {
        const element: HTMLInputElement = await canvas.findByText(label);
        await expect(element).toBeVisible();
        return element;
      }),
    );

    const selectedElement: HTMLInputElement = await canvas.findByText("Kamel 🐫");
    await userEvent.click(selectedElement);

    // dropdown is collapsed
    await Promise.all(
      elements.map(async (element) => {
        if (element !== selectedElement) {
          await expect(element).not.toBeVisible();
        }
      }),
    );
    await expect(args.onResultSelectItem).toHaveBeenCalledWith({ label: "Kamel 🐫", value: 5 });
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

  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const optionLabels = groupedOptions.flatMap((group) =>
      group.options.map((option) => option.label),
    );

    const input: HTMLInputElement = await canvas.findByPlaceholderText("skriv hva enn du vil");
    await userEvent.click(input);

    // select all
    await Promise.all(
      optionLabels.map(async (optionLabel) => {
        const element: HTMLInputElement = await canvas.findByText(optionLabel);
        await userEvent.click(element);
      }),
    );

    // click outside to collapse dropdown
    const textElement: HTMLInputElement = await canvas.findByText("Annet innhold");
    await userEvent.click(textElement);

    const optionValues = groupedOptions.flatMap((group) =>
      group.options.map(({ label, value }) => ({ label, value })),
    );
    await expect(args.onResultSelectItem).toHaveBeenCalledWith(optionValues);

    // uncheck all
    await Promise.all(
      optionLabels.map(async (optionLabel) => {
        const element: HTMLInputElement = await canvas.findByText(optionLabel);
        await userEvent.click(element);
      }),
    );

    // click outside to collapse dropdown
    await userEvent.click(textElement);
    await expect(input.getAttribute("value")).toBe("");
  },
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
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const optionLabels = groupedOptions.flatMap((group) =>
      group.options.map((option) => option.label),
    );

    const input: HTMLInputElement = await canvas.findByPlaceholderText("skriv hva enn du vil");
    await userEvent.click(input);

    // select all
    await Promise.all(
      optionLabels.map(async (optionLabel) => {
        const element: HTMLInputElement = await canvas.findByText(optionLabel);
        await userEvent.click(element);
      }),
    );

    // click outside to collapse dropdown
    const textElement: HTMLInputElement = await canvas.findByText("Annet innhold");
    await userEvent.click(textElement);

    const optionValues = groupedOptions.flatMap((group) =>
      group.options.map(({ label, value }) => ({ label, value })),
    );
    await expect(args.onResultSelectItem).toHaveBeenCalledWith(optionValues);

    // uncheck all
    await Promise.all(
      optionLabels.map(async (optionLabel) => {
        const element: HTMLInputElement = await canvas.findByText(optionLabel);
        await userEvent.click(element);
      }),
    );

    // click outside to collapse dropdown
    await userEvent.click(textElement);
    await expect(input.getAttribute("value")).toBe("");
  },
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
        {selectedState.map((o) => (
          <p key={o.value}>test-element-{o.label}</p>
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

  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);

    // Utils setup
    const selectedOptions = defaultSelectedItems.map((group) => group.label);

    const expectVisibility = (expectations: boolean[]) =>
      Promise.all(
        expectations.map((visibility, index) => {
          const te = canvas.queryByText(`test-element-${selectedOptions[index]}`);
          const dp = canvas.queryByText(selectedOptions[index]);
          return Promise.all(
            visibility
              ? [expect(te).toBeVisible(), expect(dp).toBeVisible()]
              : [expect(te).toBeFalsy(), expect(dp).toBeFalsy()],
          );
        }),
      );

    const clickFilterChipForDefaultOption = async (optionIndex: number) => {
      const filterChip = canvas.getByText(selectedOptions[optionIndex]);
      await expect(filterChip).toBeVisible();
      const closeButton = filterChip.querySelector("button");
      if (closeButton) {
        await expect(closeButton).toBeVisible();
        await userEvent.click(closeButton);
      }
    };

    const openSearch = async () => {
      const searchBox = canvas.getByRole("searchbox");
      await expect(searchBox).toBeVisible();
      await userEvent.click(searchBox);
    };

    const clickOutside = async () => {
      const textElement: HTMLInputElement = await canvas.findByText("Annet innhold");
      await userEvent.click(textElement);
    };

    // Wait for component to load, or the tests find nulls and get angry.
    await new Promise((res) => {
      setTimeout(res, 1);
    });

    // Click filter pills and check for state updates
    await expectVisibility([true, true, true]);
    await clickFilterChipForDefaultOption(0);
    await expectVisibility([false, true, true]);
    await clickFilterChipForDefaultOption(2);
    await expectVisibility([false, true, false]);

    // Reselect the removed items and check for state updates
    await openSearch();
    const firstDefaultOption: HTMLInputElement = await canvas.findByText(selectedOptions[0]);
    await expect(firstDefaultOption).toBeVisible();
    await userEvent.click(firstDefaultOption);
    await clickOutside();
    await expectVisibility([true, true, false]);

    await openSearch();
    const thirdDefaultOption: HTMLInputElement = await canvas.findByText(selectedOptions[2]);
    await expect(thirdDefaultOption).toBeVisible();
    await userEvent.click(thirdDefaultOption);
    await clickOutside();
    await expectVisibility([true, true, true]);
  },
};
