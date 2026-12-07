import type { Meta, StoryObj } from "@storybook/react-vite";

import { expect, userEvent, within } from "storybook/test";

import { CheckboxGroup } from "./CheckboxGroup";

const meta: Meta = {
  component: CheckboxGroup,
  title: "Inputs/CheckboxGroup",
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=35810-13607&m=dev",
    },
  },
};

export default meta;

type Story = StoryObj<typeof CheckboxGroup>;

export const Default: Story = {
  args: {
    name: "fish",
    label: "Hvilke fisk fikk du på kroken?",
    options: [
      {
        key: "cod",
        value: "cod",
        label: "Torsk",
      },
      {
        key: "mac",
        value: "mac",
        label: "Makrell",
      },
      {
        key: "akl",
        value: "akl",
        label: "Brungylt",
      },
    ],
  },
};

const infoMessage = "Her er en feilmelding";
export const Test: Story = {
  args: {
    name: "animal",
    label: "Kryss av for hvilke dyr du har?",
    defaultValues: ["mouse"],
    error: true,
    infoMessage,
    options: [
      {
        key: "cat",
        value: "cat",
        label: "Katt",
      },
      {
        key: "dog",
        value: "dog",
        label: "Hund",
        disabled: true,
      },
      {
        key: "mouse",
        value: "mouse",
        label: "Mus",
      },
    ],
  },
  argTypes: {
    onChange: { action: "onChange" },
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    // check error is shown
    const errorElement = canvas.getByText(infoMessage);
    await expect(errorElement).toBeVisible();

    const checkboxes: HTMLInputElement[] = canvas.getAllByRole("checkbox");
    await expect(checkboxes.length).toBe(3);

    const firstBox: HTMLInputElement = canvas.getByRole("checkbox", { name: "Katt" });
    const secondBox: HTMLInputElement = canvas.getByRole("checkbox", { name: "Hund" });
    const thirdBox: HTMLInputElement = canvas.getByRole("checkbox", { name: "Mus" });

    // check initial state
    await expect(secondBox).toBeDisabled();
    await expect(firstBox).not.toBeChecked();
    await expect(secondBox).not.toBeChecked();
    await expect(thirdBox).toBeChecked();

    // keyboard navigation - should skip disabled
    await userEvent.tab();
    await userEvent.keyboard(" ");
    await userEvent.tab();
    await userEvent.keyboard(" ");

    await expect(firstBox).toBeChecked();
    await expect(secondBox).not.toBeChecked();
    await expect(thirdBox).not.toBeChecked();

    // // a11y
    // const classParent = canvasElement.getElementsByClassName('fdir-no-style-fieldset')[0];
    // const results = await axe(classParent);
    // await expect(results).toHaveNoViolations();
  },
};
