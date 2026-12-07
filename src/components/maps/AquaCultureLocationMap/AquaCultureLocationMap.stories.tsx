import type { ReactElement } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import type { AquaCultureLocationMapProps } from ".";

import { AquaCultureLocationMap } from ".";

export default {
  title: "Data Presentation/Map/AquaCultureLocationMap",
  component: AquaCultureLocationMap,
} satisfies Meta<typeof AquaCultureLocationMap>;

type AquaCultureLocationMapStory = StoryObj<typeof AquaCultureLocationMap>;

export const Default: AquaCultureLocationMapStory = {
  render: (args: AquaCultureLocationMapProps): ReactElement => (
    <div style={{ height: "30rem", width: "58rem", position: "relative" }}>
      <AquaCultureLocationMap {...args} />
    </div>
  ),

  args: {
    ariaLabel: "Akvakulturlokasjon med polygon, senterpunkt, og anker",
    municipalityLabel: true,
    anchors: [
      { lng: 6.979990469445331, lat: 61.15429246292319 },
      { lng: 6.978390469445331, lat: 61.15229246292319 },
      { lng: 6.979890469445331, lat: 61.15089246292319 },
    ],
    wasteEmissionPoints: [{ lng: 6.981, lat: 61.153 }],
    waterIntakePoints: [{ lng: 6.981, lat: 61.1533 }],
    area: [
      { lng: 6.9785, lat: 61.15379246292319, index: 0 },
      { lng: 6.9795, lat: 61.154, index: 1 },
      { lng: 6.981027264282641, lat: 61.15193935456771, index: 2 },
      { lng: 6.978795706682874, lat: 61.15089930926933, index: 3 },
    ],
    oldArea: [
      { lng: 6.979190469445331, lat: 61.15379246292319, index: 0 },
      { lng: 6.981027264282641, lat: 61.15193935456771, index: 1 },
      { lng: 6.978795706682874, lat: 61.15089930926933, index: 2 },
    ],
    defaultCenter: { lng: 6.98, lat: 61.1523 },
    zoomWithoutArea: true,
  },
};
