import type { Meta, StoryObj } from "@storybook/react-vite";

import { expect, fn, userEvent, waitFor, within } from "storybook/test";

import { Dropdown } from "./Dropdown";

const meta = {
  title: "Inputs/Dropdown",
  component: Dropdown,
  parameters: {
    docs: {
      story: {
        height: "300px",
      },
    },
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=19287%3A13504&t=srzL8QF14rX4Cs3R-4",
    },
  },
} satisfies Meta<typeof Dropdown>;

export default meta;
type Story = StoryObj<typeof meta>;

const selectOptions = [
  { label: "Verdi 1", value: "1" },
  { label: "Verdi 2", value: "2" },
  { label: "Verdi 3", value: "3" },
];

const title = "Velg noe";

export const Default: Story = {
  args: {
    isDisabled: false,
    isError: false,
    name: "Dropdown",
    selectLabel: "Velg listeelement",
    title,
    options: selectOptions,
    onChange: fn(),
    onBlur: fn(),
    onInitCallback: fn(),
  },
};

export const Test: Story = {
  args: {
    ...Default.args,
    defaultValue: selectOptions[0].value,
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);

    const label: HTMLInputElement = canvas.getByText(title);
    await expect(label).toBeVisible();

    const button: HTMLInputElement = canvas.getByRole("button");
    await expect(button).toBeEnabled();

    await waitFor(async () => {
      const buttonText = button.firstChild?.textContent;
      await expect(buttonText).toBe("Verdi 1");
    });

    // click dropdown
    await userEvent.click(button);

    const optionFirst: HTMLInputElement = canvas.getByRole("option", { name: "Verdi 1" });
    const optionSecond: HTMLInputElement = canvas.getByRole("option", { name: "Verdi 2" });
    const optionThird: HTMLInputElement = canvas.getByRole("option", { name: "Verdi 3" });

    // list should be expanded and options visible
    await expect(optionFirst).toBeVisible();
    await expect(optionSecond).toBeVisible();
    await expect(optionThird).toBeVisible();

    // select option 3
    await userEvent.click(optionThird);

    // list should be collapsed
    await expect(optionFirst).not.toBeVisible();
    await expect(optionSecond).not.toBeVisible();
    await expect(optionThird).not.toBeVisible();

    // selected value should be updated and visible
    await expect(button.textContent).toBe("Verdi 3");
  },
};
