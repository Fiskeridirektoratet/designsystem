import type { Meta, StoryObj } from "@storybook/react-vite";

import { expect, userEvent, within } from "storybook/test";

import { Accordion } from "./Accordion";

const meta = {
  title: "Data Presentation/Accordion",
  component: Accordion,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=35799-4607&m=dev",
    },
  },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Accordion-komponenten viser hvordan flere sekjoner kan organiseres og vises dynamisk.
 * Hver sekjon består av en tittel (header) og et valgfritt React-element (content).
 * I denne storyen vises et eksempel med fire sekjoner, hvor hver sekjon kan åpnes eller lukkes uavhengig av de andre.
 */

const contain = (number: string) => (
  <div
    style={{
      backgroundColor: "#FAFAFA",
      height: "300px",
      display: "flex",
      alignItems: "left",
      justifyContent: "center",
      flexDirection: "column",
      paddingLeft: "1rem",
    }}
  >
    <h2>Ready player {number}</h2>
    <h3>They&apos;re Taking the Hobbits to Isengard</h3>
    <ul>
      <li>To Isengard</li>
      <li>To Isengard</li>
      <li>To Isengard</li>
      <li>To Isengard</li>
    </ul>
  </div>
);

export const Default: Story = {
  args: {
    items: [
      {
        header: "This is the first element",
        content: contain("one"),
      },
      {
        header: "This is the second element",
        content: contain("two"),
      },
      {
        header: "This is the third element",
        content: contain("three"),
      },
      {
        header: "This is the fourth element",
        content: contain("four"),
      },
    ],
  },
  render: (args) => (
    <div style={{ width: "44rem", margin: "0 auto", border: "1px solid #ccc", padding: "1rem" }}>
      <Accordion {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const firstCollapsable = canvas.getByRole("button", { name: "This is the first element" });
    const secondCollapsable = canvas.getByRole("button", { name: "This is the second element" });
    const thirdCollapsable = canvas.getByRole("button", { name: "This is the third element" });
    const fourthCollapsable = canvas.getByRole("button", { name: "This is the fourth element" });

    await expect(firstCollapsable).toBeVisible();
    await expect(secondCollapsable).toBeVisible();
    await expect(thirdCollapsable).toBeVisible();
    await expect(fourthCollapsable).toBeVisible();

    await expect(firstCollapsable).toHaveAttribute("aria-expanded", "false");
    await expect(secondCollapsable).toHaveAttribute("aria-expanded", "false");
    await expect(thirdCollapsable).toHaveAttribute("aria-expanded", "false");
    await expect(fourthCollapsable).toHaveAttribute("aria-expanded", "false");

    await userEvent.click(firstCollapsable);
    await expect(firstCollapsable).toHaveAttribute("aria-expanded", "true");
    const firstCollapsableHeader = canvas.getByText("Ready player one");
    await expect(firstCollapsableHeader).toBeVisible();

    await userEvent.click(firstCollapsable);
    await expect(firstCollapsable).toHaveAttribute("aria-expanded", "false");
    await expect(canvas.queryByText("Ready player one")).toBeNull();

    await userEvent.click(secondCollapsable);
    await expect(secondCollapsable).toHaveAttribute("aria-expanded", "true");
    const secondCollapsableHeader = canvas.getByText("Ready player two");
    await expect(secondCollapsableHeader).toBeVisible();

    await userEvent.click(secondCollapsable);
    await expect(secondCollapsable).toHaveAttribute("aria-expanded", "false");
    await expect(canvas.queryByText("Ready player two")).toBeNull();

    await userEvent.click(thirdCollapsable);
    await expect(thirdCollapsable).toHaveAttribute("aria-expanded", "true");
    const thirdCollapsableHeader = canvas.getByText("Ready player three");
    await expect(thirdCollapsableHeader).toBeVisible();

    await userEvent.click(thirdCollapsable);
    await expect(thirdCollapsable).toHaveAttribute("aria-expanded", "false");
    await expect(canvas.queryByText("Ready player three")).toBeNull();

    await expect(fourthCollapsable).toHaveAttribute("aria-expanded", "false");
    const fourthCollapsableHeader = canvas.queryByText("Ready player four");
    await expect(fourthCollapsableHeader).toBeNull();
  },
};
