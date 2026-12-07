import React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import type { Option } from "../types.ts";

import { Suggestion } from "./Suggestion.tsx";

const options: Option[] = [
  { label: "Torsk", value: "torsk" },
  { label: "Laks", value: "laks" },
  { label: "Sei", value: "sei" },
  { label: "Makrell", value: "makrell" },
  { label: "Hyse", value: "hyse" },
];

const meta: Meta<typeof Suggestion> = {
  title: "Inputs/Suggestion",
  component: Suggestion,
  parameters: {
    docs: {
      description: {
        component:
          "Suggestion er en søkbar select/autocomplete-komponent for å velge fra en liste med alternativer.",
      },
    },
    layout: "centered",
  },
  args: {
    inputProps: {
      id: "suggestion",
      placeholder: "Søk etter art",
    },
    options,
  },
  tags: ["experimental"],
};

export default meta;

type Story = StoryObj<typeof Suggestion>;

const SuggestionStory = (args: React.ComponentProps<typeof Suggestion>) => (
  <div style={{ minHeight: "450px", width: "320px" }}>
    <Suggestion {...args} />
  </div>
);

export const Default: Story = {
  render: (args) => <SuggestionStory {...args} />,
};

export const Multiple: Story = {
  args: {
    suggestionProps: {
      multiple: true,
    },
  },
  render: (args) => <SuggestionStory {...args} />,
};

export const Disabled: Story = {
  args: {
    inputProps: {
      id: "suggestion",
      placeholder: "Søk etter art",
      disabled: true,
    },
  },
  render: (args) => <SuggestionStory {...args} />,
};

// Denne er under arbeid av digdir 07.09.2026 skal resultere i at dette også trigger "ingen treff".
export const Empty: Story = {
  args: {
    options: [],
  },
  render: (args) => <SuggestionStory {...args} />,
};
