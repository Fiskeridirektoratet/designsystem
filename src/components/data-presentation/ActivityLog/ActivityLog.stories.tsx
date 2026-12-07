import type { Meta, StoryObj } from "@storybook/react-vite";

import { within, expect } from "storybook/test";

import { ActivityLog } from "./ActivityLog";

const meta = {
  title: "Data Presentation/ActivityLog",
  component: ActivityLog,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?type=design&node-id=35795-3981&mode=dev",
    },
  },
} satisfies Meta<typeof ActivityLog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    activities: [
      { id: 1, date: new Date(2023, 9, 18), what: "Sluttvedtak fattet", who: "VLFK" },
      {
        id: 2,
        date: new Date(2023, 9, 19),
        what: "Vedtak lagt til",
        who: "VLFK for Bergen kommune",
      },
      {
        id: 3,
        date: new Date(2023, 8, 1),
        what: "Tilleggsdokumentasjon lagt til",
        who: "Mattilsynet",
      },
      { id: 4, date: new Date(2023, 8, 5), what: "Konsekvensutredning lag til", who: "VLFK" },
      {
        id: 5,
        date: new Date(2023, 8, 27),
        what: "Sluttvedtak fattet",
        who: "VLFK for Bergen kommune",
      },
      { id: 6, date: new Date(2023, 7, 23), what: "Sluttvedtak fattet", who: "VLFK" },
      { id: 7, date: new Date(2023, 6, 14), what: "Vedtak lagt til", who: "VLFK" },
      { id: 8, date: new Date(2023, 5, 10), what: "Uttalelse lagt til", who: "SFVL" },
      {
        id: 9,
        date: new Date(2023, 5, 9),
        what: "Tilleggsdokumentasjon lagt til",
        who: "Miljødirektoratet",
      },
      {
        id: 10,
        date: new Date(2023, 10, 3),
        what: "Mottatt offentlig høring",
        who: "Bergen kommune",
      },
      { id: 11, date: new Date(2023, 11, 1), what: "Søknad er komplett", who: "VLFK" },
      { id: 12, date: new Date(2023, 11, 2), what: "Søknad er innsendt", who: "Mowi AS" },
      {
        id: 13,
        date: new Date(2023, 11, 14),
        what: "Sluttvedtak fattet",
        who: "VLFK",
        newActivity: true,
      },
      {
        id: 14,
        date: new Date(2023, 3, 26),
        what: "Vedtak lagt til",
        who: "VLFK for Bergen kommune",
      },
      { id: 15, date: new Date(2023, 3, 15), what: "Konsekvensutredning lag til", who: "VLFK" },
      { id: 16, date: new Date(2023, 5, 13), what: "Sluttvedtak fattet", who: "Vegard Godvik" },
      { id: 17, date: new Date(2023, 6, 28), what: "Vedtak lagt til", who: "Mowi AS" },
      { id: 18, date: new Date(2023, 7, 9), what: "Sluttvedtak fattet", who: "SFVL" },
      { id: 19, date: new Date(2023, 8, 8), what: "Tilleggsdokumentasjon lagt til", who: "VLFK" },
      {
        id: 20,
        date: new Date(2023, 9, 13),
        what: "Tilleggsdokumentasjon lagt til",
        who: "Mowi AS",
      },
      {
        id: 21,
        date: new Date(2023, 9, 14),
        what: "Vedtak lagt til",
        who: "VLFK for Bergen kommune",
      },
      { id: 22, date: new Date(2023, 1, 15), what: "Konsekvensutredning lag til", who: "SFVL" },
      { id: 23, date: new Date(2023, 6, 6), what: "Sluttvedtak fattet", who: "SFVL" },
      {
        id: 24,
        date: new Date(2023, 6, 5),
        what: "Tilleggsdokumentasjon lagt til",
        who: "Mowi AS",
      },
      { id: 25, date: new Date(2023, 4, 25), what: "Vedtak lagt til", who: "VLFK" },
      {
        id: 26,
        date: new Date(2023, 3, 24),
        what: "Sluttvedtak fattet",
        who: "VLFK for Bergen kommune",
      },
      { id: 27, date: new Date(2023, 4, 4), what: "Konsekvensutredning lag til", who: "SFVL" },
      { id: 28, date: new Date(2023, 0, 28), what: "Vedtak lagt til", who: "VLFK" },
      { id: 29, date: new Date(2023, 0, 17), what: "Vedtak lagt til", who: "Mowi AS" },
      {
        id: 30,
        date: new Date(2023, 0, 2),
        what: "Tilleggsdokumentasjon lagt til",
        who: "VLFK for Bergen kommune",
      },
      { id: 31, date: new Date(2023, 3, 12), what: "Sluttvedtak fattet", who: "SFVL" },
      { id: 32, date: new Date(2023, 2, 11), what: "Konsekvensutredning lag til", who: "Mowi AS" },
      { id: 33, date: new Date(2023, 2, 5), what: "Tilleggsdokumentasjon lagt til", who: "VLFK" },
      { id: 34, date: new Date(2023, 2, 8), what: "Tilleggsdokumentasjon lagt til", who: "SFVL" },
      {
        id: 35,
        date: new Date(2023, 6, 25),
        what: "Sluttvedtak fattet",
        who: "VLFK for Bergen kommune",
      },
      { id: 36, date: new Date(2023, 7, 15), what: "Vedtak lagt til", who: "Mowi AS" },
      { id: 37, date: new Date(2023, 8, 19), what: "Sluttvedtak fattet", who: "VLFK" },
      { id: 38, date: new Date(2023, 9, 13), what: "Konsekvensutredning lag til", who: "SFVL" },
      {
        id: 39,
        date: new Date(2023, 6, 23),
        what: "Tilleggsdokumentasjon lagt til",
        who: "Mowi AS",
      },
      { id: 40, date: new Date(2023, 6, 27), what: "Tilleggsdokumentasjon lagt til", who: "SFVL" },
      { id: 41, date: new Date(2023, 5, 23), what: "Vedtak lagt til", who: "Mowi AS" },
      { id: 42, date: new Date(2023, 1, 6), what: "Sluttvedtak fattet", who: "VLFK" },
      { id: 43, date: new Date(2023, 3, 5), what: "Konsekvensutredning lag til", who: "SFVL" },
      { id: 44, date: new Date(2023, 3, 21), what: "Vedtak lagt til", who: "VLFK" },
      {
        id: 45,
        date: new Date(2023, 11, 20),
        what: "Sluttvedtak fattet",
        who: "VLFK for Bergen kommune",
        onClick: () => {},
        newActivity: true,
      },
      {
        id: 46,
        date: new Date(2023, 11, 10),
        what: "Vedtak lagt til",
        who: "SFVL",
        onClick: () => {},
      },
      {
        id: 47,
        date: new Date(2023, 0, 13),
        what: "Tilleggsdokumentasjon lagt til",
        who: "Mowi AS",
      },
      {
        id: 48,
        date: new Date(2023, 11, 31),
        what: "Sluttvedtak fattet",
        who: "VLFK for Bergen kommune",
        onClick: () => {},
        newActivity: true,
      },
    ],
  },

  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const activityLogComponent: HTMLInputElement = canvas.getByRole("region", {
      name: "Aktivitetslogg",
    });
    const rect = activityLogComponent.getBoundingClientRect();
    const listElement = activityLogComponent.getElementsByTagName("li");
    const maxDisplayedItems = 12;

    // See that the DOMRect has some kind of size.
    await expect(rect.width).toBeGreaterThan(0);
    await expect(rect.height).toBeGreaterThan(0);

    // Test that it displays the correct amount of items.
    const numItemsToDisplay = Math.min(Default.args.activities.length, maxDisplayedItems);
    await expect(listElement).toHaveLength(numItemsToDisplay);

    // Check that header is there with title.
    const labelElement: HTMLInputElement = canvas.getByText("AKTIVITETSLOGG");
    await expect(labelElement).toBeVisible();

    // Checking background of header
    await expect(canvas.getByRole("region", { name: "Aktivitetsloggoverskrift" })).toHaveStyle(
      "background-color: #e8ecf0",
    );

    // Test if pagination is shown when there is more than 11 cases
    const paginationElement = canvas.getByRole("navigation", { name: "Sidevelger" });
    if (listElement.length >= maxDisplayedItems) {
      await expect(paginationElement).toBeVisible();
    } else {
      await expect(paginationElement).not.toBeVisible();
    }
  },
};
