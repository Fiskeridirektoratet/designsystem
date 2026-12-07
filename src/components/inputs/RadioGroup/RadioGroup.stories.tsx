import type { ChangeEvent } from "react";

import type { StoryObj } from "@storybook/react-vite";

import { action } from "storybook/actions";
import { expect, userEvent, within } from "storybook/test";

import { RadioGroup } from "./RadioGroup";

export default {
  title: "Inputs/RadioGroup",
  component: RadioGroup,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=36006-2564&node-type=instance&m=dev",
    },
  },
};

const defaultArgs = {
  options: [
    { value: "1", label: "Ja" },
    { value: "2", label: "Nei" },
    { value: "3", label: "Deaktivert", disabled: true },
    { value: "4", label: "Ukjent" },
    { value: "5", label: "Torsk" },
    { value: "6", label: "Hyse" },
    { value: "7", label: "Sei" },
  ],
  name: "one",
  label: "Har du dyr?",
  onBlur: (e: ChangeEvent) => action("onBlur")(e),
  onChange: (e: ChangeEvent) => action("onChange")(e),
  error: false,
};

export const Default: StoryObj<typeof RadioGroup> = {
  args: { ...defaultArgs },
};

export const Tests: StoryObj<typeof RadioGroup> = {
  args: { ...defaultArgs },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    // check label is shown
    const labelElement: HTMLInputElement = canvas.getByText("Har du dyr?");
    await expect(labelElement).toBeVisible();

    const radioButtons: HTMLInputElement[] = canvas.getAllByRole("radio");
    await expect(radioButtons.length).toBe(7);

    // check name attribute
    const name: string | null = radioButtons[0].getAttribute("name");
    await expect(name).toBe("one");

    const firstRadio: HTMLInputElement = canvas.getByRole("radio", { name: "Ja" });
    const secondRadio: HTMLInputElement = canvas.getByRole("radio", { name: "Nei" });
    const thirdRadio: HTMLInputElement = canvas.getByRole("radio", { name: "Deaktivert" });
    const fourthRadio: HTMLInputElement = canvas.getByRole("radio", { name: "Ukjent" });

    // check initial state
    await expect(thirdRadio).toBeDisabled();

    await expect(firstRadio).not.toBeChecked();
    await expect(secondRadio).not.toBeChecked();
    await expect(thirdRadio).not.toBeChecked();
    await expect(fourthRadio).not.toBeChecked();

    // click first
    await userEvent.click(firstRadio);
    await expect(firstRadio).toBeChecked();
    await expect(secondRadio).not.toBeChecked();
    await expect(thirdRadio).not.toBeChecked();
    await expect(fourthRadio).not.toBeChecked();

    // click second
    await userEvent.click(secondRadio);
    await expect(firstRadio).not.toBeChecked();
    await expect(secondRadio).toBeChecked();
    await expect(thirdRadio).not.toBeChecked();
    await expect(fourthRadio).not.toBeChecked();

    // click disabled - no changes
    await userEvent.click(secondRadio);
    await expect(firstRadio).not.toBeChecked();
    await expect(secondRadio).toBeChecked();
    await expect(thirdRadio).not.toBeChecked();
    await expect(fourthRadio).not.toBeChecked();

    const rect = firstRadio.getBoundingClientRect();
    // Check accessibility
    await expect(rect.width).toBeGreaterThan(0);
    await expect(rect.height).toBeGreaterThan(0);
  },
};
