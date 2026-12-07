import type { Meta } from "@storybook/react-vite";

import { SelectMultiple } from "@fdir-react/components/inputs/SelectMultiple/SelectMultiple.tsx";
import { action } from "storybook/actions";

const optionMap = {
  Ja: { value: "1", label: "Ja" },
  Nei: { value: "2", label: "Nei" },
  Kanskje: { value: "3", label: "Kanskje" },
  Ukjent: { value: "4", label: "Ukjent" },
  Torsk: { value: "5", label: "Torsk" },
  Hyse: { value: "6", label: "Hyse" },
  Sei: { value: "7", label: "Sei" },
  Hydra: { value: "8", label: "Hydra" },
  Kraken: { value: "9", label: "Kraken" },
  Sel: { value: "10", label: "Sel" },
  Cthulhu: { value: "12", label: "Cthulhu" },
  Hval: { value: "11", label: "Hval" },
  Musikk: { value: "13", label: "Musikk" },
  Krangel: { value: "14", label: "Krangel" },
  Makrell: { value: "15", label: "Makrell" },
};

const meta: Meta = {
  title: "Inputs/SelectMultiple",
  component: SelectMultiple,
  argTypes: {
    options: {
      control: {
        type: "check",
        labels: {
          optionA: "Administrator Role",
          optionB: "Editor Role",
          optionC: "Viewer Role",
        },
      },
      options: Object.keys(optionMap),
      mapping: optionMap,
    },
  },
  decorators: [
    (Story) => (
      <div
        style={{
          height: "20rem",
          minWidth: "10rem",
        }}
      >
        <Story />
      </div>
    ),
  ],
  parameters: {
    controls: {
      include: ["options"],
    },
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=52530-193794",
    },
    layout: "centered",
  },
  tags: ["experimental"],
};

export default meta;

export const Default = {
  args: {
    title: "Choose wisely",
    options: [
      { value: "1", label: "Ja" },
      { value: "2", label: "Nei" },
      { value: "3", label: "Kanskje" },
      { value: "4", label: "Ukjent" },
      { value: "5", label: "Torsk" },
      // { value: "6", label: "Hyse" },
    ],
    name: "one",
    onSelectionChange: (value: (string | number)[]) => {
      action("onOptionsSelected")(value);
    },
  },
};
