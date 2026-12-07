import type { Meta, StoryObj } from "@storybook/react-vite";

import { expect, fn, userEvent, within } from "storybook/test";

import { Consent } from "./Consent";

const meta = {
  title: "Inputs/Consent",
  component: Consent,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=35984-28901&m=dev",
    },
  },
  args: {
    onBlur: fn(),
    onChange: fn(),
  },
} satisfies Meta<typeof Consent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    id: "one",
    name: "one",
    checkboxLabel: "Jeg bekrefter at jeg har fullmakt",
    value: "1",
    disabled: false,
    description:
      "Jeg har fullmakt fra eier av annet fartøy til å registrere samfiske etter torsk, hyse og sei nord for 62°N.",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const checkbox: HTMLInputElement = canvas.getByRole("checkbox", {
      name: "Jeg bekrefter at jeg har fullmakt",
    });
    const rect = checkbox.getBoundingClientRect();

    /**
     * Check that chekbox is accessible to screen readers
     * getByRole query will check if element is aceessible to most screen readers,
     * but not accessibility with navigation by touch. Element needs a size to
     * be accessible by touch
     */
    await expect(rect.width).toBeGreaterThan(0);
    await expect(rect.height).toBeGreaterThan(0);

    await expect(checkbox).not.toBeChecked(); // check initial state

    await userEvent.click(checkbox); // Click interaction with checkbox.
    await expect(checkbox).toBeChecked(); // Assert that the checkbox has been checked.

    await userEvent.click(checkbox); // Uncheck
    await expect(checkbox).not.toBeChecked();

    await expect(checkbox.getAttribute("id")).toBe("one");
    await expect(checkbox.getAttribute("name")).toBe("one");
    await expect(checkbox.getAttribute("value")).toBe("1");
  },
};
