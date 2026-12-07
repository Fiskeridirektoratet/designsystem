import { useState } from "react";

import type { CoordinateBase } from "@fdir-react/components/maps/types";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { TextField } from "@fdir-react/components/inputs";
import { action } from "storybook/actions";

import { PositionSelectionMap } from ".";

export default {
  title: "Data Presentation/Map/PositionSelectionMap",
  component: PositionSelectionMap,
} satisfies Meta<typeof PositionSelectionMap>;

type PositionSelectionMapStory = StoryObj<typeof PositionSelectionMap>;

export const Default: PositionSelectionMapStory = {
  render: () => {
    const [position, setPosition] = useState<CoordinateBase>({ lat: 10, lng: 10 });
    const removeLeadingZeroes = (s: string): number => {
      if (s.indexOf(".") !== -1) {
        return Number(s);
      } else {
        return parseInt(s, 10);
      }
    };

    return (
      <>
        <div style={{ height: "30rem", width: "58rem", position: "relative" }}>
          <PositionSelectionMap
            ariaLabel="Kart som lar deg velge posisjon"
            setPosition={setPosition}
            position={position}
            onAddressSearch={() => action("searched")("search")}
            resultSelected={() => action("selected")("resultSelectedj")}
            searchResults={[]}
          />
        </div>
        <div>
          <TextField
            type="number"
            label="Breddegrad"
            value={position.lat.toString()}
            onChange={(event): void =>
              setPosition({
                lat: removeLeadingZeroes(event.target.value),
                lng: removeLeadingZeroes(position.lng.toString()),
              })
            }
          />
          <TextField
            type="number"
            label="Lengdegrad"
            value={position.lng.toString()}
            onChange={(event): void =>
              setPosition({
                lng: removeLeadingZeroes(event.target.value),
                lat: removeLeadingZeroes(position.lat.toString()),
              })
            }
          />
        </div>
      </>
    );
  },
};
