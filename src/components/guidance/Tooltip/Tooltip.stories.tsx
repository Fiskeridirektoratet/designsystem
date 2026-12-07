import type { Meta, StoryObj } from "@storybook/react-vite";

import { Eco } from "@fdir-react/components/assets/icons/base";
import { ButtonV1 } from "@fdir-react/components/buttons";
import { HoverTooltipWrapper } from "@fdir-react/components/guidance";

/**
 * ## Retningslinjer for Tooltip
 * Beskrivelse: Ved __hover__ og __focus__, og __touch__ på mobil.
 *
 * Brukes til å forklare mindre tydelige visuelle elementer i grensesnittet.
 *
 * De skal alltid vises i nær tilknytning til elementet de er assosiert med.
 *
 * Skal ikke brukes for å gjenta de synlige elementene de relaterer til.

Korte og beskrivende tekster...
 */
const meta = {
  title: "Guidance/Tooltip",
  component: HoverTooltipWrapper,

  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?type=design&node-id=23630-10158&mode=dev",
    },
    layout: "centered",
  },
} satisfies Meta<typeof HoverTooltipWrapper>;

export default meta;

export const Default: StoryObj<typeof HoverTooltipWrapper> = {
  render: () => (
    <>
      <HoverTooltipWrapper tooltipText="Good job!" id="id-for-tooltip">
        <ButtonV1
          label="Knappetekst"
          icon={Eco}
          ariaProps={{ "aria-label": "helpful label", "aria-describedby": "id-for-tooltip" }}
        />
      </HoverTooltipWrapper>
    </>
  ),
};
