import type { ComponentProps } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { Typography } from "@fdir-react/components/data-presentation";
import { expect, fn, userEvent, within } from "storybook/test";

import { TextField } from "./TextField";

const meta = {
  title: "Inputs/TextField",
  component: TextField,
  args: {
    placeholder: "Ledetekst",
    onChange: fn(),
    onKeyPress: fn(),
    onClick: fn(),
    onFocus: fn(),
    onBlur: fn(),
  },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?type=design&node-id=19287-13505&t=MQvTZg0gpvnwlffs-4",
    },
  },
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof TextField>;

type VariantsArgs = ComponentProps<typeof TextField> & {
  unit: "none" | "pre" | "post";
  withAdornment: boolean;
};

export const Default: StoryObj<VariantsArgs> = {
  args: {
    label: "Alle valgfrie egenskaper",
    placeholder: "Verdi",
    helperText: "Litt info til deg, min kjære bruker.",
    required: false,
    unit: "post",
    preUnit: "+47",
    postUnit: "°C",
    withAdornment: false,
  },
  argTypes: {
    unit: {
      control: "radio",
      options: ["none", "pre", "post"],
    },
  },
  render: (args: VariantsArgs) => (
    <TextField
      {...args}
      preUnit={args.unit === "pre" ? args.preUnit : undefined}
      postUnit={args.unit === "post" ? args.postUnit : undefined}
      renderLabel={args.withAdornment ? false : args.renderLabel}
      startAdornment={
        args.withAdornment ? <Typography variant="label">Faux Label</Typography> : undefined
      }
    />
  ),
};

const maxCharacters = 300;

export const MultiLine: Story = {
  args: {
    multiline: true,
    label: "Over flere linjer",
    defaultValue:
      "Beatae veritatis et dicta dolorum consequatur in qui. Tempore architecto autem odit ut quos doloribus. Numquam ut in aut unde provident. Maxime corrupti nihil fugiat numquam. Et quae optio quis quas quis et qui quibusdam. ",
    maxCharacters,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = (await canvas.findByRole("textbox")) as HTMLInputElement;
    await userEvent.clear(input);
    await expect(input.value.length).toBeLessThan(maxCharacters);
    // Test that we can't enter more than maxCharacters
    await userEvent.type(input, "a".repeat(maxCharacters * 2));
    await expect(input.value.length).toEqual(maxCharacters);
  },
};
