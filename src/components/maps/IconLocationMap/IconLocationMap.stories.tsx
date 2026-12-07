import type { Meta, StoryObj } from "@storybook/react-vite";

import { IconLocationMap } from ".";
import { mainUnitIcon, otherIcon, positonIcon, subUnitIcon } from "./storyHelpers";

export default {
  title: "Data Presentation/Map/IconLocationMap",
  component: IconLocationMap,
} satisfies Meta<typeof IconLocationMap>;

type IconLocationMapStory = StoryObj<typeof IconLocationMap>;

export const Default: IconLocationMapStory = {
  render: () => (
    <div style={{ height: "30rem", width: "58rem", position: "relative" }}>
      <IconLocationMap
        ariaLabel="Kart som viser en hovedenhet, en underenhet og et tilknyttet kjøpssted"
        iconSet={[
          {
            positions: [{ lng: 11.260032, lat: 64.269913 }],
            label: {
              title: "Hovedenhet",
              svgIcon: mainUnitIcon,
            },
          },
          {
            positions: [
              { lng: 11.260032, lat: 62.269913 },
              { lng: 10.260032, lat: 62.269913 },
            ],
            label: {
              title: "Underenhet",
              svgIcon: subUnitIcon,
            },
          },
          {
            positions: [{ lng: 11.260032, lat: 61.269913 }],
            label: {
              title: "Tilknyttet landingsted",
              svgIcon: otherIcon,
            },
          },
        ]}
      />
    </div>
  ),
};

export const MapWithIconAndNoDescriptionBanner: IconLocationMapStory = {
  render: () => (
    <div style={{ height: "30rem", width: "58rem", position: "relative" }}>
      <IconLocationMap
        hasDescriptionBanner={false}
        defaultZoomLevel={17}
        ariaLabel="Kart som viser en hovedenhet, en underenhet og et tilknyttet kjøpssted"
        iconSet={[
          {
            positions: [{ lat: 5.7331, lng: 58.97 }],
            label: { svgIcon: positonIcon, title: "Nåværende addresse fra brønnøysund" },
          },
        ]}
      />
    </div>
  ),
};
